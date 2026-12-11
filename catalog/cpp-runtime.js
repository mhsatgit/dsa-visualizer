const pending = new Map();
async function load(id) {
  let packed;
  if (typeof __VISUALCODE_CPP_TRACES__ === 'undefined') {
    const url = new URL('./catalog/cpp-traces/' + encodeURIComponent(id) + '.json', document.baseURI);
    const response = await fetch(url);
    if (!response.ok) throw Error('C++ trace request failed (' + response.status + ').');
    packed = await response.json();
  } else {
    packed = __VISUALCODE_CPP_TRACES__[id];
  }
  if (typeof packed !== 'string') throw Error('C++ trace data is missing.');
  const compressed = Uint8Array.from(atob(packed), (character) => character.charCodeAt(0));
  const stream = new Blob([compressed]).stream().pipeThrough(new DecompressionStream('gzip'));
  const { runs } = await new Response(stream).json();
  if (!Array.isArray(runs) || !runs.length) throw Error('C++ trace data has no cases.');
  return runs;
}

export function loadCppProblem(id) {
  if (!pending.has(id)) {
    const request = load(id).catch((error) => {
      if (pending.get(id) === request) pending.delete(id);
      throw error;
    });
    pending.set(id, request);
    // Retain recently visited problems without keeping the whole catalog in memory.
    if (pending.size > 16) pending.delete(pending.keys().next().value);
  }
  return pending.get(id);
}

export function cppPlayback({ result, frames, events }, input, source) {
  const lines = source.split('\n');
  return {
    result,
    events: events + 2,
    frames: [
      {
        line: 0,
        event: 1,
        vars: input,
        nodes: frames[0]?.nodes,
        message: 'Read the input and initialize the C++ solution.'
      },
      ...frames.map((frame) => ({
        ...frame,
        event: frame.event + 1,
        message: frame.line ? lines[frame.line - 1]?.trim() : 'Call ' + frame.phase + '.'
      })),
      {
        line: 0,
        event: events + 2,
        done: true,
        vars: { output: result },
        nodes: frames.at(-1)?.nodes,
        message: 'Return the C++ result.'
      }
    ]
  };
}

