const practice = {
  'two-sum': [[0, 1], [1, 2], [0, 1]],
  'contains-duplicate': [true, false],
  'buy-sell-stock': [5, 0],
  'maximum-subarray': [6, -2],
  'product-except-self': [[24, 12, 8, 6], [0, 0, 0, 0]],
  'binary-search': [4, -1],
  palindrome: [true, false],
  'longest-substring': [3, 3],
  'reverse-list': [[4, 3, 2, 1], [9]],
  'middle-node': [3, 6],
  'reverse-double': [[16, 12, 8, 4], [3, 2]],
  'valid-parentheses': [true, false],
  'next-greater': [[4, 2, 4, -1, -1], [-1, -1, -1]],
  'sliding-maximum': [[3, 3, 5, 5, 6, 7], [4, 2, 9]],
  'kth-largest': [5, 5],
  'level-order': [[[3], [9, 20], [15, 7]], [[1], [2, 3], [4]]],
  'max-depth': [3, 0],
  inorder: [[1, 3, 2], [1, 2, 3, 4, 5, 6, 7]],
  'graph-bfs': [[0, 1, 2, 3], [2]],
  'climb-stairs': [8, 2],
  'coin-change': [3, -1],
  'merge-sort': [[1, 2, 3, 4, 6, 8], [-1, 2, 4, 4]],
  'sort-colors': [[0, 0, 1, 1, 2, 2], [0, 1, 2]],
  'graph-dfs': [[0, 1, 3, 2], [2]],
  'water-container': [49, 1]
};

export function cppResultMatches(id, input, actual, index) {
  if (id === 'build-heap') {
    const sorted = (values) => JSON.stringify([...values].sort((a, b) => a - b));
    return Array.isArray(actual) && sorted(actual) === sorted(input.nums) &&
      actual.every((value, i) => i === 0 || actual[Math.floor((i - 1) / 2)] <= value);
  }
  return Object.hasOwn(practice, id) && JSON.stringify(actual) === JSON.stringify(practice[id][index]);
}
