import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { availableParallelism, tmpdir } from 'node:os';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync, gunzipSync } from 'node:zlib';
import fs from 'node:fs/promises';
import { accepts } from '../catalog/compare.js';
import { cppResultMatches } from '../catalog/cpp-results.js';
import { cppProblems, caseBody } from './cpp-cases.mjs';
import { readCppAst } from './cpp-ast.mjs';
import { instrumentCpp } from './cpp-instrument.mjs';

const cpp = process.env.CXX || (process.platform === 'win32' ? 'cl' : 'clang++');
const clangd = process.env.CLANGD || 'clangd';
const windows = /^cl(?:\.exe)?$/i.test(basename(cpp));
const target = fileURLToPath(new URL('../catalog/cpp-traces', import.meta.url));
const header = await fs.readFile(new URL('./cpp-trace.hpp', import.meta.url), 'utf8');
const directory = await fs.mkdtemp(join(tmpdir(), 'visualcode-cpp-'));
const selected = new Set(process.argv.slice(2).filter((arg) => !arg.startsWith('--')));
const problems = selected.size ? cppProblems.filter((p) => selected.has(p.id)) : cppProblems;
const verifyOnly = process.argv.includes('--check');
const keepTemporary = process.argv.includes('--keep-temp');
const prelude = '#include "cpp-trace.hpp"\nusing namespace std;\n';
if (problems.length !== (selected.size || cppProblems.length))
  throw Error('Unknown problem ID passed to build-cpp-traces');

function run(command, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { cwd: directory, stdio: ['ignore', 'pipe', 'pipe'] });
    const output = [], errors = [];
    const timer = setTimeout(() => child.kill(), 180000);
    child.stdout.on('data', (data) => output.push(data));
    child.stderr.on('data', (data) => errors.push(data));
    child.on('error', (error) => {
      clearTimeout(timer);
      reject(error);
    });
    child.on('close', (code, signal) => {
      clearTimeout(timer);
      const result = Buffer.concat(output).toString();
      if (code === 0) resolve(result);
      else reject(Error(command + ' exited with ' + (signal || code) + '\n' +
        result.slice(-14000) + Buffer.concat(errors).toString().slice(-14000)));
    });
  });
}

function judgeDefinitions(p) {
  if (p.number === 116)
    return 'struct Node { int val; Node *left = nullptr, *right = nullptr, *next = nullptr; };\n';
  if (p.number === 138)
    return 'struct Node { int val; Node *next = nullptr, *random = nullptr; };\n';
  if (p.id === 'reverse-double')
    return 'struct Node { int val; Node *next = nullptr, *prev = nullptr; };\n';
  return '';
}
function wrap(p, name, code) {
  return 'namespace ' + name + ' {\n' + judgeDefinitions(p) + code + '\n}\n';
}
async function digest(text) {
  return createHash('sha256').update(text).digest('hex');
}

