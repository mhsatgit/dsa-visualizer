// The displayed solution and the visual trace run the same algorithm.
// Lines invoking mark capture snapshots and are omitted from the solution view.
function twoSum({ nums, target }, mark) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    mark(nums, i, `Look for ${need}, the complement of ${nums[i]}.`, {
      map: [...seen],
      pointer: 'i',
      visited: [...seen.values()]
    });
    if (seen.has(need)) {
      mark(nums, i, `The map contains ${need} at index ${seen.get(need)}. Return both indices.`, {
        map: [...seen],
        match: [seen.get(need), i]
      });
      return [seen.get(need), i];
    }
    seen.set(nums[i], i);
    mark(nums, i, `Store ${nums[i]} → ${i} for later lookups.`, {
      map: [...seen],
      visited: [...seen.values()]
    });
  }
  return [];
}
function maxProfit({ prices }, mark) {
  let minimum = Infinity;
  let best = 0;
  for (let day = 0; day < prices.length; day++) {
    minimum = Math.min(minimum, prices[day]);
    best = Math.max(best, prices[day] - minimum);
    mark(prices, day, `Compare today's price with the lowest price so far (${minimum}).`, {
      state: `best profit = ${best}`,
      pointer: 'day'
    });
  }
  return best;
}
function maxSubarray({ nums }, mark) {
  let sum = nums[0],
    best = sum;
  mark(nums, 0, 'Start the running sum with the first value.', { state: `best = ${best}` });
  for (let i = 1; i < nums.length; i++) {
    sum = Math.max(nums[i], sum + nums[i]);
    best = Math.max(best, sum);
    mark(nums, i, 'Extend the previous subarray or start a new one here.', {
      state: `running sum = ${sum}   ·   best = ${best}`
    });
  }
  return best;
}
function containsDuplicate({ nums }, mark) {
  const seen = new Set();
  for (let i = 0; i < nums.length; i++) {
    mark(nums, i, `Check whether ${nums[i]} has appeared before.`, {
      state: `seen = {${[...seen].join(', ')}}`
    });
    if (seen.has(nums[i])) return true;
    seen.add(nums[i]);
  }
  return false;
}
function binarySearch({ nums, target }, mark) {
  let left = 0,
    right = nums.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    mark(nums, mid, `Compare ${nums[mid]} with target ${target}.`, {
      pointer: 'mid',
      state: `left = ${left}   ·   right = ${right}`
    });
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}
function productExceptSelf({ nums }, mark) {
  const result = Array(nums.length).fill(1);
  let prefix = 1,
    suffix = 1;
  for (let i = 0; i < nums.length; i++) {
    result[i] = prefix;
    prefix *= nums[i];
    mark(nums, i, 'Store the product to the left of this index.', {
      state: `result = [${result}]`
    });
  }
  for (let i = nums.length - 1; i >= 0; i--) {
    result[i] *= suffix;
    suffix *= nums[i];
    mark(nums, i, 'Multiply by the product to the right.', { state: `result = [${result}]` });
  }
  return result;
}
function palindrome({ text }, mark) {
  const valid = /[a-z0-9]/i;
  let left = 0,
    right = text.length - 1;
  while (left < right) {
    mark(text.split(''), left, 'Skip punctuation and compare the outer characters.', {
      match: [right],
      state: `left = ${left}   ·   right = ${right}`,
      pointer: 'left'
    });
    if (!valid.test(text[left])) left++;
    else if (!valid.test(text[right])) right--;
    else if (text[left++].toLowerCase() !== text[right--].toLowerCase()) return false;
  }
  return true;
}
function longestSubstring({ text }, mark) {
  const last = new Map();
  let left = 0,
    best = 0;
  for (let right = 0; right < text.length; right++) {
    if (last.has(text[right])) left = Math.max(left, last.get(text[right]) + 1);
    last.set(text[right], right);
    best = Math.max(best, right - left + 1);
    mark(text.split(''), right, 'Slide the left boundary past any repeated character.', {
      visited: Array.from({ length: right - left + 1 }, (_, i) => left + i),
      state: `window = "${text.slice(left, right + 1)}"   ·   best = ${best}`,
      pointer: 'right'
    });
  }
  return best;
}
function validParentheses({ text }, mark) {
  const stack = [];
  const open = { ')': '(', ']': '[', '}': '{' };
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if ('([{'.includes(ch)) stack.push(ch);
    else if (stack.pop() !== open[ch]) {
      mark(stack, stack.length - 1, `Closing ${ch} has no matching opener.`, {
        state: `input[${i}] = ${ch}`,
        pointer: 'top'
      });
      return false;
    }
    mark(
      stack,
      stack.length - 1,
      `Read ${ch} and ${'([{'.includes(ch) ? 'push the opener' : 'pop the matching opener'}.`,
      { state: `input[${i}] = ${ch}`, pointer: 'top' }
    );
  }
  return stack.length === 0;
}
function nextGreater({ nums }, mark) {
  const result = Array(nums.length).fill(-1);
  const stack = [];
  for (let i = 0; i < nums.length; i++) {
    while (stack.length && nums[stack.at(-1)] < nums[i]) {
      result[stack.pop()] = nums[i];
      mark(nums, i, `Resolve a waiting index with ${nums[i]}.`, { state: `result = [${result}]` });
    }
    stack.push(i);
    mark(nums, i, 'Keep this index on the decreasing stack.', { state: `stack = [${stack}]` });
  }
  return result;
}
function reverseList({ head }, mark) {
  let prev = null,
    curr = head;
  while (curr) {
    const next = curr.next;
    curr.next = prev;
    mark([], -1, `Redirect the next pointer of ${curr.val} to ${prev?.val ?? 'null'}.`, {
      nodes: [curr, next],
      focus: curr,
      state: `prev = ${prev?.val ?? 'null'}   ·   next = ${next?.val ?? 'null'}`
    });
    prev = curr;
    curr = next;
  }
  return prev;
}
function middleNode({ head }, mark) {
  let slow = head,
    fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    mark([], -1, 'Move the slow pointer once and the fast pointer twice.', {
      nodes: [head],
      focus: slow,
      state: `slow = ${slow.val}   ·   fast = ${fast?.val ?? 'null'}`
    });
  }
  return slow?.val ?? null;
}
function reverseDouble({ head }, mark) {
  let current = head,
    last = null;
  while (current) {
    const next = current.next;
    current.next = current.prev;
    current.prev = next;
    mark([], -1, `Swap the two links on node ${current.val}.`, {
      doubleTrace: true,
      focus: current,
      state: `prev = ${current.prev?.val ?? 'null'}   ·   next = ${current.next?.val ?? 'null'}`
    });
    last = current;
    current = next;
  }
  return last;
}
function slidingMaximum({ nums, k }, mark) {
  const deque = [],
    result = [];
  let front = 0;
  for (let i = 0; i < nums.length; i++) {
    if (front < deque.length && deque[front] <= i - k) front++;
    while (front < deque.length && nums[deque.at(-1)] <= nums[i]) deque.pop();
    deque.push(i);
    if (i >= k - 1) result.push(nums[deque[front]]);
    mark(nums, i, 'Discard expired or smaller candidates. The front holds the window maximum.', {
      state: `deque = [${deque.slice(front).map((j) => nums[j])}]   ·   output = [${result}]`
    });
    if (front > k) {
      deque.splice(0, front);
      front = 0;
    }
  }
  return result;
}
function siftDown(heap, root, mark) {
  while (2 * root + 1 < heap.length) {
    let child = 2 * root + 1;
    if (child + 1 < heap.length && heap[child + 1] < heap[child]) child++;
    if (heap[root] <= heap[child]) break;
    [heap[root], heap[child]] = [heap[child], heap[root]];
    mark(heap, child, 'Swap with the smaller child to restore the min-heap order.', {
      pointer: 'child'
    });
    root = child;
  }
}
function buildHeap({ nums }, mark) {
  const heap = nums.slice();
  for (let root = Math.floor(heap.length / 2) - 1; root >= 0; root--) {
    mark(heap, root, 'Sift this internal node down into its correct position.', {
      pointer: 'root'
    });
    siftDown(heap, root, mark);
  }
  return heap;
}
function kthLargest({ nums, k }, mark) {
  const heap = nums.slice(0, k);
  for (let i = Math.floor(k / 2) - 1; i >= 0; i--) siftDown(heap, i, mark);
  mark(heap, 0, 'The heap contains the first k candidates.', { state: `k = ${k}` });
  for (let i = k; i < nums.length; i++) {
    mark(heap, 0, `Compare incoming value ${nums[i]} with the minimum candidate.`, {
      state: `input index = ${i}`
    });
    if (nums[i] > heap[0]) {
      heap[0] = nums[i];
      siftDown(heap, 0, mark);
    }
  }
  return heap[0];
}
function levelOrder({ root }, mark) {
  if (!root) return [];
  let level = [root];
  const result = [];
  while (level.length) {
    const next = [],
      values = [];
    for (const node of level) {
      values.push(node.val);
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
      mark([], node.id, `Visit ${node.val} and enqueue its children.`, {
        state: `level = [${values}]   ·   next = [${next.map((n) => n.val)}]`
      });
    }
    result.push(values);
    level = next;
  }
  return result;
}
function maxDepth({ root }, mark) {
  function depth(node) {
    if (!node) return 0;
    mark([], node.id, `Visit the subtree rooted at ${node.val}.`);
    const height = 1 + Math.max(depth(node.left), depth(node.right));
    mark([], node.id, `Return height ${height} from node ${node.val}.`, {
      state: `height = ${height}`
    });
    return height;
  }
  return depth(root);
}
function inorder({ root }, mark) {
  const values = [],
    stack = [];
  let node = root;
  while (stack.length || node) {
    while (node) {
      stack.push(node);
      mark([], node.id, 'Push the node and descend to its left child.', {
        state: `stack = [${stack.map((n) => n.val)}]`
      });
      node = node.left;
    }
    node = stack.pop();
    values.push(node.val);
    mark([], node.id, `Visit ${node.val} before its right subtree.`, {
      state: `output = [${values}]`
    });
    node = node.right;
  }
  return values;
}
function bfs({ graph, start }, mark) {
  const queue = [start],
    seen = new Set([start]);
  for (let front = 0; front < queue.length; front++) {
    const node = queue[front];
    for (const neighbor of graph[node]) {
      if (!seen.has(neighbor)) {
        seen.add(neighbor);
        queue.push(neighbor);
      }
    }
    mark([], node, `Visit vertex ${node} and enqueue each unseen neighbor.`, {
      visited: [...seen],
      state: `queue = [${queue.slice(front + 1)}]   ·   visited = [${queue.slice(0, front + 1)}]`
    });
  }
  return queue;
}
function climbStairs({ n }, mark) {
  let previous = 1,
    current = 1;
  for (let step = 2; step <= n; step++) {
    [previous, current] = [current, previous + current];
    mark(
      [previous, current],
      1,
      `Ways to reach step ${step} equal the sum of the previous two counts.`,
      { state: `step = ${step}   ·   ways = ${current}`, pointer: 'ways' }
    );
  }
  return current;
}
function minCoins({ coins, amount }, mark) {
  const dp = Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let sum = 1; sum <= amount; sum++) {
    for (const coin of coins) {
      if (coin <= sum) dp[sum] = Math.min(dp[sum], dp[sum - coin] + 1);
    }
    mark(
      dp.map((v) => (v === Infinity ? '∞' : v)),
      sum,
      `Try each final coin for amount ${sum}.`,
      { state: `coins = [${coins}]` }
    );
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}
function mergeSort({ nums }, mark) {
  let source = nums.slice(),
    destination = Array(nums.length);
  for (let width = 1; width < nums.length; width *= 2) {
    for (let start = 0; start < nums.length; start += 2 * width) {
      const mid = Math.min(start + width, nums.length);
      const end = Math.min(mid + width, nums.length);
      let left = start,
        right = mid;
      for (let write = start; write < end; write++) {
        const fromLeft = left < mid && (right >= end || source[left] <= source[right]);
        const read = fromLeft ? left++ : right++;
        destination[write] = source[read];
        mark(source, read, `Write ${destination[write]} at output index ${write}.`, {
          state: `merged run = [${destination.slice(start, write + 1)}]`,
          pointer: 'read'
        });
      }
    }
    [source, destination] = [destination, source];
    mark(source, -1, `Finish merging runs of width ${width}.`, {
      state: `next width = ${width * 2}`
    });
  }
  return source;
}
function sortColors({ nums }, mark) {
  let low = 0,
    mid = 0,
    high = nums.length - 1;
  while (mid <= high) {
    mark(nums, mid, `Classify ${nums[mid]} in the remaining region.`, {
      pointer: 'mid',
      state: `low = ${low}   ·   high = ${high}`
    });
    if (nums[mid] === 0) {
      [nums[low], nums[mid]] = [nums[mid], nums[low]];
      low++;
      mid++;
    } else if (nums[mid] === 2) {
      [nums[mid], nums[high]] = [nums[high], nums[mid]];
      high--;
    } else mid++;
    mark(nums, mid <= high ? mid : -1, 'Update the boundaries of the three partitions.', {
      state: `low = ${low}   ·   mid = ${mid}   ·   high = ${high}`
    });
  }
  return nums;
}
function graphDfs({ graph, start }, mark) {
  const seen = new Set(),
    order = [];
  function visit(node) {
    seen.add(node);
    order.push(node);
    mark([], node, `Visit vertex ${node} before its descendants.`, {
      visited: [...seen],
      state: `order = [${order}]`
    });
    for (const child of graph[node]) {
      if (!seen.has(child)) visit(child);
    }
    mark([], node, `Backtrack from vertex ${node}.`, {
      visited: [...seen],
      state: `order = [${order}]`
    });
  }
  visit(start);
  return order;
}
function waterContainer({ heights }, mark) {
  let left = 0,
    right = heights.length - 1,
    best = 0;
  while (left < right) {
    const area = (right - left) * Math.min(heights[left], heights[right]);
    best = Math.max(area, best);
    mark(
      heights,
      left,
      'Measure the container between both boundaries. Move the shorter boundary inward.',
      {
        match: [right],
        pointer: 'left',
        state: `right = ${right}   ·   area = ${area}   ·   best = ${best}`
      }
    );
    if (heights[left] <= heights[right]) left++;
    else right--;
  }
  return best;
}

