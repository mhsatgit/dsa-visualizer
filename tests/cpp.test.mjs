import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { gunzipSync } from 'node:zlib';
import { cppProblems } from '../scripts/cpp-cases.mjs';
import { cppResultMatches } from '../catalog/cpp-results.js';
import { cppPlayback, loadCppProblem } from '../catalog/cpp-runtime.js';
import { accepts } from '../catalog/compare.js';
import { executionStage } from '../catalog/view.js';
import { catalogData } from '../catalog/data.js';
import { cppSolutions } from '../catalog/cpp.js';
import { legacyCppSolutions } from '../catalog/legacy-cpp.js';
import { problems } from '../engine.js';

function tracesFor(id) {
  const packed = JSON.parse(readFileSync(new URL('../catalog/cpp-traces/' + id + '.json', import.meta.url)));
  return JSON.parse(gunzipSync(Buffer.from(packed, 'base64')));
}
const digest = (text) => createHash('sha256').update(text).digest('hex');

test('every catalog and practice problem has a C++ implementation', () => {
  assert.equal(Object.keys(cppSolutions).length, catalogData.length);
  for (const problem of catalogData) {
    assert.match(cppSolutions[problem.number], /class Solution|class \w+|struct \w+/);
  }
  assert.equal(Object.keys(legacyCppSolutions).length, problems.length);
  for (const problem of problems) assert(legacyCppSolutions[problem.id]?.length > 50);
});

test('hosted playback loads and decodes trace data under the project subpath', async (t) => {
  const previous = globalThis.document;
  globalThis.document = { baseURI: 'https://example.test/dsa-visualizer/#problems/lc-239' };
  t.after(() => {
    if (previous) globalThis.document = previous;
    else delete globalThis.document;
  });
  const fetcher = t.mock.method(globalThis, 'fetch', async (url) => {
    assert.equal(url.href, 'https://example.test/dsa-visualizer/catalog/cpp-traces/lc-239.json');
    return new Response(readFileSync(new URL('../catalog/cpp-traces/lc-239.json', import.meta.url)));
  });
  const first = await loadCppProblem('lc-239');
  assert.deepEqual(first[0].result, [3, 3, 5, 5, 6, 7]);
  assert.strictEqual(await loadCppProblem('lc-239'), first);
  assert.equal(fetcher.mock.callCount(), 1);
});

test('every C++ built-in trace matches its source, fixtures, and expected output', () => {
  for (const p of cppProblems) {
    const data = tracesFor(p.id);
    assert.equal(data.source, digest(p.source), p.id + ' solution changed');
    assert.equal(data.fixtures, digest(JSON.stringify(p.cases)), p.id + ' cases changed');
    assert.equal(data.runs.length, p.cases.length, p.id);
    const lineCount = p.source.split('\n').length;
    data.runs.forEach((run, i) => {
      const input = p.cases[i];
      const label = p.id + ' case ' + (i + 1);
      assert(p.number ? accepts(p.number, input, run.result, p.examples[i].expected) :
        cppResultMatches(p.id, input, run.result, i), label);
      assert(run.frames.some((frame) => frame.line > 0), label);
      assert(run.frames.length <= 220, label);
      assert(run.events >= run.frames.at(-1).event, label);
      run.frames.forEach((frame, j) => {
        assert(frame.line >= 0 && frame.line <= lineCount, label);
        assert(frame.column >= 0, label);
        assert(!j || frame.event > run.frames[j - 1].event, label);
        assert.equal(typeof frame.vars, 'object', label);
      });
      const playback = cppPlayback(run, input, p.source);
      assert(playback.frames.at(-1).done, label);
      assert.equal(playback.frames.at(-1).event, playback.events, label);
      assert.deepEqual(playback.frames.at(-1).vars.output, run.result, label);
    });
  }
});

test('native C++ heap frames drive the source line and heap diagram', () => {
  const p = cppProblems.find((entry) => entry.number === 239);
  const input = p.cases[0];
  const run = cppPlayback(tracesFor(p.id).runs[0], input, p.source);
  const index = run.frames.findIndex((frame) => frame.phase === 'after' &&
    frame.message.includes('q.push(') && frame.structures.Heap.length);
  assert(index > 0);
  const frame = run.frames[index];
  assert.match(p.source.split('\n')[frame.line - 1], /q\.push/);
  assert.notDeepEqual(frame.structures.Heap, run.frames[index - 1].structures.Heap);
  const html = executionStage(p, frame, input, run.events, run.frames[index - 1], 'Heap');
  assert.match(html, /Live heap/);
  assert.match(html, /q\.push/);
});

test('C++ traces preserve pointer identity, recursive state and trie branches', () => {
  const list = tracesFor('lc-142').runs[0];
  assert.equal(list.frames[0].nodes.at(-1).next, 1);
  assert(list.frames.some((frame) => frame.vars.fast?.node === 1));
  const flood = tracesFor('lc-733').runs[0];
  assert(flood.frames.some((frame) => frame.depth > 1 && frame.vars.image?.[1]?.[1] === 2));
  const trie = tracesFor('lc-208').runs[0];
  assert(trie.frames.some((frame) => frame.trie?.some((node) => node.label === 'e' && node.end)));
  const doubly = tracesFor('reverse-double').runs[0];
  assert(doubly.frames.some((frame) => frame.nodes[0]?.prev === 1));
});

