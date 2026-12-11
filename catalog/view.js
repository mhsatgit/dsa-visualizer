const escape = (v) =>
  String(v).replace(
    /[&<>"']/g,
    (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]
  );
const compact = (v) => (typeof v === 'string' ? v : JSON.stringify(v));
function clipped(v, limit = 110) {
  const s = compact(v) ?? 'undefined';
  return s.length > limit ? s.slice(0, limit - 1) + '…' : s;
}
function nodesDiagram(nodes, vars) {
  const tree = nodes.some((n) => 'left' in n),
    w = tree ? Math.max(310, nodes.length * 39) : Math.max(310, nodes.length * 72);
  const point = [],
    incoming = new Set(),
    edges = [];
  for (const [i, n] of nodes.entries()) {
    for (const field of tree ? ['left', 'right', 'next'] : ['next', 'prev', 'random']) {
      const j = n[field];
      if (j == null || j >= nodes.length) continue;
      edges.push([i, j, field]);
      if (field !== 'next' || !tree) incoming.add(j);
    }
  }
  let cols = 0,
    levels = 0;
  const placed = new Set();
  function position(i, depth) {
    if (i == null || placed.has(i) || i >= nodes.length) return;
    placed.add(i);
    const node = nodes[i];
    position(node.left, depth + 1);
    point[i] = [26 + cols++ * 44, 31 + depth * 51];
    levels = Math.max(levels, depth);
    position(node.right, depth + 1);
  }
  if (tree) {
    for (let i = 0; i < nodes.length; i++) if (!incoming.has(i)) position(i, 0);
    for (let i = 0; i < nodes.length; i++) position(i, 0);
  } else nodes.forEach((_, i) => (point[i] = [34 + i * 72, 62]));
  const width = tree ? Math.max(cols * 44 + 12, 85) : Math.max(nodes.length * 72, 105),
    h = tree ? (levels + 1) * 51 + 20 : 112;
  const pointers = new Map();
  for (const [k, v] of Object.entries(vars))
    if (v && typeof v === 'object' && 'node' in v) {
      if (!pointers.has(v.node)) pointers.set(v.node, []);
      pointers.get(v.node).push(k);
    }
  const links = edges
    .map(([a, b, field]) => {
      const [x, y] = point[a],
        [xx, yy] = point[b];
      if (tree && field !== 'next') {
        return `<path d="M${x} ${y + 13} L${xx} ${yy - 17}" />`;
      }
      const bend = a === b ? -47 : field === 'prev' ? 28 : field === 'random' || xx <= x ? -33 : tree ? 18 : 0;
      return a === b
        ? `<path d="M${x - 9} ${y - 12} C${x - 40} ${y - 58} ${x + 42} ${y - 58} ${x + 10} ${y - 14}" />`
        : `<path class="${field === 'random' ? 'random-link' : ''}" d="M${x + (xx > x ? 15 : -15)} ${y} Q${(x + xx) / 2} ${(y + yy) / 2 + bend} ${xx + (xx > x ? -18 : 18)} ${yy}" />`;
    })
    .join('');
  const figures = nodes
    .map((n, i) => {
      const [x, y] = point[i],
        labels = pointers.get(i) || [];
      return `<g class="${labels.length ? 'node-on' : ''}"><circle cx="${x}" cy="${y}" r="15"/><text x="${x}" y="${y + 4}">${escape(n.value)}</text><text class="pointer-name" x="${x}" y="${y + 29}">${escape(labels.slice(-2).join(' · '))}</text></g>`;
    })
    .join('');
  return `<svg class="lc-nodes" style="width:${Math.min(w, Math.max(width, 240))}px;height:${Math.min(360, h)}px;min-width:${Math.min(width, 2400)}px" viewBox="0 0 ${width} ${h}" aria-label="Live node values and pointers" role="img"><defs><marker id="lc-arrow" viewBox="0 0 6 6" markerWidth="5" markerHeight="5" refX="5" refY="3" orient="auto"><path d="M0 0 6 3 0 6" fill="#739e80"/></marker></defs><g class="lc-edges">${links}</g>${figures}</svg>`;
}
function graphDiagram(input, vars, number) {
  let count =
    input.n ?? input.numCourses ?? input.graph?.length ?? input.isConnected?.length ??
    (number === 1202 ? input.s.length : 0);
  let edges =
    input.edges ||
    input.flights ||
    input.times ||
    input.roads ||
    input.connections ||
    input.prerequisites ||
    input.pairs;
  if (number === 1168) {
    edges = [...input.pipes, ...input.wells.map((cost, i) => [0, i + 1, cost])];
    count++;
  }
  if (input.beforeItems) edges = input.beforeItems.flatMap((row, i) => row.map((j) => [j, i]));
  if ([207, 210].includes(number)) edges = edges.map(([a, b]) => [b, a]);
  if (number === 1514) edges = edges.map(([a, b], i) => [a, b, input.succProb[i]]);
  if (input.graph) edges = input.graph.flatMap((row, i) => row.map((j) => [i, j]));
  if (input.isConnected)
    edges = input.isConnected.flatMap((row, i) =>
      row.flatMap((v, j) => (v && j > i ? [[i, j]] : []))
    );
  if (!edges) return '';
  const base = [684, 743, 1135, 1579].includes(number) ? 1 : 0;
  if (number === 1579) edges = edges.map(([type, a, b]) => [a, b, type]);
  if (!count && edges.length) count = Math.max(...edges.flatMap(([a, b]) => [a, b])) + 1 - base;
  if (count < 1 || count > 35) return '';
  const w = Math.max(290, count * 19),
    h = Math.max(184, count * 10),
    r = Math.min(w, h) / 2 - 24;
  const at = (i) => [
    w / 2 + r * Math.cos((2 * Math.PI * i) / count - Math.PI / 2),
    h / 2 + r * Math.sin((2 * Math.PI * i) / count - Math.PI / 2)
  ];
  const directed = [207, 210, 1462, 1203, 802, 743, 787].includes(number);
  const link = edges
    .map(([a, b, weight]) => {
      const [x, y] = at(a - base),
        [xx, yy] = at(b - base),
        dx = xx - x,
        dy = yy - y,
        length = Math.hypot(dx, dy) || 1;
      return `<line x1="${x + (dx * 14) / length}" y1="${y + (dy * 14) / length}" x2="${xx - (dx * 17) / length}" y2="${yy - (dy * 17) / length}" ${directed ? 'marker-end="url(#graph-arrow)"' : ''}/>${weight !== undefined ? `<text class="edge-label" x="${(x + xx) / 2}" y="${(y + yy) / 2 - 3}">${escape(weight)}</text>` : ''}`;
    })
    .join('');
  return `<svg role="img" aria-label="Input graph" class="lc-nodes" style="width:${w}px;height:${h}px" viewBox="0 0 ${w} ${h}"><defs><marker id="graph-arrow" viewBox="0 0 6 6" markerWidth="5" markerHeight="5" refX="5" refY="3" orient="auto"><path d="M0 0 6 3 0 6" fill="#739e80"/></marker></defs><g class="lc-edges">${link}</g>${Array.from(
    { length: count },
    (_, i) => {
      const [x, y] = at(i);
      return `<g class="${[vars.u, vars.v, vars.node, vars.t].includes(i + base) ? 'node-on' : ''}"><circle r="14" cx="${x}" cy="${y}"/><text x="${x}" y="${y + 4}">${i + base}</text></g>`;
    }
  ).join('')}</svg>`;
}
function gridView(grid, vars) {
  const row = vars.i ?? vars.r ?? vars.row ?? vars.x,
    col = vars.j ?? vars.c ?? vars.col ?? vars.y;
  return `<div class="cell-grid" style="--cols:${Math.max(1, Math.min(30, grid[0]?.length || 1))}">${grid
    .slice(0, 25)
    .flatMap((r, i) =>
      r
        .slice(0, 30)
        .map(
          (v, j) =>
            `<span class="grid-cell ${i === row && j === col ? 'current-cell' : ''} ${v === 1 || v === '1' ? 'filled' : ''}" title="${i}, ${j}">${escape(clipped(v, 9))}</span>`
        )
    )
    .join('')}</div>`;
}
function strip(value, vars, field, line) {
  const lo = vars.left ?? vars.l ?? vars.j,
    hi = vars.right ?? vars.r ?? vars.i;
  if (typeof value === 'string') value = [...value];
  if (!Array.isArray(value)) value = [value];
  if (!value.length) return '<span class="micro">EMPTY</span>';
  const pointers = {};
  const directIndex = field && line?.match(new RegExp('\\b' + field + '\\[([a-zA-Z]+)\\]'))?.[1];
  for (const key of [
    ...new Set(
      [
        directIndex,
        'mid',
        'left',
        'right',
        'l',
        'r',
        'i',
        'j',
        'front',
        'end',
        'start',
        'idx',
        'index',
        'write',
        'read'
      ].filter(Boolean)
    )
  ]) {
    const v = vars[key];
    if (Number.isInteger(v) && v >= 0 && v < value.length) (pointers[v] ??= []).push(key);
  }
  return `<div class="array-strip">${value
    .slice(0, 64)
    .map(
      (v, i) =>
        `<div class="node-wrap"><span class="idx">${i}</span><span class="node ${pointers[i] ? 'current' : Number.isInteger(lo) && Number.isInteger(hi) && lo < i && i < hi ? 'seen' : ''}">${escape(clipped(v, 18))}</span><span class="pointer">${pointers[i] ? escape('↑ ' + pointers[i].slice(0, 2).join('/')) : ' '}</span></div>`
    )
    .join('')}</div>`;
}
function prefixDiagram(nodes, label = 'Live trie') {
  const depths = [],
    rows = [];
  nodes.forEach(({ parent }, i) => {
    const depth = parent < 0 ? 0 : depths[parent] + 1;
    depths.push(depth);
    (rows[depth] ??= []).push(i);
  });
  const width = Math.max(245, ...rows.map((row) => row.length * 48)),
    height = rows.length * 43 + 14;
  const coords = nodes.map((_, i) => {
    const row = rows[depths[i]];
    return [((row.indexOf(i) + 0.5) * width) / row.length, 22 + depths[i] * 43];
  });
  return `<svg role="img" aria-label="${label}" class="lc-nodes" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><g class="lc-edges">${nodes.map((v, i) => (v.parent < 0 ? '' : `<line x1="${coords[v.parent][0]}" y1="${coords[v.parent][1]}" x2="${coords[i][0]}" y2="${coords[i][1]}"/>`)).join('')}</g>${nodes.map((v, i) => `<g class="${v.end ? 'node-on' : ''}"><circle cx="${coords[i][0]}" cy="${coords[i][1]}" r="13"/><text x="${coords[i][0]}" y="${coords[i][1] + 4}">${escape(v.label)}</text></g>`).join('')}</svg>`;
}
function bitDiagram(vars, input) {
  const entry = Object.entries(vars).find(
    ([k, v]) => ['ans', 'result', 'n', 'num', 'x', 'mask'].includes(k) && Number.isInteger(v)
  ) || ['n', input.n ?? input.nums?.[0] ?? 0];
  const bits = (entry[1] >>> 0).toString(2).padStart(32, '0');
  return `<div class="bit-board"><span class="micro">${escape(entry[0])} · unsigned 32-bit</span><div>${[...bits].map((bit, i) => `<span title="Bit ${31 - i}" class="${bit === '1' ? 'one' : ''} ${vars.i === 31 - i ? 'bit-active' : ''}">${bit}</span>`).join('')}</div></div>`;
}
function intervalsDiagram(intervals, vars) {
  const low = Math.min(...intervals.map((x) => x[0])),
    high = Math.max(...intervals.map((x) => x[1]));
  return `<div class="interval-plot">${intervals
    .slice(0, 30)
    .map(
      ([l, r], i) =>
        `<div><small>${l}…${r}</small><span style="margin-left:${((l - low) * 70) / (high - low || 1)}%;width:${Math.max(2, ((r - l) * 70) / (high - low || 1))}%" class="${i === vars.i ? 'selected' : ''}"></span></div>`
    )
    .join('')}</div>`;
}
export function executionStage(p, frame, input, frameCount, previous, chosen) {
  const vars = frame.vars || {},
    values = { ...input, ...vars };
  const fields = Object.keys(values).filter(
    (k) =>
      typeof values[k] === 'string' ||
      Array.isArray(values[k]) ||
      values[k]?.map instanceof Array ||
      values[k]?.set instanceof Array
  );
  const graph =
    p.view === 'graph' ||
    p.group === 'Shortest Path' ||
    p.group === 'Union Find / DSU' ||
    p.group === 'Topological Sort / DAG' ||
    p.group === 'MST / Graph Greedy';
  const g = graph ? graphDiagram(input, vars, p.number) : '';
  const isBits = p.group === 'Bit Manipulation';
  const intervals = values.intervals;
  const options = [
    ...new Set([
      ...(frame.done ? ['output'] : []),
      ...Object.keys(frame.structures || {}),
      ...(frame.trie?.length ? ['Trie'] : []),
      ...(isBits ? ['Bit register'] : []),
      ...(p.group === 'Intervals' && intervals?.length ? ['Timeline'] : []),
      ...(frame.nodes?.length ? ['Node links'] : []),
      ...(g ? ['Graph'] : []),
      ...fields
    ])
  ];
  const choice = options.includes(chosen) ? chosen : frame.done ? 'output' : options[0];
  let visual = '',
    kind = 'Variables';
  if (choice === 'Heap') {
    visual = prefixDiagram(
      frame.structures.Heap.slice(0, 31).map((value, i) => ({
        label: clipped(value, 9),
        parent: i ? Math.floor((i - 1) / 2) : -1,
        end: i === 0
      })),
      'Live heap'
    );
    kind = 'Heap';
  } else if (Object.hasOwn(frame.structures || {}, choice)) {
    visual = strip(frame.structures[choice], {}, '', null);
    kind = choice;
  } else if (choice === 'Trie') {
    visual = prefixDiagram(frame.trie);
    kind = 'Trie';
  } else if (choice === 'Bit register') {
    visual = bitDiagram(vars, input);
    kind = 'Bits';
  } else if (choice === 'Timeline') {
    visual = intervalsDiagram(intervals, vars);
    kind = 'Intervals';
  } else if (choice === 'Node links') {
    visual = nodesDiagram(frame.nodes, vars);
    kind = 'Node links';
  } else if (choice === 'Graph') {
    visual = g;
    kind = 'Graph';
  } else if (choice) {
    const v = values[choice];
    if (
      ['grid', 'matrix', 'board', 'image', 'isConnected'].includes(choice) &&
      Array.isArray(v) &&
      v.every(Array.isArray)
    ) {
      visual = gridView(v, vars);
      kind = choice + ' grid';
    } else {
      visual = strip(
        v?.map instanceof Array ? v.map : v?.set instanceof Array ? v.set : v,
        vars,
        choice,
        frame.message
      );
      kind = choice;
    }
  } else
    visual = strip(
      Object.values(vars).filter((v) => typeof v !== 'object'),
      {},
      '',
      null
    );
  const entries = Object.entries(vars).sort(
    ([a], [b]) => Number(p.keys.includes(a)) - Number(p.keys.includes(b))
  );
  const changed = (k, v) => previous && JSON.stringify(previous.vars?.[k]) !== JSON.stringify(v);
  const chips = entries
    .map(
      ([k, v]) =>
        `<span class="local ${changed(k, v) ? 'changed' : ''}"><b>${escape(k)}</b><code>${escape(clipped(v, 90))}</code></span>`
    )
    .join('');
  const location = frame.line ? 'L' + frame.line + (frame.column ? ':' + frame.column : '') :
    frame.done ? 'OUT' : frame.phase ? 'CALL' : 'IN';
  const sourceText = frame.line || frame.phase ? frame.message :
    frame.done ? clipped(vars.output, 170) : clipped(input, 170);
  return `<div class="stage-top"><span class="stage-label">LIVE STATE${frame.depth > 1 ? ' · CALL DEPTH ' + frame.depth : ''}</span>${options.length ? `<label class="watch-picker">Inspect <select id="watch-field" aria-label="Inspect variable or structure">${options.map((k) => `<option ${k === choice ? 'selected' : ''}>${escape(k)}</option>`).join('')}</select></label>` : ''}</div><div class="lc-diagram" aria-label="${escape(kind)}">${visual}</div><div class="trace-source"><span>${location}</span><code>${escape(sourceText)}</code></div><div class="watch-vars">${chips || '<span class="micro">INITIALIZING</span>'}</div><div class="stage-foot"><span class="legend"><i class="swatch"></i>Active pointer</span><span class="legend"><i class="swatch seen"></i>Changed variable</span><span class="event-count">Event ${frame.event.toLocaleString()} / ${frameCount.toLocaleString()}</span></div>`;
}
export function stepExplanation(frame, prev) {
  if (!frame.line) return frame.message;
  const changed = Object.entries(frame.vars).filter(
    ([k, v]) => JSON.stringify(prev?.vars?.[k]) !== JSON.stringify(v)
  );
  const code = frame.message;
  const action = frame.phase === 'after' ? 'Finish the highlighted statement' : /^return\b/.test(code)
    ? 'Return from this call'
    : /^if\b/.test(code)
      ? 'Check the branch condition'
      : /^while\b|^for\b/.test(code)
        ? 'Check the next iteration'
        : /\.push\(/.test(code)
          ? 'Append to the collection'
          : /\.pop\(/.test(code)
            ? 'Remove the last element'
            : /^(let|const)\b/.test(code)
              ? 'Initialize the local state'
              : 'Execute the highlighted statement';
  return (
    action +
    ' on line ' +
    frame.line +
    '.' +
    (changed.length
      ? ' Current values: ' +
        changed
          .slice(0, 3)
          .map(([k, v]) => k + ' = ' + clipped(v, 42))
          .join(', ') +
        '.'
      : '')
  );
}
