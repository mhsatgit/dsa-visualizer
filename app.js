import { catalogData as problems } from './catalog/data.js';
import { cppSolutions } from './catalog/cpp.js';
import { legacyCppSolutions } from './catalog/legacy-cpp.js';
import { runCatalog, judgeSupport } from './catalog/runtime.js';
import { executionStage, stepExplanation } from './catalog/view.js';
import { accepts } from './catalog/compare.js';
import { cppResultMatches } from './catalog/cpp-results.js';
import { cppPlayback, loadCppProblem } from './catalog/cpp-runtime.js';
const execute = (entry, input) =>
  entry.number ? runCatalog(entry, input) : executeLegacy(entry, input);
const cppCode = (entry) => entry.number ? cppSolutions[entry.number] : legacyCppSolutions[entry.id];
const solutionCode = (entry) =>
  language === 'cpp' ? cppCode(entry) : entry.number ? entry.code : legacyCode(entry);
let watchField = '',
  archiveMode = false;
import {
  problems as archive,
  structures,
  execute as executeLegacy,
  solutionCode as legacyCode
} from './engine.js';
import { icon } from './icons.js';
import { drawArtwork } from './art.js';
const $ = (s) => document.querySelector(s);
const esc = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
  );
const all = [...problems, ...archive, ...structures];
const byId = new Map(all.map((p) => [p.id, p]));
function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}
function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
const themeButton = $('#theme-toggle');
function setTheme(theme) {
  const dark = theme === 'dark';
  document.documentElement.dataset.theme = theme;
  themeButton.setAttribute('aria-pressed', String(dark));
  themeButton.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
  themeButton.innerHTML = icon(dark ? 'sun' : 'moon');
  $('meta[name="theme-color"]').content = dark ? '#101c17' : '#10372e';
}
setTheme(document.documentElement.dataset.theme || 'light');
themeButton.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(theme);
  try {
    localStorage.setItem('visualcode-theme', theme);
  } catch {}
});
const savedKey = 'visualcode-saved',
  casesKey = 'visualcode-cases';
const stored = read(savedKey, null) ?? read('career-saved', []),
  saved = new Set(Array.isArray(stored) ? stored : []);
let custom = read(casesKey, null) ?? read('career-cases', {});
if (!custom || typeof custom !== 'object' || Array.isArray(custom)) custom = {};
let mode = 'problems',
  p = problems[0],
  tab = 'visual',
  language = 'javascript',
  caseId = 0,
  step = 0,
  run,
  runRequest,
  runError,
  speed = 1,
  timer = null,
  query = '',
  topic = 'All topics',
  difficulty = 'All levels',
  toastTimer;
const cases = () => [...p.cases, ...(Array.isArray(custom[p.id]) ? custom[p.id] : [])];
const caseName = (i) =>
  i < p.cases.length
    ? (p.examples?.[i]?.origin === 'VisualCode practice' ? 'Practice ' : 'Example ') + (i + 1)
    : 'Custom ' + (i - p.cases.length + 1);
const catalog = () =>
  mode === 'structures'
    ? structures
    : mode === 'saved'
      ? all.filter((x) => saved.has(x.id))
      : archiveMode
        ? archive
        : problems;
const visible = () =>
  catalog().filter(
    (x) =>
      (topic === 'All topics' || (x.groups || [x.group]).includes(topic)) &&
      (difficulty === 'All levels' || difficulty === x.level) &&
      (/^#\d+$/.test(query.trim())
        ? x.number === Number(query.trim().slice(1))
        : (
            x.title +
            ' #' +
            (x.number || '') +
            ' ' +
            (x.groups || [x.group]).join(' ') +
            ' ' +
            x.method
          )
            .toLowerCase()
            .includes(query.trim().toLowerCase()))
  );
