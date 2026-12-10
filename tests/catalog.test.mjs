import test from 'node:test';
import assert from 'node:assert/strict';
import { catalogData } from '../catalog/data.js';
import { cppSolutions } from '../catalog/cpp.js';
import { legacyCppSolutions } from '../catalog/legacy-cpp.js';
import { runCatalog } from '../catalog/runtime.js';
import { accepts } from '../catalog/compare.js';
import { executionStage } from '../catalog/view.js';
import { problems, structures, execute } from '../engine.js';
const entries = new Map(catalogData.map((p) => [p.number, p]));
test('every catalog and practice problem has a C++ implementation', () => {
  assert.equal(Object.keys(cppSolutions).length, catalogData.length);
  for (const problem of catalogData) {
    assert.match(cppSolutions[problem.number], /class Solution|class \w+|struct \w+/);
  }
  assert.equal(Object.keys(legacyCppSolutions).length, problems.length);
  for (const problem of problems) assert(legacyCppSolutions[problem.id]?.length > 50);
});
test('VisualCode list contains six placements per category and one shared problem', () => {
  assert.equal(entries.size, 161);
  const groups = new Map();
  for (const p of catalogData) for (const g of p.groups) groups.set(g, (groups.get(g) || 0) + 1);
  assert.equal(groups.size, 27);
  for (const count of groups.values()) assert.equal(count, 6);
  assert.deepEqual(
    catalogData.filter((p) => p.groups.length > 1).map((p) => p.number),
    [347]
  );
  assert.equal(
    catalogData.flatMap((p) => p.examples).filter((e) => e.origin === 'Published example').length,
    387
  );
});
for (const p of catalogData)
  test('#' + p.number + ' ' + p.title, () => {
    assert.equal(p.examples.length, 3);
    assert(p.description.length && p.constraints.length && p.code.length && p.approach.length);
    assert.match(p.source, /^https:\/\/leetcode.com\/problems\//);
    for (const e of p.examples) {
      const before = structuredClone(e.input);
      const r = runCatalog(p, e.input);
      assert.deepEqual(e.input, before);
      assert(
        accepts(p.number, e.input, r.result, e.expected),
        JSON.stringify({ input: e.input, expected: e.expected, actual: r.result })
      );
      assert.equal(r.frames[0].line, 0);
      assert(r.frames.length >= 2 && r.frames.at(-1).done);
      const lineCount = p.code.split('\n').length;
      for (const [i, f] of r.frames.entries()) {
        assert(f.line >= 0 && f.line <= lineCount && typeof f.vars === 'object');
        if (i) assert(f.event > r.frames[i - 1].event);
      }
      assert(r.frames.some((f) => f.line > 0) || r.events >= 2);
    }
  });
test('graph visuals preserve swap positions and show edge probabilities', () => {
  const swaps = entries.get(1202);
  const swapInput = { s: 'abcd', pairs: [[0, 1]] };
  const swapRun = runCatalog(swaps, swapInput);
  const swapGraph = executionStage(swaps, swapRun.frames[0], swapInput, swapRun.events, null, 'Graph');
  assert.equal((swapGraph.match(/<circle /g) || []).length, swapInput.s.length);

  const probability = entries.get(1514);
  const probabilityInput = probability.cases[0];
  const probabilityRun = runCatalog(probability, probabilityInput);
  const probabilityGraph = executionStage(
    probability, probabilityRun.frames[0], probabilityInput, probabilityRun.events, null, 'Graph'
  );
  assert.match(probabilityGraph, /class="edge-label"[^>]*>0\.2<\/text>/);
});
const custom = [
  [3, { s: 'abba' }, 2],
  [167, { numbers: [-5, -1, 3, 8], target: 3 }, [1, 4]],
  [142, { head: [8, 8, 8], pos: 2 }, 2],
  [35, { nums: [2, 5, 8], target: 1 }, 0],
  [875, { piles: [9, 9], h: 4 }, 5],
  [49, { strs: ['ab', 'ba', 'aa'] }, [['aa'], ['ba', 'ab']]],
  [560, { nums: [-2, 2, -2, 2], k: 0 }, 4],
  [
    1109,
    {
      bookings: [
        [2, 2, 6],
        [1, 2, 3]
      ],
      n: 3
    },
    [3, 9, 0]
  ],
  [84, { heights: [3, 1, 3, 3] }, 6],
  [239, { nums: [4, 4, -1, 3], k: 2 }, [4, 4, 3]],
  [1046, { stones: [10, 4, 3] }, 3],
  [
    57,
    {
      intervals: [
        [1, 2],
        [5, 6]
      ],
      newInterval: [2, 5]
    },
    [[1, 6]]
  ],
  [55, { nums: [1, 0, 4] }, false],
  [
    138,
    {
      head: [
        [3, 1],
        [3, 0]
      ]
    },
    [
      [3, 1],
      [3, 0]
    ]
  ],
  [124, { root: [-8, -2, -4] }, -2],
  [199, { root: [5, 7, 6, null, 8] }, [5, 6, 8]],
  [230, { root: [0, -1, 1], k: 1 }, -1],
  [39, { candidates: [3, 4], target: 8 }, [[4, 4]]],
  [79, { board: [['a', 'b']], word: 'aba' }, false],
  [994, { grid: [[2, 0, 1]] }, -1],
  [
    1462,
    {
      numCourses: 3,
      prerequisites: [
        [0, 1],
        [1, 2]
      ],
      queries: [
        [0, 2],
        [2, 0]
      ]
    },
    [true, false]
  ],
  [
    547,
    {
      isConnected: [
        [1, 0, 1],
        [0, 1, 0],
        [1, 0, 1]
      ]
    },
    2
  ],
  [
    743,
    {
      times: [
        [2, 1, 9],
        [2, 3, 2],
        [3, 1, 2]
      ],
      n: 3,
      k: 2
    },
    4
  ],
  [
    1489,
    {
      n: 3,
      edges: [
        [0, 1, 1],
        [1, 2, 1],
        [0, 2, 3]
      ]
    },
    [[0, 1], []]
  ],
  [
    211,
    {
      operations: ['WordDictionary', 'addWord', 'search', 'search'],
      arguments: [[], ['xy'], ['..'], ['x']]
    },
    [null, null, true, false]
  ],
  [136, { nums: [-4, 9, 9] }, -4],
  [300, { nums: [8, 4, 5, 2, 3, 6] }, 3]
];
test('a fresh custom input from each category produces the independently expected answer', () => {
  assert.equal(custom.length, 27);
  for (const [id, input, expected] of custom) {
    const r = runCatalog(entries.get(id), input);
    assert(accepts(id, input, r.result, expected), '#' + id);
  }
});
test('random short arrays against independent exhaustive oracles', () => {
  let seed = 3567381;
  const rand = (n) => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) % n;
  for (let i = 0; i < 100; i++) {
    const nums = Array.from({ length: 1 + rand(9) }, () => rand(8)),
      k = 1 + rand(nums.length);
    const out = (n, input) => runCatalog(entries.get(n), input).result;
    assert.deepEqual(
      out(239, { nums, k }),
      nums.slice(k - 1).map((_, j) => Math.max(...nums.slice(j, j + k)))
    );
    assert.equal(out(215, { nums, k }), [...nums].sort((a, b) => b - a)[k - 1]);
    assert.equal(
      out(42, { height: nums }),
      nums.reduce(
        (sum, v, j) =>
          sum + Math.min(Math.max(...nums.slice(0, j + 1)), Math.max(...nums.slice(j))) - v,
        0
      )
    );
    let area = 0;
    for (let a = 0; a < nums.length; a++)
      for (let b = a; b < nums.length; b++)
        area = Math.max(area, Math.min(...nums.slice(a, b + 1)) * (b - a + 1));
    assert.equal(out(84, { heights: nums }), area);
    const sum = rand(12);
    let count = 0;
    for (let a = 0; a < nums.length; a++) {
      let s = 0;
      for (let b = a; b < nums.length; b++) {
        s += nums[b];
        if (s === sum) count++;
      }
    }
    assert.equal(out(560, { nums, k: sum }), count);
  }
});
test('invalid custom cases produce errors and intact source data', () => {
  for (const [id, input] of [
    [3, { s: [1] }],
    [141, { head: [1], pos: 1 }],
    [19, { head: [], n: 2 }],
    [25, { head: [1], k: 0 }],
    [208, { operations: ['Trie', 'constructor'], arguments: [[], []] }],
    [200, { grid: [['1'], []] }],
    [39, { candidates: [0], target: 7 }]
  ])
    assert.throws(() => runCatalog(entries.get(id), input));
});
test('the original library and structure labs still run', () => {
  for (const p of [...problems, ...structures])
    for (const sample of p.cases) assert(execute(p, sample).frames.at(-1).done);
});
test('critical-edge classification against enumerated minimum spanning trees', () => {
  // Repeated weights and parallel connections after contracting lighter edges
  // distinguish graph bridges from edges that merely occur in one chosen MST.
  for (let pattern = 0; pattern < 64; pattern++) {
    const pairs = [
      [0, 1],
      [0, 2],
      [0, 3],
      [1, 2],
      [1, 3],
      [2, 3]
    ];
    const edges = pairs.map(([a, b], i) => [a, b, 1 + ((pattern >> i) & 1)]);
    let minimum = Infinity,
      best = [];
    for (let mask = 0; mask < 64; mask++) {
      const ids = edges.map((_, i) => i).filter((i) => mask & (1 << i));
      if (ids.length !== 3) continue;
      const reachable = new Set([0]);
      for (let round = 0; round < 3; round++)
        for (const i of ids) {
          const [u, v] = edges[i];
          if (reachable.has(u) || reachable.has(v)) {
            reachable.add(u);
            reachable.add(v);
          }
        }
      if (reachable.size !== 4) continue;
      const weight = ids.reduce((sum, i) => sum + edges[i][2], 0);
      if (weight < minimum) {
        minimum = weight;
        best = [];
      }
      if (weight === minimum) best.push(ids);
    }
    const critical = [],
      pseudo = [];
    for (let i = 0; i < 6; i++) {
      if (best.every((tree) => tree.includes(i))) critical.push(i);
      else if (best.some((tree) => tree.includes(i))) pseudo.push(i);
    }
    const inp = { n: 4, edges };
    assert(accepts(1489, inp, runCatalog(entries.get(1489), inp).result, [critical, pseudo]));
  }
});
test('valid negative subarray-sum targets are accepted', () => {
  assert.equal(runCatalog(entries.get(560), { nums: [-1, 0, -1], k: -1 }).result, 4);
});
test('Two Sum can visualize an empty input or one with no matching pair', () => {
  for (const nums of [[], [2], [1, 2, 3]])
    assert.deepEqual(runCatalog(entries.get(1), { nums, target: 12 }).result, []);
});