const item = (
  id,
  title,
  group,
  level,
  method,
  description,
  approach,
  time,
  space,
  fn,
  cases,
  view = 'array',
  opts = {}
) => ({
  id,
  title,
  group,
  level,
  method,
  description,
  approach,
  time,
  space,
  fn,
  cases,
  view,
  ...opts
});
export const problems = [
  item(
    'two-sum',
    'Two Sum',
    'Arrays & hashing',
    'Easy',
    'Hash map',
    'Find the indices of two numbers in an array that add up to the target.',
    'Scan once. For each value, look up its complement in a map of earlier values. Store the current index after checking, so a number cannot match itself.',
    'O(n)',
    'O(n)',
    twoSum,
    [
      { nums: [2, 7, 11, 15], target: 9 },
      { nums: [3, 2, 4], target: 6 },
      { nums: [3, 3], target: 6 }
    ]
  ),
  item(
    'contains-duplicate',
    'Contains Duplicate',
    'Arrays & hashing',
    'Easy',
    'Hash set',
    'Determine whether any value occurs at least twice.',
    'Record each value in a set. A second visit to the same value proves a duplicate exists.',
    'O(n)',
    'O(n)',
    containsDuplicate,
    [{ nums: [1, 2, 3, 1] }, { nums: [1, 2, 3, 4] }]
  ),
  item(
    'buy-sell-stock',
    'Best Time to Buy and Sell Stock',
    'Arrays & hashing',
    'Easy',
    'One pass',
    'Find the best profit from one purchase and one later sale.',
    'Keep the minimum price seen so far and the best profit available at each selling price.',
    'O(n)',
    'O(1)',
    maxProfit,
    [{ prices: [7, 1, 5, 3, 6, 4] }, { prices: [7, 6, 4, 3, 1] }]
  ),
  item(
    'maximum-subarray',
    'Maximum Subarray',
    'Arrays & hashing',
    'Medium',
    'Dynamic programming',
    'Find the maximum sum of a nonempty contiguous subarray.',
    'At each index, choose between extending the running sum and starting a new subarray. Track the largest sum encountered.',
    'O(n)',
    'O(1)',
    maxSubarray,
    [{ nums: [-2, 1, -3, 4, -1, 2, 1, -5, 4] }, { nums: [-4, -2, -7] }]
  ),
  item(
    'product-except-self',
    'Product of Array Except Self',
    'Arrays & hashing',
    'Medium',
    'Prefix products',
    'Return the product of every other element at each index.',
    'Write all left products in one pass, then multiply by right products in reverse order. Auxiliary space excludes the returned array.',
    'O(n)',
    'O(1)',
    productExceptSelf,
    [{ nums: [1, 2, 3, 4] }, { nums: [0, 3, 2, 0] }]
  ),
  item(
    'binary-search',
    'Binary Search',
    'Search',
    'Easy',
    'Binary search',
    'Find a target index in a sorted array, returning −1 when absent.',
    'Compare the middle value with the target and discard the half that cannot contain it.',
    'O(log n)',
    'O(1)',
    binarySearch,
    [
      { nums: [-1, 0, 3, 5, 9, 12], target: 9 },
      { nums: [2, 4, 8], target: 5 }
    ]
  ),
  item(
    'palindrome',
    'Valid Palindrome',
    'Strings',
    'Easy',
    'Two pointers',
    'Check whether a string reads the same in both directions, ignoring case and non-alphanumeric characters.',
    'Move inward from both ends. Skip punctuation, compare lowercase letters and digits, and stop at the first mismatch.',
    'O(n)',
    'O(1)',
    palindrome,
    [{ text: 'Race car' }, { text: 'Hello' }]
  ),
  item(
    'longest-substring',
    'Longest Unique Substring',
    'Strings',
    'Medium',
    'Sliding window',
    'Find the length of the longest substring without repeating characters.',
    'Store the most recent index of each character and move the left edge beyond any duplicate inside the current window.',
    'O(n)',
    'O(min(n, alphabet))',
    longestSubstring,
    [{ text: 'abcabcbb' }, { text: 'pwwkew' }]
  ),
  item(
    'reverse-list',
    'Reverse Linked List',
    'Linked lists',
    'Easy',
    'Pointer reversal',
    'Reverse a singly linked list and return its new head.',
    'Save the next node before flipping each forward link. Advance the previous and current pointers until the list ends.',
    'O(n)',
    'O(1)',
    reverseList,
    [{ values: [1, 2, 3, 4] }, { values: [9] }],
    'list',
    { returnsList: true }
  ),
  item(
    'middle-node',
    'Middle of the Linked List',
    'Linked lists',
    'Easy',
    'Fast & slow pointers',
    'Return the middle value. For even lengths, return the second middle value.',
    'Advance one pointer twice as fast as the other. When the faster one reaches the end, the slower one is at the middle.',
    'O(n)',
    'O(1)',
    middleNode,
    [{ values: [1, 2, 3, 4, 5] }, { values: [2, 4, 6, 8] }],
    'list'
  ),
  item(
    'reverse-double',
    'Reverse Doubly Linked List',
    'Linked lists',
    'Easy',
    'Bidirectional links',
    'Reverse a doubly linked list while maintaining both links on every node.',
    'Swap each node’s previous and next pointers, then continue along the original forward link. The final node becomes the head.',
    'O(n)',
    'O(1)',
    reverseDouble,
    [{ values: [4, 8, 12, 16] }, { values: [2, 3] }],
    'double',
    { returnsList: true }
  ),
  item(
    'valid-parentheses',
    'Valid Parentheses',
    'Stacks & queues',
    'Easy',
    'Stack',
    'Check that brackets close in the correct order.',
    'Push opening brackets. Each closing bracket must pop its matching opener. At the end the stack must be empty.',
    'O(n)',
    'O(n)',
    validParentheses,
    [{ text: '([]){}' }, { text: '([)]' }],
    'stack'
  ),
  item(
    'next-greater',
    'Next Greater Element',
    'Stacks & queues',
    'Medium',
    'Monotonic stack',
    'Find the first larger value to the right of each element, or −1.',
    'Maintain indices whose answers are unknown. A larger value resolves all smaller elements at the top of the stack.',
    'O(n)',
    'O(n)',
    nextGreater,
    [{ nums: [2, 1, 2, 4, 3] }, { nums: [5, 4, 3] }]
  ),
  item(
    'sliding-maximum',
    'Sliding Window Maximum',
    'Stacks & queues',
    'Hard',
    'Monotonic deque',
    'Find the largest element in every window of size k.',
    'Keep candidate indices in decreasing value order. Remove expired indices at the front and dominated candidates at the back. Periodic compaction keeps storage proportional to the window.',
    'O(n)',
    'O(k)',
    slidingMaximum,
    [
      { nums: [1, 3, -1, -3, 5, 3, 6, 7], k: 3 },
      { nums: [4, 2, 9], k: 1 }
    ]
  ),
  item(
    'build-heap',
    'Build a Min Heap',
    'Heaps',
    'Medium',
    'Bottom-up heapify',
    'Rearrange an array into a min heap.',
    'Sift internal nodes down from the last parent to the root. The work across all levels is linear. Space excludes the returned copy.',
    'O(n)',
    'O(1)',
    buildHeap,
    [{ nums: [9, 4, 7, 1, 3, 6] }, { nums: [5, 4, 3, 2, 1] }],
    'heap',
    { helper: siftDown }
  ),
  item(
    'kth-largest',
    'Kth Largest Element',
    'Heaps',
    'Medium',
    'Bounded min heap',
    'Find the kth largest value in an array, counting duplicates.',
    'Build a min heap of k candidates. Replace its root whenever a larger value arrives. The final root is the kth largest.',
    'O(k + (n−k) log(k+1))',
    'O(k)',
    kthLargest,
    [
      { nums: [3, 2, 1, 5, 6, 4], k: 2 },
      { nums: [5, 5, 4], k: 2 }
    ],
    'heap',
    { helper: siftDown }
  ),
  item(
    'level-order',
    'Binary Tree Level Order',
    'Trees',
    'Medium',
    'Breadth-first search',
    'Return tree values grouped by depth, from left to right.',
    'Visit one level at a time. Collect its values and form the next level from the children in left-to-right order.',
    'O(n)',
    'O(width)',
    levelOrder,
    [{ tree: [3, 9, 20, null, null, 15, 7] }, { tree: [1, 2, 3, 4] }],
    'tree'
  ),
  item(
    'max-depth',
    'Maximum Depth of Binary Tree',
    'Trees',
    'Easy',
    'Depth-first search',
    'Count the nodes on the longest root-to-leaf path.',
    'An empty subtree has height zero. Each node adds one to the greater height of its two children.',
    'O(n)',
    'O(height)',
    maxDepth,
    [{ tree: [3, 9, 20, null, null, 15, 7] }, { tree: [] }],
    'tree'
  ),
  item(
    'inorder',
    'Binary Tree Inorder Traversal',
    'Trees',
    'Easy',
    'Explicit stack',
    'Visit each left subtree, then its root, then its right subtree.',
    'Store the path down the left side in a stack. Pop a node to visit it, then explore its right subtree.',
    'O(n)',
    'O(height)',
    inorder,
    [{ tree: [1, null, 2, 3] }, { tree: [4, 2, 6, 1, 3, 5, 7] }],
    'tree'
  ),
  item(
    'graph-bfs',
    'Graph Breadth-First Search',
    'Graphs',
    'Easy',
    'Queue',
    'Visit every vertex reachable from a start vertex in breadth-first order.',
    'Enqueue the starting vertex, mark neighbors when first discovered, and visit in queue order. The graph is an adjacency list indexed from zero.',
    'O(V + E)',
    'O(V)',
    bfs,
    [
      { graph: [[1, 2], [3], [3], []], start: 0 },
      { graph: [[1], [0], []], start: 2 }
    ],
    'graph'
  ),
  item(
    'climb-stairs',
    'Climbing Stairs',
    'Dynamic programming',
    'Easy',
    'Rolling state',
    'Count ways to climb n stairs using steps of size one or two.',
    'The last move starts one or two stairs below. Add those two counts and keep only the latest pair.',
    'O(n)',
    'O(1)',
    climbStairs,
    [{ n: 5 }, { n: 2 }]
  ),
  item(
    'coin-change',
    'Coin Change',
    'Dynamic programming',
    'Medium',
    'Dynamic programming',
    'Find the fewest coins needed to reach an amount, or −1 if impossible.',
    'Compute smaller amounts first. For each possible final coin, extend the best reachable remainder by one.',
    'O(amount × coins)',
    'O(amount)',
    minCoins,
    [
      { coins: [1, 2, 5], amount: 11 },
      { coins: [2], amount: 3 }
    ]
  ),
  item(
    'merge-sort',
    'Merge Sort',
    'Sorting',
    'Medium',
    'Divide & conquer',
    'Sort an array by repeatedly merging adjacent sorted runs.',
    'Merge runs of width one, two, four, and so on. Each merge takes the smaller front value from two sorted runs and writes it into a second array. Swap source and destination after each pass.',
    'O(n log n)',
    'O(n)',
    mergeSort,
    [{ nums: [6, 3, 8, 2, 4, 1] }, { nums: [4, 4, -1, 2] }]
  ),
  item(
    'sort-colors',
    'Sort Colors',
    'Sorting',
    'Medium',
    'Three-way partition',
    'Sort an array containing only 0, 1, and 2 in a single pass.',
    'Keep zeros on the left and twos on the right. Scan the unclassified middle, rechecking the item swapped in from the right.',
    'O(n)',
    'O(1)',
    sortColors,
    [{ nums: [2, 0, 2, 1, 1, 0] }, { nums: [2, 0, 1] }]
  ),
  item(
    'graph-dfs',
    'Graph Depth-First Search',
    'Graphs',
    'Easy',
    'Depth-first search',
    'Visit all vertices reachable from a starting vertex, following each branch before backtracking.',
    'Mark a vertex on entry and visit its unseen neighbors in adjacency-list order. The call stack records the current path.',
    'O(V + E)',
    'O(V)',
    graphDfs,
    [
      { graph: [[1, 2], [3], [3], []], start: 0 },
      { graph: [[1], [0], []], start: 2 }
    ],
    'graph'
  ),
  item(
    'water-container',
    'Container With Most Water',
    'Two pointers',
    'Medium',
    'Two pointers',
    'Find the largest area enclosed by two vertical lines and the baseline.',
    'Start with the widest container. Keeping the shorter wall and reducing the width cannot improve the area, so move that wall inward.',
    'O(n)',
    'O(1)',
    waterContainer,
    [{ heights: [1, 8, 6, 2, 5, 4, 8, 3, 7] }, { heights: [1, 1] }]
  )
];
function arrayOps({ values, ops }, mark) {
  const a = [...values];
  const removed = [];
  for (const [op, value] of ops) {
    if (op === 'append') a.push(value);
    else if (op === 'pop' && a.length) removed.push(a.pop());
    mark(a, a.length - 1, `Apply ${op} to the array.`, { state: `removed = [${removed}]` });
  }
  return { values: a, removed };
}
function stackOps({ values, ops }, mark) {
  const stack = [...values],
    popped = [];
  for (const [op, value] of ops) {
    if (op === 'push') stack.push(value);
    else if (op === 'pop' && stack.length) popped.push(stack.pop());
    mark(
      stack,
      stack.length - 1,
      op === 'push' ? `Push ${value} onto the top.` : 'Pop the top if the stack contains a value.',
      { state: `popped = [${popped}]`, pointer: 'top' }
    );
  }
  return { stack, popped };
}
function queueOps({ values, ops }, mark) {
  let head = null,
    tail = null;
  const dequeued = [];
  function enqueue(val) {
    const node = { val, next: null };
    if (tail) tail.next = node;
    else head = node;
    tail = node;
  }
  for (const value of values) enqueue(value);
  for (const [op, value] of ops) {
    if (op === 'enqueue') enqueue(value);
    else if (head) {
      dequeued.push(head.val);
      head = head.next;
      if (!head) tail = null;
    }
    mark(
      [],
      0,
      op === 'enqueue' ? `Append ${value} at the rear.` : 'Remove the front item if one exists.',
      {
        nodes: [head],
        focus: head,
        state: `rear = ${tail?.val ?? 'null'}   ·   dequeued = [${dequeued}]`
      }
    );
  }
  const queue = [];
  for (let node = head; node; node = node.next) queue.push(node.val);
  return { queue, dequeued };
}
function listOps({ head, ops }, mark) {
  for (const [op, val] of ops) {
    if (op === 'prepend') head = { val, next: head };
    else if (head) head = head.next;
    mark(
      [],
      0,
      op === 'prepend'
        ? `Link a new head containing ${val}.`
        : 'Advance the head to its successor.',
      { nodes: [head], focus: head, state: `head = ${head?.val ?? 'null'}` }
    );
  }
  return head;
}
function doubleOps({ head, ops }, mark) {
  let tail = head;
  while (tail?.next) tail = tail.next;
  for (const [op, val] of ops) {
    if (op === 'append' || op === 'prepend') {
      const node = { val, next: null, prev: null };
      if (!head) head = tail = node;
      else if (op === 'append') {
        node.prev = tail;
        tail.next = node;
        tail = node;
      } else {
        node.next = head;
        head.prev = node;
        head = node;
      }
    } else if (op === 'popFront' && head) {
      head = head.next;
      if (head) head.prev = null;
      else tail = null;
    } else if (op === 'popBack' && tail) {
      tail = tail.prev;
      if (tail) tail.next = null;
      else head = null;
    }
    mark([], -1, `Apply ${op} and update the endpoint links.`, {
      nodes: [head],
      focus: op === 'append' || op === 'popBack' ? tail : head,
      state: `head = ${head?.val ?? 'null'}   ·   tail = ${tail?.val ?? 'null'}`
    });
  }
  return head;
}
function heapOps({ values, ops }, mark) {
  const heap = [...values],
    removed = [];
  for (let i = Math.floor(heap.length / 2) - 1; i >= 0; i--) siftDown(heap, i, mark);
  for (const [op, value] of ops) {
    if (op === 'insert') {
      heap.push(value);
      let i = heap.length - 1;
      while (i > 0) {
        const parent = Math.floor((i - 1) / 2);
        if (heap[parent] <= heap[i]) break;
        [heap[parent], heap[i]] = [heap[i], heap[parent]];
        i = parent;
        mark(heap, i, 'Bubble the inserted value toward the root.');
      }
    } else if (heap.length) {
      removed.push(heap[0]);
      const last = heap.pop();
      if (heap.length) {
        heap[0] = last;
        siftDown(heap, 0, mark);
      }
    }
    mark(heap, 0, `Complete ${op}. The minimum is at the root.`, {
      state: `removed = [${removed}]`
    });
  }
  return { heap, removed };
}
const lab = (id, title, view, method, description, fn, ops, values, sequence, extra = {}) =>
  item(
    id,
    title,
    'Structure labs',
    'Lab',
    method,
    description,
    `Edit the starting values and operations under Test cases. Supported operations include ${Object.keys(ops).join(', ')}. Play the trace to inspect each change.`,
    extra.time || 'O(1) per operation',
    extra.space || 'O(n)',
    fn,
    [
      { values, ops: sequence },
      { values: [], ops: sequence.slice(0, 2) }
    ],
    view,
    { ops, ...extra }
  );