const pad = (n) => String(n).padStart(2, '0');
function toast(text) {
  $('#toast').textContent = text;
  $('#toast').classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('#toast').classList.remove('show'), 2000);
}
function stop() {
  clearInterval(timer);
  timer = null;
}
function updateRoute() {
  const url = '#' + (mode === 'problems' && archiveMode ? 'archive' : mode) + (p ? '/' + p.id : '');
  if (location.hash !== url) history.replaceState(null, '', url);
}
function select(item, index = 0, result) {
  stop();
  p = item;
  if (structures.includes(p)) language = 'javascript';
  watchField = '';
  caseId = index;
  step = 0;
  loadRun(result);
  updateRoute();
}
function loadRun(result) {
  const request = {};
  runRequest = request;
  runError = '';
  run = undefined;
  if (language === 'javascript') {
    run = result ?? execute(p, cases()[caseId]);
    return;
  }
  if (caseId >= p.cases.length) return;
  const entry = p, index = caseId;
  loadCppProblem(entry.id).then((traces) => {
    if (runRequest !== request) return;
    if (!traces?.[index]) throw Error('This built-in case has no C++ trace.');
    run = cppPlayback(traces[index], entry.cases[index], cppCode(entry));
    drawTraceState();
  }).catch((error) => {
    if (runRequest !== request) return;
    runError = error.message;
    drawTraceState();
  });
}
function drawTraceState() {
  // The trace is shown when the user returns to Visualizer or Solution.
  if (tab === 'cases') return;
  const focused = document.activeElement?.id;
  detail();
  if (focused === 'language' || focused === 'example') document.getElementById(focused)?.focus({ preventScroll: true });
}
function switchLanguage(next) {
  if (!p || next === language) return;
  stop();
  language = next;
  step = 0;
  watchField = '';
  loadRun();
  detail();
}
function switchMode(next, id) {
  stop();
  mode = next === 'archive' ? 'problems' : next;
  archiveMode =
    next === 'archive' || (next === 'problems' && archive.some((entry) => entry.id === id));
  query = '';
  topic = 'All topics';
  difficulty = 'All levels';
  $('#search').value = '';
  tab = 'visual';
  const entries = catalog();
  p = entries.find((x) => x.id === id) || entries[0];
  if (p) select(p);
  else updateRoute();
  openLibrary(false);
  draw();
}
function drawLibrary() {
  const entries = catalog(),
    matches = visible();
  const filtered = [...new Set(matches.flatMap((x) => x.groups || [x.group]))]
    .filter((g) => topic === 'All topics' || g === topic)
    .flatMap((group) =>
      matches.filter((x) => (x.groups || [x.group]).includes(group)).map((x) => ({ x, group }))
    );
  $('#library-title').textContent =
    mode === 'structures'
      ? 'Structure library'
      : mode === 'saved'
        ? 'Saved library'
        : 'Problem library';
  $('#lib-count').textContent = entries.length;
  $('#search').placeholder = mode === 'structures' ? 'Search structures…' : 'Search problems…';
  $('#list-count').textContent =
    matches.length + ' ' + (mode === 'structures' ? 'structures' : 'problems');
  $('#filter').innerHTML =
    icon('filter') +
    ' Filters' +
    (topic !== 'All topics' || difficulty !== 'All levels' ? ' •' : '');
  $('#collection').hidden = mode !== 'problems';
  $('#collection').value = archiveMode ? 'archive' : 'problems';
  let previous = null;
  $('#list').innerHTML =
    filtered
      .map(({ x, group }) => {
        const header =
          previous !== group
            ? `<div class="group-title">${icon(/list|graph|tree/i.test(x.group) ? 'graph' : /stack|heap/i.test(x.group) ? 'layers' : 'grid')}${esc(group.toUpperCase())}</div>`
            : '';
        previous = group;
        return (
          header +
          `<button class="problem-row ${x === p ? 'active' : ''}" data-prob="${x.id}" aria-current="${x === p ? 'true' : 'false'}"><span class="prob-id">${x.number ? '#' + x.number : pad((structures.includes(x) ? structures : archive).indexOf(x) + 1)}</span><span>${esc(x.title)}</span><span class="level ${x.level.toLowerCase()}">${x.level}</span></button>`
        );
      })
      .join('') ||
    '<div class="empty">' +
      (mode === 'saved' && !entries.length
        ? 'Bookmark a problem or structure to find it here.'
        : 'No matching entries. Try a different search or filter.') +
      '</div>';
  document.querySelectorAll('[data-nav]').forEach((b) => {
    b.classList.toggle('active', b.dataset.nav === mode);
    b.setAttribute('aria-current', b.dataset.nav === mode ? 'page' : 'false');
  });
}
const tabInfo = {
  visual: ['graph', 'Visualizer'],
  solution: ['code', 'Solution'],
  cases: ['test', 'Test cases']
};
function highlight(source) {
  const tokens = source.split(
    /(`[^`]*`|'[^'\n]*'|"[^"\n]*"|\b(?:function|const|let|for|of|if|else|while|return|new|break|null|true|false|class|public|private|int|long|bool|void|string|vector|auto|using|namespace|include|struct|unordered_map|unordered_set)\b|\b\d+\b)/g
  );
  return tokens
    .map((t, i) =>
      i % 2
        ? '<span class="tok-' +
          (/^[`'"]/.test(t) ? 'str' : /^\d/.test(t) ? 'num' : 'key') +
          '">' +
          esc(t) +
          '</span>'
        : esc(t)
    )
    .join('');
}
function sourceRows(source) {
  return source.split('\n').map((line, i) =>
    `<span class="source-row" data-line="${i + 1}"><i aria-hidden="true">${i + 1}</i>${highlight(line)}</span>`
  ).join('');
}
function languageChoice() {
  if (structures.includes(p)) return '<span class="chip">JavaScript</span>';
  return `<label class="language-choice">Language <select id="language" aria-label="Playback language"><option value="javascript" ${language === 'javascript' ? 'selected' : ''}>JavaScript</option><option value="cpp" ${language === 'cpp' ? 'selected' : ''}>C++</option></select></label>`;
}
function cppNotes(entry) {
  if (entry.number === 239 || entry.id === 'sliding-maximum') {
    return [
      'Push each value and its index onto a max heap. Remove expired entries from the top, then read the maximum for the current window.',
      'O(n log n)', 'O(n)', 'Max heap'
    ];
  }
  if (entry.number === 733) {
    return [
      'Recolor the starting cell and recursively visit its four neighbors. A recolored cell no longer matches the original color.',
      'O(m × n)', 'O(m × n)', 'Depth-first search'
    ];
  }
}
function detail() {
  const host = $('#detail');
  if (!p) {
    host.innerHTML =
      '<div class="tab-content empty">Choose a problem in the studio and use its bookmark to save it here.</div>';
    return;
  }
  host.innerHTML = `<div class="problem-head"><div class="panel-top"><span class="eyebrow">${structures.includes(p) ? 'STRUCTURE' : 'PROBLEM'} ${p.number ? '#' + p.number : String((structures.includes(p) ? structures : archive).indexOf(p) + 1).padStart(3, '0')}</span><div class="card-actions"><button id="bookmark" class="icon-btn ${saved.has(p.id) ? 'saved-icon' : ''}" title="${saved.has(p.id) ? 'Remove bookmark' : 'Save to library'}" aria-label="${saved.has(p.id) ? 'Remove bookmark' : 'Save to library'}" aria-pressed="${saved.has(p.id)}">${icon('save')}</button></div></div><h2>${esc(p.title)}</h2><div class="meta"><span class="chip difficulty ${p.level.toLowerCase()}">${p.level}</span><span class="chip">${esc(language === 'cpp' ? cppNotes(p)?.[3] || 'C++' : p.method)}</span></div><p class="description">${esc(p.number ? p.description.split('\n')[0] : p.description)}</p>${p.number ? `<details class="statement"><summary>Problem details &amp; constraints</summary><div class="statement-body"><p>${esc(p.description)}</p><h4>Constraints</h4><p>${esc(p.constraints)}</p><a href="${esc(p.source)}" target="_blank" rel="noreferrer">Open LeetCode #${p.number} ↗</a> · <a href="${esc(p.reference)}" target="_blank" rel="noreferrer">Doocs reference ↗</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a></div></details>` : ''}</div><div class="tabs" role="tablist" aria-label="Problem details">${Object.entries(
    tabInfo
  )
    .map(
      ([id, [ico, label]]) =>
        `<button data-tab="${id}" role="tab" aria-selected="${id === tab}" class="${id === tab ? 'active' : ''}">${icon(ico)}${label}</button>`
    )
    .join('')}</div><div class="tab-content flash" role="tabpanel" id="panel"></div>`;
  const pan = $('#panel');
  if (tab === 'cases') {
    pan.innerHTML = casesTab();
    return;
  }
  if (tab === 'solution') {
    const code = solutionCode(p);
    const notes = language === 'cpp' ? cppNotes(p) : [p.approach, p.time, p.space];
    pan.innerHTML = `<div class="solution"><div class="split"><h3 class="content-title">Implementation</h3><div class="trace-selectors">${languageChoice()}<button id="copy" class="outline">${icon('copy')} Copy</button></div></div>${notes ? `<p>${esc(notes[0])}</p>${notes[1] ? `<div class="complex"><span class="chip">Time ${esc(notes[1])}</span><span class="chip">Space ${esc(notes[2])}</span></div>` : ''}` : ''}<pre class="code playback-code"><code>${p.number || language === 'cpp' ? sourceRows(code) : highlight(code)}</code></pre>${language === 'javascript' && p.number && judgeSupport(p) ? `<details class="io"><summary>Runtime helpers</summary><pre class="code">${highlight(judgeSupport(p))}</pre></details>` : ''}</div>`;
  }
  pan.insertAdjacentHTML('beforeend', `<div class="trace-head"><h3>${icon('activity')} Execution trace</h3><div class="trace-selectors">${tab === 'visual' ? languageChoice() : ''}<label class="case-choice">${icon('test')}<select id="example" aria-label="Trace test case">${cases().map((_, i) => `<option value="${i}" ${i === caseId ? 'selected' : ''}>${caseName(i)}</option>`).join('')}<option value="new">+ Custom input</option></select></label></div></div>`);
  if (!run) {
    if (caseId >= p.cases.length) {
      pan.insertAdjacentHTML('beforeend', '<p>Custom inputs use JavaScript playback.</p><button class="outline" id="use-javascript">Run with JavaScript</button>');
    } else if (runError) {
      pan.insertAdjacentHTML('beforeend', `<p class="error" role="alert">${esc(runError)}</p><button class="outline" id="retry-cpp">Retry C++ trace</button>`);
    } else {
      pan.insertAdjacentHTML('beforeend', '<p role="status">Loading C++ trace…</p>');
    }
    return;
  }
  const showCode = language === 'cpp' && tab === 'visual';
  pan.insertAdjacentHTML(
    'beforeend',
    `<div class="${showCode ? 'playback-layout' : ''}">${showCode ? `<pre class="code playback-code" aria-label="C++ source"><code>${sourceRows(cppCode(p))}</code></pre>` : ''}<div class="stage" id="stage"></div></div><div class="controls"><button class="primary" id="play"></button><button class="icon-btn" id="prev" title="Previous step" aria-label="Previous step">${icon('prev')}</button><button class="icon-btn" id="next" title="Next step" aria-label="Next step">${icon('next')}</button><button class="icon-btn" id="reset" title="Restart trace" aria-label="Restart trace">${icon('reset')}</button><label class="speed"><select id="speed" aria-label="Playback speed">${[0.5, 1, 1.5, 2, 3].map((n) => `<option value="${n}" ${n === speed ? 'selected' : ''}>${n}×</option>`).join('')}</select></label><span class="step-number" id="step-count"></span></div><input id="scrub" class="scrubber" type="range" min="0" max="${run.frames.length - 1}" value="${step}" aria-label="Trace position"><div class="explain" aria-live="polite">${icon('bulb')}<div><strong id="step-title"></strong><span id="step-msg"></span></div></div>`
  );
  pan.insertAdjacentHTML(
    'beforeend',
    `<details class="io"><summary>Input &amp; output</summary><div class="io-body"><b>Input</b> &nbsp;${esc(JSON.stringify(cases()[caseId]))}<br><b>Output</b> &nbsp;${esc(JSON.stringify(run.result))}</div></details>`
  );
  if (p.number || language === 'cpp') {
    const example = p.examples?.[caseId];
    if (example) {
      const pass = accepts(p.number, cases()[caseId], run.result, example.expected);
      $('#panel .io:last-child')?.insertAdjacentHTML(
        'beforeend',
        `<div class="case-verdict ${pass ? '' : 'error'}">${pass ? 'Matches reference output' : 'Output differs from reference'} · ${esc(example.origin)}</div>`
      );
    }
    if (run.events > run.frames.length)
      $('#panel .controls').insertAdjacentHTML(
        'afterend',
        `<small class="sampling">${run.frames.length} snapshots across ${run.events.toLocaleString()} trace events.</small>`
      );
  }
  paintFrame();
}
function network(frame) {
  const { values, active } = frame,
    len = values.length;
  if (!len) return '<span class="micro">EMPTY STRUCTURE</span>';
  let pos = [],
    edges = frame.edges || [],
    w = 400,
    h = 170;
  let directed = p.view === 'graph' || frame.doubleTrace || p.view === 'double';
  if (p.view === 'graph') {
    w = Math.max(264, len * 18);
    h = Math.max(162, len * 8);
    const radius = Math.min(w, h) / 2 - 24;
    pos = values.map((_, i) => [
      w / 2 + Math.cos((i * 2 * Math.PI) / len - Math.PI / 2) * radius,
      h / 2 + Math.sin((i * 2 * Math.PI) / len - Math.PI / 2) * radius
    ]);
  } else if (p.view === 'double') {
    w = Math.max(220, len * 66);
    h = 90;
    pos = values.map((_, i) => [((i + 0.5) * w) / len, h / 2]);
  } else {
    if (p.view === 'heap')
      edges = values
        .slice(1)
        .map((_, i) => [Math.floor(i / 2), i + 1, (i + 1) % 2 ? 'left' : 'right']);
    const child = new Map();
    for (const [a, b, side] of edges) {
      if (!child.has(a)) child.set(a, {});
      child.get(a)[side] = b;
    }
    let slot = 0,
      depth = 0;
    function layout(node, level) {
      const pair = child.get(node) || {};
      if (pair.left !== undefined) layout(pair.left, level + 1);
      pos[node] = [slot++, level];
      depth = Math.max(depth, level);
      if (pair.right !== undefined) layout(pair.right, level + 1);
    }
    layout(0, 0);
    w = Math.max(240, len * 35 + 24);
    h = Math.max(85, depth * 45 + 46);
    pos = pos.map(([x, y]) => [((x + 0.5) * w) / slot, 23 + y * 45]);
  }
  const links = edges
    .map(([a, b, type]) => {
      let [x, y] = pos[a],
        [xx, yy] = pos[b];
      if (a === b)
        return `<path d="M${x - 5} ${y - 14} c-25 -32 35 -32 12 0" fill="none" stroke="#73987a" marker-end="url(#arr)"/>`;
      const dx = xx - x,
        dy = yy - y,
        dist = Math.hypot(dx, dy) || 1,
        off = directed ? 4 : 0;
      x += (dx / dist) * 16 - (dy / dist) * off;
      y += (dy / dist) * 16 + (dx / dist) * off;
      xx -= (dx / dist) * 17 + (dy / dist) * off;
      yy -= (dy / dist) * 17 - (dx / dist) * off;
      return `<line x1="${x}" y1="${y}" x2="${xx}" y2="${yy}" ${directed ? 'marker-end="url(#arr)"' : ''} ${type === 'prev' ? 'stroke-dasharray="3 2"' : ''}/>`;
    })
    .join('');
  return `<svg class="tree" style="min-width:${Math.min(w, 2200)}px;height:${h}px" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(p.view)} diagram: ${esc(values.join(', '))}"><defs><marker id="arr" viewBox="0 0 6 6" markerWidth="4" markerHeight="4" refX="5" refY="3" orient="auto"><path d="m0 0 6 3-6 3" fill="#72967b"/></marker></defs>${links}${pos.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="16" class="${i === active ? 'on' : frame.visited?.includes(i) ? 'past' : ''}"/><text x="${x}" y="${y}" class="${i === active ? 'inverted' : ''}">${esc(values[i])}</text>`).join('')}</svg>`;
}
function paintFrame() {
  if (!$('#stage')) return;
  const f = run.frames[step],
    input = cases()[caseId];
  const cpp = language === 'cpp';
  if (p.number || cpp) {
    const stage = $('#stage'),
      scroll = stage.querySelector('.lc-diagram')?.scrollLeft || 0;
    const problem = cpp ? { ...p, keys: p.keys || Object.keys(input) } : p;
    stage.innerHTML = executionStage(problem, f, input, run.events, run.frames[step - 1], watchField);
    stage.querySelector('.lc-diagram').scrollLeft = scroll;
    const activeNode = stage.querySelector('.current,.current-cell');
    if (activeNode) {
      const area = stage.querySelector('.lc-diagram'),
        a = area.getBoundingClientRect(),
        b = activeNode.getBoundingClientRect();
      if (b.right > a.right || b.left < a.left) area.scrollLeft += b.left - a.left - a.width / 2;
    }
    const old = $('.source-row.active');
    if (old) old.classList.remove('active');
    const line = $('.source-row[data-line="' + f.line + '"]');
    if (line) {
      line.classList.add('active');
      const pre = line.closest('pre');
      pre.scrollTop += line.getBoundingClientRect().top - pre.getBoundingClientRect().top -
        (pre.clientHeight - line.offsetHeight) / 2;
    }
  } else {
    const isNet = ['heap', 'graph', 'tree'].includes(p.view) || (p.view === 'double' && f.edges);
    const viewName = {
      array: 'Array',
      stack: 'Stack',
      list: 'Linked list',
      double: 'Doubly linked list',
      heap: 'Min heap',
      tree: 'Binary tree',
      graph: 'Graph',
      queue: 'Queue'
    }[p.view];
    const bars = ['merge-sort', 'sort-colors', 'water-container', 'buy-sell-stock'].includes(p.id);
    const magnitude = Math.max(
      1,
      ...f.values.filter((v) => typeof v === 'number').map((v) => Math.abs(v))
    );
    const entries = f.values
      .map((v, i) => {
        const c =
          i === f.active
            ? 'current'
            : f.match?.includes(i)
              ? 'match'
              : f.visited?.includes(i)
                ? 'seen'
                : '';
        const pointer =
          i === f.active
            ? '↑ ' + (f.pointer || (['queue', 'list', 'double'].includes(p.view) ? 'node' : 'i'))
            : '';
        const arrow =
          ['queue', 'list', 'double'].includes(p.view) && i < f.values.length - 1
            ? `<span class="link-arrow">${f.breaks?.includes(i) ? '∥' : p.view === 'double' ? '⇄' : '→'}</span>`
            : '';
        return `<span class="node-wrap"><span class="idx">${i}</span><span class="node ${c}" ${bars ? 'style="height:' + (30 + (70 * Math.abs(v)) / magnitude) + 'px"' : ''}>${esc(v === ' ' ? '␣' : v)}</span><span class="pointer">${esc(pointer)}</span></span>${arrow}`;
      })
      .join('');
    const stat = f.done
      ? f.state
      : f.map
        ? `hash map = { ${f.map.map(([k, v]) => k + ' → ' + v).join(', ')} }`
        : f.state || 'Working state';
    const param =
      'target' in input
        ? 'target = ' + input.target
        : 'k' in input
          ? 'k = ' + input.k
          : 'start' in input
            ? 'start = ' + input.start
            : 'n' in input
              ? 'n = ' + input.n
              : 'amount' in input
                ? 'amount = ' + input.amount
                : 'size = ' + f.values.length;
    const st = $('#stage'),
      oldScroll = st.querySelector('.diagram')?.scrollLeft || 0;
    st.innerHTML = `<div class="stage-top"><span class="stage-label">${viewName.toUpperCase()} STATE</span><span class="target">${esc(param)}</span></div><div class="diagram ${bars ? 'bars' : ''} ${p.view === 'stack' ? 'stack' : ''}">${isNet ? network(f) : entries || '<span class="micro">EMPTY ' + viewName.toUpperCase() + '</span>'}</div><div class="state-line">${icon('terminal')}<span>${esc(stat)}</span></div><div class="stage-foot"><span class="legend"><i class="swatch"></i>Current</span><span class="legend"><i class="swatch seen"></i>Visited</span><span class="legend"><i class="swatch plain"></i>Unvisited</span></div>`;
    const area = st.querySelector('.diagram');
    area.scrollLeft = oldScroll;
    const selected = area.querySelector('.current,.on');
    if (selected) {
      const a = area.getBoundingClientRect(),
        b = selected.getBoundingClientRect();
      if (b.right > a.right || b.left < a.left)
        area.scrollLeft += b.left - a.left - a.width / 2 + b.width / 2;
      if (p.view === 'stack' && b.top < a.top) area.scrollTop += b.top - a.top;
    }
  }
  $('#step-count').textContent = 'Step ' + (step + 1) + ' / ' + run.frames.length;
  $('#step-title').textContent = f.done
    ? 'Output'
    : step === 0
      ? 'Starting state'
      : 'Step ' + (step + 1);
  $('#step-msg').textContent = p.number || cpp ? stepExplanation(f, run.frames[step - 1]) : f.message;
  $('#prev').disabled = step === 0;
  $('#next').disabled = f.done;
  $('#scrub').value = step;
  $('#scrub').style.setProperty('--progress', ((100 * step) / (run.frames.length - 1) || 0) + '%');
  $('#play').innerHTML =
    icon(timer ? 'pause' : f.done ? 'reset' : 'play') +
    (timer ? 'Pause' : f.done ? 'Replay' : 'Play');
}
function play() {
  if (timer) {
    stop();
    paintFrame();
    return;
  }
  if (step >= run.frames.length - 1) step = 0;
  timer = setInterval(() => {
    step++;
    if (step >= run.frames.length - 1) stop();
    paintFrame();
  }, 1050 / speed);
  paintFrame();
}
function casesTab() {
  return `<div class="cases"><h3 class="content-title">Test cases</h3>${cases()
    .map(
      (v, i) =>
        `<article class="case-card"><div class="split"><strong>${caseName(i)}</strong><button class="outline" data-case="${i}">${icon('play')} Visualize</button></div>${p.examples?.[i] ? `<small class="case-origin">${esc(p.examples[i].origin)}</small>` : ''}<code>Input &nbsp;${esc(JSON.stringify(v))}</code><code>${p.examples?.[i] ? 'Expected' : 'Output'} &nbsp;${esc(JSON.stringify(p.examples?.[i] ? p.examples[i].expected : execute(p, v).result))}</code>${p.examples?.[i]?.explanation ? `<details class="case-explanation"><summary>Example explanation</summary>${esc(p.examples[i].explanation)}</details>` : ''}</article>`
    )
    .join(
      ''
    )}<form class="custom-form" id="custom-form"><label for="custom-input">Custom test case</label><p>Enter JSON using the same fields as the examples.${p.number ? ' Keep within the problem constraints and use smaller inputs for interactive playback.' : ''}</p><textarea id="custom-input" spellcheck="false" required>${esc(JSON.stringify(cases()[caseId], null, 2))}</textarea><p class="error" id="error" role="alert"></p><button class="primary" type="submit">${icon('play')} Run custom case</button></form></div>`;
}
function draw() {
  drawLibrary();
  detail();
}
function applyFilter() {
  topic = $('#topic-filter').value;
  difficulty = $('#diff-filter').value;
  drawLibrary();
}
$('#search').addEventListener('input', (e) => {
  query = e.target.value;
  drawLibrary();
});
function openLibrary(open) {
  $('.library').classList.toggle('expanded', open);
  $('#browse').textContent = open ? 'Close' : 'Browse';
  $('#browse').setAttribute('aria-expanded', String(open));
}
$('#browse').onclick = () => openLibrary(!$('.library').classList.contains('expanded'));
$('#global-search').onclick = () => {
  openLibrary(true);
  $('#search').focus();
  $('#search').select();
};
document.addEventListener('keydown', (e) => {
  if (
    e.key === '/' &&
    !['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName) &&
    !$('#filters').open
  ) {
    e.preventDefault();
    $('#global-search').click();
  }
});
$('#filter').onclick = () => {
  $('#topic-filter').innerHTML = [
    'All topics',
    ...new Set(catalog().flatMap((x) => x.groups || [x.group]))
  ]
    .map((t) => `<option>${esc(t)}</option>`)
    .join('');
  $('#topic-filter').value = topic;
  $('#diff-filter').value = difficulty;
  $('#diff-filter').parentElement.hidden = mode === 'structures';
  $('#filters').showModal();
};
$('#filters form').addEventListener('submit', (e) => {
  if (!e.submitter.classList.contains('icon-btn')) applyFilter();
});
$('#clear-filter').onclick = () => {
  $('#topic-filter').value = 'All topics';
  $('#diff-filter').value = 'All levels';
  applyFilter();
  $('#filters').close();
};
document.addEventListener('click', async (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.nav) {
    switchMode(b.dataset.nav);
    return;
  }
  if (b.dataset.prob) {
    tab = 'visual';
    select(byId.get(b.dataset.prob));
    draw();
    if (innerWidth <= 680) {
      openLibrary(false);
      $('#detail').scrollIntoView({ block: 'start' });
    }
    return;
  }
  if (b.dataset.tab) {
    stop();
    tab = b.dataset.tab;
    detail();
    $('#detail [aria-selected="true"]').focus({ preventScroll: true });
    return;
  }
  if ('case' in b.dataset) {
    select(p, Number(b.dataset.case));
    tab = 'visual';
    detail();
    return;
  }
  switch (b.id) {
    case 'bookmark': {
      const id = p.id;
      if (saved.has(id)) saved.delete(id);
      else saved.add(id);
      const ok = write(savedKey, [...saved]);
      toast(
        ok
          ? saved.has(id)
            ? 'Saved to your library'
            : 'Bookmark removed'
          : 'Updated for this session'
      );
      if (mode === 'saved' && !saved.has(id)) switchMode('saved');
      else draw();
      break;
    }
    case 'play':
      play();
      break;
    case 'use-javascript':
      switchLanguage('javascript');
      break;
    case 'retry-cpp':
      loadRun();
      detail();
      break;
    case 'prev':
    case 'next':
    case 'reset':
      stop();
      step =
        b.id === 'reset'
          ? 0
          : Math.max(0, Math.min(run.frames.length - 1, step + (b.id === 'prev' ? -1 : 1)));
      paintFrame();
      break;
    case 'copy':
      try {
        await navigator.clipboard.writeText(
          [language === 'javascript' && p.number ? judgeSupport(p) : '', solutionCode(p)].filter(Boolean).join('\n\n')
        );
        toast('Code copied');
      } catch {
        const range = document.createRange();
        range.selectNodeContents($('.code'));
        const sel = getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        toast('Code selected for copying');
      }
      break;
  }
});
document.addEventListener('change', (e) => {
  if (e.target.id === 'language') {
    switchLanguage(e.target.value);
    $('#language')?.focus({ preventScroll: true });
    return;
  }
  if (e.target.id === 'watch-field') {
    watchField = e.target.value;
    paintFrame();
    return;
  }
  if (e.target.id === 'collection') {
    switchMode(e.target.value);
    return;
  }
  if (e.target.id === 'example') {
    if (e.target.value === 'new') {
      stop();
      tab = 'cases';
      detail();
      $('#custom-input').focus();
    } else {
      select(p, Number(e.target.value));
      detail();
    }
  }
  if (e.target.id === 'speed') {
    speed = Number(e.target.value);
    if (timer) {
      stop();
      play();
    }
  }
});
document.addEventListener('input', (e) => {
  if (e.target.id === 'scrub') {
    stop();
    step = Number(e.target.value);
    paintFrame();
  }
});
document.addEventListener('submit', (e) => {
  if (e.target.id !== 'custom-form') return;
  e.preventDefault();
  try {
    let input;
    try {
      input = JSON.parse($('#custom-input').value);
    } catch {
      throw new Error('Enter valid JSON. Use double quotes around field names and strings.');
    }
    const result = execute(p, input);
    language = 'javascript';
    if (!Array.isArray(custom[p.id])) custom[p.id] = [];
    custom[p.id].push(input);
    const ok = write(casesKey, custom);
    select(p, cases().length - 1, result);
    tab = 'visual';
    detail();
    $('#play').focus({ preventScroll: true });
    $('#panel').scrollIntoView({ block: 'nearest' });
    toast(ok ? 'Custom trace ready' : 'Custom trace ready for this session');
  } catch (err) {
    $('#error').textContent = err.message;
  }
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && timer) {
    stop();
    paintFrame();
  }
});
function route() {
  const [m, id] = location.hash.slice(1).split('/');
  switchMode(['structures', 'saved', 'archive'].includes(m) ? m : 'problems', id);
}
window.addEventListener('hashchange', route);
document.querySelectorAll('[data-icon]').forEach((el) => (el.outerHTML = icon(el.dataset.icon)));
drawArtwork($('#hero-canvas'));
route();

