import { algorithms } from './algorithms.js';

class ListNode {
  constructor(val = 0, next = null, random = null) {
    Object.assign(this, { val, next, random });
  }
}
class TreeNode {
  constructor(val = 0, left = null, right = null, next = null) {
    Object.assign(this, { val, left, right, next });
  }
}
class PriorityQueue {
  constructor(compare = (a, b) => a - b) {
    this.compare = compare;
    this.items = [];
  }
  size() {
    return this.items.length;
  }
  isEmpty() {
    return !this.size();
  }
  front() {
    return this.items[0];
  }
  toArray() {
    return [...this.items].sort(this.compare);
  }
  enqueue(value) {
    const a = this.items;
    let i = a.length;
    a.push(value);
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.compare(a[parent], value) <= 0) break;
      a[i] = a[parent];
      i = parent;
    }
    a[i] = value;
  }
  dequeue() {
    if (!this.items.length) return undefined;
    const a = this.items,
      first = a[0],
      last = a.pop();
    if (!a.length) return first;
    let i = 0;
    while (i * 2 + 1 < a.length) {
      let child = i * 2 + 1;
      if (child + 1 < a.length && this.compare(a[child + 1], a[child]) < 0) child++;
      if (this.compare(last, a[child]) <= 0) break;
      a[i] = a[child];
      i = child;
    }
    a[i] = last;
    return first;
  }
}
class MaxPriorityQueue extends PriorityQueue {
  constructor() {
    super((a, b) => b - a);
  }
}
class Deque {
  constructor() {
    this.data = new Map();
    this.first = 0;
    this.end = 0;
  }
  isEmpty() {
    return this.first === this.end;
  }
  front() {
    return this.data.get(this.first);
  }
  back() {
    return this.data.get(this.end - 1);
  }
  pushBack(v) {
    this.data.set(this.end++, v);
  }
  popFront() {
    if (!this.isEmpty()) this.data.delete(this.first++);
  }
  popBack() {
    if (!this.isEmpty()) this.data.delete(--this.end);
  }
}
const support = {
  ListNode,
  TreeNode,
  Node: TreeNode,
  _Node: ListNode,
  PriorityQueue,
  MinPriorityQueue: PriorityQueue,
  MaxPriorityQueue,
  Deque
};
const requireValue = (ok, msg) => {
  if (!ok) throw Error(msg);
};
const methods = {
  303: { sumRange: ['number', 'number'] },
  901: { next: ['number'] },
  703: { add: ['number'] },
  208: { insert: ['string'], search: ['string'], startsWith: ['string'] },
  211: { addWord: ['string'], search: ['string'] },
  677: { insert: ['string', 'number'], sum: ['string'] }
};
function shapeMatches(value, samples) {
  if (!samples.length) return true;
  if (Array.isArray(value)) {
    const arrays = samples.filter(Array.isArray);
    if (!arrays.length) return false;
    const children = arrays.flat();
    return value.every((x) => shapeMatches(x, children));
  }
  return samples.some(
    (v) => typeof v === typeof value && (v === null) === (value === null) && !Array.isArray(v)
  );
}
export function checkInput(p, input) {
  requireValue(
    input && typeof input === 'object' && !Array.isArray(input),
    'Use a JSON object with the fields shown in the examples.'
  );
  requireValue(
    p.keys.every((k) => Object.hasOwn(input, k)) && Object.keys(input).length === p.keys.length,
    'Required fields: ' + p.keys.join(', ') + '.'
  );
  let cells = 0;
  function limit(x, depth = 0) {
    if (++cells > 4500 || depth > 8)
      throw Error('Use a smaller input for step-by-step playback (up to 4,500 values).');
    if (Array.isArray(x)) {
      requireValue(x.length <= 512, 'Use at most 512 entries per array.');
      x.forEach((v) => limit(v, depth + 1));
      return;
    }
    requireValue(
      x === null || ['number', 'string', 'boolean'].includes(typeof x),
      'Use primitive values or arrays inside the input object.'
    );
    if (typeof x === 'number')
      requireValue(
        Number.isFinite(x) && Math.abs(x) <= Number.MAX_SAFE_INTEGER,
        'Use finite numbers within the exact integer range.'
      );
    if (typeof x === 'string')
      requireValue(x.length <= 1024, 'Use strings up to 1,024 characters.');
  }
  for (const k of p.keys) {
    limit(input[k]);
    if (!['arguments', 'operations'].includes(k))
      requireValue(
        shapeMatches(input[k], p.cases.map((c) => c[k]).concat(k === 'root' ? [[null]] : [])),
        'Check the type of “' + k + '” against the example.'
      );
  }
  if (methods[p.number]) {
    const { operations, arguments: args } = input;
    requireValue(
      Array.isArray(operations) &&
        Array.isArray(args) &&
        operations.length === args.length &&
        operations[0] === p.entry,
      'Start with ' + p.entry + ' and supply one argument list per operation.'
    );
    operations.forEach((name, i) => {
      const sig = i
        ? Object.hasOwn(methods[p.number], name) && methods[p.number][name]
        : p.number === 303
          ? ['array']
          : p.number === 703
            ? ['number', 'array']
            : [];
      requireValue(
        sig &&
          Array.isArray(args[i]) &&
          args[i].length === sig.length &&
          sig.every((t, j) =>
            t === 'array'
              ? Array.isArray(args[i][j]) && args[i][j].every(Number.isSafeInteger)
              : t === 'number'
                ? Number.isSafeInteger(args[i][j])
                : typeof args[i][j] === t
          ),
        'Invalid operation or arguments at position ' + i + '.'
      );
      if (name === 'sumRange')
        requireValue(
          args[i][0] >= 0 && args[i][1] >= args[i][0] && args[i][1] < args[0][0].length,
          'sumRange indices must identify a valid inclusive range.'
        );
    });
    if (p.number === 703) requireValue(args[0][0] >= 1, 'k must be positive.');
  }
  for (const k of ['n', 'm', 'length', 'numCourses', 'amount']) {
    if (k in input && !([190, 191].includes(p.number) && k === 'n'))
      requireValue(
        Number.isInteger(input[k]) && input[k] >= 0 && input[k] <= 2048,
        k + ' must be between 0 and 2,048 for playback.'
      );
  }
  if ([46, 47, 78, 90].includes(p.number))
    requireValue(
      input.nums.length <= (p.number < 50 ? 8 : 14),
      'Use a shorter array to keep the result set interactive.'
    );
  if ([51, 52].includes(p.number))
    requireValue(input.n >= 1 && input.n <= 10, 'Use 1–10 queens for interactive playback.');
  if ([39, 40, 322].includes(p.number))
    requireValue(
      (input.candidates || input.coins).every((v) => Number.isInteger(v) && v > 0),
      'Candidates and coin values must be positive integers.'
    );
  if (input.k !== undefined)
    requireValue(
      Number.isInteger(input.k) &&
        (p.number === 560 ||
          input.k >=
            ([523, 974, 25, 239, 1425, 1696, 215, 347, 692, 973, 230, 77, 410].includes(p.number)
              ? 1
              : 0)),
      'k is outside the supported range.'
    );
  if ([215, 239, 410].includes(p.number))
    requireValue(input.k <= input.nums.length, 'k must fit the input array.');
  if (p.number === 19)
    requireValue(
      input.n >= 1 && input.n <= input.head.length,
      'n must identify an existing list node.'
    );
  if (p.number === 92)
    requireValue(
      input.left >= 1 && input.right >= input.left && input.right <= input.head.length,
      'Use a valid 1-based inclusive list range.'
    );
  if ([141, 142].includes(p.number))
    requireValue(
      Number.isInteger(input.pos) && input.pos >= -1 && input.pos < input.head.length,
      'pos must be −1 or a valid node index.'
    );
  if ([33, 34, 35, 153, 162, 215, 704].includes(p.number) && p.number !== 34)
    requireValue(input.nums.length > 0, 'Use a nonempty array.');
  if (p.number === 17)
    requireValue(/^[2-9]{0,4}$/.test(input.digits), 'Use up to four digits from 2 through 9.');
  if (p.number === 70)
    requireValue(input.n >= 1 && input.n <= 45, 'Use 1–45 stairs, as specified by the problem.');
  if (p.number === 131)
    requireValue(input.s.length <= 16, 'Use up to 16 characters, as specified by the problem.');
  if (p.number === 49)
    requireValue(
      input.strs.every((s) => /^[a-z]*$/.test(s)),
      'Use lowercase English words.'
    );
  if (p.number === 209)
    requireValue(
      input.target > 0 && input.nums.every((v) => v > 0),
      'Use positive array values and a positive target.'
    );
  if (p.number === 1438) requireValue(input.limit >= 0, 'Use a nonnegative difference limit.');
  if (p.number === 230)
    requireValue(
      input.k <= input.root.filter((x) => x !== null).length,
      'k exceeds the number of tree nodes.'
    );
  for (const k of ['grid', 'matrix', 'board', 'image', 'isConnected']) {
    if (k in input)
      requireValue(
        input[k].length &&
          input[k][0]?.length &&
          input[k].every((row) => row.length === input[k][0].length),
        'Use a nonempty rectangular grid.'
      );
  }
}
function nodeTable() {
  const nodes = [],
    ids = new WeakMap();
  function id(node) {
    if (!node) return null;
    if (!ids.has(node)) {
      ids.set(node, nodes.length);
      nodes.push(node);
    }
    return ids.get(node);
  }
  function list(values) {
    const seq = values.map((v) => new ListNode(v));
    seq.forEach((n, i) => {
      id(n);
      n.next = seq[i + 1] || null;
    });
    return seq;
  }
  function tree(values) {
    if (values[0] == null) {
      requireValue(
        values.every((v) => v === null),
        'The root is missing.'
      );
      return null;
    }
    const root = new TreeNode(values[0]),
      q = [root];
    id(root);
    let k = 1;
    for (let i = 0; i < q.length && k < values.length; i++) {
      for (const side of ['left', 'right']) {
        const val = values[k++];
        if (val != null) {
          const n = new TreeNode(val);
          q[i][side] = n;
          id(n);
          q.push(n);
        }
      }
    }
    requireValue(
      values.slice(k).every((v) => v == null),
      'A tree node has no parent. Use compact level-order input.'
    );
    return root;
  }
  return { nodes, id, list, tree };
}
function prepare(p, input, table) {
  const args = p.keys.map((k) => input[k]),
    n = p.number;
  if ('root' in input) {
    const root = table.tree(input.root);
    args[0] = root;
    if (n === 235) {
      args[1] = table.nodes.find((v) => v.val === input.p);
      args[2] = table.nodes.find((v) => v.val === input.q);
      requireValue(args[1] && args[2], 'Both p and q must occur in the tree.');
    }
  }
  if ('head' in input) {
    const random = n === 138,
      seq = table.list(random ? input.head.map((pair) => pair[0]) : input.head);
    if (random)
      seq.forEach((v, i) => {
        const j = input.head[i][1];
        requireValue(
          input.head[i].length === 2 && (j === null || (Number.isInteger(j) && seq[j])),
          'Each node needs [value, valid random index or null].'
        );
        v.random = seq[j] || null;
      });
    if ('pos' in input && seq.length) seq.at(-1).next = seq[input.pos] || null;
    args[0] = seq[0] || null;
  }
  if (n === 21) return [input.list1, input.list2].map((l) => table.list(l)[0] || null);
  if (n === 23) return [input.lists.map((l) => table.list(l)[0] || null)];
  if (n === 160) {
    const { listA, listB, skipA, skipB, intersectVal } = input;
    const a = table.list(listA),
      b = table.list(intersectVal ? listB.slice(0, skipB) : listB);
    if (!intersectVal) return [a[0] || null, b[0] || null];
    requireValue(
      skipA >= 0 &&
        skipB >= 0 &&
        a[skipA]?.val === intersectVal &&
        JSON.stringify(listA.slice(skipA)) === JSON.stringify(listB.slice(skipB)),
      'The two lists must share the suffix starting at skipA and skipB.'
    );
    if (b.length) b.at(-1).next = a[skipA];
    return [a[0] || null, b[0] || a[skipA]];
  }
  return args;
}
function outputFor(p, value, args, table) {
  const n = p.number;
  if (n === 142) return value ? table.id(value) : -1;
  if (n === 160 || n === 235) return value?.val ?? null;
  if ([19, 21, 23, 24, 25, 92, 138, 876].includes(n)) {
    const nodes = [],
      seen = new Set();
    while (value) {
      if (seen.has(value)) throw Error('Unexpected cycle in output.');
      nodes.push(value);
      seen.add(value);
      value = value.next;
    }
    return n === 138
      ? nodes.map((v) => [v.val, v.random ? nodes.indexOf(v.random) : null])
      : nodes.map((v) => v.val);
  }
  if (n === 116) {
    const result = [];
    let first = value;
    while (first) {
      let node = first;
      const seen = new Set();
      while (node) {
        if (seen.has(node)) throw Error('Unexpected cycle in next pointers.');
        seen.add(node);
        result.push(node.val);
        node = node.next;
      }
      result.push('#');
      first = first.left;
    }
    return result;
  }
  if ([99, 226, 450, 700].includes(n)) {
    const q = [n === 99 ? args[0] : value],
      result = [];
    for (let i = 0; i < q.length; i++) {
      const v = q[i];
      result.push(v?.val ?? null);
      if (v) q.push(v.left, v.right);
    }
    while (result.length && result.at(-1) === null) result.pop();
    return result;
  }
  return value;
}
function snapshot(value, table, depth = 0, seen = new Set()) {
  if (value === null || ['string', 'boolean'].includes(typeof value)) return value;
  if (typeof value === 'number') return Number.isFinite(value) ? value : String(value);
  if (value === undefined) return 'undefined';
  if (typeof value === 'bigint') return String(value);
  if (typeof value === 'function') return undefined;
  if (value instanceof ListNode || value instanceof TreeNode)
    return { node: table.id(value), value: value.val };
  if (seen.has(value) || depth > 4) return '…';
  const next = new Set(seen).add(value);
  const snap = (v) => snapshot(v, table, depth + 1, next);
  if (value instanceof Map)
    return { map: [...value.entries()].slice(0, 32).map(([k, v]) => [snap(k), snap(v)]) };
  if (value instanceof Set) return { set: [...value].slice(0, 48).map(snap) };
  if (Array.isArray(value) || ArrayBuffer.isView(value)) {
    const a = Array.from(value.slice(0, 64), snap);
    if (value.length > 64) a.push('…');
    return a;
  }
  return Object.fromEntries(
    Object.entries(value)
      .slice(0, 10)
      .filter(([, v]) => typeof v !== 'function')
      .map(([k, v]) => [k, snap(v)])
  );
}
function trieState(values) {
  const roots = [values.instance?.root, values.instance?.t, values.root, values.trie];
  const root = roots.find((v) => v && (v instanceof Map || v.children || v.child));
  if (!root) return null;
  const queue = [[root, '∅', -1]],
    nodes = [],
    seen = new Set([root]);
  for (let i = 0; i < queue.length && i < 48; i++) {
    const [node, label, parent] = queue[i];
    nodes.push({
      label,
      parent,
      end: !!(node.isEnd || node.end || (node instanceof Map && node.has('$')))
    });
    const children = node instanceof Map ? node : node.children || node.child;
    const entries = children instanceof Map ? children.entries() : Object.entries(children || {});
    for (const [key, v] of entries) {
      if (queue.length >= 48) break;
      if (!v || typeof v !== 'object' || seen.has(v)) continue;
      seen.add(v);
      const letter = Array.isArray(children) ? String.fromCharCode(97 + Number(key)) : String(key);
      queue.push([v, letter, i]);
    }
  }
  return nodes;
}
export function runCatalog(problem, raw) {
  checkInput(problem, raw);
  const input = structuredClone(raw),
    table = nodeTable(),
    args = prepare(problem, input, table);
  const lines = problem.code.split('\n'),
    frames = [];
  let events = 0,
    stride = 1;
  function capture(line, locals, message, force = false) {
    if (++events > 650000)
      throw Error('This trace exceeds the interactive step budget. Try a smaller case.');
    if (!force && (events - 1) % stride) return;
    if (frames.length >= 220) {
      const keep = frames.filter((_, i) => i % 2 === 0);
      frames.length = 0;
      frames.push(...keep);
      stride *= 2;
    }
    const vars = {},
      live = {};
    for (const [name, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(locals()))) {
      try {
        const value = descriptor.get ? descriptor.get() : descriptor.value;
        live[name] = value;
        const copy = snapshot(value, table);
        if (copy !== undefined) vars[name] = copy;
      } catch {
        /* A lexical binding may still be initializing. */
      }
    }
    const nodes = table.nodes
      .slice(0, 96)
      .map((node) => ({
        value: node.val,
        next: table.id(node.next),
        ...(node instanceof TreeNode
          ? { left: table.id(node.left), right: table.id(node.right) }
          : { random: table.id(node.random) })
      }));
    const heap = Object.values(live).find((value) => value instanceof PriorityQueue)?.items;
    const deque = Object.values(live).find((value) => value instanceof Deque);
    const structures = {};
    if (heap) structures.Heap = snapshot(heap, table);
    if (deque) structures.Deque = snapshot([...deque.data.values()], table);
    const trie = problem.group === 'Trie' ? trieState(live) : null;
    frames.push({
      line,
      vars,
      nodes,
      trie,
      structures,
      event: events,
      message: message || lines[line - 1]?.trim() || 'Read the input.',
      values: [],
      active: -1
    });
  }
  capture(0, () => input, 'Read the input and initialize the solution.', true);
  const solve = algorithms[problem.number]((line, vars) => capture(line, vars), support);
  let result;
  if (methods[problem.number]) {
    const { operations, arguments: params } = input;
    const instance = new solve(...params[0]);
    result = [null];
    for (let i = 1; i < operations.length; i++) {
      const operation = operations[i];
      capture(
        0,
        () => ({ operation, arguments: params[i], output: result }),
        'Call ' + operation + ' with the next arguments.',
        true
      );
      result.push(instance[operation](...params[i]) ?? null);
    }
  } else result = outputFor(problem, solve(...args), args, table);
  requireValue(
    result !== undefined,
    'The solver did not return a result. Check the problem constraints.'
  );
  const json = JSON.stringify(result, (_, value) => {
    requireValue(
      typeof value !== 'number' || Number.isFinite(value),
      'The result is outside the numeric range. Check the problem constraints.'
    );
    return value;
  });
  requireValue(json?.length <= 300000, 'The result is too large for interactive playback.');
  capture(
    0,
    () => ({ output: result }),
    'Return ' + (json.length > 220 ? json.slice(0, 216) + '…' : json) + '.',
    true
  );
  frames.at(-1).done = true;
  return { frames, result, events };
}
export function judgeSupport(p) {
  if (typeof __VISUALCODE_HELPER_CODE__ !== 'undefined')
    return __VISUALCODE_HELPER_CODE__[p.number] || '';
  const helpers = [];
  if (/\b(?:MinPriorityQueue|MaxPriorityQueue|PriorityQueue)\b/.test(p.code)) {
    helpers.push(PriorityQueue.toString());
    if (p.code.includes('MinPriorityQueue'))
      helpers.push('const MinPriorityQueue = PriorityQueue;');
    if (p.code.includes('MaxPriorityQueue')) helpers.push(MaxPriorityQueue.toString());
  }
  if (p.code.includes('new Deque') && !p.code.includes('class Deque'))
    helpers.push(Deque.toString());
  if (/\bListNode\b/.test(p.code)) helpers.push(ListNode.toString());
  if (/\b_Node\b/.test(p.code)) helpers.push(ListNode.toString(), 'const _Node = ListNode;');
  if (/\bTreeNode\b/.test(p.code)) helpers.push(TreeNode.toString());
  return helpers.join('\n\n');
}