async function compileBatch(batch, index) {
  const file = join(directory, 'batch-' + index + '.cpp');
  const exe = join(directory, 'batch-' + index + (windows ? '.exe' : ''));
  let astSource = prelude;
  const entries = batch.map((p, i) => {
    const space = 'Problem' + i;
    const firstLine = astSource.split('\n').length + (judgeDefinitions(p) ? 1 : 0);
    astSource += wrap(p, space, p.source);
    return { p, space, firstLine };
  });
  const lineStarts = [0];
  for (let i = 0; i < astSource.length; i++) if (astSource[i] === '\n') lineStarts.push(i + 1);
  await fs.writeFile(file, astSource);
  const ast = await readCppAst(file, astSource, clangd);
  const namespaces = new Map(ast.children?.filter((node) => node.kind === 'Namespace').map((node) => [node.detail, node]));
  let unit = prelude;
  const schedule = [];
  let row = 0;
  for (const { p, space, firstLine } of entries) {
    const scope = namespaces.get(space);
    if (!scope) throw Error('Missing C++ AST for ' + p.id);
    const instrumented = instrumentCpp(p, scope, lineStarts, firstLine);
    for (const traced of [false, true]) {
      const name = space + (traced ? 'Trace' : 'Plain');
      if (traced) unit += '// Instrumented ' + p.id + '\n';
      const body = p.cases.map((input, i) => 'string case' + i + '() {\n' + caseBody(p, input) + '\n}').join('\n');
      unit += wrap(p, name, (traced ? instrumented : p.source) + '\n' + body);
    }
    p.cases.forEach((_, i) => schedule.push({
      p, i, cpp: 'case ' + row++ + ': { auto value = traced ? ' + space + 'Trace::case' + i +
        '() : ' + space + 'Plain::case' + i + '(); ' +
        'cout << "{\\"result\\":" << value << ",\\"frames\\":" << vc::join(vc::frames) ' +
        '<< ",\\"events\\":" << vc::event << "}" << endl; break; }'
    }));
  }
  unit += 'int main(int argc, char** argv) {\n' +
    'const int requested = argc > 1 ? stoi(argv[1]) : -1;\n' +
    'for (int i = 0; i < ' + schedule.length + '; ++i) {\n' +
    'if (requested >= 0 && i != requested) continue;\n' +
    'for (bool traced : {false, true}) {\n' +
    'vc::reset(traced);\n' +
    'switch (i) {\n' + schedule.map((item) => item.cpp).join('\n') + '\n}\n}\n}\n}\n';
  await fs.writeFile(file, unit);
  try {
    await run(cpp, windows
      ? ['/nologo', '/std:c++latest', '/EHsc', '/utf-8', '/bigobj', '/Fe:' + exe, file]
      : ['-std=c++23', '-Wno-sign-compare', '-o', exe, file]);
  } catch (error) {
    throw Error(batch.map((p) => p.id).join(', ') + '\n' + error.message);
  }
  let output;
  try {
    output = await run(exe, []);
  } catch (error) {
    const completed = (error.message.match(/"result":/g) || []).length;
    const failed = schedule[Math.floor(completed / 2)];
    throw Error((failed ? failed.p.id + ' case ' + (failed.i + 1) : basename(exe)) + '\n' + error.message);
  }
  const records = output.trim().split('\n').map((line) => JSON.parse(line));
  const traces = new Map(batch.map((p) => [p.id, []]));
  schedule.forEach(({ p, i }, index) => {
    const plain = records[index * 2], trace = records[index * 2 + 1];
    const input = p.cases[i];
    const context = p.id + ' case ' + (i + 1);
    if (!plain || !trace || JSON.stringify(plain.result) !== JSON.stringify(trace.result))
      throw Error(context + ': instrumented C++ changed the result');
    const pass = p.number
      ? accepts(p.number, input, trace.result, p.examples[i].expected)
      : cppResultMatches(p.id, input, trace.result, i);
    if (!pass) throw Error(context + ': unexpected C++ result ' + JSON.stringify(trace.result) +
      (p.number ? '; expected ' + JSON.stringify(p.examples[i].expected) : ''));
    const lineCount = p.source.split('\n').length;
    if (!trace.frames.some((frame) => frame.line > 0) ||
        trace.frames.some((frame, j) => frame.line < 0 || frame.line > lineCount ||
          (j > 0 && frame.event <= trace.frames[j - 1].event)))
      throw Error(context + ': invalid C++ frames');
    traces.get(p.id).push(trace);
  });
  for (const p of batch) {
    const data = JSON.stringify({
      source: await digest(p.source),
      fixtures: await digest(JSON.stringify(p.cases)),
      runs: traces.get(p.id)
    });
    const name = join(target, p.id + '.json');
    if (verifyOnly) {
      // STL iteration order and heap arrangements may vary between build platforms.
      const packed = JSON.parse(await fs.readFile(name, 'utf8'));
      const shipped = JSON.parse(gunzipSync(Buffer.from(packed, 'base64')));
      if (shipped.source !== JSON.parse(data).source || shipped.fixtures !== JSON.parse(data).fixtures)
        throw Error(p.id + ': shipped C++ trace source or fixtures are stale');
    } else {
      const packed = gzipSync(data, { level: 9 }).toString('base64');
      await fs.writeFile(name, JSON.stringify(packed) + '\n');
    }
  }
  console.log('Verified ' + batch.map((p) => p.id).join(', '));
}

try {
  await fs.mkdir(target, { recursive: true });
  await fs.writeFile(join(directory, 'cpp-trace.hpp'), header);
  const includes = windows ? (process.env.INCLUDE || '').split(';').filter(Boolean).flatMap((p) => ['-isystem', p]) : [];
  await fs.writeFile(join(directory, 'compile_flags.txt'), ['-std=c++23', ...includes].join('\n') + '\n');
  const chunks = [];
  for (let i = 0; i < problems.length; i += 8) chunks.push(problems.slice(i, i + 8));
  const failures = [];
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(chunks.length, availableParallelism(), 3) }, async () => {
    while (next < chunks.length) {
      const i = next++;
      try { await compileBatch(chunks[i], i); }
      catch (error) { failures.push(error.message); console.error(error.message); }
    }
  }));
  if (failures.length) throw Error(failures.length + ' C++ trace batch(es) failed');
  console.log('Verified ' + problems.reduce((count, p) => count + p.cases.length, 0) + ' C++ cases.');
} finally {
  if (keepTemporary) console.log('C++ build files: ' + directory);
  else await fs.rm(directory, { recursive: true, force: true });
}