export const structures = [
  lab(
    'array-lab',
    'Array',
    'array',
    'Indexed collection',
    'Append and remove values from a dynamic array.',
    arrayOps,
    { append: 1, pop: 0 },
    [2, 7, 11],
    [['append', 15], ['pop'], ['append', 9]],
    { time: 'O(1) amortized per operation' }
  ),
  lab(
    'linked-list-lab',
    'Singly Linked List',
    'list',
    'Forward links',
    'Watch the head and next pointers change with each operation.',
    listOps,
    { prepend: 1, popFront: 0 },
    [3, 7, 11],
    [['prepend', 1], ['popFront'], ['prepend', 5]],
    { returnsList: true }
  ),
  lab(
    'double-list-lab',
    'Doubly Linked List',
    'double',
    'Two-way links',
    'Add and remove nodes at either end of a doubly linked list.',
    doubleOps,
    { append: 1, prepend: 1, popFront: 0, popBack: 0 },
    [3, 7],
    [['append', 11], ['prepend', 1], ['popBack'], ['popFront']],
    { returnsList: true }
  ),
  lab(
    'stack-lab',
    'Stack',
    'stack',
    'Last in, first out',
    'Push values onto the top and pop them in reverse order.',
    stackOps,
    { push: 1, pop: 0 },
    [2, 7],
    [['push', 11], ['push', 15], ['pop'], ['pop']],
    { time: 'O(1) amortized per operation' }
  ),
  lab(
    'queue-lab',
    'Queue',
    'queue',
    'First in, first out',
    'Enqueue at the rear and dequeue from the front.',
    queueOps,
    { enqueue: 1, dequeue: 0 },
    [2, 7],
    [['enqueue', 11], ['dequeue'], ['enqueue', 15], ['dequeue']]
  ),
  lab(
    'heap-lab',
    'Min Heap',
    'heap',
    'Priority queue',
    'Insert values, extract the minimum, and watch the heap rebalance.',
    heapOps,
    { insert: 1, extractMin: 0 },
    [3, 8, 5],
    [['insert', 1], ['extractMin'], ['insert', 2]],
    { helper: siftDown, time: 'O(log n) per operation' }
  ),
  {
    ...problems.find((p) => p.id === 'inorder'),
    id: 'tree-lab',
    title: 'Binary Tree',
    group: 'Structure labs',
    level: 'Lab'
  },
  {
    ...problems.find((p) => p.id === 'graph-bfs'),
    id: 'graph-lab',
    title: 'Graph',
    group: 'Structure labs',
    level: 'Lab'
  },
  { ...problems[0], id: 'map-lab', title: 'Hash Map', group: 'Structure labs', level: 'Lab' }
];
const integer = (v) => Number.isSafeInteger(v) && Math.abs(v) <= 1000000;
const fail = (message) => {
  throw new Error(message);
};
export function validate(p, input) {
  if (!input || Array.isArray(input) || typeof input !== 'object')
    fail('Enter a JSON object matching the example.');
  const fields = Object.keys(p.cases[0]);
  if (Object.keys(input).some((key) => !fields.includes(key)))
    fail('Use only these input fields: ' + fields.join(', ') + '.');
  for (const key of fields) {
    if (!(key in input)) fail(`Missing field “${key}”.`);
    const v = input[key];
    if (['nums', 'values', 'prices', 'coins', 'tree', 'heights'].includes(key)) {
      if (
        !Array.isArray(v) ||
        v.length > 64 ||
        !v.every((x) => integer(x) || (key === 'tree' && x === null))
      )
        fail(`“${key}” must be an array of up to 64 integers (±1,000,000).`);
      if (key === 'coins' && v.some((x) => x <= 0)) fail('Coin values must be positive.');
      if (p.fn === sortColors && v.some((x) => x < 0 || x > 2)) fail('Colors must be 0, 1, or 2.');
      if (key === 'heights' && v.some((x) => x < 0)) fail('Heights must be nonnegative.');
      if (key === 'prices' && v.some((x) => x < 0)) fail('Prices must be nonnegative.');
      if (p.fn === maxSubarray && !v.length) fail('Enter at least one number.');
      if (p.fn === binarySearch && v.some((x, i) => i && x < v[i - 1]))
        fail('Binary search requires sorted values.');
    } else if (key === 'text') {
      if (typeof v !== 'string' || v.length > 100 || /[^\x20-\x7E]/.test(v))
        fail('Enter up to 100 printable ASCII characters.');
      if (p.fn === validParentheses && /[^()[\]{}]/.test(v)) fail('Use only (, ), [, ], { and }.');
    } else if (key === 'ops') {
      if (
        !Array.isArray(v) ||
        v.length > 64 ||
        !v.every(
          (a) =>
            Array.isArray(a) &&
            Object.hasOwn(p.ops, a[0]) &&
            a.length === p.ops[a[0]] + 1 &&
            (a.length === 1 || integer(a[1]))
        )
      )
        fail(
          `Use up to 64 operations from ${Object.keys(p.ops).join(', ')}. Include a value for insertions.`
        );
    } else if (key === 'graph') {
      if (
        !Array.isArray(v) ||
        !v.length ||
        v.length > 32 ||
        !v.every(
          (row) =>
            Array.isArray(row) &&
            row.length <= 32 &&
            row.every((x) => Number.isInteger(x) && x >= 0 && x < v.length)
        )
      )
        fail('Enter 1–32 adjacency lists with valid vertex indices.');
    } else if (!integer(v)) fail(`“${key}” must be an integer within ±1,000,000.`);
  }
  if ('k' in input && (input.k < 1 || input.k > input.nums.length))
    fail('k must be between 1 and the array length.');
  if ('amount' in input && (input.amount < 0 || input.amount > 100))
    fail('Amount must be between 0 and 100.');
  if ('n' in input && (input.n < 0 || input.n > 72))
    fail('Use 0–72 stairs for exact integer results.');
  if ('start' in input && (input.start < 0 || input.start >= input.graph.length))
    fail('Start must identify a vertex in the graph.');
}
function parseTree(values) {
  const nodes = [],
    edges = [];
  const make = (val) => {
    const node = { val, id: nodes.length, left: null, right: null };
    nodes.push(node);
    return node;
  };
  const root = values[0] != null ? make(values[0]) : null;
  let cursor = 1;
  for (let i = 0; i < nodes.length && cursor < values.length; i++) {
    for (const side of ['left', 'right']) {
      const v = values[cursor++];
      if (v != null) {
        const child = make(v);
        nodes[i][side] = child;
        edges.push([i, child.id, side]);
      }
    }
  }
  if (values.slice(cursor).some((v) => v !== null))
    fail('A tree node has no parent. Use compact level-order input.');
  return { root, nodes, edges };
}
function follow(head) {
  const values = [];
  for (let n = head; n; n = n.next) values.push(n.val);
  return values;
}
export function execute(p, input) {
  validate(p, input);
  const args = structuredClone(input),
    frames = [];
  const list = (args.values || []).map((val) => ({ val, next: null, prev: null }));
  list.forEach((n, i) => {
    n.next = list[i + 1] || null;
    if (p.view === 'double') n.prev = list[i - 1] || null;
  });
  args.head = list[0] || null;
  const tree = parseTree(args.tree || []);
  args.root = tree.root;
  function mark(values, active, message, extra = {}) {
    let edges,
      breaks = [];
    if (p.view === 'tree') {
      values = tree.nodes.map((n) => n.val);
      edges = tree.edges;
    }
    if (p.view === 'graph') {
      values = args.graph.map((_, i) => i);
      edges = args.graph.flatMap((r, i) => r.map((v) => [i, v]));
    }
    if (extra.nodes) {
      values = [];
      active = -1;
      for (const root of extra.nodes) {
        if (root && values.length) breaks.push(values.length - 1);
        for (let n = root; n; n = n.next) {
          if (n === extra.focus) active = values.length;
          values.push(n.val);
        }
      }
    }
    if (extra.doubleTrace) {
      values = list.map((n) => n.val);
      active = list.indexOf(extra.focus);
      edges = list.flatMap((n, i) => [
        ...(n.next ? [[i, list.indexOf(n.next), 'next']] : []),
        ...(n.prev ? [[i, list.indexOf(n.prev), 'prev']] : [])
      ]);
    }
    const { nodes, focus, doubleTrace, ...safe } = extra;
    frames.push(structuredClone({ values, active, message, edges, breaks, ...safe }));
  }
  const original =
    args.nums || args.values || args.prices || args.heights || args.text?.split('') || [];
  const untouched =
    ['tree', 'graph'].includes(p.view) ||
    p.fn === validParentheses ||
    p.fn === kthLargest ||
    p.fn === climbStairs ||
    p.fn === minCoins;
  if (p.fn !== twoSum)
    mark(untouched ? [] : original, -1, 'Read the input and initialize the working state.', {
      state: 'Ready to begin'
    });
  let result = p.fn(args, mark);
  if (p.returnsList) result = follow(result);
  if (
    p.fn === productExceptSelf &&
    (!result.every(Number.isSafeInteger) ||
      input.nums.filter((x) => x !== 0).reduce((s, x) => s + Math.log2(Math.abs(x)), 0) > 52)
  )
    fail('Use smaller values so that intermediate products remain exact.');
  if (!frames.length) mark(original, -1, 'The input is empty. There are no elements to scan.');
  const last = frames.at(-1);
  frames.push({
    ...last,
    message: `Return ${JSON.stringify(result)}.`,
    state: `output = ${JSON.stringify(result)}`,
    done: true
  });
  return { frames, result };
}
export function solutionCode(p) {
  const clean = (fn) => {
    let tracing = false;
    return fn
      .toString()
      .split('\n')
      .filter((line) => {
        if (line.trimStart().startsWith('mark(')) tracing = true;
        if (!tracing) return true;
        if (line.trimEnd().endsWith(');')) tracing = false;
        return false;
      })
      .join('\n')
      .replaceAll(/,\s*mark,?\s*\)/g, ')');
  };
  return (p.helper ? clean(p.helper) + '\n\n' : '') + clean(p.fn);
}