// Verify in small batches so the library stays available while checks run.
let checking = false;
function verifyExamples() {
  if (checking) return;
  if (language === 'cpp') {
    verifyCppExamples();
    return;
  }
  checking = true;
  const button = $('#verify'),
    label = button.querySelector('span');
  button.disabled = true;
  let index = 0,
    passed = 0;
  const failures = [];
  const total = problems.reduce((count, entry) => count + entry.examples.length, 0);
  function batch() {
    const until = performance.now() + 12;
    do {
      const entry = problems[index++];
      for (const [i, example] of entry.examples.entries()) {
        try {
          const output = runCatalog(entry, example.input).result;
          if (!accepts(entry.number, example.input, output, example.expected))
            throw Error('Output mismatch');
          passed++;
        } catch (err) {
          failures.push('#' + entry.number + ' case ' + (i + 1) + ': ' + err.message);
        }
      }
    } while (index < problems.length && performance.now() < until);
    if (index < problems.length) {
      label.textContent = 'Checking ' + (passed + failures.length) + ' / ' + total;
      setTimeout(batch, 20);
      return;
    }
    checking = false;
    button.disabled = false;
    label.textContent = failures.length
      ? failures.length + ' failed checks'
      : passed + ' JS cases verified';
    button.title = failures.length
      ? failures.join('\n')
      : 'All built-in catalog cases matched their JavaScript outputs. Click to check the selected language.';
    button.classList.toggle('has-errors', Boolean(failures.length));
  }
  setTimeout(batch, 40);
}
async function verifyCppExamples() {
  checking = true;
  const button = $('#verify'), label = button.querySelector('span');
  button.disabled = true;
  const entries = [...problems, ...archive];
  const total = entries.reduce((count, entry) => count + entry.cases.length, 0);
  const failures = [];
  let checked = 0;
  for (const entry of entries) {
    try {
      const traces = await loadCppProblem(entry.id);
      for (const [index, input] of entry.cases.entries()) {
        const trace = traces?.[index];
        const pass = trace?.frames?.some((frame) => frame.line > 0) &&
          (entry.number
            ? accepts(entry.number, input, trace.result, entry.examples[index].expected)
            : cppResultMatches(entry.id, input, trace.result, index));
        if (!pass) failures.push(entry.title + ' case ' + (index + 1));
      }
    } catch (error) {
      failures.push(entry.title + ' (' + error.message + ')');
    }
    checked += entry.cases.length;
    label.textContent = 'Checking C++ ' + checked + ' / ' + total;
  }
  checking = false;
  button.disabled = false;
  label.textContent = failures.length ? failures.length + ' failed C++ checks' : total + ' C++ cases verified';
  button.title = failures.length ? failures.join('\n') : 'All built-in C++ traces matched their expected outputs.';
  button.classList.toggle('has-errors', Boolean(failures.length));
}
$('#verify').onclick = verifyExamples;
verifyExamples();
