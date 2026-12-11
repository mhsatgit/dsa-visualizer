import { spawn } from 'node:child_process';
import { pathToFileURL } from 'node:url';

export async function readCppAst(file, source, clangd) {
  const child = spawn(clangd, ['--log=error', '--background-index=false', '--clang-tidy=false'], {
    stdio: ['pipe', 'pipe', 'pipe']
  });
  let buffer = Buffer.alloc(0), errors = '', id = 0;
  const pending = new Map();
  function fail(error) {
    for (const request of pending.values()) request.reject(error);
    pending.clear();
  }
  child.on('error', fail);
  child.on('exit', () => fail(Error(errors || 'clangd exited during AST generation')));
  child.stdin.on('error', fail);
  child.stderr.on('data', (data) => { errors += data; });
  child.stdout.on('data', (data) => {
    buffer = Buffer.concat([buffer, data]);
    while (true) {
      const end = buffer.indexOf('\r\n\r\n');
      if (end < 0) break;
      const length = Number(/Content-Length: (\d+)/i.exec(buffer.subarray(0, end).toString())[1]);
      if (buffer.length < end + 4 + length) break;
      const message = JSON.parse(buffer.subarray(end + 4, end + 4 + length));
      buffer = buffer.subarray(end + 4 + length);
      const request = pending.get(message.id);
      if (!request) continue;
      pending.delete(message.id);
      if (message.error) request.reject(Error(message.error.message));
      else request.resolve(message.result);
    }
  });
  function send(method, params, requestId) {
    const body = JSON.stringify({ jsonrpc: '2.0', method, params, id: requestId });
    child.stdin.write('Content-Length: ' + Buffer.byteLength(body) + '\r\n\r\n' + body);
  }
  function ask(method, params) {
    return new Promise((resolve, reject) => {
      pending.set(++id, { resolve, reject });
      send(method, params, id);
    });
  }
  const timer = setTimeout(() => fail(Error('Timed out reading the C++ AST')), 120000);
  try {
    const uri = pathToFileURL(file).href;
    await ask('initialize', { capabilities: {} });
    send('initialized', {});
    send('textDocument/didOpen', { textDocument: { uri, languageId: 'cpp', version: 1, text: source } });
    return await ask('textDocument/ast', { textDocument: { uri } });
  } finally {
    clearTimeout(timer);
    child.kill();
  }
}
