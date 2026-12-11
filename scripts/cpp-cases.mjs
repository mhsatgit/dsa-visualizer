import { catalogData } from '../catalog/data.js';
import { cppSolutions } from '../catalog/cpp.js';
import { legacyCppSolutions } from '../catalog/legacy-cpp.js';
import { problems } from '../engine.js';

const practiceMethods = {
  'two-sum': 'twoSum',
  'contains-duplicate': 'containsDuplicate',
  'buy-sell-stock': 'maxProfit',
  'maximum-subarray': 'maxSubArray',
  'product-except-self': 'productExceptSelf',
  'binary-search': 'search',
  palindrome: 'isPalindrome',
  'longest-substring': 'lengthOfLongestSubstring',
  'reverse-list': 'reverseList',
  'middle-node': 'middleNode',
  'reverse-double': 'reverseDoublyLinkedList',
  'valid-parentheses': 'isValid',
  'next-greater': 'nextGreater',
  'sliding-maximum': 'maxSlidingWindow',
  'build-heap': 'buildMinHeap',
  'kth-largest': 'findKthLargest',
  'level-order': 'levelOrder',
  'max-depth': 'maxDepth',
  inorder: 'inorderTraversal',
  'graph-bfs': 'bfs',
  'climb-stairs': 'climbStairs',
  'coin-change': 'coinChange',
  'merge-sort': 'sortArray',
  'sort-colors': 'sortColors',
  'graph-dfs': 'dfs',
  'water-container': 'maxArea'
};

const design = {
  303: { sumRange: 'int,int' },
  703: { add: 'int' },
  901: { next: 'int' },
  208: { insert: 'string', search: 'string', startsWith: 'string' },
  211: { addWord: 'string', search: 'string' },
  677: { insert: 'string,int', sum: 'string' }
};

export const cppProblems = [
  ...catalogData.map((p) => ({ ...p, source: cppSolutions[p.number], method: p.entry })),
  ...problems.map((p) => ({ ...p, source: legacyCppSolutions[p.id], method: practiceMethods[p.id] }))
];

function types(p, name) {
  const code = p.source.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g, '');
  const sig = new RegExp('^\\s*(?:[\\w:<>, *&]+\\s+|)' + name + '\\(([^()]*)\\)', 'm').exec(code);
  if (!sig) throw Error(p.id + ': could not find C++ signature for ' + name);
  let nesting = 0;
  const parts = [''];
  for (const char of sig[1]) {
    if (char === ',' && nesting === 0) parts.push('');
    else parts[parts.length - 1] += char;
    if (char === '<') nesting++;
    if (char === '>') nesting--;
  }
  return parts.filter((part) => part.trim()).map((part) => {
    const type = part.trim().replace(/\b[A-Za-z_]\w*\s*$/, '').replace(/^const\s+|&/g, '').trim();
    if (!type) throw Error(p.id + ': invalid C++ argument ' + part);
    return type;
  });
}

function literal(value, type) {
  if (value === null) return 'nullopt';
  if (Array.isArray(value)) {
    const element = type.match(/^vector\s*<(.+)>$/)?.[1];
    if (!element) throw Error('Unsupported C++ array type: ' + type);
    return '{' + value.map((item) => literal(item, element)).join(',') + '}';
  }
  if (typeof value === 'number') {
    if (type === 'uint32_t') return 'static_cast<uint32_t>(' + value + 'ULL)';
    if (type === 'double') return 'static_cast<double>(' + value + ')';
    return String(value);
  }
  if (typeof value === 'string' && type === 'char') return 'static_cast<char>(' + value.charCodeAt(0) + ')';
  return JSON.stringify(value);
}

function argsFor(p, input, paramTypes) {
  const keys = p.keys || Object.keys(input);
  const n = p.number;
  if (n === 160) return {
    declarations: [
      'auto a = vc::makeList<ListNode>(' + literal(input.listA, 'vector<int>') + ');',
      'auto b = vc::makeList<ListNode>(' + literal(input.intersectVal ? input.listB.slice(0, input.skipB) : input.listB, 'vector<int>') + ');',
      ...(input.intersectVal && input.skipB ? ['b.back()->next = a[' + input.skipA + '];'] : [])
    ],
    args: ['vc::head(a)', input.intersectVal && !input.skipB ? 'a[' + input.skipA + ']' : 'vc::head(b)']
  };
  if (n === 23) return {
    declarations: [
      'vector<vector<int>> lists = ' + literal(input.lists, 'vector<vector<int>>') + ';',
      'vector<ListNode*> heads;',
      'for (auto& list : lists) heads.push_back(vc::head(vc::makeList<ListNode>(list)));'
    ],
    args: ['heads']
  };
  const declarations = [], args = [];
  for (const [i, type] of paramTypes.entries()) {
    const name = 'arg' + i;
    const value = input[keys[i]];
    args.push(name);
    if (type === 'TreeNode*' || n === 116) {
      const node = type === 'TreeNode*' ? 'TreeNode' : 'Node';
      if (n === 235 && i > 0) declarations.push('auto ' + name + ' = vc::findValue(arg0, ' + value + ');');
      else declarations.push('auto ' + name + ' = vc::makeTree<' + node + '>(' + literal(value, 'vector<optional<int>>') + ');');
    } else if (type === 'ListNode*' || type === 'Node*') {
      const node = type.replace('*', '');
      const values = n === 138 ? value.map((pair) => pair[0]) : value;
      const seq = 'list' + i;
      declarations.push('auto ' + seq + ' = vc::makeList<' + node + '>(' + literal(values, 'vector<int>') + ');');
      if (n === 138) value.forEach(([, random], index) => {
        if (random !== null) declarations.push(seq + '[' + index + ']->random = ' + seq + '[' + random + '];');
      });
      if (node === 'Node' && p.id === 'reverse-double') {
        declarations.push('for (size_t i = 1; i < ' + seq + '.size(); ++i) ' + seq + '[i]->prev = ' + seq + '[i - 1];');
      }
      if (input.pos >= 0) declarations.push(seq + '.back()->next = ' + seq + '[' + input.pos + '];');
      declarations.push('auto ' + name + ' = vc::head(' + seq + ');');
    } else declarations.push(type + ' ' + name + ' = ' + literal(value, type) + ';');
  }
  return { declarations, args };
}

function designBody(p, input) {
  const ctorTypes = types(p, p.method);
  const parameters = input.arguments.map((values, i) => {
    const name = input.operations[i];
    const signature = i ? design[p.number][name].split(',') : ctorTypes;
    return values.map((value, j) => literal(value, signature[j]));
  });
  const watchOperation = (i) => 'vc::frame(0, 0, ' + JSON.stringify(input.operations[i]) +
    ', [&](vc::Snapshot& s) { s.add("operation", string(' + JSON.stringify(input.operations[i]) +
    ')); s.add("operationIndex", ' + i + '); });';
  const lines = [...parameters[0].map((value, j) => ctorTypes[j] + ' arg' + j + ' = ' + value + ';'),
    p.method + ' object' + (parameters[0].length ? '(' + parameters[0].map((_, j) => 'arg' + j).join(',') + ')' : '') + ';',
    'vector<string> output{"null"};'];
  for (let i = 1; i < input.operations.length; i++) {
    const name = input.operations[i];
    const call = 'object.' + name + '(' + parameters[i].join(',') + ')';
    lines.push(watchOperation(i));
    if (name === 'insert' || name === 'addWord') lines.push(call + ';', 'output.push_back("null");');
    else lines.push('output.push_back(vc::json(' + call + '));');
  }
  return [...lines, 'return vc::join(output);'].join('\n');
}

export function caseBody(p, input) {
  if (design[p.number]) return designBody(p, input);
  const { declarations, args } = argsFor(p, input, types(p, p.method));
  const call = 'Solution{}.' + p.method + '(' + args.join(',') + ')';
  let output = 'return vc::json(' + call + ');';
  const n = p.number;
  if (n === 99) output = call + '; return vc::treeOutput(arg0);';
  else if (p.id === 'sort-colors') output = call + '; return vc::json(arg0);';
  else if ([226, 450, 700].includes(n)) output = 'return vc::treeOutput(' + call + ');';
  else if (n === 116) output = 'return vc::nextOutput(' + call + ');';
  else if (n === 138) output = 'return vc::randomListOutput(' + call + ');';
  else if (n === 142) output = 'auto out = ' + call + '; return vc::json(out ? vc::id(out) : -1);';
  else if (n === 160 || n === 235) output = 'auto out = ' + call + '; return out ? vc::json(out->val) : "null";';
  else if (p.id === 'middle-node') output = 'auto out = ' + call + '; return out ? vc::json(out->val) : "null";';
  else if ([19, 21, 23, 24, 25, 92, 876].includes(n) || ['reverse-list', 'reverse-double'].includes(p.id))
    output = 'return vc::listOutput(' + call + ');';
  return [...declarations, output].join('\n');
}

