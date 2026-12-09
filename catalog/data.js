// Catalog and reference attribution: see SOURCES.md.
export const catalogData = [
 {
  "number": 3,
  "id": "lc-3",
  "title": "Longest Substring Without Repeating Characters",
  "groups": [
   "Sliding Window"
  ],
  "group": "Sliding Window",
  "level": "Medium",
  "method": "Sliding Window",
  "description": "Given a string s, find the length of the longest substring without duplicate characters.",
  "constraints": "\n0 <= s.length <= 10^5\ns consists of English letters, digits, symbols and spaces.",
  "approach": "We can use two pointers l and r to maintain a sliding window that always satisfies the condition of having no repeating characters within the window. Initially, both l and r point to the first character of the string. We use a hash table or an array of length 128 called cnt to record the number of occurrences of each character, where cnt[c] represents the number of occurrences of character c.\n\nNext, we move the right pointer r one step at a time. Each time we move it, we increment the value of cnt[s[r]] by 1, and then check if the value of cnt[s[r]] is greater than 1 within the current window [l, r]. If it is greater than 1, it means there are repeating characters within the current window, and we need to move the left pointer l until there are no repeating characters within the window. Then, we update the answer ans = max(ans, r - l + 1).\n\nFinally, we return the answer ans.\n\nThe time complexity is O(n), and the space complexity is O(|Σ|), where n is the length of the string, and Σ represents the character set, and the size of Σ is 128.",
  "source": "https://leetcode.com/problems/longest-substring-without-repeating-characters",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0000-0099/0003.Longest%20Substring%20Without%20Repeating%20Characters/README_EN.md",
  "examples": [
   {
    "input": {
     "s": "abcabcbb"
    },
    "expected": 3,
    "origin": "Published example",
    "explanation": "The answer is \"abc\", with the length of 3. Note that \"bca\" and \"cab\" are also correct answers."
   },
   {
    "input": {
     "s": "bbbbb"
    },
    "expected": 1,
    "origin": "Published example",
    "explanation": "The answer is \"b\", with the length of 1."
   },
   {
    "input": {
     "s": "pwwkew"
    },
    "expected": 3,
    "origin": "Published example",
    "explanation": "The answer is \"wke\", with the length of 3.\nNotice that the answer must be a substring, \"pwke\" is a subsequence and not a substring."
   }
  ],
  "cases": [
   {
    "s": "abcabcbb"
   },
   {
    "s": "bbbbb"
   },
   {
    "s": "pwwkew"
   }
  ],
  "keys": [
   "s"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(alphabet)",
  "code": "function lengthOfLongestSubstring(s) {\n  let ans = 0;\n  const cnt = new Map();\n  const n = s.length;\n  for (let l = 0, r = 0; r < n; ++r) {\n    cnt.set(s[r], (cnt.get(s[r]) || 0) + 1);\n    while (cnt.get(s[r]) > 1) {\n      cnt.set(s[l], cnt.get(s[l]) - 1);\n      ++l;\n    }\n    ans = Math.max(ans, r - l + 1);\n  }\n  return ans;\n}",
  "entry": "lengthOfLongestSubstring"
 },
 {
  "number": 76,
  "id": "lc-76",
  "title": "Minimum Window Substring",
  "groups": [
   "Sliding Window"
  ],
  "group": "Sliding Window",
  "level": "Hard",
  "method": "Counting + Two Pointers",
  "description": "Given two strings s and t of lengths m and n respectively, return the minimum window substring of s such that every character in t (including duplicates) is included in the window. If there is no such substring, return the empty string \"\".\nThe testcases will be generated such that the answer is unique.",
  "constraints": "\nm == s.length\nn == t.length\n1 <= m, n <= 10^5\ns and t consist of uppercase and lowercase English letters.\nFollow up: Could you find an algorithm that runs in O(m + n) time?",
  "approach": "We use a hash table or array need to count the occurrences of each character in string t, and another hash table or array window to count the occurrences of each character in the sliding window. Additionally, we define two pointers l and r to point to the left and right boundaries of the window, a variable cnt to represent how many characters from t are already included in the window, and variables k and mi to represent the starting position and length of the minimum window substring.\n\nWe traverse the string s from left to right. For the current character s[r]:\n\n- We add it to the window, i.e., window[s[r]] = window[s[r]] + 1. If need[s[r]] \\geq window[s[r]], it means s[r] is a \"necessary character\", and we increment cnt by one.\n- If cnt equals the length of t, it means the window already contains all characters from t, and we can try to update the starting position and length of the minimum window substring. If r - l + 1 < mi, it means the current window represents a shorter substring, so we update mi = r - l + 1 and k = l.\n- Then, we try to move the left boundary l. If need[s[l]] \\geq window[s[l]], it means s[l] is a \"necessary character\", and moving the left boundary will remove s[l] from the window. Therefore, we need to decrement cnt by one, update window[s[l]] = window[s[l]] - 1, and move l one position to the right.\n- If cnt is not equal to the length of t, it means the window does not yet contain all characters from t, so we do not need to move the left boundary. Instead, we move r one position to the right and continue traversing.\n\nAfter the traversal, if no minimum window substring is found, return an empty string. Otherwise, return s[k:k+mi].\n\nThe time complexity is O(m + n), and the space complexity is O(|Σ|), where m and n are the lengths of strings s and t, respectively; and |Σ| is the size of the character set, which is 128 in this problem.",
  "source": "https://leetcode.com/problems/minimum-window-substring",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0000-0099/0076.Minimum%20Window%20Substring/README_EN.md",
  "examples": [
   {
    "input": {
     "s": "ADOBECODEBANC",
     "t": "ABC"
    },
    "expected": "BANC",
    "origin": "Published example",
    "explanation": "The minimum window substring \"BANC\" includes 'A', 'B', and 'C' from string t."
   },
   {
    "input": {
     "s": "a",
     "t": "a"
    },
    "expected": "a",
    "origin": "Published example",
    "explanation": "The entire string s is the minimum window."
   },
   {
    "input": {
     "s": "a",
     "t": "aa"
    },
    "expected": "",
    "origin": "Published example",
    "explanation": "Both 'a's from t must be included in the window.\nSince the largest window of s only has one 'a', return empty string."
   }
  ],
  "cases": [
   {
    "s": "ADOBECODEBANC",
    "t": "ABC"
   },
   {
    "s": "a",
    "t": "a"
   },
   {
    "s": "a",
    "t": "aa"
   }
  ],
  "keys": [
   "s",
   "t"
  ],
  "view": "execution",
  "time": "O(n + m)",
  "space": "O(alphabet)",
  "code": "function minWindow(s, t) {\n  const need = Array(128).fill(0);\n  const window = Array(128).fill(0);\n  for (let i = 0; i < t.length; i++) {\n    need[t.charCodeAt(i)]++;\n  }\n  const [m, n] = [s.length, t.length];\n  let [k, mi, cnt] = [-1, m + 1, 0];\n  for (let l = 0, r = 0; r < m; r++) {\n    let c = s.charCodeAt(r);\n    if (++window[c] <= need[c]) {\n      cnt++;\n    }\n    while (cnt === n) {\n      if (r - l + 1 < mi) {\n        mi = r - l + 1;\n        k = l;\n      }\n      c = s.charCodeAt(l);\n      if (window[c] <= need[c]) {\n        cnt--;\n      }\n      window[c]--;\n      l++;\n    }\n  }\n  return k < 0 ? '' : s.substring(k, k + mi);\n}",
  "entry": "minWindow"
 },
 {
  "number": 209,
  "id": "lc-209",
  "title": "Minimum Size Subarray Sum",
  "groups": [
   "Sliding Window"
  ],
  "group": "Sliding Window",
  "level": "Medium",
  "method": "Sliding window",
  "description": "Given an array of positive integers nums and a positive integer target, return the minimal length of a subarray whose sum is greater than or equal to target. If there is no such subarray, return 0 instead.",
  "constraints": "\n1 <= target <= 10^9\n1 <= nums.length <= 10^5\n1 <= nums[i] <= 10^4\nFollow up: If you have figured out the O(n) solution, try coding another solution of which the time complexity is O(n log(n)).",
  "approach": "Extend the right boundary until the positive running sum meets the target. Shrink from the left while recording the shortest valid window.",
  "source": "https://leetcode.com/problems/minimum-size-subarray-sum",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0200-0299/0209.Minimum%20Size%20Subarray%20Sum/README_EN.md",
  "examples": [
   {
    "input": {
     "target": 7,
     "nums": [
      2,
      3,
      1,
      2,
      4,
      3
     ]
    },
    "expected": 2,
    "origin": "Published example",
    "explanation": "The subarray [4,3] has the minimal length under the problem constraint."
   },
   {
    "input": {
     "target": 4,
     "nums": [
      1,
      4,
      4
     ]
    },
    "expected": 1,
    "origin": "Published example"
   },
   {
    "input": {
     "target": 11,
     "nums": [
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1
     ]
    },
    "expected": 0,
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "target": 7,
    "nums": [
     2,
     3,
     1,
     2,
     4,
     3
    ]
   },
   {
    "target": 4,
    "nums": [
     1,
     4,
     4
    ]
   },
   {
    "target": 11,
    "nums": [
     1,
     1,
     1,
     1,
     1,
     1,
     1,
     1
    ]
   }
  ],
  "keys": [
   "target",
   "nums"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(1)",
  "code": "function minSubArrayLen(target, nums) {\n  let left = 0,\n    total = 0,\n    best = Infinity;\n  for (let right = 0; right < nums.length; right++) {\n    total += nums[right];\n    while (total >= target) {\n      best = Math.min(best, right - left + 1);\n      total -= nums[left++];\n    }\n  }\n  return best === Infinity ? 0 : best;\n}",
  "entry": "minSubArrayLen"
 },
 {
  "number": 424,
  "id": "lc-424",
  "title": "Longest Repeating Character Replacement",
  "groups": [
   "Sliding Window"
  ],
  "group": "Sliding Window",
  "level": "Medium",
  "method": "Two Pointers",
  "description": "You are given a string s and an integer k. You can choose any character of the string and change it to any other uppercase English character. You can perform this operation at most k times.\nReturn the length of the longest substring containing the same letter you can get after performing the above operations.",
  "constraints": "\n1 <= s.length <= 10^5\ns consists of only uppercase English letters.\n0 <= k <= s.length",
  "approach": "We use a hash table `cnt` to count the occurrence of each character in the string, and two pointers `l` and `r` to maintain a sliding window, such that the size of the window minus the count of the most frequent character does not exceed k.\n\nWe iterate through the string, updating the right boundary `r` of the window each time, updating the count of characters within the window, and updating the maximum count `mx` of the characters that have appeared. When the size of the window minus `mx` is greater than k, we need to shrink the left boundary `l` of the window, updating the count of characters within the window, until the size of the window minus `mx` is no longer greater than k.\n\nFinally, the answer is n - l, where n is the length of the string.\n\nThe time complexity is O(n), and the space complexity is O(|Σ|), where n is the length of the string, and |Σ| is the size of the character set. In this problem, the character set is uppercase English letters, so |Σ| = 26.",
  "source": "https://leetcode.com/problems/longest-repeating-character-replacement",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0400-0499/0424.Longest%20Repeating%20Character%20Replacement/README_EN.md",
  "examples": [
   {
    "input": {
     "s": "ABAB",
     "k": 2
    },
    "expected": 4,
    "origin": "Published example",
    "explanation": "Replace the two 'A's with two 'B's or vice versa."
   },
   {
    "input": {
     "s": "AABABBA",
     "k": 1
    },
    "expected": 4,
    "origin": "Published example",
    "explanation": "Replace the one 'A' in the middle with 'B' and form \"AABBBBA\".\nThe substring \"BBBB\" has the longest repeating letters, which is 4.\nThere may exists other ways to achieve this answer too."
   },
   {
    "input": {
     "s": "AAAA",
     "k": 0
    },
    "expected": 4,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "s": "ABAB",
    "k": 2
   },
   {
    "s": "AABABBA",
    "k": 1
   },
   {
    "s": "AAAA",
    "k": 0
   }
  ],
  "keys": [
   "s",
   "k"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(alphabet)",
  "code": "function characterReplacement(s, k) {\n  const idx = (c) => c.charCodeAt(0) - 65;\n  const cnt = Array(26).fill(0);\n  const n = s.length;\n  let [l, mx] = [0, 0];\n  for (let r = 0; r < n; ++r) {\n    mx = Math.max(mx, ++cnt[idx(s[r])]);\n    if (r - l + 1 - mx > k) {\n      --cnt[idx(s[l++])];\n    }\n  }\n  return n - l;\n}",
  "entry": "characterReplacement"
 },
 {
  "number": 567,
  "id": "lc-567",
  "title": "Permutation in String",
  "groups": [
   "Sliding Window"
  ],
  "group": "Sliding Window",
  "level": "Medium",
  "method": "Sliding Window",
  "description": "Given two strings s1 and s2, return true if s2 contains a permutation of s1, or false otherwise.\nIn other words, return true if one of s1's permutations is the substring of s2.",
  "constraints": "\n1 <= s1.length, s2.length <= 10^4\ns1 and s2 consist of lowercase English letters.",
  "approach": "We use an array cnt to record the characters and their counts that need to be matched, and a variable need to record the number of different characters that still need to be matched. Initially, cnt contains the character counts from the string s1, and need is the number of different characters in s1.\n\nThen we traverse the string s2. For each character, we decrement its corresponding value in cnt. If the decremented value equals 0, it means the current character's count in s1 is satisfied, and we decrement need. If the current index i is greater than or equal to the length of s1, we need to increment the corresponding value in cnt for s2[i-s1]. If the incremented value equals 1, it means the current character's count in s1 is no longer satisfied, and we increment need. During the traversal, if the value of need equals 0, it means all character counts are satisfied, and we have found a valid substring, so we return true.\n\nOtherwise, if the traversal ends without finding a valid substring, we return false.\n\nThe time complexity is O(m + n), and the space complexity is O(|Σ|), where m and n are the lengths of strings s1 and s2, respectively, and Σ is the character set. In this problem, the character set is lowercase letters, so the space complexity is constant.",
  "source": "https://leetcode.com/problems/permutation-in-string",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0500-0599/0567.Permutation%20in%20String/README_EN.md",
  "examples": [
   {
    "input": {
     "s1": "ab",
     "s2": "eidbaooo"
    },
    "expected": true,
    "origin": "Published example",
    "explanation": "s2 contains one permutation of s1 (\"ba\")."
   },
   {
    "input": {
     "s1": "ab",
     "s2": "eidboaoo"
    },
    "expected": false,
    "origin": "Published example"
   },
   {
    "input": {
     "s1": "x",
     "s2": "abx"
    },
    "expected": true,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "s1": "ab",
    "s2": "eidbaooo"
   },
   {
    "s1": "ab",
    "s2": "eidboaoo"
   },
   {
    "s1": "x",
    "s2": "abx"
   }
  ],
  "keys": [
   "s1",
   "s2"
  ],
  "view": "execution",
  "time": "O(n + m)",
  "space": "O(alphabet)",
  "code": "function checkInclusion(s1, s2) {\n  let need = 0;\n  const cnt = Array(26).fill(0);\n  const a = 'a'.charCodeAt(0);\n  for (const c of s1) {\n    if (++cnt[c.charCodeAt(0) - a] === 1) {\n      need++;\n    }\n  }\n  const [m, n] = [s1.length, s2.length];\n  for (let i = 0; i < n; i++) {\n    let c = s2.charCodeAt(i) - a;\n    if (--cnt[c] === 0) {\n      need--;\n    }\n    if (i >= m) {\n      c = s2.charCodeAt(i - m) - a;\n      if (++cnt[c] === 1) {\n        need++;\n      }\n    }\n    if (need === 0) {\n      return true;\n    }\n  }\n  return false;\n}",
  "entry": "checkInclusion"
 },
 {
  "number": 904,
  "id": "lc-904",
  "title": "Fruit Into Baskets",
  "groups": [
   "Sliding Window"
  ],
  "group": "Sliding Window",
  "level": "Medium",
  "method": "Hash Table + Sliding Window",
  "description": "You are visiting a farm that has a single row of fruit trees arranged from left to right. The trees are represented by an integer array fruits where fruits[i] is the type of fruit the i^th tree produces.\nYou want to collect as much fruit as possible. However, the owner has some strict rules that you must follow:\nYou only have two baskets, and each basket can only hold a single type of fruit. There is no limit on the amount of fruit each basket can hold.\nStarting from any tree of your choice, you must pick exactly one fruit from every tree (including the start tree) while moving to the right. The picked fruits must fit in one of your baskets.\nOnce you reach a tree with fruit that cannot fit in your baskets, you must stop.\nGiven the integer array fruits, return the maximum number of fruits you can pick.",
  "constraints": "\n1 <= fruits.length <= 10^5\n0 <= fruits[i] < fruits.length",
  "approach": "We use a hash table cnt to maintain the types and corresponding quantities of fruits in the current window, and use two pointers j and i to maintain the left and right boundaries of the window.\n\nWe traverse the fruits array, add the current fruit x to the window, i.e., cnt[x]++, then judge whether the types of fruits in the current window exceed 2. If it exceeds 2, we need to move the left boundary j of the window to the right until the types of fruits in the window do not exceed 2. Then we update the answer, i.e., ans = max(ans, i - j + 1).\n\nAfter the traversal ends, we can get the final answer.\n\n```\n1 2 3 2 2 1 4\n^   ^\nj   i\n\n\n1 2 3 2 2 1 4\n  ^ ^\n  j i\n\n\n1 2 3 2 2 1 4\n  ^     ^\n  j     i\n```\n\nThe time complexity is O(n), and the space complexity is O(1), where n is the length of the fruits array.",
  "source": "https://leetcode.com/problems/fruit-into-baskets",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0900-0999/0904.Fruit%20Into%20Baskets/README_EN.md",
  "examples": [
   {
    "input": {
     "fruits": [
      1,
      2,
      1
     ]
    },
    "expected": 3,
    "origin": "Published example",
    "explanation": "We can pick from all 3 trees."
   },
   {
    "input": {
     "fruits": [
      0,
      1,
      2,
      2
     ]
    },
    "expected": 3,
    "origin": "Published example",
    "explanation": "We can pick from trees [1,2,2].\nIf we had started at the first tree, we would only pick from trees [0,1]."
   },
   {
    "input": {
     "fruits": [
      1,
      2,
      3,
      2,
      2
     ]
    },
    "expected": 4,
    "origin": "Published example",
    "explanation": "We can pick from trees [2,3,2,2].\nIf we had started at the first tree, we would only pick from trees [1,2]."
   }
  ],
  "cases": [
   {
    "fruits": [
     1,
     2,
     1
    ]
   },
   {
    "fruits": [
     0,
     1,
     2,
     2
    ]
   },
   {
    "fruits": [
     1,
     2,
     3,
     2,
     2
    ]
   }
  ],
  "keys": [
   "fruits"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(1)",
  "code": "function totalFruit(fruits) {\n  const n = fruits.length;\n  const cnt = new Map();\n  let ans = 0;\n  for (let i = 0, j = 0; i < n; ++i) {\n    cnt.set(fruits[i], (cnt.get(fruits[i]) || 0) + 1);\n    for (; cnt.size > 2; ++j) {\n      cnt.set(fruits[j], cnt.get(fruits[j]) - 1);\n      if (!cnt.get(fruits[j])) {\n        cnt.delete(fruits[j]);\n      }\n    }\n    ans = Math.max(ans, i - j + 1);\n  }\n  return ans;\n}",
  "entry": "totalFruit"
 },
 {
  "number": 11,
  "id": "lc-11",
  "title": "Container With Most Water",
  "groups": [
   "Two Pointers"
  ],
  "group": "Two Pointers",
  "level": "Medium",
  "method": "Two Pointers",
  "description": "You are given an integer array height of length n. There are n vertical lines drawn such that the two endpoints of the i^th line are (i, 0) and (i, height[i]).\nFind two lines that together with the x-axis form a container, such that the container contains the most water.\nReturn the maximum amount of water a container can store.\nNotice that you may not slant the container.",
  "constraints": "\nn == height.length\n2 <= n <= 10^5\n0 <= height[i] <= 10^4",
  "approach": "We use two pointers l and r to point to the left and right ends of the array, respectively, i.e., l = 0 and r = n - 1, where n is the length of the array.\n\nNext, we use a variable ans to record the maximum capacity of the container, initially set to 0.\n\nThen, we start a loop. In each iteration, we calculate the current capacity of the container, i.e., min(height[l], height[r]) × (r - l), and compare it with ans, assigning the larger value to ans. Then, we compare the values of height[l] and height[r]. If height[l] < height[r], moving the r pointer will not improve the result because the height of the container is determined by the shorter vertical line, so we move the l pointer. Otherwise, we move the r pointer.\n\nAfter the iteration, we return ans.\n\nThe time complexity is O(n), and the space complexity is O(1), where n is the length of the array height.",
  "source": "https://leetcode.com/problems/container-with-most-water",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0000-0099/0011.Container%20With%20Most%20Water/README_EN.md",
  "examples": [
   {
    "input": {
     "height": [
      1,
      8,
      6,
      2,
      5,
      4,
      8,
      3,
      7
     ]
    },
    "expected": 49,
    "origin": "Published example",
    "explanation": "The above vertical lines are represented by array [1,8,6,2,5,4,8,3,7]. In this case, the max area of water (blue section) the container can contain is 49."
   },
   {
    "input": {
     "height": [
      1,
      1
     ]
    },
    "expected": 1,
    "origin": "Published example"
   },
   {
    "input": {
     "height": [
      2,
      0,
      2
     ]
    },
    "expected": 4,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "height": [
     1,
     8,
     6,
     2,
     5,
     4,
     8,
     3,
     7
    ]
   },
   {
    "height": [
     1,
     1
    ]
   },
   {
    "height": [
     2,
     0,
     2
    ]
   }
  ],
  "keys": [
   "height"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(1)",
  "code": "function maxArea(height) {\n  let [l, r] = [0, height.length - 1];\n  let ans = 0;\n  while (l < r) {\n    const t = Math.min(height[l], height[r]) * (r - l);\n    ans = Math.max(ans, t);\n    if (height[l] < height[r]) {\n      ++l;\n    } else {\n      --r;\n    }\n  }\n  return ans;\n}",
  "entry": "maxArea"
 },
 {
  "number": 15,
  "id": "lc-15",
  "title": "3Sum",
  "groups": [
   "Two Pointers"
  ],
  "group": "Two Pointers",
  "level": "Medium",
  "method": "Sort + Two Pointers",
  "description": "Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] such that i != j, i != k, and j != k, and nums[i] + nums[j] + nums[k] == 0.\nNotice that the solution set must not contain duplicate triplets.",
  "constraints": "\n3 <= nums.length <= 3000\n-10^5 <= nums[i] <= 10^5",
  "approach": "We notice that the problem does not require us to return the triplet in order, so we might as well sort the array first, which makes it easy to skip duplicate elements.\n\nNext, we enumerate the first element of the triplet nums[i], where 0 ≤ i \\lt n - 2. For each i, we can find j and k satisfying nums[i] + nums[j] + nums[k] = 0 by maintaining two pointers j = i + 1 and k = n - 1. In the enumeration process, we need to skip duplicate elements to avoid duplicate triplets.\n\nThe specific judgment logic is as follows:\n\nIf i \\gt 0 and nums[i] = nums[i - 1], it means that the element currently enumerated is the same as the previous element, we can skip it directly, because it will not produce new results.\n\nIf nums[i] \\gt 0, it means that the element currently enumerated is greater than 0, so the sum of three numbers must not be equal to 0, and the enumeration ends.\n\nOtherwise, we let the left pointer j = i + 1, and the right pointer k = n - 1. When j \\lt k, the loop is executed, and the sum of three numbers x = nums[i] + nums[j] + nums[k] is calculated and compared with 0:\n\n- If x \\lt 0, it means that nums[j] is too small, we need to move j to the right.\n- If x \\gt 0, it means that nums[k] is too large, we need to move k to the left.\n- Otherwise, it means that we have found a valid triplet, add it to the answer, move j to the right, move k to the left, and skip all duplicate elements to continue looking for the next valid triplet.\n\nAfter the enumeration is over, we can get the answer to the triplet.\n\nThe time complexity is O(n^2), and the space complexity is O(log n), where n is the length of the array.",
  "source": "https://leetcode.com/problems/3sum",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0000-0099/0015.3Sum/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      -1,
      0,
      1,
      2,
      -1,
      -4
     ]
    },
    "expected": [
     [
      -1,
      -1,
      2
     ],
     [
      -1,
      0,
      1
     ]
    ],
    "origin": "Published example",
    "explanation": "nums[0] + nums[1] + nums[2] = (-1) + 0 + 1 = 0.\nnums[1] + nums[2] + nums[4] = 0 + 1 + (-1) = 0.\nnums[0] + nums[3] + nums[4] = (-1) + 2 + (-1) = 0.\nThe distinct triplets are [-1,0,1] and [-1,-1,2].\nNotice that the order of the output and the order of the triplets does not matter."
   },
   {
    "input": {
     "nums": [
      0,
      1,
      1
     ]
    },
    "expected": [],
    "origin": "Published example",
    "explanation": "The only possible triplet does not sum up to 0."
   },
   {
    "input": {
     "nums": [
      0,
      0,
      0
     ]
    },
    "expected": [
     [
      0,
      0,
      0
     ]
    ],
    "origin": "Published example",
    "explanation": "The only possible triplet sums up to 0."
   }
  ],
  "cases": [
   {
    "nums": [
     -1,
     0,
     1,
     2,
     -1,
     -4
    ]
   },
   {
    "nums": [
     0,
     1,
     1
    ]
   },
   {
    "nums": [
     0,
     0,
     0
    ]
   }
  ],
  "keys": [
   "nums"
  ],
  "view": "execution",
  "time": "O(n²)",
  "space": "O(n) sorting workspace",
  "code": "function threeSum(nums) {\n  nums.sort((a, b) => a - b);\n  const ans = [];\n  const n = nums.length;\n  for (let i = 0; i < n - 2 && nums[i] <= 0; i++) {\n    if (i > 0 && nums[i] === nums[i - 1]) {\n      continue;\n    }\n    let j = i + 1;\n    let k = n - 1;\n    while (j < k) {\n      const x = nums[i] + nums[j] + nums[k];\n      if (x < 0) {\n        ++j;\n      } else if (x > 0) {\n        --k;\n      } else {\n        ans.push([nums[i], nums[j++], nums[k--]]);\n        while (j < k && nums[j] === nums[j - 1]) {\n          ++j;\n        }\n        while (j < k && nums[k] === nums[k + 1]) {\n          --k;\n        }\n      }\n    }\n  }\n  return ans;\n}",
  "entry": "threeSum"
 },
 {
  "number": 16,
  "id": "lc-16",
  "title": "3Sum Closest",
  "groups": [
   "Two Pointers"
  ],
  "group": "Two Pointers",
  "level": "Medium",
  "method": "Sorting + Two Pointers",
  "description": "You are given an integer array nums of length n and an integer target.\nFind three integers at distinct indices in nums such that the sum is closest to target.\nReturn the sum of the three integers.\nYou may assume that each input would have exactly one solution.",
  "constraints": "\n3 <= nums.length <= 500\n-1000 <= nums[i] <= 1000\n-10^4 <= target <= 10^4",
  "approach": "We sort the array first, then traverse the array. For each element nums[i], we use pointers j and k to point to i+1 and n-1 respectively, calculate the sum of the three numbers. If the sum of the three numbers equals target, we directly return target. Otherwise, we update the answer based on the difference from target. If the sum of the three numbers is greater than target, we move k one place to the left, otherwise, we move j one place to the right.\n\nThe time complexity is O(n^2), and the space complexity is O(log n), where n is the length of the array.",
  "source": "https://leetcode.com/problems/3sum-closest",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0000-0099/0016.3Sum%20Closest/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      -1,
      2,
      1,
      -4
     ],
     "target": 1
    },
    "expected": 2,
    "origin": "Published example",
    "explanation": "The sum that is closest to the target is 2. (-1 + 2 + 1 = 2)."
   },
   {
    "input": {
     "nums": [
      0,
      0,
      0
     ],
     "target": 1
    },
    "expected": 0,
    "origin": "Published example",
    "explanation": "The sum that is closest to the target is 0. (0 + 0 + 0 = 0)."
   },
   {
    "input": {
     "nums": [
      1,
      2,
      3
     ],
     "target": 9
    },
    "expected": 6,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "nums": [
     -1,
     2,
     1,
     -4
    ],
    "target": 1
   },
   {
    "nums": [
     0,
     0,
     0
    ],
    "target": 1
   },
   {
    "nums": [
     1,
     2,
     3
    ],
    "target": 9
   }
  ],
  "keys": [
   "nums",
   "target"
  ],
  "view": "execution",
  "time": "O(n²)",
  "space": "O(n) sorting workspace",
  "code": "function threeSumClosest(nums, target) {\n  nums.sort((a, b) => a - b);\n  let ans = Infinity;\n  const n = nums.length;\n  for (let i = 0; i < n; ++i) {\n    let j = i + 1;\n    let k = n - 1;\n    while (j < k) {\n      const t = nums[i] + nums[j] + nums[k];\n      if (t === target) {\n        return t;\n      }\n      if (Math.abs(t - target) < Math.abs(ans - target)) {\n        ans = t;\n      }\n      if (t > target) {\n        --k;\n      } else {\n        ++j;\n      }\n    }\n  }\n  return ans;\n}",
  "entry": "threeSumClosest"
 },
 {
  "number": 18,
  "id": "lc-18",
  "title": "4Sum",
  "groups": [
   "Two Pointers"
  ],
  "group": "Two Pointers",
  "level": "Medium",
  "method": "Sorting + Double Pointers",
  "description": "Given an array nums of n integers, return an array of all the unique quadruplets [nums[a], nums[b], nums[c], nums[d]] such that:\n0 <= a, b, c, d < n\na, b, c, and d are distinct.\nnums[a] + nums[b] + nums[c] + nums[d] == target\nYou may return the answer in any order.",
  "constraints": "\n1 <= nums.length <= 200\n-10^9 <= nums[i] <= 10^9\n-10^9 <= target <= 10^9",
  "approach": "We notice that the problem requires us to find non-repeating quadruplets. Therefore, we can first sort the array, which makes it easy to skip duplicate elements.\n\nNext, we enumerate the first two elements of the quadruplet, nums[i] and nums[j], where i \\lt j. During the enumeration process, we skip duplicate nums[i] and nums[j]. Then, we use two pointers k and l to point to the two ends behind nums[i] and nums[j]. Let x = nums[i] + nums[j] + nums[k] + nums[l], we compare x with target and perform the following operations:\n\n- If x \\lt target, then update k = k + 1 to get a larger x;\n- If x \\gt target, then update l = l - 1 to get a smaller x;\n- Otherwise, it means that a quadruplet (nums[i], nums[j], nums[k], nums[l]) is found. Add it to the answer, then we update the pointers k and l, and skip all duplicate elements to prevent the answer from containing duplicate quadruplets, and continue to find the next quadruplet.\n\nThe time complexity is O(n^3), and the space complexity is O(log n), where n is the length of the array.",
  "source": "https://leetcode.com/problems/4sum",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0000-0099/0018.4Sum/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      1,
      0,
      -1,
      0,
      -2,
      2
     ],
     "target": 0
    },
    "expected": [
     [
      -2,
      -1,
      1,
      2
     ],
     [
      -2,
      0,
      0,
      2
     ],
     [
      -1,
      0,
      0,
      1
     ]
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      2,
      2,
      2,
      2,
      2
     ],
     "target": 8
    },
    "expected": [
     [
      2,
      2,
      2,
      2
     ]
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      0,
      0,
      0,
      0
     ],
     "target": 0
    },
    "expected": [
     [
      0,
      0,
      0,
      0
     ]
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "nums": [
     1,
     0,
     -1,
     0,
     -2,
     2
    ],
    "target": 0
   },
   {
    "nums": [
     2,
     2,
     2,
     2,
     2
    ],
    "target": 8
   },
   {
    "nums": [
     0,
     0,
     0,
     0
    ],
    "target": 0
   }
  ],
  "keys": [
   "nums",
   "target"
  ],
  "view": "execution",
  "time": "O(n³)",
  "space": "O(n) sorting workspace",
  "code": "function fourSum(nums, target) {\n  const n = nums.length;\n  const ans = [];\n  if (n < 4) {\n    return ans;\n  }\n  nums.sort((a, b) => a - b);\n  for (let i = 0; i < n - 3; ++i) {\n    if (i > 0 && nums[i] === nums[i - 1]) {\n      continue;\n    }\n    for (let j = i + 1; j < n - 2; ++j) {\n      if (j > i + 1 && nums[j] === nums[j - 1]) {\n        continue;\n      }\n      let [k, l] = [j + 1, n - 1];\n      while (k < l) {\n        const x = nums[i] + nums[j] + nums[k] + nums[l];\n        if (x < target) {\n          ++k;\n        } else if (x > target) {\n          --l;\n        } else {\n          ans.push([nums[i], nums[j], nums[k++], nums[l--]]);\n          while (k < l && nums[k] === nums[k - 1]) {\n            ++k;\n          }\n          while (k < l && nums[l] === nums[l + 1]) {\n            --l;\n          }\n        }\n      }\n    }\n  }\n  return ans;\n}",
  "entry": "fourSum"
 },
 {
  "number": 42,
  "id": "lc-42",
  "title": "Trapping Rain Water",
  "groups": [
   "Two Pointers"
  ],
  "group": "Two Pointers",
  "level": "Hard",
  "method": "Two pointers",
  "description": "Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.",
  "constraints": "\nn == height.length\n1 <= n <= 2 * 10^4\n0 <= height[i] <= 10^5",
  "approach": "Process the side with the lower known boundary. The water at that position is the boundary height minus the current bar.",
  "source": "https://leetcode.com/problems/trapping-rain-water",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0000-0099/0042.Trapping%20Rain%20Water/README_EN.md",
  "examples": [
   {
    "input": {
     "height": [
      0,
      1,
      0,
      2,
      1,
      0,
      1,
      3,
      2,
      1,
      2,
      1
     ]
    },
    "expected": 6,
    "origin": "Published example",
    "explanation": "The above elevation map (black section) is represented by array [0,1,0,2,1,0,1,3,2,1,2,1]. In this case, 6 units of rain water (blue section) are being trapped."
   },
   {
    "input": {
     "height": [
      4,
      2,
      0,
      3,
      2,
      5
     ]
    },
    "expected": 9,
    "origin": "Published example"
   },
   {
    "input": {
     "height": [
      3,
      0,
      3
     ]
    },
    "expected": 3,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "height": [
     0,
     1,
     0,
     2,
     1,
     0,
     1,
     3,
     2,
     1,
     2,
     1
    ]
   },
   {
    "height": [
     4,
     2,
     0,
     3,
     2,
     5
    ]
   },
   {
    "height": [
     3,
     0,
     3
    ]
   }
  ],
  "keys": [
   "height"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(1)",
  "code": "function trap(height) {\n  let left = 0,\n    right = height.length - 1,\n    leftMax = 0,\n    rightMax = 0,\n    water = 0;\n  while (left <= right) {\n    if (leftMax <= rightMax) {\n      leftMax = Math.max(leftMax, height[left]);\n      water += leftMax - height[left++];\n    } else {\n      rightMax = Math.max(rightMax, height[right]);\n      water += rightMax - height[right--];\n    }\n  }\n  return water;\n}",
  "entry": "trap"
 },
 {
  "number": 167,
  "id": "lc-167",
  "title": "Two Sum II - Input Array Is Sorted",
  "groups": [
   "Two Pointers"
  ],
  "group": "Two Pointers",
  "level": "Medium",
  "method": "Two pointers",
  "description": "You are given a 1-indexed array of integers numbers that is already sorted in non-decreasing order.\nFind two numbers such that they add up to a specific target number. Let these two numbers be numbers[index1] and numbers[index2] where 1 <= index1 < index2 <= numbers.length.\nReturn the indices of the two numbers index1 and index2 as an integer array [index1, index2] of length 2.\nThe tests are generated such that there is exactly one solution. You may not use the same element twice.\nYour solution must use only constant extra space.",
  "constraints": "\n2 <= numbers.length <= 3 * 10^4\n-1000 <= numbers[i] <= 1000\nnumbers is sorted in non-decreasing order.\n-1000 <= target <= 1000\nThe tests are generated such that there is exactly one solution.",
  "approach": "Compare the sum at both ends with the target. Move the smaller end inward when the sum is too low, or the larger end inward when it is too high. Return one-based indices.",
  "source": "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0100-0199/0167.Two%20Sum%20II%20-%20Input%20Array%20Is%20Sorted/README_EN.md",
  "examples": [
   {
    "input": {
     "numbers": [
      2,
      7,
      11,
      15
     ],
     "target": 9
    },
    "expected": [
     1,
     2
    ],
    "origin": "Published example",
    "explanation": "The sum of 2 and 7 is 9. Therefore, index1 = 1, index2 = 2. We return [1, 2]."
   },
   {
    "input": {
     "numbers": [
      2,
      3,
      4
     ],
     "target": 6
    },
    "expected": [
     1,
     3
    ],
    "origin": "Published example",
    "explanation": "The sum of 2 and 4 is 6. Therefore index1 = 1, index2 = 3. We return [1, 3]."
   },
   {
    "input": {
     "numbers": [
      -1,
      0
     ],
     "target": -1
    },
    "expected": [
     1,
     2
    ],
    "origin": "Published example",
    "explanation": "The sum of -1 and 0 is -1. Therefore index1 = 1, index2 = 2. We return [1, 2]."
   }
  ],
  "cases": [
   {
    "numbers": [
     2,
     7,
     11,
     15
    ],
    "target": 9
   },
   {
    "numbers": [
     2,
     3,
     4
    ],
    "target": 6
   },
   {
    "numbers": [
     -1,
     0
    ],
    "target": -1
   }
  ],
  "keys": [
   "numbers",
   "target"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(1)",
  "code": "function twoSum(numbers, target) {\n  let left = 0,\n    right = numbers.length - 1;\n  while (left < right) {\n    const sum = numbers[left] + numbers[right];\n    if (sum === target) return [left + 1, right + 1];\n    if (sum < target) left++;\n    else right--;\n  }\n  return [];\n}",
  "entry": "twoSum"
 },
 {
  "number": 141,
  "id": "lc-141",
  "title": "Linked List Cycle",
  "groups": [
   "Fast / Slow Pointers (LL)"
  ],
  "group": "Fast / Slow Pointers (LL)",
  "level": "Easy",
  "method": "Fast and slow pointers",
  "description": "Given head, the head of a linked list, determine if the linked list has a cycle in it.\nThere is a cycle in a linked list if there is some node in the list that can be reached again by continuously following the next pointer. Internally, pos is used to denote the index of the node that tail's next pointer is connected to. Note that pos is not passed as a parameter.\nReturn true if there is a cycle in the linked list. Otherwise, return false.",
  "constraints": "\nThe number of the nodes in the list is in the range [0, 10^4].\n-10^5 <= Node.val <= 10^5\npos is -1 or a valid index in the linked-list.\nFollow up: Can you solve it using O(1) (i.e. constant) memory?",
  "approach": "Advance one pointer by one link and the other by two. A meeting identifies a cycle, while reaching null proves the list ends.",
  "source": "https://leetcode.com/problems/linked-list-cycle",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0100-0199/0141.Linked%20List%20Cycle/README_EN.md",
  "examples": [
   {
    "input": {
     "head": [
      3,
      2,
      0,
      -4
     ],
     "pos": 1
    },
    "expected": true,
    "origin": "Published example",
    "explanation": "There is a cycle in the linked list, where the tail connects to the 1st node (0-indexed)."
   },
   {
    "input": {
     "head": [
      1,
      2
     ],
     "pos": 0
    },
    "expected": true,
    "origin": "Published example",
    "explanation": "There is a cycle in the linked list, where the tail connects to the 0th node."
   },
   {
    "input": {
     "head": [
      1
     ],
     "pos": -1
    },
    "expected": false,
    "origin": "Published example",
    "explanation": "There is no cycle in the linked list."
   }
  ],
  "cases": [
   {
    "head": [
     3,
     2,
     0,
     -4
    ],
    "pos": 1
   },
   {
    "head": [
     1,
     2
    ],
    "pos": 0
   },
   {
    "head": [
     1
    ],
    "pos": -1
   }
  ],
  "keys": [
   "head",
   "pos"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(1)",
  "code": "function hasCycle(head) {\n  let slow = head,\n    fast = head;\n  while (fast && fast.next) {\n    slow = slow.next;\n    fast = fast.next.next;\n    if (slow === fast) return true;\n  }\n  return false;\n}",
  "entry": "hasCycle"
 },
 {
  "number": 142,
  "id": "lc-142",
  "title": "Linked List Cycle II",
  "groups": [
   "Fast / Slow Pointers (LL)"
  ],
  "group": "Fast / Slow Pointers (LL)",
  "level": "Medium",
  "method": "Two Pointers",
  "description": "Given the head of a linked list, return the node where the cycle begins. If there is no cycle, return null.\nThere is a cycle in a linked list if there is some node in the list that can be reached again by continuously following the next pointer. Internally, pos is used to denote the index of the node that tail's next pointer is connected to (0-indexed). It is -1 if there is no cycle. Note that pos is not passed as a parameter.\nDo not modify the linked list.",
  "constraints": "\nThe number of the nodes in the list is in the range [0, 10^4].\n-10^5 <= Node.val <= 10^5\npos is -1 or a valid index in the linked-list.\nFollow up: Can you solve it using O(1) (i.e. constant) memory?",
  "approach": "We first use the fast and slow pointers to judge whether the linked list has a ring. If there is a ring, the fast and slow pointers will definitely meet, and the meeting node must be in the ring.\n\nIf there is no ring, the fast pointer will reach the tail of the linked list first, and return `null` directly.\n\nIf there is a ring, we then define an answer pointer ans to point to the head of the linked list, and then let ans and the slow pointer move forward together, moving one step at a time, until ans and the slow pointer meet, and the meeting node is the ring entrance node.\n\nWhy can this find the entrance node of the ring?\n\nLet's assume that the distance from the head node of the linked list to the entrance of the ring is x, the distance from the entrance of the ring to the meeting node is y, and the distance from the meeting node to the entrance of the ring is z. Then the distance traveled by the slow pointer is x + y, and the distance traveled by the fast pointer is x + y + k × (y + z), where k is the number of times the fast pointer goes around the ring.\n\n<p><img src=\"https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/0100-0199/0142.Linked%20List%20Cycle%20II/images/linked-list-cycle-ii.png\" /></p>\n\nBecause the speed of the fast pointer is twice that of the slow pointer, it is 2 × (x + y) = x + y + k × (y + z), which can be deduced that x + y = k × (y + z), that is x = (k - 1) × (y + z) + z.\n\nThat is to say, if we define an answer pointer ans to point to the head of the linked list, and the ans and the slow pointer move forward together, they will definitely meet at the ring entrance.\n\nThe time complexity is O(n), and the space complexity is O(1), where n is the number of nodes in the linked list.",
  "source": "https://leetcode.com/problems/linked-list-cycle-ii",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0100-0199/0142.Linked%20List%20Cycle%20II/README_EN.md",
  "examples": [
   {
    "input": {
     "head": [
      3,
      2,
      0,
      -4
     ],
     "pos": 1
    },
    "expected": 1,
    "origin": "Published example",
    "explanation": "There is a cycle in the linked list, where tail connects to the second node."
   },
   {
    "input": {
     "head": [
      1,
      2
     ],
     "pos": 0
    },
    "expected": 0,
    "origin": "Published example",
    "explanation": "There is a cycle in the linked list, where tail connects to the first node."
   },
   {
    "input": {
     "head": [
      1
     ],
     "pos": -1
    },
    "expected": -1,
    "origin": "Published example",
    "explanation": "There is no cycle in the linked list."
   }
  ],
  "cases": [
   {
    "head": [
     3,
     2,
     0,
     -4
    ],
    "pos": 1
   },
   {
    "head": [
     1,
     2
    ],
    "pos": 0
   },
   {
    "head": [
     1
    ],
    "pos": -1
   }
  ],
  "keys": [
   "head",
   "pos"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(1)",
  "code": "function detectCycle(head) {\n  let [slow, fast] = [head, head];\n  while (fast && fast.next) {\n    slow = slow.next;\n    fast = fast.next.next;\n    if (slow === fast) {\n      let ans = head;\n      while (ans !== slow) {\n        ans = ans.next;\n        slow = slow.next;\n      }\n      return ans;\n    }\n  }\n  return null;\n}",
  "entry": "detectCycle"
 },
 {
  "number": 19,
  "id": "lc-19",
  "title": "Remove Nth Node From End of List",
  "groups": [
   "Fast / Slow Pointers (LL)"
  ],
  "group": "Fast / Slow Pointers (LL)",
  "level": "Medium",
  "method": "Fast and Slow Pointers",
  "description": "Given the head of a linked list, remove the n^th node from the end of the list and return its head.",
  "constraints": "\nThe number of nodes in the list is sz.\n1 <= sz <= 30\n0 <= Node.val <= 100\n1 <= n <= sz\nFollow up: Could you do this in one pass?",
  "approach": "We define two pointers `fast` and `slow`, both initially pointing to the dummy head node of the linked list.\n\nNext, the `fast` pointer moves forward n steps first, then `fast` and `slow` pointers move forward together until the `fast` pointer reaches the end of the linked list. At this point, the node pointed to by `slow.next` is the predecessor of the n-th node from the end, and we can delete it.\n\nThe time complexity is O(n), and the space complexity is O(1), where n is the length of the linked list.",
  "source": "https://leetcode.com/problems/remove-nth-node-from-end-of-list",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0000-0099/0019.Remove%20Nth%20Node%20From%20End%20of%20List/README_EN.md",
  "examples": [
   {
    "input": {
     "head": [
      1,
      2,
      3,
      4,
      5
     ],
     "n": 2
    },
    "expected": [
     1,
     2,
     3,
     5
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "head": [
      1
     ],
     "n": 1
    },
    "expected": [],
    "origin": "Published example"
   },
   {
    "input": {
     "head": [
      1,
      2
     ],
     "n": 1
    },
    "expected": [
     1
    ],
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "head": [
     1,
     2,
     3,
     4,
     5
    ],
    "n": 2
   },
   {
    "head": [
     1
    ],
    "n": 1
   },
   {
    "head": [
     1,
     2
    ],
    "n": 1
   }
  ],
  "keys": [
   "head",
   "n"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(1)",
  "code": "function removeNthFromEnd(head, n) {\n  const dummy = new ListNode(0, head);\n  let fast = dummy;\n  let slow = dummy;\n  while (n--) {\n    fast = fast.next;\n  }\n  while (fast.next) {\n    slow = slow.next;\n    fast = fast.next;\n  }\n  slow.next = slow.next.next;\n  return dummy.next;\n}",
  "entry": "removeNthFromEnd"
 },
 {
  "number": 876,
  "id": "lc-876",
  "title": "Middle of the Linked List",
  "groups": [
   "Fast / Slow Pointers (LL)"
  ],
  "group": "Fast / Slow Pointers (LL)",
  "level": "Easy",
  "method": "Fast and Slow Pointers",
  "description": "Given the head of a singly linked list, return the middle node of the linked list.\nIf there are two middle nodes, return the second middle node.",
  "constraints": "\nThe number of nodes in the list is in the range [1, 100].\n1 <= Node.val <= 100",
  "approach": "We define two pointers fast and slow, both initially pointing to the head of the linked list.\n\nThe fast pointer fast moves two steps at a time, while the slow pointer slow moves one step at a time. When the fast pointer reaches the end of the linked list, the node pointed to by the slow pointer is the middle node.\n\nThe time complexity is O(n), and the space complexity is O(1), where n is the length of the linked list.",
  "source": "https://leetcode.com/problems/middle-of-the-linked-list",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0800-0899/0876.Middle%20of%20the%20Linked%20List/README_EN.md",
  "examples": [
   {
    "input": {
     "head": [
      1,
      2,
      3,
      4,
      5
     ]
    },
    "expected": [
     3,
     4,
     5
    ],
    "origin": "Published example",
    "explanation": "The middle node of the list is node 3."
   },
   {
    "input": {
     "head": [
      1,
      2,
      3,
      4,
      5,
      6
     ]
    },
    "expected": [
     4,
     5,
     6
    ],
    "origin": "Published example",
    "explanation": "Since the list has two middle nodes with values 3 and 4, we return the second one."
   },
   {
    "input": {
     "head": [
      7
     ]
    },
    "expected": [
     7
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "head": [
     1,
     2,
     3,
     4,
     5
    ]
   },
   {
    "head": [
     1,
     2,
     3,
     4,
     5,
     6
    ]
   },
   {
    "head": [
     7
    ]
   }
  ],
  "keys": [
   "head"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(1)",
  "code": "function middleNode(head) {\n  let fast = head,\n    slow = head;\n  while (fast != null && fast.next != null) {\n    fast = fast.next.next;\n    slow = slow.next;\n  }\n  return slow;\n}",
  "entry": "middleNode"
 },
 {
  "number": 160,
  "id": "lc-160",
  "title": "Intersection of Two Linked Lists",
  "groups": [
   "Fast / Slow Pointers (LL)"
  ],
  "group": "Fast / Slow Pointers (LL)",
  "level": "Easy",
  "method": "Two Pointers",
  "description": "Given the heads of two singly linked-lists headA and headB, return the node at which the two lists intersect. If the two linked lists have no intersection at all, return null.\nFor example, the following two linked lists begin to intersect at node c1:\nThe test cases are generated such that there are no cycles anywhere in the entire linked structure.\nNote that the linked lists must retain their original structure after the function returns.\nCustom Judge:\nThe inputs to the judge are given as follows (your program is not given these inputs):\nintersectVal - The value of the node where the intersection occurs. This is 0 if there is no intersected node.\nlistA - The first linked list.\nlistB - The second linked list.\nskipA - The number of nodes to skip ahead in listA (starting from the head) to get to the intersected node.\nskipB - The number of nodes to skip ahead in listB (starting from the head) to get to the intersected node.\nThe judge will then create the linked structure based on these inputs and pass the two heads, headA and headB to your program. If you correctly return the intersected node, then your solution will be accepted.",
  "constraints": "\nThe number of nodes of listA is in the m.\nThe number of nodes of listB is in the n.\n1 <= m, n <= 3 * 10^4\n1 <= Node.val <= 10^5\n0 <= skipA <= m\n0 <= skipB <= n\nintersectVal is 0 if listA and listB do not intersect.\nintersectVal == listA[skipA] == listB[skipB] if listA and listB intersect.\nFollow up: Could you write a solution that runs in O(m + n) time and use only O(1) memory?",
  "approach": "We use two pointers a and b to point to the heads of the two linked lists headA and headB, respectively.\n\nTraverse the linked lists simultaneously. When a reaches the end of headA, redirect it to the head of headB. Similarly, when b reaches the end of headB, redirect it to the head of headA.\n\nIf the two pointers meet, the node they point to is the first common node. If they do not meet, it means the two linked lists have no common nodes, and both pointers will point to `null`. Return either pointer.\n\nThe time complexity is O(m + n), and the space complexity is O(1), where m and n are the lengths of the linked lists headA and headB, respectively.",
  "source": "https://leetcode.com/problems/intersection-of-two-linked-lists",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0100-0199/0160.Intersection%20of%20Two%20Linked%20Lists/README_EN.md",
  "examples": [
   {
    "input": {
     "intersectVal": 8,
     "listA": [
      4,
      1,
      8,
      4,
      5
     ],
     "listB": [
      5,
      6,
      1,
      8,
      4,
      5
     ],
     "skipA": 2,
     "skipB": 3
    },
    "expected": 8,
    "origin": "Published example",
    "explanation": "The intersected node's value is 8 (note that this must not be 0 if the two lists intersect).\nFrom the head of A, it reads as [4,1,8,4,5]. From the head of B, it reads as [5,6,1,8,4,5]. There are 2 nodes before the intersected node in A; There are 3 nodes before the intersected node in B.\n- Note that the intersected node's value is not 1 because the nodes with value 1 in A and B (2nd node in A and 3rd node in B) are different node references. In other words, they point to two different locations in memory, while the nodes with value 8 in A and B (3rd node in A and 4th node in B) point to the same location in memory."
   },
   {
    "input": {
     "intersectVal": 2,
     "listA": [
      1,
      9,
      1,
      2,
      4
     ],
     "listB": [
      3,
      2,
      4
     ],
     "skipA": 3,
     "skipB": 1
    },
    "expected": 2,
    "origin": "Published example",
    "explanation": "The intersected node's value is 2 (note that this must not be 0 if the two lists intersect).\nFrom the head of A, it reads as [1,9,1,2,4]. From the head of B, it reads as [3,2,4]. There are 3 nodes before the intersected node in A; There are 1 node before the intersected node in B."
   },
   {
    "input": {
     "intersectVal": 0,
     "listA": [
      2,
      6,
      4
     ],
     "listB": [
      1,
      5
     ],
     "skipA": 3,
     "skipB": 2
    },
    "expected": null,
    "origin": "Published example",
    "explanation": "From the head of A, it reads as [2,6,4]. From the head of B, it reads as [1,5]. Since the two lists do not intersect, intersectVal must be 0, while skipA and skipB can be arbitrary values.\nExplanation: The two lists do not intersect, so return null."
   }
  ],
  "cases": [
   {
    "intersectVal": 8,
    "listA": [
     4,
     1,
     8,
     4,
     5
    ],
    "listB": [
     5,
     6,
     1,
     8,
     4,
     5
    ],
    "skipA": 2,
    "skipB": 3
   },
   {
    "intersectVal": 2,
    "listA": [
     1,
     9,
     1,
     2,
     4
    ],
    "listB": [
     3,
     2,
     4
    ],
    "skipA": 3,
    "skipB": 1
   },
   {
    "intersectVal": 0,
    "listA": [
     2,
     6,
     4
    ],
    "listB": [
     1,
     5
    ],
    "skipA": 3,
    "skipB": 2
   }
  ],
  "keys": [
   "intersectVal",
   "listA",
   "listB",
   "skipA",
   "skipB"
  ],
  "view": "execution",
  "time": "O(n + m)",
  "space": "O(1)",
  "code": "function getIntersectionNode(headA, headB) {\n  let [a, b] = [headA, headB];\n  while (a !== b) {\n    a = a ? a.next : headB;\n    b = b ? b.next : headA;\n  }\n  return a;\n}",
  "entry": "getIntersectionNode"
 },
 {
  "number": 234,
  "id": "lc-234",
  "title": "Palindrome Linked List",
  "groups": [
   "Fast / Slow Pointers (LL)"
  ],
  "group": "Fast / Slow Pointers (LL)",
  "level": "Easy",
  "method": "Fast and Slow Pointers",
  "description": "Given the head of a singly linked list, return true if it is a palindrome or false otherwise.",
  "constraints": "\nThe number of nodes in the list is in the range [1, 10^5].\n0 <= Node.val <= 9\nFollow up: Could you do it in O(n) time and O(1) space?",
  "approach": "We can use fast and slow pointers to find the middle of the linked list, then reverse the right half of the list. After that, we traverse both halves simultaneously, checking if the corresponding node values are equal. If any pair of values is unequal, it's not a palindrome linked list; otherwise, it is a palindrome linked list.\n\nThe time complexity is O(n), and the space complexity is O(1), where n is the length of the linked list.",
  "source": "https://leetcode.com/problems/palindrome-linked-list",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0200-0299/0234.Palindrome%20Linked%20List/README_EN.md",
  "examples": [
   {
    "input": {
     "head": [
      1,
      2,
      2,
      1
     ]
    },
    "expected": true,
    "origin": "Published example"
   },
   {
    "input": {
     "head": [
      1,
      2
     ]
    },
    "expected": false,
    "origin": "Published example"
   },
   {
    "input": {
     "head": [
      5
     ]
    },
    "expected": true,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "head": [
     1,
     2,
     2,
     1
    ]
   },
   {
    "head": [
     1,
     2
    ]
   },
   {
    "head": [
     5
    ]
   }
  ],
  "keys": [
   "head"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(1)",
  "code": "function isPalindrome(head) {\n  let slow = head,\n    fast = head.next;\n  while (fast != null && fast.next != null) {\n    slow = slow.next;\n    fast = fast.next.next;\n  }\n  let cur = slow.next;\n  slow.next = null;\n  let prev = null;\n  while (cur != null) {\n    let t = cur.next;\n    cur.next = prev;\n    prev = cur;\n    cur = t;\n  }\n  while (prev != null) {\n    if (prev.val != head.val) return false;\n    prev = prev.next;\n    head = head.next;\n  }\n  return true;\n}",
  "entry": "isPalindrome"
 },
 {
  "number": 33,
  "id": "lc-33",
  "title": "Search in Rotated Sorted Array",
  "groups": [
   "Binary Search (Sorted Data)"
  ],
  "group": "Binary Search (Sorted Data)",
  "level": "Medium",
  "method": "Binary Search",
  "description": "There is an integer array nums sorted in ascending order (with distinct values).\nPrior to being passed to your function, nums is possibly left rotated at an unknown index k (1 <= k < nums.length) such that the resulting array is [nums[k], nums[k+1], ..., nums[n-1], nums[0], nums[1], ..., nums[k-1]] (0-indexed). For example, [0,1,2,4,5,6,7] might be left rotated by 3 indices and become [4,5,6,7,0,1,2].\nGiven the array nums after the possible rotation and an integer target, return the index of target if it is in nums, or -1 if it is not in nums.\nYou must write an algorithm with O(log n) runtime complexity.",
  "constraints": "\n1 <= nums.length <= 5000\n-10^4 <= nums[i] <= 10^4\nAll values of nums are unique.\nnums is an ascending array that is possibly rotated.\n-10^4 <= target <= 10^4",
  "approach": "We use binary search to divide the array into two parts, [left,.. mid] and [mid + 1,.. right]. At this point, we can find that one part must be sorted.\n\nTherefore, we can determine whether target is in this part based on the sorted part:\n\n- If the elements in the range [0,.. mid] form a sorted array:\n    - If nums[0] ≤ target ≤ nums[mid], then our search range can be narrowed down to [left,.. mid];\n    - Otherwise, search in [mid + 1,.. right];\n- If the elements in the range [mid + 1, n - 1] form a sorted array:\n    - If nums[mid] \\lt target ≤ nums[n - 1], then our search range can be narrowed down to [mid + 1,.. right];\n    - Otherwise, search in [left,.. mid].\n\nThe termination condition for binary search is left \\geq right. If at the end we find that nums[left] is not equal to target, it means that there is no element with a value of target in the array, and we return -1. Otherwise, we return the index left.\n\nThe time complexity is O(log n), and the space complexity is O(1), where n is the length of the array nums.",
  "source": "https://leetcode.com/problems/search-in-rotated-sorted-array",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0000-0099/0033.Search%20in%20Rotated%20Sorted%20Array/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      4,
      5,
      6,
      7,
      0,
      1,
      2
     ],
     "target": 0
    },
    "expected": 4,
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      4,
      5,
      6,
      7,
      0,
      1,
      2
     ],
     "target": 3
    },
    "expected": -1,
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      1
     ],
     "target": 0
    },
    "expected": -1,
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "nums": [
     4,
     5,
     6,
     7,
     0,
     1,
     2
    ],
    "target": 0
   },
   {
    "nums": [
     4,
     5,
     6,
     7,
     0,
     1,
     2
    ],
    "target": 3
   },
   {
    "nums": [
     1
    ],
    "target": 0
   }
  ],
  "keys": [
   "nums",
   "target"
  ],
  "view": "execution",
  "time": "O(log n)",
  "space": "O(1)",
  "code": "function search(nums, target) {\n  const n = nums.length;\n  let left = 0,\n    right = n - 1;\n  while (left < right) {\n    const mid = (left + right) >> 1;\n    if (nums[0] <= nums[mid]) {\n      if (nums[0] <= target && target <= nums[mid]) {\n        right = mid;\n      } else {\n        left = mid + 1;\n      }\n    } else {\n      if (nums[mid] < target && target <= nums[n - 1]) {\n        left = mid + 1;\n      } else {\n        right = mid;\n      }\n    }\n  }\n  return nums[left] == target ? left : -1;\n}",
  "entry": "search"
 },
 {
  "number": 34,
  "id": "lc-34",
  "title": "Find First and Last Position of Element in Sorted Array",
  "groups": [
   "Binary Search (Sorted Data)"
  ],
  "group": "Binary Search (Sorted Data)",
  "level": "Medium",
  "method": "Binary Search",
  "description": "Given an array of integers nums sorted in non-decreasing order, find the starting and ending position of a given target value.\nIf target is not found in the array, return [-1, -1].\nYou must write an algorithm with O(log n) runtime complexity.",
  "constraints": "\n0 <= nums.length <= 10^5\n-10^9 <= nums[i] <= 10^9\nnums is a non-decreasing array.\n-10^9 <= target <= 10^9",
  "approach": "We can perform two binary searches to find the left boundary and the right boundary.\n\nThe time complexity is O(log n), and the space complexity is O(1), where n is the length of the array nums.",
  "source": "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0000-0099/0034.Find%20First%20and%20Last%20Position%20of%20Element%20in%20Sorted%20Array/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      5,
      7,
      7,
      8,
      8,
      10
     ],
     "target": 8
    },
    "expected": [
     3,
     4
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      5,
      7,
      7,
      8,
      8,
      10
     ],
     "target": 6
    },
    "expected": [
     -1,
     -1
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [],
     "target": 0
    },
    "expected": [
     -1,
     -1
    ],
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "nums": [
     5,
     7,
     7,
     8,
     8,
     10
    ],
    "target": 8
   },
   {
    "nums": [
     5,
     7,
     7,
     8,
     8,
     10
    ],
    "target": 6
   },
   {
    "nums": [],
    "target": 0
   }
  ],
  "keys": [
   "nums",
   "target"
  ],
  "view": "execution",
  "time": "O(log n)",
  "space": "O(1)",
  "code": "function searchRange(nums, target) {\n  const search = (x) => {\n    let [left, right] = [0, nums.length];\n    while (left < right) {\n      const mid = (left + right) >> 1;\n      if (nums[mid] >= x) {\n        right = mid;\n      } else {\n        left = mid + 1;\n      }\n    }\n    return left;\n  };\n  const l = search(target);\n  const r = search(target + 1);\n  return l === r ? [-1, -1] : [l, r - 1];\n}",
  "entry": "searchRange"
 },
 {
  "number": 35,
  "id": "lc-35",
  "title": "Search Insert Position",
  "groups": [
   "Binary Search (Sorted Data)"
  ],
  "group": "Binary Search (Sorted Data)",
  "level": "Easy",
  "method": "Binary Search",
  "description": "Given a sorted array of distinct integers and a target value, return the index if the target is found. If not, return the index where it would be if it were inserted in order.\nYou must write an algorithm with O(log n) runtime complexity.",
  "constraints": "\n1 <= nums.length <= 10^4\n-10^4 <= nums[i] <= 10^4\nnums contains distinct values sorted in ascending order.\n-10^4 <= target <= 10^4",
  "approach": "Since the array nums is already sorted, we can use the binary search method to find the insertion position of the target value target.\n\nThe time complexity is O(log n), and the space complexity is O(1), where n is the length of the array nums.",
  "source": "https://leetcode.com/problems/search-insert-position",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0000-0099/0035.Search%20Insert%20Position/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      1,
      3,
      5,
      6
     ],
     "target": 5
    },
    "expected": 2,
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      1,
      3,
      5,
      6
     ],
     "target": 2
    },
    "expected": 1,
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      1,
      3,
      5,
      6
     ],
     "target": 7
    },
    "expected": 4,
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "nums": [
     1,
     3,
     5,
     6
    ],
    "target": 5
   },
   {
    "nums": [
     1,
     3,
     5,
     6
    ],
    "target": 2
   },
   {
    "nums": [
     1,
     3,
     5,
     6
    ],
    "target": 7
   }
  ],
  "keys": [
   "nums",
   "target"
  ],
  "view": "execution",
  "time": "O(log n)",
  "space": "O(1)",
  "code": "function searchInsert(nums, target) {\n  let [l, r] = [0, nums.length];\n  while (l < r) {\n    const mid = (l + r) >> 1;\n    if (nums[mid] >= target) {\n      r = mid;\n    } else {\n      l = mid + 1;\n    }\n  }\n  return l;\n}",
  "entry": "searchInsert"
 },
 {
  "number": 153,
  "id": "lc-153",
  "title": "Find Minimum in Rotated Sorted Array",
  "groups": [
   "Binary Search (Sorted Data)"
  ],
  "group": "Binary Search (Sorted Data)",
  "level": "Medium",
  "method": "Binary Search",
  "description": "Suppose an array of length n sorted in ascending order is rotated between 1 and n times. For example, the array nums = [0,1,2,4,5,6,7] might become:\n[4,5,6,7,0,1,2] if it was rotated 4 times.\n[0,1,2,4,5,6,7] if it was rotated 7 times.\nNotice that rotating an array [a[0], a[1], a[2], ..., a[n-1]] 1 time results in the array [a[n-1], a[0], a[1], a[2], ..., a[n-2]].\nGiven the sorted rotated array nums of unique elements, return the minimum element of this array.\nYou must write an algorithm that runs in O(log n) time.",
  "constraints": "\nn == nums.length\n1 <= n <= 5000\n-5000 <= nums[i] <= 5000\nAll the integers of nums are unique.\nnums is sorted and rotated between 1 and n times.",
  "approach": "We can use binary search to solve this problem.\n\nFirst, we define two pointers l and r pointing to the start and end of the array respectively. Then we enter a loop until l is no longer less than r.\n\nIn each iteration, we calculate the middle position mid and compare nums[mid] with nums[n-1]. If nums[mid] is greater than nums[n-1], the minimum value is to the right of mid, so we update l to mid + 1. Otherwise, the minimum value is at mid or to its left, so we update r to mid. When the loop ends, pointer l will point to the minimum value, and we return nums[l].\n\nThe time complexity is O(log n), and the space complexity is O(1), where n is the length of array nums.",
  "source": "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0100-0199/0153.Find%20Minimum%20in%20Rotated%20Sorted%20Array/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      3,
      4,
      5,
      1,
      2
     ]
    },
    "expected": 1,
    "origin": "Published example",
    "explanation": "The original array was [1,2,3,4,5] rotated 3 times."
   },
   {
    "input": {
     "nums": [
      4,
      5,
      6,
      7,
      0,
      1,
      2
     ]
    },
    "expected": 0,
    "origin": "Published example",
    "explanation": "The original array was [0,1,2,4,5,6,7] and it was rotated 4 times."
   },
   {
    "input": {
     "nums": [
      11,
      13,
      15,
      17
     ]
    },
    "expected": 11,
    "origin": "Published example",
    "explanation": "The original array was [11,13,15,17] and it was rotated 4 times."
   }
  ],
  "cases": [
   {
    "nums": [
     3,
     4,
     5,
     1,
     2
    ]
   },
   {
    "nums": [
     4,
     5,
     6,
     7,
     0,
     1,
     2
    ]
   },
   {
    "nums": [
     11,
     13,
     15,
     17
    ]
   }
  ],
  "keys": [
   "nums"
  ],
  "view": "execution",
  "time": "O(log n)",
  "space": "O(1)",
  "code": "function findMin(nums) {\n  let l = 0,\n    r = nums.length - 1;\n  while (l < r) {\n    let mid = (l + r) >> 1;\n    if (nums[mid] > nums[nums.length - 1]) {\n      l = mid + 1;\n    } else {\n      r = mid;\n    }\n  }\n  return nums[l];\n}",
  "entry": "findMin"
 },
 {
  "number": 162,
  "id": "lc-162",
  "title": "Find Peak Element",
  "groups": [
   "Binary Search (Sorted Data)"
  ],
  "group": "Binary Search (Sorted Data)",
  "level": "Medium",
  "method": "Binary Search",
  "description": "A peak element is an element that is strictly greater than its neighbors.\nGiven a 0-indexed integer array nums, find a peak element, and return its index. If the array contains multiple peaks, return the index to any of the peaks.\nYou may imagine that nums[-1] = nums[n] = -∞. In other words, an element is always considered to be strictly greater than a neighbor that is outside the array.\nYou must write an algorithm that runs in O(log n) time.",
  "constraints": "\n1 <= nums.length <= 1000\n-2^31 <= nums[i] <= 2^31 - 1\nnums[i] != nums[i + 1] for all valid i.",
  "approach": "We define the left boundary of binary search as left=0 and the right boundary as right=n-1, where n is the length of the array. In each step of binary search, we find the middle element mid of the current interval, and compare the values of mid and its right neighbor mid+1:\n\n- If the value of mid is greater than the value of mid+1, there exists a peak element on the left side, and we update the right boundary right to mid.\n- Otherwise, there exists a peak element on the right side, and we update the left boundary left to mid+1.\n- Finally, when the left boundary left is equal to the right boundary right, we have found the peak element of the array.\n\nThe time complexity is O(log n), and the space complexity is O(1), where n is the length of the array nums. Each step of binary search can reduce the search interval by half, so the time complexity is O(log n).",
  "source": "https://leetcode.com/problems/find-peak-element",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0100-0199/0162.Find%20Peak%20Element/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      1,
      2,
      3,
      1
     ]
    },
    "expected": 2,
    "origin": "Published example",
    "explanation": "3 is a peak element and your function should return the index number 2."
   },
   {
    "input": {
     "nums": [
      1,
      2,
      1,
      3,
      5,
      6,
      4
     ]
    },
    "expected": 5,
    "origin": "Published example",
    "explanation": "Your function can return either index number 1 where the peak element is 2, or index number 5 where the peak element is 6."
   },
   {
    "input": {
     "nums": [
      4
     ]
    },
    "expected": 0,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "nums": [
     1,
     2,
     3,
     1
    ]
   },
   {
    "nums": [
     1,
     2,
     1,
     3,
     5,
     6,
     4
    ]
   },
   {
    "nums": [
     4
    ]
   }
  ],
  "keys": [
   "nums"
  ],
  "view": "execution",
  "time": "O(log n)",
  "space": "O(1)",
  "code": "function findPeakElement(nums) {\n  let [left, right] = [0, nums.length - 1];\n  while (left < right) {\n    const mid = (left + right) >> 1;\n    if (nums[mid] > nums[mid + 1]) {\n      right = mid;\n    } else {\n      left = mid + 1;\n    }\n  }\n  return left;\n}",
  "entry": "findPeakElement"
 },
 {
  "number": 704,
  "id": "lc-704",
  "title": "Binary Search",
  "groups": [
   "Binary Search (Sorted Data)"
  ],
  "group": "Binary Search (Sorted Data)",
  "level": "Easy",
  "method": "Binary Search",
  "description": "Given an array of integers nums which is sorted in ascending order, and an integer target, write a function to search target in nums. If target exists, then return its index. Otherwise, return -1.\nYou must write an algorithm with O(log n) runtime complexity.",
  "constraints": "\n1 <= nums.length <= 10^4\n-10^4 < nums[i], target < 10^4\nAll the integers in nums are unique.\nnums is sorted in ascending order.",
  "approach": "We define the left boundary l=0 and the right boundary r=n-1 for binary search.\n\nIn each iteration, we calculate the middle position mid=(l+r)/2, then compare the size of nums[mid] and target.\n\n- If nums[mid] \\geq target, it means target is in the left half, so we move the right boundary r to mid;\n- Otherwise, it means target is in the right half, so we move the left boundary l to mid+1.\n\nThe loop ends when l<r, at this point nums[l] is the target value we are looking for. If nums[l]=target, return l; otherwise, return -1.\n\nThe time complexity is O(log n), and the space complexity is O(1), where n is the length of the array nums.",
  "source": "https://leetcode.com/problems/binary-search",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0700-0799/0704.Binary%20Search/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      -1,
      0,
      3,
      5,
      9,
      12
     ],
     "target": 9
    },
    "expected": 4,
    "origin": "Published example",
    "explanation": "9 exists in nums and its index is 4"
   },
   {
    "input": {
     "nums": [
      -1,
      0,
      3,
      5,
      9,
      12
     ],
     "target": 2
    },
    "expected": -1,
    "origin": "Published example",
    "explanation": "2 does not exist in nums so return -1"
   },
   {
    "input": {
     "nums": [
      9
     ],
     "target": 9
    },
    "expected": 0,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "nums": [
     -1,
     0,
     3,
     5,
     9,
     12
    ],
    "target": 9
   },
   {
    "nums": [
     -1,
     0,
     3,
     5,
     9,
     12
    ],
    "target": 2
   },
   {
    "nums": [
     9
    ],
    "target": 9
   }
  ],
  "keys": [
   "nums",
   "target"
  ],
  "view": "execution",
  "time": "O(log n)",
  "space": "O(1)",
  "code": "function search(nums, target) {\n  let [l, r] = [0, nums.length - 1];\n  while (l < r) {\n    const mid = (l + r) >> 1;\n    if (nums[mid] >= target) {\n      r = mid;\n    } else {\n      l = mid + 1;\n    }\n  }\n  return nums[l] === target ? l : -1;\n}",
  "entry": "search"
 },
 {
  "number": 875,
  "id": "lc-875",
  "title": "Koko Eating Bananas",
  "groups": [
   "Binary Search on Answer"
  ],
  "group": "Binary Search on Answer",
  "level": "Medium",
  "method": "Binary Search",
  "description": "Koko loves to eat bananas. There are n piles of bananas, the i^th pile has piles[i] bananas. The guards have gone and will come back in h hours.\nKoko can decide her bananas-per-hour eating speed of k. Each hour, she chooses some pile of bananas and eats k bananas from that pile. If the pile has less than k bananas, she eats all of them instead and will not eat any more bananas during this hour.\nKoko likes to eat slowly but still wants to finish eating all the bananas before the guards return.\nReturn the minimum integer k such that she can eat all the bananas within h hours.",
  "constraints": "\n1 <= piles.length <= 10^4\npiles.length <= h <= 10^9\n1 <= piles[i] <= 10^9",
  "approach": "We notice that if Koko can eat all the bananas at a speed of k within h hours, then she can also eat all the bananas at a speed of k' > k within h hours. This shows monotonicity, so we can use binary search to find the smallest k that satisfies the condition.\n\nWe define the left boundary of the binary search as l = 1, and the right boundary as r = max(piles). For each binary search, we take the middle value mid = \\frac{l + r}{2}, and then calculate the time s required to eat bananas at a speed of mid. If s ≤ h, it means that the speed of mid can meet the condition, and we update the right boundary r to mid; otherwise, we update the left boundary l to mid + 1. Finally, when l = r, we find the smallest k that satisfies the condition.\n\nThe time complexity is O(n log M), and the space complexity is O(1), where n and M are the length and maximum value of the array piles respectively.",
  "source": "https://leetcode.com/problems/koko-eating-bananas",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0800-0899/0875.Koko%20Eating%20Bananas/README_EN.md",
  "examples": [
   {
    "input": {
     "piles": [
      3,
      6,
      7,
      11
     ],
     "h": 8
    },
    "expected": 4,
    "origin": "Published example"
   },
   {
    "input": {
     "piles": [
      30,
      11,
      23,
      4,
      20
     ],
     "h": 5
    },
    "expected": 30,
    "origin": "Published example"
   },
   {
    "input": {
     "piles": [
      30,
      11,
      23,
      4,
      20
     ],
     "h": 6
    },
    "expected": 23,
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "piles": [
     3,
     6,
     7,
     11
    ],
    "h": 8
   },
   {
    "piles": [
     30,
     11,
     23,
     4,
     20
    ],
    "h": 5
   },
   {
    "piles": [
     30,
     11,
     23,
     4,
     20
    ],
    "h": 6
   }
  ],
  "keys": [
   "piles",
   "h"
  ],
  "view": "execution",
  "time": "O(n log search range)",
  "space": "O(1)",
  "code": "function minEatingSpeed(piles, h) {\n  let [l, r] = [1, Math.max(...piles)];\n  while (l < r) {\n    const mid = (l + r) >> 1;\n    const s = piles.map((x) => Math.ceil(x / mid)).reduce((a, b) => a + b);\n    if (s <= h) {\n      r = mid;\n    } else {\n      l = mid + 1;\n    }\n  }\n  return l;\n}",
  "entry": "minEatingSpeed"
 },
 {
  "number": 1011,
  "id": "lc-1011",
  "title": "Capacity To Ship Packages Within D Days",
  "groups": [
   "Binary Search on Answer"
  ],
  "group": "Binary Search on Answer",
  "level": "Medium",
  "method": "Binary Search on Answer",
  "description": "A conveyor belt has packages that must be shipped from one port to another within days days.\nThe i^th package on the conveyor belt has a weight of weights[i]. Each day, we load the ship with packages on the conveyor belt (in the order given by weights). We may not load more weight than the maximum weight capacity of the ship.\nReturn the least weight capacity of the ship that will result in all the packages on the conveyor belt being shipped within days days.",
  "constraints": "\n1 <= days <= weights.length <= 5 * 10^4\n1 <= weights[i] <= 500",
  "approach": "Binary-search the smallest capacity that can deliver the weights in order. Simulate the number of days needed at each capacity.",
  "source": "https://leetcode.com/problems/capacity-to-ship-packages-within-d-days",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/1000-1099/1011.Capacity%20To%20Ship%20Packages%20Within%20D%20Days/README_EN.md",
  "examples": [
   {
    "input": {
     "weights": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10
     ],
     "days": 5
    },
    "expected": 15,
    "origin": "Published example",
    "explanation": "A ship capacity of 15 is the minimum to ship all the packages in 5 days like this:\n1st day: 1, 2, 3, 4, 5\n2nd day: 6, 7\n3rd day: 8\n4th day: 9\n5th day: 10\n\nNote that the cargo must be shipped in the order given, so using a ship of capacity 14 and splitting the packages into parts like (2, 3, 4, 5), (1, 6, 7), (8), (9), (10) is not allowed."
   },
   {
    "input": {
     "weights": [
      3,
      2,
      2,
      4,
      1,
      4
     ],
     "days": 3
    },
    "expected": 6,
    "origin": "Published example",
    "explanation": "A ship capacity of 6 is the minimum to ship all the packages in 3 days like this:\n1st day: 3, 2\n2nd day: 2, 4\n3rd day: 1, 4"
   },
   {
    "input": {
     "weights": [
      1,
      2,
      3,
      1,
      1
     ],
     "days": 4
    },
    "expected": 3,
    "origin": "Published example",
    "explanation": "1st day: 1\n2nd day: 2\n3rd day: 3\n4th day: 1, 1"
   }
  ],
  "cases": [
   {
    "weights": [
     1,
     2,
     3,
     4,
     5,
     6,
     7,
     8,
     9,
     10
    ],
    "days": 5
   },
   {
    "weights": [
     3,
     2,
     2,
     4,
     1,
     4
    ],
    "days": 3
   },
   {
    "weights": [
     1,
     2,
     3,
     1,
     1
    ],
    "days": 4
   }
  ],
  "keys": [
   "weights",
   "days"
  ],
  "view": "execution",
  "time": "O(n log search range)",
  "space": "O(1)",
  "code": "function shipWithinDays(weights, days) {\n  let left = 0;\n  let right = 0;\n  for (const w of weights) {\n    left = Math.max(left, w);\n    right += w;\n  }\n  const check = (mx) => {\n    let ws = 0;\n    let cnt = 1;\n    for (const w of weights) {\n      ws += w;\n      if (ws > mx) {\n        ws = w;\n        ++cnt;\n      }\n    }\n    return cnt <= days;\n  };\n  while (left < right) {\n    const mid = (left + right) >> 1;\n    if (check(mid)) {\n      right = mid;\n    } else {\n      left = mid + 1;\n    }\n  }\n  return left;\n}",
  "entry": "shipWithinDays"
 },
 {
  "number": 410,
  "id": "lc-410",
  "title": "Split Array Largest Sum",
  "groups": [
   "Binary Search on Answer"
  ],
  "group": "Binary Search on Answer",
  "level": "Hard",
  "method": "Binary Search",
  "description": "Given an integer array nums and an integer k, split nums into k non-empty subarrays such that the largest sum of any subarray is minimized.\nReturn the minimized largest sum of the split.\nA subarray is a contiguous part of the array.",
  "constraints": "\n1 <= nums.length <= 1000\n0 <= nums[i] <= 10^6\n1 <= k <= min(50, nums.length)",
  "approach": "We notice that the larger the maximum sum of the subarrays, the fewer the number of subarrays. When there is a maximum sum of the subarrays that meets the condition, then a larger maximum sum of the subarrays will definitely meet the condition. This means that we can perform a binary search for the maximum sum of the subarrays to find the smallest value that meets the condition.\n\nWe define the left boundary of the binary search as left = max(nums), and the right boundary as right = sum(nums). Then for each step of the binary search, we take the middle value mid = \\lfloor \\frac{left + right}{2} \\rfloor, and then determine whether there is a way to split the array so that the maximum sum of the subarrays does not exceed mid. If there is, it means that mid might be the smallest value that meets the condition, so we adjust the right boundary to mid. Otherwise, we adjust the left boundary to mid + 1.\n\nHow do we determine whether there is a way to split the array so that the maximum sum of the subarrays does not exceed mid? We can use a greedy method, traverse the array from left to right, and add the elements of the array to the subarray one by one. If the current sum of the subarray is greater than mid, then we add the current element to the next subarray. If we can split the array into no more than k subarrays, and the maximum sum of each subarray does not exceed mid, then mid is the smallest value that meets the condition. Otherwise, mid does not meet the condition.\n\nThe time complexity is O(n log m), and the space complexity is O(1), where n and m are the length of the array and the sum of all elements in the array, respectively.",
  "source": "https://leetcode.com/problems/split-array-largest-sum",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0400-0499/0410.Split%20Array%20Largest%20Sum/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      7,
      2,
      5,
      10,
      8
     ],
     "k": 2
    },
    "expected": 18,
    "origin": "Published example",
    "explanation": "There are four ways to split nums into two subarrays.\nThe best way is to split it into [7,2,5] and [10,8], where the largest sum among the two subarrays is only 18."
   },
   {
    "input": {
     "nums": [
      1,
      2,
      3,
      4,
      5
     ],
     "k": 2
    },
    "expected": 9,
    "origin": "Published example",
    "explanation": "There are four ways to split nums into two subarrays.\nThe best way is to split it into [1,2,3] and [4,5], where the largest sum among the two subarrays is only 9."
   },
   {
    "input": {
     "nums": [
      1,
      1,
      1
     ],
     "k": 3
    },
    "expected": 1,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "nums": [
     7,
     2,
     5,
     10,
     8
    ],
    "k": 2
   },
   {
    "nums": [
     1,
     2,
     3,
     4,
     5
    ],
    "k": 2
   },
   {
    "nums": [
     1,
     1,
     1
    ],
    "k": 3
   }
  ],
  "keys": [
   "nums",
   "k"
  ],
  "view": "execution",
  "time": "O(n log search range)",
  "space": "O(1)",
  "code": "function splitArray(nums, k) {\n  let l = Math.max(...nums);\n  let r = nums.reduce((a, b) => a + b);\n  const check = (mx) => {\n    let [s, cnt] = [0, 0];\n    for (const x of nums) {\n      s += x;\n      if (s > mx) {\n        s = x;\n        if (++cnt === k) return false;\n      }\n    }\n    return true;\n  };\n  while (l < r) {\n    const mid = (l + r) >> 1;\n    if (check(mid)) {\n      r = mid;\n    } else {\n      l = mid + 1;\n    }\n  }\n  return l;\n}",
  "entry": "splitArray"
 },
 {
  "number": 774,
  "id": "lc-774",
  "title": "Minimize Max Distance to Gas Station 🔒",
  "groups": [
   "Binary Search on Answer"
  ],
  "group": "Binary Search on Answer",
  "level": "Hard",
  "method": "Binary search on spacing",
  "description": "You are given an integer array stations that represents the positions of the gas stations on the x-axis. You are also given an integer k.\nYou should add k new gas stations. You can add the stations anywhere on the x-axis, and not necessarily on an integer position.\nLet penalty() be the maximum distance between adjacent gas stations after adding the k new stations.\nReturn the smallest possible value of penalty(). Answers within 10^-6 of the actual answer will be accepted.",
  "constraints": "\n10 <= stations.length <= 2000\n0 <= stations[i] <= 10^8\nstations is sorted in a strictly increasing order.\n1 <= k <= 10^6",
  "approach": "Binary-search the largest permitted gap. For a gap g, an interval of length d needs ceil(d/g) − 1 extra stations. Tighten the feasible endpoint.",
  "source": "https://leetcode.com/problems/minimize-max-distance-to-gas-station",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0700-0799/0774.Minimize%20Max%20Distance%20to%20Gas%20Station/README_EN.md",
  "examples": [
   {
    "input": {
     "stations": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10
     ],
     "k": 9
    },
    "expected": 0.5,
    "origin": "Published example"
   },
   {
    "input": {
     "stations": [
      23,
      24,
      36,
      39,
      46,
      56,
      57,
      65,
      84,
      98
     ],
     "k": 1
    },
    "expected": 14,
    "origin": "Published example"
   },
   {
    "input": {
     "stations": [
      0,
      10
     ],
     "k": 1
    },
    "expected": 5,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "stations": [
     1,
     2,
     3,
     4,
     5,
     6,
     7,
     8,
     9,
     10
    ],
    "k": 9
   },
   {
    "stations": [
     23,
     24,
     36,
     39,
     46,
     56,
     57,
     65,
     84,
     98
    ],
    "k": 1
   },
   {
    "stations": [
     0,
     10
    ],
    "k": 1
   }
  ],
  "keys": [
   "stations",
   "k"
  ],
  "view": "execution",
  "time": "O(n log(range / precision))",
  "space": "O(1)",
  "code": "function minmaxGasDist(stations, k) {\n  let low = 0,\n    high = stations.at(-1) - stations[0];\n  for (let pass = 0; pass < 55; pass++) {\n    const gap = (low + high) / 2;\n    let needed = 0;\n    for (let i = 1; i < stations.length; i++)\n      needed += Math.ceil((stations[i] - stations[i - 1]) / gap) - 1;\n    if (needed > k) low = gap;\n    else high = gap;\n  }\n  return high;\n}",
  "entry": "minmaxGasDist"
 },
 {
  "number": 1283,
  "id": "lc-1283",
  "title": "Find the Smallest Divisor Given a Threshold",
  "groups": [
   "Binary Search on Answer"
  ],
  "group": "Binary Search on Answer",
  "level": "Medium",
  "method": "Binary Search",
  "description": "Given an array of integers nums and an integer threshold, we will choose a positive integer divisor, divide all the array by it, and sum the division's result. Find the smallest divisor such that the result mentioned above is less than or equal to threshold.\nEach result of the division is rounded to the nearest integer greater than or equal to that element. (For example: 7/3 = 3 and 10/2 = 5).\nThe test cases are generated so that there will be an answer.",
  "constraints": "\n1 <= nums.length <= 5 * 10^4\n1 <= nums[i] <= 10^6\nnums.length <= threshold <= 10^6",
  "approach": "Notice that for number v, if the sum of results of dividing each number in nums by v is less than or equal to threshold, then all values greater than v satisfy the condition. There is a monotonicity, so we can use binary search to find the smallest v that satisfies the condition.\n\nWe define the left boundary of the binary search l=1, r=max(nums). Each time we take mid=(l+r)/2, calculate the sum of the results of dividing each number in nums by mid s, if s is less than or equal to threshold, then it means that mid satisfies the condition, we will update r to mid, otherwise we will update l to mid+1.\n\nFinally, return l.\n\nThe time complexity is O(n log M), and the space complexity is O(1), where n is the length of the array nums and M is the maximum value in the array nums.",
  "source": "https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/1200-1299/1283.Find%20the%20Smallest%20Divisor%20Given%20a%20Threshold/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      1,
      2,
      5,
      9
     ],
     "threshold": 6
    },
    "expected": 5,
    "origin": "Published example",
    "explanation": "We can get a sum to 17 (1+2+5+9) if the divisor is 1. \nIf the divisor is 4 we can get a sum of 7 (1+1+2+3) and if the divisor is 5 the sum will be 5 (1+1+1+2)."
   },
   {
    "input": {
     "nums": [
      44,
      22,
      33,
      11,
      1
     ],
     "threshold": 5
    },
    "expected": 44,
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      6,
      6
     ],
     "threshold": 4
    },
    "expected": 3,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "nums": [
     1,
     2,
     5,
     9
    ],
    "threshold": 6
   },
   {
    "nums": [
     44,
     22,
     33,
     11,
     1
    ],
    "threshold": 5
   },
   {
    "nums": [
     6,
     6
    ],
    "threshold": 4
   }
  ],
  "keys": [
   "nums",
   "threshold"
  ],
  "view": "execution",
  "time": "O(n log search range)",
  "space": "O(1)",
  "code": "function smallestDivisor(nums, threshold) {\n  let l = 1;\n  let r = Math.max(...nums);\n  while (l < r) {\n    const mid = (l + r) >> 1;\n    const s = nums.reduce((acc, x) => acc + Math.ceil(x / mid), 0);\n    if (s <= threshold) {\n      r = mid;\n    } else {\n      l = mid + 1;\n    }\n  }\n  return l;\n}",
  "entry": "smallestDivisor"
 },
 {
  "number": 1482,
  "id": "lc-1482",
  "title": "Minimum Number of Days to Make m Bouquets",
  "groups": [
   "Binary Search on Answer"
  ],
  "group": "Binary Search on Answer",
  "level": "Medium",
  "method": "Binary Search",
  "description": "You are given an integer array bloomDay, an integer m and an integer k.\nYou want to make m bouquets. To make a bouquet, you need to use k adjacent flowers from the garden.\nThe garden consists of n flowers, the i^th flower will bloom in the bloomDay[i] and then can be used in exactly one bouquet.\nReturn the minimum number of days you need to wait to be able to make m bouquets from the garden. If it is impossible to make m bouquets return -1.",
  "constraints": "\nbloomDay.length == n\n1 <= n <= 10^5\n1 <= bloomDay[i] <= 10^9\n1 <= m <= 10^6\n1 <= k <= n",
  "approach": "According to the problem description, if a day t can satisfy making m bouquets, then for any t' > t, it can also satisfy making m bouquets. Therefore, we can use binary search to find the minimum day that satisfies making m bouquets.\n\nLet mx be the maximum blooming day in the garden. Next, we define the left boundary of the binary search as l = 1 and the right boundary as r = mx + 1.\n\nThen, we perform binary search. For each middle value mid = \\frac{l + r}{2}, we check if it is possible to make m bouquets. If it is possible, we update the right boundary r to mid; otherwise, we update the left boundary l to mid + 1.\n\nFinally, when l = r, the binary search ends. At this point, if l > mx, it means it is not possible to make m bouquets, and we return -1; otherwise, we return l.\n\nTherefore, the problem is reduced to checking if a day days can make m bouquets.\n\nWe can use a function check(days) to determine if it is possible to make m bouquets. Specifically, we traverse each flower in the garden from left to right. If the blooming day of the current flower is less than or equal to days, we add the current flower to the current bouquet; otherwise, we clear the current bouquet. When the number of flowers in the current bouquet equals k, we increment the bouquet count and clear the current bouquet. Finally, we check if the bouquet count is greater than or equal to m. If it is, it means it is possible to make m bouquets; otherwise, it is not possible.\n\nThe time complexity is O(n log M), and the space complexity is O(1), where n and M are the number of flowers in the garden and the maximum blooming day, respectively. In this problem, M ≤ 10^9.",
  "source": "https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/1400-1499/1482.Minimum%20Number%20of%20Days%20to%20Make%20m%20Bouquets/README_EN.md",
  "examples": [
   {
    "input": {
     "bloomDay": [
      1,
      10,
      3,
      10,
      2
     ],
     "m": 3,
     "k": 1
    },
    "expected": 3,
    "origin": "Published example",
    "explanation": "Let us see what happened in the first three days. x means flower bloomed and _ means flower did not bloom in the garden.\nWe need 3 bouquets each should contain 1 flower.\nAfter day 1: [x, _, _, _, _]   // we can only make one bouquet.\nAfter day 2: [x, _, _, _, x]   // we can only make two bouquets.\nAfter day 3: [x, _, x, _, x]   // we can make 3 bouquets. The answer is 3."
   },
   {
    "input": {
     "bloomDay": [
      1,
      10,
      3,
      10,
      2
     ],
     "m": 3,
     "k": 2
    },
    "expected": -1,
    "origin": "Published example",
    "explanation": "We need 3 bouquets each has 2 flowers, that means we need 6 flowers. We only have 5 flowers so it is impossible to get the needed bouquets and we return -1."
   },
   {
    "input": {
     "bloomDay": [
      7,
      7,
      7,
      7,
      12,
      7,
      7
     ],
     "m": 2,
     "k": 3
    },
    "expected": 12,
    "origin": "Published example",
    "explanation": "We need 2 bouquets each should have 3 flowers.\nHere is the garden after the 7 and 12 days:\nAfter day 7: [x, x, x, x, _, x, x]\nWe can make one bouquet of the first three flowers that bloomed. We cannot make another bouquet from the last three flowers that bloomed because they are not adjacent.\nAfter day 12: [x, x, x, x, x, x, x]\nIt is obvious that we can make two bouquets in different ways."
   }
  ],
  "cases": [
   {
    "bloomDay": [
     1,
     10,
     3,
     10,
     2
    ],
    "m": 3,
    "k": 1
   },
   {
    "bloomDay": [
     1,
     10,
     3,
     10,
     2
    ],
    "m": 3,
    "k": 2
   },
   {
    "bloomDay": [
     7,
     7,
     7,
     7,
     12,
     7,
     7
    ],
    "m": 2,
    "k": 3
   }
  ],
  "keys": [
   "bloomDay",
   "m",
   "k"
  ],
  "view": "execution",
  "time": "O(n log search range)",
  "space": "O(1)",
  "code": "function minDays(bloomDay, m, k) {\n  const mx = Math.max(...bloomDay);\n  let [l, r] = [1, mx + 1];\n  const check = (days) => {\n    let [cnt, cur] = [0, 0];\n    for (const x of bloomDay) {\n      cur = x <= days ? cur + 1 : 0;\n      if (cur === k) {\n        cnt++;\n        cur = 0;\n      }\n    }\n    return cnt >= m;\n  };\n  while (l < r) {\n    const mid = (l + r) >> 1;\n    if (check(mid)) {\n      r = mid;\n    } else {\n      l = mid + 1;\n    }\n  }\n  return l > mx ? -1 : l;\n}",
  "entry": "minDays"
 },
 {
  "number": 1,
  "id": "lc-1",
  "title": "Two Sum",
  "groups": [
   "Hashing / Frequency Maps"
  ],
  "group": "Hashing / Frequency Maps",
  "level": "Easy",
  "method": "Hash Table",
  "description": "You are given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.\nYou can return the answer in any order.",
  "constraints": "\n2 <= nums.length <= 10^4\n-10^9 <= nums[i] <= 10^9\n-10^9 <= target <= 10^9\nOnly one valid answer exists.\nFollow-up: Can you come up with an algorithm that is less than O(n^2) time complexity?",
  "approach": "We can use a hash table d to store each element and its corresponding index.\n\nTraverse the array nums, for the current element nums[i], we first check if target - nums[i] is in the hash table d. If it is in d, it means the target value has been found, and we return the indices of target - nums[i] and i.\n\nThe time complexity is O(n), and the space complexity is O(n), where n is the length of the array nums.",
  "source": "https://leetcode.com/problems/two-sum",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0000-0099/0001.Two%20Sum/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      2,
      7,
      11,
      15
     ],
     "target": 9
    },
    "expected": [
     0,
     1
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      3,
      2,
      4
     ],
     "target": 6
    },
    "expected": [
     1,
     2
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      3,
      3
     ],
     "target": 6
    },
    "expected": [
     0,
     1
    ],
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "nums": [
     2,
     7,
     11,
     15
    ],
    "target": 9
   },
   {
    "nums": [
     3,
     2,
     4
    ],
    "target": 6
   },
   {
    "nums": [
     3,
     3
    ],
    "target": 6
   }
  ],
  "keys": [
   "nums",
   "target"
  ],
  "view": "execution",
  "time": "O(n) expected",
  "space": "O(n)",
  "code": "function twoSum(nums, target) {\n  const d = new Map();\n  for (let i = 0; i < nums.length; ++i) {\n    const x = nums[i];\n    const y = target - x;\n    if (d.has(y)) {\n      return [d.get(y), i];\n    }\n    d.set(x, i);\n  }\n  return [];\n}",
  "entry": "twoSum"
 },
 {
  "number": 49,
  "id": "lc-49",
  "title": "Group Anagrams",
  "groups": [
   "Hashing / Frequency Maps"
  ],
  "group": "Hashing / Frequency Maps",
  "level": "Medium",
  "method": "Frequency map",
  "description": "Given an array of strings strs, group the anagrams together. You can return the answer in any order.",
  "constraints": "\n1 <= strs.length <= 10^4\n0 <= strs[i].length <= 100\nstrs[i] consists of lowercase English letters.",
  "approach": "Group words by their 26 letter counts. A fixed alphabet gives each word a unique anagram signature.",
  "source": "https://leetcode.com/problems/group-anagrams",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0000-0099/0049.Group%20Anagrams/README_EN.md",
  "examples": [
   {
    "input": {
     "strs": [
      "eat",
      "tea",
      "tan",
      "ate",
      "nat",
      "bat"
     ]
    },
    "expected": [
     [
      "bat"
     ],
     [
      "nat",
      "tan"
     ],
     [
      "ate",
      "eat",
      "tea"
     ]
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "strs": [
      ""
     ]
    },
    "expected": [
     [
      ""
     ]
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "strs": [
      "a"
     ]
    },
    "expected": [
     [
      "a"
     ]
    ],
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "strs": [
     "eat",
     "tea",
     "tan",
     "ate",
     "nat",
     "bat"
    ]
   },
   {
    "strs": [
     ""
    ]
   },
   {
    "strs": [
     "a"
    ]
   }
  ],
  "keys": [
   "strs"
  ],
  "view": "execution",
  "time": "O(total letters + 26n)",
  "space": "O(total letters + 26n)",
  "code": "function groupAnagrams(strs) {\n  const groups = new Map();\n  for (const word of strs) {\n    const counts = Array(26).fill(0);\n    for (const ch of word) counts[ch.charCodeAt(0) - 97]++;\n    const key = counts.join(',');\n    if (!groups.has(key)) groups.set(key, []);\n    groups.get(key).push(word);\n  }\n  return [...groups.values()];\n}",
  "entry": "groupAnagrams"
 },
 {
  "number": 128,
  "id": "lc-128",
  "title": "Longest Consecutive Sequence",
  "groups": [
   "Hashing / Frequency Maps"
  ],
  "group": "Hashing / Frequency Maps",
  "level": "Medium",
  "method": "Hash Table",
  "description": "Given an unsorted array of integers nums, return the length of the longest consecutive elements sequence.\nYou must write an algorithm that runs in O(n) time.",
  "constraints": "\n0 <= nums.length <= 10^5\n-10^9 <= nums[i] <= 10^9",
  "approach": "We can use a hash table s to store all the elements in the array, a variable ans to record the length of the longest consecutive sequence, and a hash table d to record the length of the consecutive sequence each element x belongs to.\n\nNext, we iterate through each element x in the array, using a temporary variable y to record the maximum value of the current consecutive sequence, initially y = x. Then, we continuously try to match y+1, y+2, y+3, \\dots until we can no longer match. During this process, we remove the matched elements from the hash table s. The length of the consecutive sequence that the current element x belongs to is d[x] = d[y] + y - x, and then we update the answer ans = max(ans, d[x]).\n\nAfter the iteration, we return the answer ans.\n\nThe time complexity is O(n), and the space complexity is O(n), where n is the length of the array nums.",
  "source": "https://leetcode.com/problems/longest-consecutive-sequence",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0100-0199/0128.Longest%20Consecutive%20Sequence/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      100,
      4,
      200,
      1,
      3,
      2
     ]
    },
    "expected": 4,
    "origin": "Published example",
    "explanation": "The longest consecutive elements sequence is [1, 2, 3, 4]. Therefore its length is 4."
   },
   {
    "input": {
     "nums": [
      0,
      3,
      7,
      2,
      5,
      8,
      4,
      6,
      0,
      1
     ]
    },
    "expected": 9,
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      1,
      0,
      1,
      2
     ]
    },
    "expected": 3,
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "nums": [
     100,
     4,
     200,
     1,
     3,
     2
    ]
   },
   {
    "nums": [
     0,
     3,
     7,
     2,
     5,
     8,
     4,
     6,
     0,
     1
    ]
   },
   {
    "nums": [
     1,
     0,
     1,
     2
    ]
   }
  ],
  "keys": [
   "nums"
  ],
  "view": "execution",
  "time": "O(n) expected",
  "space": "O(n)",
  "code": "function longestConsecutive(nums) {\n  const s = new Set(nums);\n  let ans = 0;\n  const d = new Map();\n  for (const x of nums) {\n    let y = x;\n    while (s.has(y)) {\n      s.delete(y++);\n    }\n    d.set(x, (d.get(y) || 0) + (y - x));\n    ans = Math.max(ans, d.get(x));\n  }\n  return ans;\n}",
  "entry": "longestConsecutive"
 },
 {
  "number": 217,
  "id": "lc-217",
  "title": "Contains Duplicate",
  "groups": [
   "Hashing / Frequency Maps"
  ],
  "group": "Hashing / Frequency Maps",
  "level": "Easy",
  "method": "Hash set",
  "description": "Given an integer array nums, return true if any value appears at least twice in the array, and return false if every element is distinct.",
  "constraints": "\n1 <= nums.length <= 10^5\n-10^9 <= nums[i] <= 10^9",
  "approach": "Record each value in a set. Return true at the first repeat.",
  "source": "https://leetcode.com/problems/contains-duplicate",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0200-0299/0217.Contains%20Duplicate/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      1,
      2,
      3,
      1
     ]
    },
    "expected": true,
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      1,
      2,
      3,
      4
     ]
    },
    "expected": false,
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      1,
      1,
      1,
      3,
      3,
      4,
      3,
      2,
      4,
      2
     ]
    },
    "expected": true,
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "nums": [
     1,
     2,
     3,
     1
    ]
   },
   {
    "nums": [
     1,
     2,
     3,
     4
    ]
   },
   {
    "nums": [
     1,
     1,
     1,
     3,
     3,
     4,
     3,
     2,
     4,
     2
    ]
   }
  ],
  "keys": [
   "nums"
  ],
  "view": "execution",
  "time": "O(n) expected",
  "space": "O(n)",
  "code": "function containsDuplicate(nums) {\n  const seen = new Set();\n  for (const value of nums) {\n    if (seen.has(value)) return true;\n    seen.add(value);\n  }\n  return false;\n}",
  "entry": "containsDuplicate"
 },
 {
  "number": 242,
  "id": "lc-242",
  "title": "Valid Anagram",
  "groups": [
   "Hashing / Frequency Maps"
  ],
  "group": "Hashing / Frequency Maps",
  "level": "Easy",
  "method": "Counting",
  "description": "Given two strings s and t, return true if t is an anagram of s, and false otherwise.",
  "constraints": "\n1 <= s.length, t.length <= 5 * 10^4\ns and t consist of lowercase English letters.\nFollow up: What if the inputs contain Unicode characters? How would you adapt your solution to such a case?",
  "approach": "We first determine whether the length of the two strings is equal. If they are not equal, the characters in the two strings must be different, so return `false`.\n\nOtherwise, we use a hash table or an array of length 26 to record the number of times each character appears in the string s, and then traverse the other string t. Each time we traverse a character, we subtract the number of times the corresponding character appears in the hash table by one. If the number of times after subtraction is less than 0, the number of times the character appears in the two strings is different, return `false`. If after traversing the two strings, all the character counts in the hash table are 0, it means that the characters in the two strings appear the same number of times, return `true`.\n\nThe time complexity is O(n), and the space complexity is O(C), where n is the length of the string; and C is the size of the character set, which is C=26 in this problem.",
  "source": "https://leetcode.com/problems/valid-anagram",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0200-0299/0242.Valid%20Anagram/README_EN.md",
  "examples": [
   {
    "input": {
     "s": "anagram",
     "t": "nagaram"
    },
    "expected": true,
    "origin": "Published example"
   },
   {
    "input": {
     "s": "rat",
     "t": "car"
    },
    "expected": false,
    "origin": "Published example"
   },
   {
    "input": {
     "s": "z",
     "t": "z"
    },
    "expected": true,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "s": "anagram",
    "t": "nagaram"
   },
   {
    "s": "rat",
    "t": "car"
   },
   {
    "s": "z",
    "t": "z"
   }
  ],
  "keys": [
   "s",
   "t"
  ],
  "view": "execution",
  "time": "O(n + m)",
  "space": "O(alphabet)",
  "code": "function isAnagram(s, t) {\n  if (s.length !== t.length) {\n    return false;\n  }\n  const cnt = new Array(26).fill(0);\n  for (let i = 0; i < s.length; ++i) {\n    ++cnt[s.charCodeAt(i) - 'a'.charCodeAt(0)];\n    --cnt[t.charCodeAt(i) - 'a'.charCodeAt(0)];\n  }\n  return cnt.every((x) => x === 0);\n}",
  "entry": "isAnagram"
 },
 {
  "number": 347,
  "id": "lc-347",
  "title": "Top K Frequent Elements",
  "groups": [
   "Hashing / Frequency Maps",
   "Heap / Top K"
  ],
  "group": "Hashing / Frequency Maps",
  "level": "Medium",
  "method": "Frequency buckets",
  "description": "Given an integer array nums and an integer k, return the k most frequent elements. You may return the answer in any order.",
  "constraints": "\n1 <= nums.length <= 10^5\n-10^4 <= nums[i] <= 10^4\nk is in the range [1, the number of unique elements in the array].\nIt is guaranteed that the answer is unique.\nFollow up: Your algorithm's time complexity must be better than O(n log n), where n is the array's size.",
  "approach": "Count occurrences, bucket values by frequency, then read buckets in decreasing frequency until k values have been collected.",
  "source": "https://leetcode.com/problems/top-k-frequent-elements",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0300-0399/0347.Top%20K%20Frequent%20Elements/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      1,
      1,
      1,
      2,
      2,
      3
     ],
     "k": 2
    },
    "expected": [
     1,
     2
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      1
     ],
     "k": 1
    },
    "expected": [
     1
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      1,
      2,
      1,
      2,
      1,
      2,
      3,
      1,
      3,
      2
     ],
     "k": 2
    },
    "expected": [
     1,
     2
    ],
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "nums": [
     1,
     1,
     1,
     2,
     2,
     3
    ],
    "k": 2
   },
   {
    "nums": [
     1
    ],
    "k": 1
   },
   {
    "nums": [
     1,
     2,
     1,
     2,
     1,
     2,
     3,
     1,
     3,
     2
    ],
    "k": 2
   }
  ],
  "keys": [
   "nums",
   "k"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(n)",
  "code": "function topKFrequent(nums, k) {\n  const count = new Map(),\n    buckets = Array.from({ length: nums.length + 1 }, () => []);\n  for (const value of nums) count.set(value, (count.get(value) || 0) + 1);\n  for (const [value, frequency] of count) buckets[frequency].push(value);\n  const answer = [];\n  for (let frequency = nums.length; frequency > 0; frequency--) {\n    for (const value of buckets[frequency]) {\n      answer.push(value);\n      if (answer.length === k) return answer;\n    }\n  }\n  return answer;\n}",
  "entry": "topKFrequent"
 },
 {
  "number": 303,
  "id": "lc-303",
  "title": "Range Sum Query - Immutable",
  "groups": [
   "Prefix Sum / Running Sum"
  ],
  "group": "Prefix Sum / Running Sum",
  "level": "Easy",
  "method": "Prefix Sum",
  "description": "Given an integer array nums, handle multiple queries of the following type:\nCalculate the sum of the elements of nums between indices left and right inclusive where left <= right.\nImplement the NumArray class:\nNumArray(int[] nums) Initializes the object with the integer array nums.\nint sumRange(int left, int right) Returns the sum of the elements of nums between indices left and right inclusive (i.e. nums[left] + nums[left + 1] + ... + nums[right]).",
  "constraints": "\n1 <= nums.length <= 10^4\n-10^5 <= nums[i] <= 10^5\n0 <= left <= right < nums.length\nAt most 10^4 calls will be made to sumRange.",
  "approach": "We create a prefix sum array s of length n + 1, where s[i] represents the prefix sum of the first i elements, that is, s[i] = \\sum_{j=0}^{i-1} nums[j]. Therefore, the sum of the elements between the indices [left, right] can be expressed as s[right + 1] - s[left].\n\nThe time complexity for initializing the prefix sum array s is O(n), and the time complexity for querying is O(1). The space complexity is O(n).",
  "source": "https://leetcode.com/problems/range-sum-query-immutable",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0300-0399/0303.Range%20Sum%20Query%20-%20Immutable/README_EN.md",
  "examples": [
   {
    "input": {
     "operations": [
      "NumArray",
      "sumRange",
      "sumRange",
      "sumRange"
     ],
     "arguments": [
      [
       [
        -2,
        0,
        3,
        -5,
        2,
        -1
       ]
      ],
      [
       0,
       2
      ],
      [
       2,
       5
      ],
      [
       0,
       5
      ]
     ]
    },
    "expected": [
     null,
     1,
     -1,
     -3
    ],
    "origin": "Published example",
    "explanation": "NumArray numArray = new NumArray([-2, 0, 3, -5, 2, -1]);\nnumArray.sumRange(0, 2); // return (-2) + 0 + 3 = 1\nnumArray.sumRange(2, 5); // return 3 + (-5) + 2 + (-1) = -1\nnumArray.sumRange(0, 5); // return (-2) + 0 + 3 + (-5) + 2 + (-1) = -3"
   },
   {
    "input": {
     "operations": [
      "NumArray",
      "sumRange"
     ],
     "arguments": [
      [
       [
        5
       ]
      ],
      [
       0,
       0
      ]
     ]
    },
    "expected": [
     null,
     5
    ],
    "origin": "VisualCode practice"
   },
   {
    "input": {
     "operations": [
      "NumArray",
      "sumRange"
     ],
     "arguments": [
      [
       [
        3,
        -3
       ]
      ],
      [
       0,
       1
      ]
     ]
    },
    "expected": [
     null,
     0
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "operations": [
     "NumArray",
     "sumRange",
     "sumRange",
     "sumRange"
    ],
    "arguments": [
     [
      [
       -2,
       0,
       3,
       -5,
       2,
       -1
      ]
     ],
     [
      0,
      2
     ],
     [
      2,
      5
     ],
     [
      0,
      5
     ]
    ]
   },
   {
    "operations": [
     "NumArray",
     "sumRange"
    ],
    "arguments": [
     [
      [
       5
      ]
     ],
     [
      0,
      0
     ]
    ]
   },
   {
    "operations": [
     "NumArray",
     "sumRange"
    ],
    "arguments": [
     [
      [
       3,
       -3
      ]
     ],
     [
      0,
      1
     ]
    ]
   }
  ],
  "keys": [
   "operations",
   "arguments"
  ],
  "view": "execution",
  "time": "O(n) build, O(1) query",
  "space": "O(n)",
  "code": "class NumArray {\n  s;\n  constructor(nums) {\n    const n = nums.length;\n    this.s = Array(n + 1).fill(0);\n    for (let i = 0; i < n; ++i) {\n      this.s[i + 1] = this.s[i] + nums[i];\n    }\n  }\n  sumRange(left, right) {\n    return this.s[right + 1] - this.s[left];\n  }\n}",
  "entry": "NumArray"
 },
 {
  "number": 560,
  "id": "lc-560",
  "title": "Subarray Sum Equals K",
  "groups": [
   "Prefix Sum / Running Sum"
  ],
  "group": "Prefix Sum / Running Sum",
  "level": "Medium",
  "method": "Hash Table + Prefix Sum",
  "description": "Given an array of integers nums and an integer k, return the total number of subarrays whose sum equals to k.\nA subarray is a contiguous non-empty sequence of elements within an array.",
  "constraints": "\n1 <= nums.length <= 2 * 10^4\n-1000 <= nums[i] <= 1000\n-10^7 <= k <= 10^7",
  "approach": "We define a hash table cnt to store the number of times the prefix sum of the array `nums` appears. Initially, we set the value of `cnt[0]` to `1`, indicating that the prefix sum `0` appears once.\n\nWe traverse the array `nums`, calculate the prefix sum `s`, then add the value of `cnt[s - k]` to the answer, and increase the value of `cnt[s]` by `1`.\n\nAfter the traversal, we return the answer.\n\nThe time complexity is O(n), and the space complexity is O(n), where n is the length of the array nums.",
  "source": "https://leetcode.com/problems/subarray-sum-equals-k",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0500-0599/0560.Subarray%20Sum%20Equals%20K/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      1,
      1,
      1
     ],
     "k": 2
    },
    "expected": 2,
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      1,
      2,
      3
     ],
     "k": 3
    },
    "expected": 2,
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      0,
      0
     ],
     "k": 0
    },
    "expected": 3,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "nums": [
     1,
     1,
     1
    ],
    "k": 2
   },
   {
    "nums": [
     1,
     2,
     3
    ],
    "k": 3
   },
   {
    "nums": [
     0,
     0
    ],
    "k": 0
   }
  ],
  "keys": [
   "nums",
   "k"
  ],
  "view": "execution",
  "time": "O(n) expected",
  "space": "O(n)",
  "code": "function subarraySum(nums, k) {\n  const cnt = new Map();\n  cnt.set(0, 1);\n  let [ans, s] = [0, 0];\n  for (const x of nums) {\n    s += x;\n    ans += cnt.get(s - k) || 0;\n    cnt.set(s, (cnt.get(s) || 0) + 1);\n  }\n  return ans;\n}",
  "entry": "subarraySum"
 },
 {
  "number": 724,
  "id": "lc-724",
  "title": "Find Pivot Index",
  "groups": [
   "Prefix Sum / Running Sum"
  ],
  "group": "Prefix Sum / Running Sum",
  "level": "Easy",
  "method": "Prefix Sum",
  "description": "Given an array of integers nums, calculate the pivot index of this array.\nThe pivot index is the index where the sum of all the numbers strictly to the left of the index is equal to the sum of all the numbers strictly to the index's right.\nIf the index is on the left edge of the array, then the left sum is 0 because there are no elements to the left. This also applies to the right edge of the array.\nReturn the leftmost pivot index. If no such index exists, return -1.",
  "constraints": "\n1 <= nums.length <= 10^4\n-1000 <= nums[i] <= 1000\nNote: This question is the same as 1991: https://leetcode.com/problems/find-the-middle-index-in-array/",
  "approach": "We define a variable left to represent the sum of elements to the left of index i in the array nums, and a variable right to represent the sum of elements to the right of index i in the array nums. Initially, left = 0, right = \\sum_{i = 0}^{n - 1} nums[i].\n\nWe traverse the array nums. For the current number x being traversed, we update right = right - x. At this point, if left = right, it indicates that the current index i is the middle position, and we can return it directly. Otherwise, we update left = left + x and continue to traverse the next number.\n\nIf the middle position is not found by the end of the traversal, return -1.\n\nThe time complexity is O(n), and the space complexity is O(1), where n is the length of the array nums.",
  "source": "https://leetcode.com/problems/find-pivot-index",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0700-0799/0724.Find%20Pivot%20Index/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      1,
      7,
      3,
      6,
      5,
      6
     ]
    },
    "expected": 3,
    "origin": "Published example",
    "explanation": "The pivot index is 3.\nLeft sum = nums[0] + nums[1] + nums[2] = 1 + 7 + 3 = 11\nRight sum = nums[4] + nums[5] = 5 + 6 = 11"
   },
   {
    "input": {
     "nums": [
      1,
      2,
      3
     ]
    },
    "expected": -1,
    "origin": "Published example",
    "explanation": "There is no index that satisfies the conditions in the problem statement."
   },
   {
    "input": {
     "nums": [
      2,
      1,
      -1
     ]
    },
    "expected": 0,
    "origin": "Published example",
    "explanation": "The pivot index is 0.\nLeft sum = 0 (no elements to the left of index 0)\nRight sum = nums[1] + nums[2] = 1 + -1 = 0"
   }
  ],
  "cases": [
   {
    "nums": [
     1,
     7,
     3,
     6,
     5,
     6
    ]
   },
   {
    "nums": [
     1,
     2,
     3
    ]
   },
   {
    "nums": [
     2,
     1,
     -1
    ]
   }
  ],
  "keys": [
   "nums"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(1)",
  "code": "function pivotIndex(nums) {\n  let left = 0,\n    right = nums.reduce((a, b) => a + b);\n  for (let i = 0; i < nums.length; ++i) {\n    right -= nums[i];\n    if (left == right) {\n      return i;\n    }\n    left += nums[i];\n  }\n  return -1;\n}",
  "entry": "pivotIndex"
 },
 {
  "number": 930,
  "id": "lc-930",
  "title": "Binary Subarrays With Sum",
  "groups": [
   "Prefix Sum / Running Sum"
  ],
  "group": "Prefix Sum / Running Sum",
  "level": "Medium",
  "method": "Prefix frequencies",
  "description": "Given a binary array nums and an integer goal, return the number of non-empty subarrays with a sum goal.\nA subarray is a contiguous part of the array.",
  "constraints": "\n1 <= nums.length <= 3 * 10^4\nnums[i] is either 0 or 1.\n0 <= goal <= nums.length",
  "approach": "Count earlier prefix sums equal to the current prefix minus the goal. Each matching starting boundary produces one new subarray.",
  "source": "https://leetcode.com/problems/binary-subarrays-with-sum",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0900-0999/0930.Binary%20Subarrays%20With%20Sum/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      1,
      0,
      1,
      0,
      1
     ],
     "goal": 2
    },
    "expected": 4,
    "origin": "Published example",
    "explanation": "The 4 subarrays are bolded and underlined below:\n[1,0,1,0,1]\n[1,0,1,0,1]\n[1,0,1,0,1]\n[1,0,1,0,1]"
   },
   {
    "input": {
     "nums": [
      0,
      0,
      0,
      0,
      0
     ],
     "goal": 0
    },
    "expected": 15,
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      1,
      0
     ],
     "goal": 1
    },
    "expected": 2,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "nums": [
     1,
     0,
     1,
     0,
     1
    ],
    "goal": 2
   },
   {
    "nums": [
     0,
     0,
     0,
     0,
     0
    ],
    "goal": 0
   },
   {
    "nums": [
     1,
     0
    ],
    "goal": 1
   }
  ],
  "keys": [
   "nums",
   "goal"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(n)",
  "code": "function numSubarraysWithSum(nums, goal) {\n  const counts = new Map([[0, 1]]);\n  let prefix = 0,\n    total = 0;\n  for (const value of nums) {\n    prefix += value;\n    total += counts.get(prefix - goal) || 0;\n    counts.set(prefix, 1 + (counts.get(prefix) || 0));\n  }\n  return total;\n}",
  "entry": "numSubarraysWithSum"
 },
 {
  "number": 974,
  "id": "lc-974",
  "title": "Subarray Sums Divisible by K",
  "groups": [
   "Prefix Sum / Running Sum"
  ],
  "group": "Prefix Sum / Running Sum",
  "level": "Medium",
  "method": "Hash Table + Prefix Sum",
  "description": "Given an integer array nums and an integer k, return the number of non-empty subarrays that have a sum divisible by k.\nA subarray is a contiguous part of an array.",
  "constraints": "\n1 <= nums.length <= 3 * 10^4\n-10^4 <= nums[i] <= 10^4\n2 <= k <= 10^4",
  "approach": "Suppose there exists i ≤ j such that the sum of nums[i,..j] is divisible by k. If we let s_i represent the sum of nums[0,..i] and s_j represent the sum of nums[0,..j], then s_j - s_i is divisible by k, i.e., (s_j - s_i) \\bmod k = 0, which means s_j \\bmod k = s_i \\bmod k. Therefore, we can use a hash table to count the number of prefix sums modulo k, allowing us to quickly determine if there exists a subarray that meets the condition.\n\nWe use a hash table cnt to count the number of prefix sums modulo k, where cnt[i] represents the number of prefix sums with a modulo k value of i. Initially, cnt[0] = 1. We use a variable s to represent the prefix sum, initially s = 0.\n\nNext, we traverse the array nums from left to right. For each element x, we calculate s = (s + x) \\bmod k, then update the answer ans = ans + cnt[s], where cnt[s] represents the number of prefix sums with a modulo k value of s. Finally, we increment the value of cnt[s] by 1 and continue to the next element.\n\nIn the end, we return the answer ans.\n\n> Note: Since the value of s can be negative, we can add k to the result of s \\bmod k and then take modulo k again to ensure that the value of s is non-negative.\n\nThe time complexity is O(n), and the space complexity is O(n), where n is the length of the array nums.",
  "source": "https://leetcode.com/problems/subarray-sums-divisible-by-k",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0900-0999/0974.Subarray%20Sums%20Divisible%20by%20K/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      4,
      5,
      0,
      -2,
      -3,
      1
     ],
     "k": 5
    },
    "expected": 7,
    "origin": "Published example",
    "explanation": "There are 7 subarrays with a sum divisible by k = 5:\n[4, 5, 0, -2, -3, 1], [5], [5, 0], [5, 0, -2, -3], [0], [0, -2, -3], [-2, -3]"
   },
   {
    "input": {
     "nums": [
      5
     ],
     "k": 9
    },
    "expected": 0,
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      3,
      3
     ],
     "k": 3
    },
    "expected": 3,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "nums": [
     4,
     5,
     0,
     -2,
     -3,
     1
    ],
    "k": 5
   },
   {
    "nums": [
     5
    ],
    "k": 9
   },
   {
    "nums": [
     3,
     3
    ],
    "k": 3
   }
  ],
  "keys": [
   "nums",
   "k"
  ],
  "view": "execution",
  "time": "O(n) expected",
  "space": "O(n)",
  "code": "function subarraysDivByK(nums, k) {\n  const cnt = { 0: 1 };\n  let s = 0;\n  let ans = 0;\n  for (const x of nums) {\n    s = (((s + x) % k) + k) % k;\n    ans += cnt[s] || 0;\n    cnt[s] = (cnt[s] || 0) + 1;\n  }\n  return ans;\n}",
  "entry": "subarraysDivByK"
 },
 {
  "number": 523,
  "id": "lc-523",
  "title": "Continuous Subarray Sum",
  "groups": [
   "Prefix Sum / Running Sum"
  ],
  "group": "Prefix Sum / Running Sum",
  "level": "Medium",
  "method": "Prefix Sum + Hash Table",
  "description": "Given an integer array nums and an integer k, return true if nums has a good subarray or false otherwise.\nA good subarray is a subarray where:\nits length is at least two, and\nthe sum of the elements of the subarray is a multiple of k.\nNote that:\nA subarray is a contiguous part of the array.\nAn integer x is a multiple of k if there exists an integer n such that x = n * k. 0 is always a multiple of k.",
  "constraints": "\n1 <= nums.length <= 10^5\n0 <= nums[i] <= 10^9\n0 <= sum(nums[i]) <= 2^31 - 1\n1 <= k <= 2^31 - 1",
  "approach": "According to the problem description, if there exist two positions i and j (j < i) where the remainders of the prefix sums modulo k are the same, then the sum of the subarray nums[j+1..i] is a multiple of k.\n\nTherefore, we can use a hash table to store the first occurrence of each remainder of the prefix sum modulo k. Initially, we store a key-value pair (0, -1) in the hash table, indicating that the remainder 0 of the prefix sum 0 appears at position -1.\n\nAs we iterate through the array, we calculate the current prefix sum's remainder modulo k. If the current prefix sum's remainder modulo k has not appeared in the hash table, we store the current prefix sum's remainder modulo k and its corresponding position in the hash table. Otherwise, if the current prefix sum's remainder modulo k has already appeared in the hash table at position j, then we have found a subarray nums[j+1..i] that meets the conditions, and thus return True.\n\nAfter completing the iteration, if no subarray meeting the conditions is found, we return False.\n\nThe time complexity is O(n), and the space complexity is O(n), where n is the length of the array nums.",
  "source": "https://leetcode.com/problems/continuous-subarray-sum",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0500-0599/0523.Continuous%20Subarray%20Sum/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      23,
      2,
      4,
      6,
      7
     ],
     "k": 6
    },
    "expected": true,
    "origin": "Published example",
    "explanation": "[2, 4] is a continuous subarray of size 2 whose elements sum up to 6."
   },
   {
    "input": {
     "nums": [
      23,
      2,
      6,
      4,
      7
     ],
     "k": 6
    },
    "expected": true,
    "origin": "Published example",
    "explanation": "[23, 2, 6, 4, 7] is an continuous subarray of size 5 whose elements sum up to 42.\n42 is a multiple of 6 because 42 = 7 * 6 and 7 is an integer."
   },
   {
    "input": {
     "nums": [
      23,
      2,
      6,
      4,
      7
     ],
     "k": 13
    },
    "expected": false,
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "nums": [
     23,
     2,
     4,
     6,
     7
    ],
    "k": 6
   },
   {
    "nums": [
     23,
     2,
     6,
     4,
     7
    ],
    "k": 6
   },
   {
    "nums": [
     23,
     2,
     6,
     4,
     7
    ],
    "k": 13
   }
  ],
  "keys": [
   "nums",
   "k"
  ],
  "view": "execution",
  "time": "O(n) expected",
  "space": "O(n)",
  "code": "function checkSubarraySum(nums, k) {\n  const d = { 0: -1 };\n  let s = 0;\n  for (let i = 0; i < nums.length; ++i) {\n    s = (s + nums[i]) % k;\n    if (!d.hasOwnProperty(s)) {\n      d[s] = i;\n    } else if (i - d[s] > 1) {\n      return true;\n    }\n  }\n  return false;\n}",
  "entry": "checkSubarraySum"
 },
 {
  "number": 370,
  "id": "lc-370",
  "title": "Range Addition 🔒",
  "groups": [
   "Difference Array / Range Update"
  ],
  "group": "Difference Array / Range Update",
  "level": "Medium",
  "method": "Difference Array",
  "description": "You are given an integer length and an array updates where updates[i] = [startIdxi, endIdxi, inci].\nYou have an array arr of length length with all zeros, and you have some operation to apply on arr. In the i^th operation, you should increment all the elements arr[startIdxi], arr[startIdxi + 1], ..., arr[endIdxi] by inci.\nReturn arr after applying all the updates.",
  "constraints": "\n1 <= length <= 10^5\n0 <= updates.length <= 10^4\n0 <= startIdxi <= endIdxi < length\n-1000 <= inci <= 1000",
  "approach": "This is a template problem for difference arrays.\n\nWe define d as the difference array. To add c to each number in the interval [l,..r], we set d[l] += c and d[r+1] -= c. Finally, we compute the prefix sum of the difference array to obtain the original array.\n\nThe time complexity is O(n), and the space complexity is O(n), where n is the length of the array.",
  "source": "https://leetcode.com/problems/range-addition",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0300-0399/0370.Range%20Addition/README_EN.md",
  "examples": [
   {
    "input": {
     "length": 5,
     "updates": [
      [
       1,
       3,
       2
      ],
      [
       2,
       4,
       3
      ],
      [
       0,
       2,
       -2
      ]
     ]
    },
    "expected": [
     -2,
     0,
     3,
     5,
     3
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "length": 10,
     "updates": [
      [
       2,
       4,
       6
      ],
      [
       5,
       6,
       8
      ],
      [
       1,
       9,
       -4
      ]
     ]
    },
    "expected": [
     0,
     -4,
     2,
     2,
     2,
     4,
     4,
     -4,
     -4,
     -4
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "length": 3,
     "updates": [
      [
       0,
       2,
       1
      ]
     ]
    },
    "expected": [
     1,
     1,
     1
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "length": 5,
    "updates": [
     [
      1,
      3,
      2
     ],
     [
      2,
      4,
      3
     ],
     [
      0,
      2,
      -2
     ]
    ]
   },
   {
    "length": 10,
    "updates": [
     [
      2,
      4,
      6
     ],
     [
      5,
      6,
      8
     ],
     [
      1,
      9,
      -4
     ]
    ]
   },
   {
    "length": 3,
    "updates": [
     [
      0,
      2,
      1
     ]
    ]
   }
  ],
  "keys": [
   "length",
   "updates"
  ],
  "view": "execution",
  "time": "O(n + updates)",
  "space": "O(n)",
  "code": "function getModifiedArray(length, updates) {\n  const d = Array(length).fill(0);\n  for (const [l, r, c] of updates) {\n    d[l] += c;\n    if (r + 1 < length) {\n      d[r + 1] -= c;\n    }\n  }\n  for (let i = 1; i < length; ++i) {\n    d[i] += d[i - 1];\n  }\n  return d;\n}",
  "entry": "getModifiedArray"
 },
 {
  "number": 1094,
  "id": "lc-1094",
  "title": "Car Pooling",
  "groups": [
   "Difference Array / Range Update"
  ],
  "group": "Difference Array / Range Update",
  "level": "Medium",
  "method": "Difference Array",
  "description": "There is a car with capacity empty seats. The vehicle only drives east (i.e., it cannot turn around and drive west).\nYou are given the integer capacity and an array trips where trips[i] = [numPassengersi, fromi, toi] indicates that the i^th trip has numPassengersi passengers and the locations to pick them up and drop them off are fromi and toi respectively. The locations are given as the number of kilometers due east from the car's initial location.\nPassengers are dropped off before new passengers are picked up at the same location. At every point along the route, the total number of passengers in the car must not exceed capacity.\nReturn true if it is possible to pick up and drop off all passengers for all the given trips, or false otherwise.",
  "constraints": "\n1 <= trips.length <= 1000\ntrips[i].length == 3\n1 <= numPassengersi <= 100\n0 <= fromi < toi <= 1000\n1 <= capacity <= 10^5",
  "approach": "We can use the idea of a difference array, adding the number of passengers to the starting point of each trip and subtracting from the end point. Finally, we just need to check whether the prefix sum of the difference array does not exceed the maximum passenger capacity of the car.\n\nThe time complexity is O(n), and the space complexity is O(M), where n is the number of trips, and M is the maximum end point in the trips. In this problem, M ≤ 1000.",
  "source": "https://leetcode.com/problems/car-pooling",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/1000-1099/1094.Car%20Pooling/README_EN.md",
  "examples": [
   {
    "input": {
     "trips": [
      [
       2,
       1,
       5
      ],
      [
       3,
       3,
       7
      ]
     ],
     "capacity": 4
    },
    "expected": false,
    "origin": "Published example",
    "explanation": "At kilometer 1, 2 passengers are picked up, so the car holds 2.\nAt kilometer 3, 3 more are picked up, so the car holds 5.\nSince 5 > capacity = 4, the trips cannot all be completed."
   },
   {
    "input": {
     "trips": [
      [
       2,
       1,
       5
      ],
      [
       3,
       3,
       7
      ]
     ],
     "capacity": 5
    },
    "expected": true,
    "origin": "Published example",
    "explanation": "At kilometer 1, the car holds 2 passengers.\nAt kilometer 3, the car holds 5 passengers.\nAt kilometer 5, the first 2 are dropped off, so the car holds 3.\nAt kilometer 7, the last 3 are dropped off, so the car holds 0.\nThe maximum occupancy is 5, which never exceeds capacity = 5."
   },
   {
    "input": {
     "trips": [
      [
       2,
       0,
       1
      ],
      [
       2,
       1,
       2
      ]
     ],
     "capacity": 2
    },
    "expected": true,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "trips": [
     [
      2,
      1,
      5
     ],
     [
      3,
      3,
      7
     ]
    ],
    "capacity": 4
   },
   {
    "trips": [
     [
      2,
      1,
      5
     ],
     [
      3,
      3,
      7
     ]
    ],
    "capacity": 5
   },
   {
    "trips": [
     [
      2,
      0,
      1
     ],
     [
      2,
      1,
      2
     ]
    ],
    "capacity": 2
   }
  ],
  "keys": [
   "trips",
   "capacity"
  ],
  "view": "execution",
  "time": "O(n + coordinate range)",
  "space": "O(coordinate range)",
  "code": "function carPooling(trips, capacity) {\n  const mx = Math.max(...trips.map(([, , t]) => t));\n  const d = Array(mx + 1).fill(0);\n  for (const [x, f, t] of trips) {\n    d[f] += x;\n    d[t] -= x;\n  }\n  let s = 0;\n  for (const x of d) {\n    s += x;\n    if (s > capacity) {\n      return false;\n    }\n  }\n  return true;\n}",
  "entry": "carPooling"
 },
 {
  "number": 1109,
  "id": "lc-1109",
  "title": "Corporate Flight Bookings",
  "groups": [
   "Difference Array / Range Update"
  ],
  "group": "Difference Array / Range Update",
  "level": "Medium",
  "method": "Difference array",
  "description": "There are n flights that are labeled from 1 to n.\nYou are given an array of flight bookings bookings, where bookings[i] = [firsti, lasti, seatsi] represents a booking for flights firsti through lasti (inclusive) with seatsi seats reserved for each flight in the range.\nReturn an array answer of length n, where answer[i] is the total number of seats reserved for flight i.",
  "constraints": "\n1 <= n <= 2 * 10^4\n1 <= bookings.length <= 2 * 10^4\nbookings[i].length == 3\n1 <= firsti <= lasti <= n\n1 <= seatsi <= 10^4",
  "approach": "Record each booking as two boundary changes. A prefix sum converts those changes into seat totals for each flight.",
  "source": "https://leetcode.com/problems/corporate-flight-bookings",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/1100-1199/1109.Corporate%20Flight%20Bookings/README_EN.md",
  "examples": [
   {
    "input": {
     "bookings": [
      [
       1,
       2,
       10
      ],
      [
       2,
       3,
       20
      ],
      [
       2,
       5,
       25
      ]
     ],
     "n": 5
    },
    "expected": [
     10,
     55,
     45,
     25,
     25
    ],
    "origin": "Published example",
    "explanation": "Flight labels:        1   2   3   4   5\nBooking 1 reserved:  10  10\nBooking 2 reserved:      20  20\nBooking 3 reserved:      25  25  25  25\nTotal seats:         10  55  45  25  25\nHence, answer = [10,55,45,25,25]"
   },
   {
    "input": {
     "bookings": [
      [
       1,
       2,
       10
      ],
      [
       2,
       2,
       15
      ]
     ],
     "n": 2
    },
    "expected": [
     10,
     25
    ],
    "origin": "Published example",
    "explanation": "Flight labels:        1   2\nBooking 1 reserved:  10  10\nBooking 2 reserved:      15\nTotal seats:         10  25\nHence, answer = [10,25]"
   },
   {
    "input": {
     "bookings": [
      [
       1,
       1,
       8
      ]
     ],
     "n": 1
    },
    "expected": [
     8
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "bookings": [
     [
      1,
      2,
      10
     ],
     [
      2,
      3,
      20
     ],
     [
      2,
      5,
      25
     ]
    ],
    "n": 5
   },
   {
    "bookings": [
     [
      1,
      2,
      10
     ],
     [
      2,
      2,
      15
     ]
    ],
    "n": 2
   },
   {
    "bookings": [
     [
      1,
      1,
      8
     ]
    ],
    "n": 1
   }
  ],
  "keys": [
   "bookings",
   "n"
  ],
  "view": "execution",
  "time": "O(n + bookings)",
  "space": "O(n)",
  "code": "function corpFlightBookings(bookings, n) {\n  const seats = Array(n).fill(0);\n  for (const [first, last, count] of bookings) {\n    seats[first - 1] += count;\n    if (last < n) seats[last] -= count;\n  }\n  for (let i = 1; i < n; i++) seats[i] += seats[i - 1];\n  return seats;\n}",
  "entry": "corpFlightBookings"
 },
 {
  "number": 1893,
  "id": "lc-1893",
  "title": "Check if All the Integers in a Range Are Covered",
  "groups": [
   "Difference Array / Range Update"
  ],
  "group": "Difference Array / Range Update",
  "level": "Easy",
  "method": "Difference Array",
  "description": "You are given a 2D integer array ranges and two integers left and right. Each ranges[i] = [starti, endi] represents an inclusive interval between starti and endi.\nReturn true if each integer in the inclusive range [left, right] is covered by at least one interval in ranges. Return false otherwise.\nAn integer x is covered by an interval ranges[i] = [starti, endi] if starti <= x <= endi.",
  "constraints": "\n1 <= ranges.length <= 50\n1 <= starti <= endi <= 50\n1 <= left <= right <= 50",
  "approach": "We can use the idea of a difference array to create a difference array diff of length 52.\n\nNext, we iterate through the array ranges. For each interval [l, r], we increment diff[l] by 1 and decrement diff[r + 1] by 1.\n\nThen, we iterate through the difference array diff, maintaining a prefix sum s. For each position i, we increment s by diff[i]. If s ≤ 0 and left ≤ i ≤ right, it indicates that an integer i within the interval [left, right] is not covered, and we return false.\n\nIf we finish iterating through the difference array diff without returning false, it means that every integer within the interval [left, right] is covered by at least one interval in ranges, and we return true.\n\nThe time complexity is O(n + M), and the space complexity is O(M), where n is the length of the array ranges, and M is the maximum value of the interval, which in this case is M ≤ 50.",
  "source": "https://leetcode.com/problems/check-if-all-the-integers-in-a-range-are-covered",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/1800-1899/1893.Check%20if%20All%20the%20Integers%20in%20a%20Range%20Are%20Covered/README_EN.md",
  "examples": [
   {
    "input": {
     "ranges": [
      [
       1,
       2
      ],
      [
       3,
       4
      ],
      [
       5,
       6
      ]
     ],
     "left": 2,
     "right": 5
    },
    "expected": true,
    "origin": "Published example",
    "explanation": "Every integer between 2 and 5 is covered:\n- 2 is covered by the first range.\n- 3 and 4 are covered by the second range.\n- 5 is covered by the third range."
   },
   {
    "input": {
     "ranges": [
      [
       1,
       10
      ],
      [
       10,
       20
      ]
     ],
     "left": 21,
     "right": 21
    },
    "expected": false,
    "origin": "Published example",
    "explanation": "21 is not covered by any range."
   },
   {
    "input": {
     "ranges": [
      [
       1,
       1
      ],
      [
       3,
       3
      ]
     ],
     "left": 1,
     "right": 3
    },
    "expected": false,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "ranges": [
     [
      1,
      2
     ],
     [
      3,
      4
     ],
     [
      5,
      6
     ]
    ],
    "left": 2,
    "right": 5
   },
   {
    "ranges": [
     [
      1,
      10
     ],
     [
      10,
      20
     ]
    ],
    "left": 21,
    "right": 21
   },
   {
    "ranges": [
     [
      1,
      1
     ],
     [
      3,
      3
     ]
    ],
    "left": 1,
    "right": 3
   }
  ],
  "keys": [
   "ranges",
   "left",
   "right"
  ],
  "view": "execution",
  "time": "O(n + coordinate range)",
  "space": "O(coordinate range)",
  "code": "function isCovered(ranges, left, right) {\n  const diff = Array(52).fill(0);\n  for (const [l, r] of ranges) {\n    ++diff[l];\n    --diff[r + 1];\n  }\n  let s = 0;\n  for (let i = 0; i < diff.length; ++i) {\n    s += diff[i];\n    if (s <= 0 && left <= i && i <= right) {\n      return false;\n    }\n  }\n  return true;\n}",
  "entry": "isCovered"
 },
 {
  "number": 1943,
  "id": "lc-1943",
  "title": "Describe the Painting",
  "groups": [
   "Difference Array / Range Update"
  ],
  "group": "Difference Array / Range Update",
  "level": "Medium",
  "method": "Boundary sweep",
  "description": "There is a long and thin painting that can be represented by a number line. The painting was painted with multiple overlapping segments where each segment was painted with a unique color. You are given a 2D integer array segments, where segments[i] = [starti, endi, colori] represents the half-closed segment [starti, endi) with colori as the color.\nThe colors in the overlapping segments of the painting were mixed when it was painted. When two or more colors mix, they form a new color that can be represented as a set of mixed colors.\nFor example, if colors 2, 4, and 6 are mixed, then the resulting mixed color is {2,4,6}.\nFor the sake of simplicity, you should only output the sum of the elements in the set rather than the full set.\nYou want to describe the painting with the minimum number of non-overlapping half-closed segments of these mixed colors. These segments can be represented by the 2D array painting where painting[j] = [leftj, rightj, mixj] describes a half-closed segment [leftj, rightj) with the mixed color sum of mixj.\nFor example, the painting created with segments = [[1,4,5],[1,7,7]] can be described by painting = [[1,4,12],[4,7,7]] because:\n[1,4) is colored {5,7} (with a sum of 12) from both the first and second segments.\n[4,7) is colored {7} from only the second segment.\nReturn the 2D array painting describing the finished painting (excluding any parts that are not painted). You may return the segments in any order.\nA half-closed segment [a, b) is the section of the number line between points a and b including point a and not including point b.",
  "constraints": "\n1 <= segments.length <= 2 * 10^4\nsegments[i].length == 3\n1 <= starti < endi <= 10^5\n1 <= colori <= 10^9\nEach colori is distinct.",
  "approach": "Add each color at its start and subtract it at its end. Sweep sorted boundaries and emit the preceding interval with its active color sum.",
  "source": "https://leetcode.com/problems/describe-the-painting",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/1900-1999/1943.Describe%20the%20Painting/README_EN.md",
  "examples": [
   {
    "input": {
     "segments": [
      [
       1,
       4,
       5
      ],
      [
       4,
       7,
       7
      ],
      [
       1,
       7,
       9
      ]
     ]
    },
    "expected": [
     [
      1,
      4,
      14
     ],
     [
      4,
      7,
      16
     ]
    ],
    "origin": "Published example",
    "explanation": "The painting can be described as follows:\n- [1,4) is colored {5,9} (with a sum of 14) from the first and third segments.\n- [4,7) is colored {7,9} (with a sum of 16) from the second and third segments."
   },
   {
    "input": {
     "segments": [
      [
       1,
       7,
       9
      ],
      [
       6,
       8,
       15
      ],
      [
       8,
       10,
       7
      ]
     ]
    },
    "expected": [
     [
      1,
      6,
      9
     ],
     [
      6,
      7,
      24
     ],
     [
      7,
      8,
      15
     ],
     [
      8,
      10,
      7
     ]
    ],
    "origin": "Published example",
    "explanation": "The painting can be described as follows:\n- [1,6) is colored 9 from the first segment.\n- [6,7) is colored {9,15} (with a sum of 24) from the first and second segments.\n- [7,8) is colored 15 from the second segment.\n- [8,10) is colored 7 from the third segment."
   },
   {
    "input": {
     "segments": [
      [
       1,
       4,
       5
      ],
      [
       1,
       4,
       7
      ],
      [
       4,
       7,
       1
      ],
      [
       4,
       7,
       11
      ]
     ]
    },
    "expected": [
     [
      1,
      4,
      12
     ],
     [
      4,
      7,
      12
     ]
    ],
    "origin": "Published example",
    "explanation": "The painting can be described as follows:\n- [1,4) is colored {5,7} (with a sum of 12) from the first and second segments.\n- [4,7) is colored {1,11} (with a sum of 12) from the third and fourth segments.\nNote that returning a single segment [1,7) is incorrect because the mixed color sets are different."
   }
  ],
  "cases": [
   {
    "segments": [
     [
      1,
      4,
      5
     ],
     [
      4,
      7,
      7
     ],
     [
      1,
      7,
      9
     ]
    ]
   },
   {
    "segments": [
     [
      1,
      7,
      9
     ],
     [
      6,
      8,
      15
     ],
     [
      8,
      10,
      7
     ]
    ]
   },
   {
    "segments": [
     [
      1,
      4,
      5
     ],
     [
      1,
      4,
      7
     ],
     [
      4,
      7,
      1
     ],
     [
      4,
      7,
      11
     ]
    ]
   }
  ],
  "keys": [
   "segments"
  ],
  "view": "execution",
  "time": "O(n log n)",
  "space": "O(n)",
  "code": "function splitPainting(segments) {\n  const change = new Map();\n  for (const [left, right, color] of segments) {\n    change.set(left, (change.get(left) || 0) + color);\n    change.set(right, (change.get(right) || 0) - color);\n  }\n  let previous = 0,\n    color = 0;\n  const answer = [];\n  for (const x of [...change.keys()].sort((a, b) => a - b)) {\n    if (color && previous < x) answer.push([previous, x, color]);\n    color += change.get(x);\n    previous = x;\n  }\n  return answer;\n}",
  "entry": "splitPainting"
 },
 {
  "number": 2381,
  "id": "lc-2381",
  "title": "Shifting Letters II",
  "groups": [
   "Difference Array / Range Update"
  ],
  "group": "Difference Array / Range Update",
  "level": "Medium",
  "method": "Difference Array / Range Update",
  "description": "You are given a string s of lowercase English letters and a 2D integer array shifts where shifts[i] = [starti, endi, directioni]. For every i, shift the characters in s from the index starti to the index endi (inclusive) forward if directioni = 1, or shift the characters backward if directioni = 0.\nShifting a character forward means replacing it with the next letter in the alphabet (wrapping around so that 'z' becomes 'a'). Similarly, shifting a character backward means replacing it with the previous letter in the alphabet (wrapping around so that 'a' becomes 'z').\nReturn the final string after all such shifts to s are applied.",
  "constraints": "\n1 <= s.length, shifts.length <= 5 * 10^4\nshifts[i].length == 3\n0 <= starti <= endi < s.length\n0 <= directioni <= 1\ns consists of lowercase English letters.",
  "approach": "Record each range shift at its start and cancel it just after its end. A running sum supplies the net rotation for each character.",
  "source": "https://leetcode.com/problems/shifting-letters-ii",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/2300-2399/2381.Shifting%20Letters%20II/README_EN.md",
  "examples": [
   {
    "input": {
     "s": "abc",
     "shifts": [
      [
       0,
       1,
       0
      ],
      [
       1,
       2,
       1
      ],
      [
       0,
       2,
       1
      ]
     ]
    },
    "expected": "ace",
    "origin": "Published example",
    "explanation": "Firstly, shift the characters from index 0 to index 1 backward. Now s = \"zac\".\nSecondly, shift the characters from index 1 to index 2 forward. Now s = \"zbd\".\nFinally, shift the characters from index 0 to index 2 forward. Now s = \"ace\"."
   },
   {
    "input": {
     "s": "dztz",
     "shifts": [
      [
       0,
       0,
       0
      ],
      [
       1,
       1,
       1
      ]
     ]
    },
    "expected": "catz",
    "origin": "Published example",
    "explanation": "Firstly, shift the characters from index 0 to index 0 backward. Now s = \"cztz\".\nFinally, shift the characters from index 1 to index 1 forward. Now s = \"catz\"."
   },
   {
    "input": {
     "s": "z",
     "shifts": [
      [
       0,
       0,
       1
      ]
     ]
    },
    "expected": "a",
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "s": "abc",
    "shifts": [
     [
      0,
      1,
      0
     ],
     [
      1,
      2,
      1
     ],
     [
      0,
      2,
      1
     ]
    ]
   },
   {
    "s": "dztz",
    "shifts": [
     [
      0,
      0,
      0
     ],
     [
      1,
      1,
      1
     ]
    ]
   },
   {
    "s": "z",
    "shifts": [
     [
      0,
      0,
      1
     ]
    ]
   }
  ],
  "keys": [
   "s",
   "shifts"
  ],
  "view": "execution",
  "time": "O(n + updates)",
  "space": "O(n)",
  "code": "function shiftingLetters(s, shifts) {\n  const n = s.length;\n  const d = new Array(n + 1).fill(0);\n  for (let [i, j, v] of shifts) {\n    if (v === 0) {\n      v--;\n    }\n    d[i] += v;\n    d[j + 1] -= v;\n  }\n  for (let i = 1; i <= n; ++i) {\n    d[i] += d[i - 1];\n  }\n  let ans = '';\n  for (let i = 0; i < n; ++i) {\n    const j = (s.charCodeAt(i) - 'a'.charCodeAt(0) + (d[i] % 26) + 26) % 26;\n    ans += String.fromCharCode('a'.charCodeAt(0) + j);\n  }\n  return ans;\n}",
  "entry": "shiftingLetters"
 },
 {
  "number": 739,
  "id": "lc-739",
  "title": "Daily Temperatures",
  "groups": [
   "Monotonic Stack"
  ],
  "group": "Monotonic Stack",
  "level": "Medium",
  "method": "Monotonic Stack",
  "description": "Given an array of integers temperatures represents the daily temperatures, return an array answer such that answer[i] is the number of days you have to wait after the i^th day to get a warmer temperature. If there is no future day for which this is possible, keep answer[i] == 0 instead.",
  "constraints": "\n1 <= temperatures.length <= 10^5\n30 <= temperatures[i] <= 100",
  "approach": "This problem requires us to find the position of the first element greater than each element to its right, which is a typical application scenario for a monotonic stack.\n\nWe traverse the array temperatures from right to left, maintaining a stack stk that is monotonically increasing from top to bottom in terms of temperature. The stack stores the indices of the array elements. For each element temperatures[i], we continuously compare it with the top element of the stack. If the temperature corresponding to the top element of the stack is less than or equal to temperatures[i], we pop the top element of the stack in a loop until the stack is empty or the temperature corresponding to the top element of the stack is greater than temperatures[i]. At this point, the top element of the stack is the first element greater than temperatures[i] to its right, and the distance is stk.top() - i. We update the answer array accordingly. Then we push temperatures[i] onto the stack and continue traversing.\n\nAfter the traversal, we return the answer array.\n\nThe time complexity is O(n), and the space complexity is O(n), where n is the length of the array temperatures.",
  "source": "https://leetcode.com/problems/daily-temperatures",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0700-0799/0739.Daily%20Temperatures/README_EN.md",
  "examples": [
   {
    "input": {
     "temperatures": [
      73,
      74,
      75,
      71,
      69,
      72,
      76,
      73
     ]
    },
    "expected": [
     1,
     1,
     4,
     2,
     1,
     1,
     0,
     0
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "temperatures": [
      30,
      40,
      50,
      60
     ]
    },
    "expected": [
     1,
     1,
     1,
     0
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "temperatures": [
      30,
      60,
      90
     ]
    },
    "expected": [
     1,
     1,
     0
    ],
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "temperatures": [
     73,
     74,
     75,
     71,
     69,
     72,
     76,
     73
    ]
   },
   {
    "temperatures": [
     30,
     40,
     50,
     60
    ]
   },
   {
    "temperatures": [
     30,
     60,
     90
    ]
   }
  ],
  "keys": [
   "temperatures"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(n)",
  "code": "function dailyTemperatures(temperatures) {\n  const n = temperatures.length;\n  const ans = Array(n).fill(0);\n  const stk = [];\n  for (let i = n - 1; ~i; --i) {\n    while (stk.length && temperatures[stk.at(-1)] <= temperatures[i]) {\n      stk.pop();\n    }\n    if (stk.length) {\n      ans[i] = stk.at(-1) - i;\n    }\n    stk.push(i);\n  }\n  return ans;\n}",
  "entry": "dailyTemperatures"
 },
 {
  "number": 496,
  "id": "lc-496",
  "title": "Next Greater Element I",
  "groups": [
   "Monotonic Stack"
  ],
  "group": "Monotonic Stack",
  "level": "Easy",
  "method": "Monotonic Stack",
  "description": "The next greater element of some element x in an array is the first greater element that is to the right of x in the same array.\nYou are given two distinct 0-indexed integer arrays nums1 and nums2, where nums1 is a subset of nums2.\nFor each 0 <= i < nums1.length, find the index j such that nums1[i] == nums2[j] and determine the next greater element of nums2[j] in nums2. If there is no next greater element, then the answer for this query is -1.\nReturn an array ans of length nums1.length such that ans[i] is the next greater element as described above.",
  "constraints": "\n1 <= nums1.length <= nums2.length <= 1000\n0 <= nums1[i], nums2[i] <= 10^4\nAll integers in nums1 and nums2 are unique.\nAll the integers of nums1 also appear in nums2.\nFollow up: Could you find an O(nums1.length + nums2.length) solution?",
  "approach": "We can traverse the array nums2 from right to left, maintaining a stack stk that is monotonically increasing from top to bottom. We use a hash table d to record the next greater element for each element.\n\nWhen we encounter an element x, if the stack is not empty and the top element of the stack is less than x, we keep popping the top elements until the stack is empty or the top element is greater than or equal to x. At this point, if the stack is not empty, the top element of the stack is the next greater element for x. Otherwise, x has no next greater element.\n\nFinally, we traverse the array nums1 and use the hash table d to get the answer.\n\nThe time complexity is O(m + n), and the space complexity is O(n), where m and n are the lengths of the arrays nums1 and nums2, respectively.",
  "source": "https://leetcode.com/problems/next-greater-element-i",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0400-0499/0496.Next%20Greater%20Element%20I/README_EN.md",
  "examples": [
   {
    "input": {
     "nums1": [
      4,
      1,
      2
     ],
     "nums2": [
      1,
      3,
      4,
      2
     ]
    },
    "expected": [
     -1,
     3,
     -1
    ],
    "origin": "Published example",
    "explanation": "The next greater element for each value of nums1 is as follows:\n- 4 is underlined in nums2 = [1,3,4,2]. There is no next greater element, so the answer is -1.\n- 1 is underlined in nums2 = [1,3,4,2]. The next greater element is 3.\n- 2 is underlined in nums2 = [1,3,4,2]. There is no next greater element, so the answer is -1."
   },
   {
    "input": {
     "nums1": [
      2,
      4
     ],
     "nums2": [
      1,
      2,
      3,
      4
     ]
    },
    "expected": [
     3,
     -1
    ],
    "origin": "Published example",
    "explanation": "The next greater element for each value of nums1 is as follows:\n- 2 is underlined in nums2 = [1,2,3,4]. The next greater element is 3.\n- 4 is underlined in nums2 = [1,2,3,4]. There is no next greater element, so the answer is -1."
   },
   {
    "input": {
     "nums1": [
      2
     ],
     "nums2": [
      1,
      2
     ]
    },
    "expected": [
     -1
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "nums1": [
     4,
     1,
     2
    ],
    "nums2": [
     1,
     3,
     4,
     2
    ]
   },
   {
    "nums1": [
     2,
     4
    ],
    "nums2": [
     1,
     2,
     3,
     4
    ]
   },
   {
    "nums1": [
     2
    ],
    "nums2": [
     1,
     2
    ]
   }
  ],
  "keys": [
   "nums1",
   "nums2"
  ],
  "view": "execution",
  "time": "O(n + m)",
  "space": "O(n)",
  "code": "function nextGreaterElement(nums1, nums2) {\n  const stk = [];\n  const d = {};\n  for (const x of nums2.reverse()) {\n    while (stk.length && stk.at(-1) < x) {\n      stk.pop();\n    }\n    d[x] = stk.length ? stk.at(-1) : -1;\n    stk.push(x);\n  }\n  return nums1.map((x) => d[x]);\n}",
  "entry": "nextGreaterElement"
 },
 {
  "number": 503,
  "id": "lc-503",
  "title": "Next Greater Element II",
  "groups": [
   "Monotonic Stack"
  ],
  "group": "Monotonic Stack",
  "level": "Medium",
  "method": "Monotonic Stack",
  "description": "Given a circular integer array nums (i.e., the next element of nums[nums.length - 1] is nums[0]), return the next greater number for every element in nums.\nThe next greater number of a number x is the first greater number to its traversing-order next in the array, which means you could search circularly to find its next greater number. If it doesn't exist, return -1 for this number.",
  "constraints": "\n1 <= nums.length <= 10^4\n-10^9 <= nums[i] <= 10^9",
  "approach": "The problem requires us to find the next greater element for each element. Therefore, we can traverse the array from back to front, which effectively turns the problem into finding the previous greater element. Additionally, since the array is circular, we can traverse the array twice.\n\nSpecifically, we start traversing the array from index n × 2 - 1, where n is the length of the array. Then, we let j = i \\bmod n, where \\bmod represents the modulo operation. If the stack is not empty and the top element of the stack is less than or equal to nums[j], then we continuously pop the top element of the stack until the stack is empty or the top element of the stack is greater than nums[j]. At this point, the top element of the stack is the previous greater element for nums[j], and we assign it to ans[j]. Finally, we push nums[j] onto the stack. We continue to the next element.\n\nAfter the traversal is complete, we can obtain the array ans, which represents the next greater element for each element in the array nums.\n\nThe time complexity is O(n), and the space complexity is O(n), where n is the length of the array nums.",
  "source": "https://leetcode.com/problems/next-greater-element-ii",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0500-0599/0503.Next%20Greater%20Element%20II/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      1,
      2,
      1
     ]
    },
    "expected": [
     2,
     -1,
     2
    ],
    "origin": "Published example",
    "explanation": "The first 1's next greater number is 2; \nThe number 2 can't find next greater number. \nThe second 1's next greater number needs to search circularly, which is also 2."
   },
   {
    "input": {
     "nums": [
      1,
      2,
      3,
      4,
      3
     ]
    },
    "expected": [
     2,
     3,
     4,
     -1,
     4
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      4
     ]
    },
    "expected": [
     -1
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "nums": [
     1,
     2,
     1
    ]
   },
   {
    "nums": [
     1,
     2,
     3,
     4,
     3
    ]
   },
   {
    "nums": [
     4
    ]
   }
  ],
  "keys": [
   "nums"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(n)",
  "code": "function nextGreaterElements(nums) {\n  const n = nums.length;\n  const stk = [];\n  const ans = Array(n).fill(-1);\n  for (let i = n * 2 - 1; ~i; --i) {\n    const j = i % n;\n    while (stk.length && stk.at(-1) <= nums[j]) {\n      stk.pop();\n    }\n    if (stk.length) {\n      ans[j] = stk.at(-1);\n    }\n    stk.push(nums[j]);\n  }\n  return ans;\n}",
  "entry": "nextGreaterElements"
 },
 {
  "number": 84,
  "id": "lc-84",
  "title": "Largest Rectangle in Histogram",
  "groups": [
   "Monotonic Stack"
  ],
  "group": "Monotonic Stack",
  "level": "Hard",
  "method": "Monotonic stack",
  "description": "Given an array of integers heights representing the histogram's bar height where the width of each bar is 1, return the area of the largest rectangle in the histogram.",
  "constraints": "\n1 <= heights.length <= 10^5\n0 <= heights[i] <= 10^4",
  "approach": "Maintain increasing bar heights on a stack of indices. When a shorter bar arrives, pop bars and compute their maximal width.",
  "source": "https://leetcode.com/problems/largest-rectangle-in-histogram",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0000-0099/0084.Largest%20Rectangle%20in%20Histogram/README_EN.md",
  "examples": [
   {
    "input": {
     "heights": [
      2,
      1,
      5,
      6,
      2,
      3
     ]
    },
    "expected": 10,
    "origin": "Published example",
    "explanation": "The above is a histogram where width of each bar is 1.\nThe largest rectangle is shown in the red area, which has an area = 10 units."
   },
   {
    "input": {
     "heights": [
      2,
      4
     ]
    },
    "expected": 4,
    "origin": "Published example"
   },
   {
    "input": {
     "heights": [
      2,
      2,
      2
     ]
    },
    "expected": 6,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "heights": [
     2,
     1,
     5,
     6,
     2,
     3
    ]
   },
   {
    "heights": [
     2,
     4
    ]
   },
   {
    "heights": [
     2,
     2,
     2
    ]
   }
  ],
  "keys": [
   "heights"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(n)",
  "code": "function largestRectangleArea(heights) {\n  const stack = [-1];\n  let best = 0;\n  for (let i = 0; i <= heights.length; i++) {\n    while (\n      stack.length > 1 &&\n      (i === heights.length || heights[stack.at(-1)] >= heights[i])\n    ) {\n      const height = heights[stack.pop()];\n      best = Math.max(best, height * (i - stack.at(-1) - 1));\n    }\n    stack.push(i);\n  }\n  return best;\n}",
  "entry": "largestRectangleArea"
 },
 {
  "number": 85,
  "id": "lc-85",
  "title": "Maximal Rectangle",
  "groups": [
   "Monotonic Stack"
  ],
  "group": "Monotonic Stack",
  "level": "Hard",
  "method": "Monotonic Stack",
  "description": "Given a rows x cols binary matrix filled with 0's and 1's, find the largest rectangle containing only 1's and return its area.",
  "constraints": "\nrows == matrix.length\ncols == matrix[i].length\n1 <= rows, cols <= 200\nmatrix[i][j] is '0' or '1'.",
  "approach": "We can treat each row as the base of a histogram and calculate the maximum area of the histogram for each row.\n\nSpecifically, we maintain an array heights with the same length as the number of columns in the matrix, where heights[j] represents the height of the column at the j-th position with the current row as the base. For each row, we iterate through each column:\n\n- If the current element is '1', increment heights[j] by 1.\n- If the current element is '0', set heights[j] to 0.\n\nThen, we use the monotonic stack algorithm to calculate the maximum rectangle area of the current histogram and update the answer.\n\nThe specific steps of the monotonic stack are as follows:\n\n1. Initialize an empty stack stk to store the indices of the columns.\n2. Initialize two arrays left and right, representing the index of the first column to the left and right of each column that is shorter than the current column.\n3. Iterate through the heights array heights, first calculating the index of the first column to the left of each column that is shorter than the current column, and store it in left.\n4. Then iterate through the heights array heights in reverse order, calculating the index of the first column to the right of each column that is shorter than the current column, and store it in right.\n5. Finally, calculate the maximum rectangle area for each column and update the answer.\n\nThe time complexity is O(mn), where m is the number of rows in matrix and n is the number of columns in matrix.",
  "source": "https://leetcode.com/problems/maximal-rectangle",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0000-0099/0085.Maximal%20Rectangle/README_EN.md",
  "examples": [
   {
    "input": {
     "matrix": [
      [
       "1",
       "0",
       "1",
       "0",
       "0"
      ],
      [
       "1",
       "0",
       "1",
       "1",
       "1"
      ],
      [
       "1",
       "1",
       "1",
       "1",
       "1"
      ],
      [
       "1",
       "0",
       "0",
       "1",
       "0"
      ]
     ]
    },
    "expected": 6,
    "origin": "Published example",
    "explanation": "The maximal rectangle is shown in the above picture."
   },
   {
    "input": {
     "matrix": [
      [
       "0"
      ]
     ]
    },
    "expected": 0,
    "origin": "Published example"
   },
   {
    "input": {
     "matrix": [
      [
       "1"
      ]
     ]
    },
    "expected": 1,
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "matrix": [
     [
      "1",
      "0",
      "1",
      "0",
      "0"
     ],
     [
      "1",
      "0",
      "1",
      "1",
      "1"
     ],
     [
      "1",
      "1",
      "1",
      "1",
      "1"
     ],
     [
      "1",
      "0",
      "0",
      "1",
      "0"
     ]
    ]
   },
   {
    "matrix": [
     [
      "0"
     ]
    ]
   },
   {
    "matrix": [
     [
      "1"
     ]
    ]
   }
  ],
  "keys": [
   "matrix"
  ],
  "view": "execution",
  "time": "O(rows × columns)",
  "space": "O(columns)",
  "code": "function maximalRectangle(matrix) {\n  const n = matrix[0].length;\n  const heights = new Array(n).fill(0);\n  let ans = 0;\n  for (const row of matrix) {\n    for (let j = 0; j < n; ++j) {\n      if (row[j] === '1') {\n        heights[j] += 1;\n      } else {\n        heights[j] = 0;\n      }\n    }\n    ans = Math.max(ans, largestRectangleArea(heights));\n  }\n  return ans;\n}\nfunction largestRectangleArea(heights) {\n  let res = 0;\n  const n = heights.length;\n  const stk = [];\n  const left = new Array(n);\n  const right = new Array(n).fill(n);\n  for (let i = 0; i < n; ++i) {\n    while (stk.length && heights[stk[stk.length - 1]] >= heights[i]) {\n      right[stk.pop()] = i;\n    }\n    left[i] = stk.length === 0 ? -1 : stk[stk.length - 1];\n    stk.push(i);\n  }\n  for (let i = 0; i < n; ++i) {\n    res = Math.max(res, heights[i] * (right[i] - left[i] - 1));\n  }\n  return res;\n}",
  "entry": "maximalRectangle"
 },
 {
  "number": 901,
  "id": "lc-901",
  "title": "Online Stock Span",
  "groups": [
   "Monotonic Stack"
  ],
  "group": "Monotonic Stack",
  "level": "Medium",
  "method": "Monotonic Stack",
  "description": "Design an algorithm that collects daily price quotes for some stock and returns the span of that stock's price for the current day.\nThe span of the stock's price in one day is the maximum number of consecutive days (starting from that day and going backward) for which the stock price was less than or equal to the price of that day.\nFor example, if the prices of the stock in the last four days are [7,2,1,2] and the price of the stock today is 2, then the span of today is 4 because starting from today, the price of the stock was less than or equal to 2 for 4 consecutive days.\nAlso, if the prices of the stock in the last four days is [7,34,1,2] and the price of the stock today is 8, then the span of today is 3 because starting from today, the price of the stock was less than or equal 8 for 3 consecutive days.\nImplement the StockSpanner class:\nStockSpanner() Initializes the object of the class.\nint next(int price) Returns the span of the stock's price given that today's price is price.",
  "constraints": "\n1 <= price <= 10^5\nAt most 10^4 calls will be made to next.",
  "approach": "Based on the problem description, we know that for the current day's price price, we start from this price and look backwards to find the first price that is larger than this price. The difference in indices cnt between these two prices is the span of the current day's price.\n\nThis is actually a classic monotonic stack model, where we find the first element larger than the current element on the left.\n\nWe maintain a stack where the prices from the bottom to the top of the stack are monotonically decreasing. Each element in the stack is a (price, cnt) data pair, where price represents the price, and cnt represents the span of the current price.\n\nWhen the price price appears, we compare it with the top element of the stack. If the price of the top element of the stack is less than or equal to price, we add the span cnt of the current day's price to the span of the top element of the stack, and then pop the top element of the stack. This continues until the price of the top element of the stack is greater than price, or the stack is empty.\n\nFinally, we push (price, cnt) onto the stack and return cnt.\n\nThe time complexity is O(n), and the space complexity is O(n), where n is the number of times `next(price)` is called.",
  "source": "https://leetcode.com/problems/online-stock-span",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0900-0999/0901.Online%20Stock%20Span/README_EN.md",
  "examples": [
   {
    "input": {
     "operations": [
      "StockSpanner",
      "next",
      "next",
      "next",
      "next",
      "next",
      "next",
      "next"
     ],
     "arguments": [
      [],
      [
       100
      ],
      [
       80
      ],
      [
       60
      ],
      [
       70
      ],
      [
       60
      ],
      [
       75
      ],
      [
       85
      ]
     ]
    },
    "expected": [
     null,
     1,
     1,
     1,
     2,
     1,
     4,
     6
    ],
    "origin": "Published example",
    "explanation": "StockSpanner stockSpanner = new StockSpanner();\nstockSpanner.next(100); // return 1\nstockSpanner.next(80);  // return 1\nstockSpanner.next(60);  // return 1\nstockSpanner.next(70);  // return 2\nstockSpanner.next(60);  // return 1\nstockSpanner.next(75);  // return 4, because the last 4 prices (including today's price of 75) were less than or equal to today's price.\nstockSpanner.next(85);  // return 6"
   },
   {
    "input": {
     "operations": [
      "StockSpanner",
      "next",
      "next"
     ],
     "arguments": [
      [],
      [
       5
      ],
      [
       5
      ]
     ]
    },
    "expected": [
     null,
     1,
     2
    ],
    "origin": "VisualCode practice"
   },
   {
    "input": {
     "operations": [
      "StockSpanner",
      "next",
      "next"
     ],
     "arguments": [
      [],
      [
       7
      ],
      [
       2
      ]
     ]
    },
    "expected": [
     null,
     1,
     1
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "operations": [
     "StockSpanner",
     "next",
     "next",
     "next",
     "next",
     "next",
     "next",
     "next"
    ],
    "arguments": [
     [],
     [
      100
     ],
     [
      80
     ],
     [
      60
     ],
     [
      70
     ],
     [
      60
     ],
     [
      75
     ],
     [
      85
     ]
    ]
   },
   {
    "operations": [
     "StockSpanner",
     "next",
     "next"
    ],
    "arguments": [
     [],
     [
      5
     ],
     [
      5
     ]
    ]
   },
   {
    "operations": [
     "StockSpanner",
     "next",
     "next"
    ],
    "arguments": [
     [],
     [
      7
     ],
     [
      2
     ]
    ]
   }
  ],
  "keys": [
   "operations",
   "arguments"
  ],
  "view": "execution",
  "time": "O(1) amortized per next",
  "space": "O(n)",
  "code": "class StockSpanner {\n  stk;\n  constructor() {\n    this.stk = [];\n  }\n  next(price) {\n    let cnt = 1;\n    while (this.stk.length && this.stk.at(-1)[0] <= price) {\n      cnt += this.stk.pop()[1];\n    }\n    this.stk.push([price, cnt]);\n    return cnt;\n  }\n}",
  "entry": "StockSpanner"
 },
 {
  "number": 239,
  "id": "lc-239",
  "title": "Sliding Window Maximum",
  "groups": [
   "Monotonic Queue / Deque"
  ],
  "group": "Monotonic Queue / Deque",
  "level": "Hard",
  "method": "Monotonic Queue",
  "description": "You are given an array of integers nums, there is a sliding window of size k which is moving from the very left of the array to the very right. You can only see the k numbers in the window. Each time the sliding window moves right by one position.\nReturn the max sliding window.",
  "constraints": "\n1 <= nums.length <= 10^5\n-10^4 <= nums[i] <= 10^4\n1 <= k <= nums.length",
  "approach": "To find the maximum value in a sliding window, a common method is to use a monotonic queue.\n\nWe can maintain a queue q that is monotonically decreasing from the front to the back, storing the indices of the elements. As we traverse the array nums, for the current element nums[i], we first check if the front element of the queue is out of the window. If it is, we remove the front element. Then, we compare the current element nums[i] with the elements at the back of the queue. If the elements at the back are less than or equal to the current element, we remove them until the element at the back is greater than the current element or the queue is empty. Then, we add the index of the current element to the queue. At this point, the front element of the queue is the maximum value of the current sliding window. Note that we add the front element of the queue to the result array when the index i is greater than or equal to k-1.\n\nThe time complexity is O(n), and the space complexity is O(k), where n is the length of the array nums.",
  "source": "https://leetcode.com/problems/sliding-window-maximum",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0200-0299/0239.Sliding%20Window%20Maximum/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      1,
      3,
      -1,
      -3,
      5,
      3,
      6,
      7
     ],
     "k": 3
    },
    "expected": [
     3,
     3,
     5,
     5,
     6,
     7
    ],
    "origin": "Published example",
    "explanation": "Window position                Max\n---------------               -----\n[1  3  -1] -3  5  3  6  7       3\n 1 [3  -1  -3] 5  3  6  7       3\n 1  3 [-1  -3  5] 3  6  7       5\n 1  3  -1 [-3  5  3] 6  7       5\n 1  3  -1  -3 [5  3  6] 7       6\n 1  3  -1  -3  5 [3  6  7]      7"
   },
   {
    "input": {
     "nums": [
      1
     ],
     "k": 1
    },
    "expected": [
     1
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      3,
      2
     ],
     "k": 2
    },
    "expected": [
     3
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "nums": [
     1,
     3,
     -1,
     -3,
     5,
     3,
     6,
     7
    ],
    "k": 3
   },
   {
    "nums": [
     1
    ],
    "k": 1
   },
   {
    "nums": [
     3,
     2
    ],
    "k": 2
   }
  ],
  "keys": [
   "nums",
   "k"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(k) plus output",
  "code": "function maxSlidingWindow(nums, k) {\n  const ans = [];\n  const q = new Deque();\n  for (let i = 0; i < nums.length; ++i) {\n    if (!q.isEmpty() && i - q.front() >= k) {\n      q.popFront();\n    }\n    while (!q.isEmpty() && nums[q.back()] <= nums[i]) {\n      q.popBack();\n    }\n    q.pushBack(i);\n    if (i >= k - 1) {\n      ans.push(nums[q.front()]);\n    }\n  }\n  return ans;\n}",
  "entry": "maxSlidingWindow"
 },
 {
  "number": 862,
  "id": "lc-862",
  "title": "Shortest Subarray with Sum at Least K",
  "groups": [
   "Monotonic Queue / Deque"
  ],
  "group": "Monotonic Queue / Deque",
  "level": "Hard",
  "method": "Monotonic Queue / Deque",
  "description": "Given an integer array nums and an integer k, return the length of the shortest non-empty subarray of nums with a sum of at least k. If there is no such subarray, return -1.\nA subarray is a contiguous part of an array.",
  "constraints": "\n1 <= nums.length <= 10^5\n-10^5 <= nums[i] <= 10^5\n1 <= k <= 10^9",
  "approach": "Use prefix sums and a deque of candidate starting indices. Remove qualifying starts and discard dominated prefixes from the back.",
  "source": "https://leetcode.com/problems/shortest-subarray-with-sum-at-least-k",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0800-0899/0862.Shortest%20Subarray%20with%20Sum%20at%20Least%20K/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      1
     ],
     "k": 1
    },
    "expected": 1,
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      1,
      2
     ],
     "k": 4
    },
    "expected": -1,
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      2,
      -1,
      2
     ],
     "k": 3
    },
    "expected": 3,
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "nums": [
     1
    ],
    "k": 1
   },
   {
    "nums": [
     1,
     2
    ],
    "k": 4
   },
   {
    "nums": [
     2,
     -1,
     2
    ],
    "k": 3
   }
  ],
  "keys": [
   "nums",
   "k"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(n)",
  "code": "function shortestSubarray(nums, k) {\n  const prefix = [0],\n    deque = [];\n  for (const value of nums) prefix.push(prefix.at(-1) + value);\n  let front = 0,\n    best = Infinity;\n  for (let right = 0; right < prefix.length; right++) {\n    while (front < deque.length && prefix[right] - prefix[deque[front]] >= k)\n      best = Math.min(best, right - deque[front++]);\n    while (front < deque.length && prefix[right] <= prefix[deque.at(-1)]) deque.pop();\n    deque.push(right);\n  }\n  return best === Infinity ? -1 : best;\n}",
  "entry": "shortestSubarray"
 },
 {
  "number": 1425,
  "id": "lc-1425",
  "title": "Constrained Subsequence Sum",
  "groups": [
   "Monotonic Queue / Deque"
  ],
  "group": "Monotonic Queue / Deque",
  "level": "Hard",
  "method": "Dynamic Programming + Monotonic Queue",
  "description": "Given an integer array nums and an integer k, return the maximum sum of a non-empty subsequence of that array such that for every two consecutive integers in the subsequence, nums[i] and nums[j], where i < j, the condition j - i <= k is satisfied.\nA subsequence of an array is obtained by deleting some number of elements (can be zero) from the array, leaving the remaining elements in their original order.",
  "constraints": "\n1 <= k <= nums.length <= 10^5\n-10^4 <= nums[i] <= 10^4",
  "approach": "We define f[i] to represent the maximum sum of the subsequence ending at nums[i] that meets the conditions. Initially, f[i] = 0, and the answer is max_{0 ≤ i \\lt n} f(i).\n\nWe notice that the problem requires us to maintain the maximum value of a sliding window, which is a typical application scenario for a monotonic queue. We can use a monotonic queue to optimize the dynamic programming transition.\n\nWe maintain a monotonic queue q that is decreasing from the front to the back, storing the indices i. Initially, we add a sentinel 0 to the queue.\n\nWe traverse i from 0 to n - 1. For each i, we perform the following operations:\n\n- If the front element q[0] satisfies i - q[0] > k, it means the front element is no longer within the sliding window, and we need to remove the front element from the queue;\n- Then, we calculate f[i] = max(0, f[q[0]]) + nums[i], which means we add nums[i] to the sliding window to get the maximum subsequence sum;\n- Next, we update the answer ans = max(ans, f[i]);\n- Finally, we add i to the back of the queue and maintain the monotonicity of the queue. If f[q[back]] ≤ f[i], we need to remove the back element until the queue is empty or f[q[back]] > f[i].\n\nThe final answer is ans.\n\nThe time complexity is O(n), and the space complexity is O(n), where n is the length of the array nums.",
  "source": "https://leetcode.com/problems/constrained-subsequence-sum",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/1400-1499/1425.Constrained%20Subsequence%20Sum/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      10,
      2,
      -10,
      5,
      20
     ],
     "k": 2
    },
    "expected": 37,
    "origin": "Published example",
    "explanation": "The subsequence is [10, 2, 5, 20]."
   },
   {
    "input": {
     "nums": [
      -1,
      -2,
      -3
     ],
     "k": 1
    },
    "expected": -1,
    "origin": "Published example",
    "explanation": "The subsequence must be non-empty, so we choose the largest number."
   },
   {
    "input": {
     "nums": [
      10,
      -2,
      -10,
      -5,
      20
     ],
     "k": 2
    },
    "expected": 23,
    "origin": "Published example",
    "explanation": "The subsequence is [10, -2, -5, 20]."
   }
  ],
  "cases": [
   {
    "nums": [
     10,
     2,
     -10,
     5,
     20
    ],
    "k": 2
   },
   {
    "nums": [
     -1,
     -2,
     -3
    ],
    "k": 1
   },
   {
    "nums": [
     10,
     -2,
     -10,
     -5,
     20
    ],
    "k": 2
   }
  ],
  "keys": [
   "nums",
   "k"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(n)",
  "code": "function constrainedSubsetSum(nums, k) {\n  const q = new Deque();\n  const n = nums.length;\n  q.pushBack(0);\n  let ans = nums[0];\n  const f = Array(n).fill(0);\n  for (let i = 0; i < n; ++i) {\n    while (i - q.frontValue() > k) {\n      q.popFront();\n    }\n    f[i] = Math.max(0, f[q.frontValue()]) + nums[i];\n    ans = Math.max(ans, f[i]);\n    while (!q.isEmpty() && f[q.backValue()] <= f[i]) {\n      q.popBack();\n    }\n    q.pushBack(i);\n  }\n  return ans;\n}\nclass Node {\n  value;\n  next;\n  prev;\n  constructor(value) {\n    this.value = value;\n    this.next = null;\n    this.prev = null;\n  }\n}\nclass Deque {\n  front;\n  back;\n  size;\n  constructor() {\n    this.front = null;\n    this.back = null;\n    this.size = 0;\n  }\n  pushFront(val) {\n    const newNode = new Node(val);\n    if (this.isEmpty()) {\n      this.front = newNode;\n      this.back = newNode;\n    } else {\n      newNode.next = this.front;\n      this.front.prev = newNode;\n      this.front = newNode;\n    }\n    this.size++;\n  }\n  pushBack(val) {\n    const newNode = new Node(val);\n    if (this.isEmpty()) {\n      this.front = newNode;\n      this.back = newNode;\n    } else {\n      newNode.prev = this.back;\n      this.back.next = newNode;\n      this.back = newNode;\n    }\n    this.size++;\n  }\n  popFront() {\n    if (this.isEmpty()) {\n      return undefined;\n    }\n    const value = this.front.value;\n    this.front = this.front.next;\n    if (this.front !== null) {\n      this.front.prev = null;\n    } else {\n      this.back = null;\n    }\n    this.size--;\n    return value;\n  }\n  popBack() {\n    if (this.isEmpty()) {\n      return undefined;\n    }\n    const value = this.back.value;\n    this.back = this.back.prev;\n    if (this.back !== null) {\n      this.back.next = null;\n    } else {\n      this.front = null;\n    }\n    this.size--;\n    return value;\n  }\n  frontValue() {\n    return this.front?.value;\n  }\n  backValue() {\n    return this.back?.value;\n  }\n  getSize() {\n    return this.size;\n  }\n  isEmpty() {\n    return this.size === 0;\n  }\n}",
  "entry": "constrainedSubsetSum"
 },
 {
  "number": 1438,
  "id": "lc-1438",
  "title": "Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit",
  "groups": [
   "Monotonic Queue / Deque"
  ],
  "group": "Monotonic Queue / Deque",
  "level": "Medium",
  "method": "Monotonic deques",
  "description": "You are given an array of integers nums and an integer limit.\nReturn the size of the longest non-empty subarray such that the absolute difference between every pair of elements in this subarray is less than or equal to limit.",
  "constraints": "\n1 <= nums.length <= 10^5\n1 <= nums[i] <= 10^9\n0 <= limit <= 10^9",
  "approach": "Keep decreasing maxima and increasing minima. Shrink the left boundary until their difference fits the limit.",
  "source": "https://leetcode.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/1400-1499/1438.Longest%20Continuous%20Subarray%20With%20Absolute%20Diff%20Less%20Than%20or%20Equal%20to%20Limit/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      8,
      2,
      4,
      7
     ],
     "limit": 4
    },
    "expected": 2,
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      10,
      1,
      2,
      4,
      7,
      2
     ],
     "limit": 5
    },
    "expected": 4,
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      4,
      2,
      2,
      2,
      4,
      4,
      2,
      2
     ],
     "limit": 0
    },
    "expected": 3,
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "nums": [
     8,
     2,
     4,
     7
    ],
    "limit": 4
   },
   {
    "nums": [
     10,
     1,
     2,
     4,
     7,
     2
    ],
    "limit": 5
   },
   {
    "nums": [
     4,
     2,
     2,
     2,
     4,
     4,
     2,
     2
    ],
    "limit": 0
   }
  ],
  "keys": [
   "nums",
   "limit"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(n)",
  "code": "function longestSubarray(nums, limit) {\n  const minima = [],\n    maxima = [];\n  let minFront = 0,\n    maxFront = 0,\n    left = 0,\n    best = 0;\n  for (let right = 0; right < nums.length; right++) {\n    while (minima.length > minFront && nums[minima.at(-1)] >= nums[right]) minima.pop();\n    while (maxima.length > maxFront && nums[maxima.at(-1)] <= nums[right]) maxima.pop();\n    minima.push(right);\n    maxima.push(right);\n    while (nums[maxima[maxFront]] - nums[minima[minFront]] > limit) {\n      if (maxima[maxFront] === left) maxFront++;\n      if (minima[minFront] === left) minFront++;\n      left++;\n    }\n    best = Math.max(best, right - left + 1);\n  }\n  return best;\n}",
  "entry": "longestSubarray"
 },
 {
  "number": 1499,
  "id": "lc-1499",
  "title": "Max Value of Equation",
  "groups": [
   "Monotonic Queue / Deque"
  ],
  "group": "Monotonic Queue / Deque",
  "level": "Hard",
  "method": "Monotonic deque",
  "description": "You are given an array points containing the coordinates of points on a 2D plane, sorted by the x-values, where points[i] = [xi, yi] such that xi < xj for all 1 <= i < j <= points.length. You are also given an integer k.\nReturn the maximum value of the equation yi + yj + |xi - xj| where |xi - xj| <= k and 1 <= i < j <= points.length.\nIt is guaranteed that there exists at least one pair of points that satisfy the constraint |xi - xj| <= k.",
  "constraints": "\n2 <= points.length <= 10^5\npoints[i].length == 2\n-10^8 <= xi, yi <= 10^8\n0 <= k <= 2 * 10^8\nxi < xj for all 1 <= i < j <= points.length\nxi form a strictly increasing sequence.",
  "approach": "For increasing x, discard previous points outside the distance limit. Combine x+y with the best remaining value of previous y−x.",
  "source": "https://leetcode.com/problems/max-value-of-equation",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/1400-1499/1499.Max%20Value%20of%20Equation/README_EN.md",
  "examples": [
   {
    "input": {
     "points": [
      [
       1,
       3
      ],
      [
       2,
       0
      ],
      [
       5,
       10
      ],
      [
       6,
       -10
      ]
     ],
     "k": 1
    },
    "expected": 4,
    "origin": "Published example",
    "explanation": "The first two points satisfy the condition |xi - xj| <= 1 and if we calculate the equation we get 3 + 0 + |1 - 2| = 4. Third and fourth points also satisfy the condition and give a value of 10 + -10 + |5 - 6| = 1.\nNo other pairs satisfy the condition, so we return the max of 4 and 1."
   },
   {
    "input": {
     "points": [
      [
       0,
       0
      ],
      [
       3,
       0
      ],
      [
       9,
       2
      ]
     ],
     "k": 3
    },
    "expected": 3,
    "origin": "Published example",
    "explanation": "Only the first two points have an absolute difference of 3 or less in the x-values, and give the value of 0 + 0 + |0 - 3| = 3."
   },
   {
    "input": {
     "points": [
      [
       0,
       2
      ],
      [
       2,
       3
      ]
     ],
     "k": 2
    },
    "expected": 7,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "points": [
     [
      1,
      3
     ],
     [
      2,
      0
     ],
     [
      5,
      10
     ],
     [
      6,
      -10
     ]
    ],
    "k": 1
   },
   {
    "points": [
     [
      0,
      0
     ],
     [
      3,
      0
     ],
     [
      9,
      2
     ]
    ],
    "k": 3
   },
   {
    "points": [
     [
      0,
      2
     ],
     [
      2,
      3
     ]
    ],
    "k": 2
   }
  ],
  "keys": [
   "points",
   "k"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(n)",
  "code": "function findMaxValueOfEquation(points, k) {\n  const deque = [];\n  let front = 0,\n    best = -Infinity;\n  for (const [x, y] of points) {\n    while (front < deque.length && x - deque[front][0] > k) front++;\n    if (front < deque.length) best = Math.max(best, x + y + deque[front][1]);\n    while (front < deque.length && deque.at(-1)[1] <= y - x) deque.pop();\n    deque.push([x, y - x]);\n  }\n  return best;\n}",
  "entry": "findMaxValueOfEquation"
 },
 {
  "number": 1696,
  "id": "lc-1696",
  "title": "Jump Game VI",
  "groups": [
   "Monotonic Queue / Deque"
  ],
  "group": "Monotonic Queue / Deque",
  "level": "Medium",
  "method": "Dynamic Programming + Monotonic Queue Optimization",
  "description": "You are given a 0-indexed integer array nums and an integer k.\nYou are initially standing at index 0. In one move, you can jump at most k steps forward without going outside the boundaries of the array. That is, you can jump from index i to any index in the range [i + 1, min(n - 1, i + k)] inclusive.\nYou want to reach the last index of the array (index n - 1). Your score is the sum of all nums[j] for each index j you visited in the array.\nReturn the maximum score you can get.",
  "constraints": "\n1 <= nums.length, k <= 10^5\n-10^4 <= nums[i] <= 10^4",
  "approach": "We define f[i] as the maximum score when reaching index i. The value of f[i] can be transferred from f[j], where j satisfies i - k ≤ j ≤ i - 1. Therefore, we can use dynamic programming to solve this problem.\n\nThe state transition equation is:\n\n\nf[i] = max_{j \\in [i - k, i - 1]} f[j] + nums[i]\n\n\nWe can use a monotonic queue to optimize the state transition equation. Specifically, we maintain a monotonically decreasing queue, which stores the index j, and the f[j] values corresponding to the indices in the queue are monotonically decreasing. When performing state transition, we only need to take out the index j at the front of the queue to get the maximum value of f[j], and then update the value of f[i] to f[j] + nums[i].\n\nThe time complexity is O(n), and the space complexity is O(n), where n is the length of the array.",
  "source": "https://leetcode.com/problems/jump-game-vi",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/1600-1699/1696.Jump%20Game%20VI/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      1,
      -1,
      -2,
      4,
      -7,
      3
     ],
     "k": 2
    },
    "expected": 7,
    "origin": "Published example",
    "explanation": "You can choose your jumps forming the subsequence [1,-1,4,3] (underlined above). The sum is 7."
   },
   {
    "input": {
     "nums": [
      10,
      -5,
      -2,
      4,
      0,
      3
     ],
     "k": 3
    },
    "expected": 17,
    "origin": "Published example",
    "explanation": "You can choose your jumps forming the subsequence [10,4,3] (underlined above). The sum is 17."
   },
   {
    "input": {
     "nums": [
      1,
      -5,
      -20,
      4,
      -1,
      3,
      -6,
      -3
     ],
     "k": 2
    },
    "expected": 0,
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "nums": [
     1,
     -1,
     -2,
     4,
     -7,
     3
    ],
    "k": 2
   },
   {
    "nums": [
     10,
     -5,
     -2,
     4,
     0,
     3
    ],
    "k": 3
   },
   {
    "nums": [
     1,
     -5,
     -20,
     4,
     -1,
     3,
     -6,
     -3
    ],
    "k": 2
   }
  ],
  "keys": [
   "nums",
   "k"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(n)",
  "code": "function maxResult(nums, k) {\n  const n = nums.length;\n  const f = Array(n).fill(0);\n  const q = new Deque();\n  q.pushBack(0);\n  for (let i = 0; i < n; ++i) {\n    if (i - q.frontValue() > k) {\n      q.popFront();\n    }\n    f[i] = nums[i] + f[q.frontValue()];\n    while (!q.isEmpty() && f[i] >= f[q.backValue()]) {\n      q.popBack();\n    }\n    q.pushBack(i);\n  }\n  return f[n - 1];\n}\nclass Node {\n  value;\n  next;\n  prev;\n  constructor(value) {\n    this.value = value;\n    this.next = null;\n    this.prev = null;\n  }\n}\nclass Deque {\n  front;\n  back;\n  size;\n  constructor() {\n    this.front = null;\n    this.back = null;\n    this.size = 0;\n  }\n  pushFront(val) {\n    const newNode = new Node(val);\n    if (this.isEmpty()) {\n      this.front = newNode;\n      this.back = newNode;\n    } else {\n      newNode.next = this.front;\n      this.front.prev = newNode;\n      this.front = newNode;\n    }\n    this.size++;\n  }\n  pushBack(val) {\n    const newNode = new Node(val);\n    if (this.isEmpty()) {\n      this.front = newNode;\n      this.back = newNode;\n    } else {\n      newNode.prev = this.back;\n      this.back.next = newNode;\n      this.back = newNode;\n    }\n    this.size++;\n  }\n  popFront() {\n    if (this.isEmpty()) {\n      return undefined;\n    }\n    const value = this.front.value;\n    this.front = this.front.next;\n    if (this.front !== null) {\n      this.front.prev = null;\n    } else {\n      this.back = null;\n    }\n    this.size--;\n    return value;\n  }\n  popBack() {\n    if (this.isEmpty()) {\n      return undefined;\n    }\n    const value = this.back.value;\n    this.back = this.back.prev;\n    if (this.back !== null) {\n      this.back.next = null;\n    } else {\n      this.front = null;\n    }\n    this.size--;\n    return value;\n  }\n  frontValue() {\n    return this.front?.value;\n  }\n  backValue() {\n    return this.back?.value;\n  }\n  getSize() {\n    return this.size;\n  }\n  isEmpty() {\n    return this.size === 0;\n  }\n}",
  "entry": "maxResult"
 },
 {
  "number": 215,
  "id": "lc-215",
  "title": "Kth Largest Element in an Array",
  "groups": [
   "Heap / Top K"
  ],
  "group": "Heap / Top K",
  "level": "Medium",
  "method": "Quickselect",
  "description": "Given an integer array nums and an integer k, return the k^th largest element in the array.\nNote that it is the k^th largest element in the sorted order, not the k^th distinct element.\nCan you solve it without sorting?",
  "constraints": "\n1 <= k <= nums.length <= 10^5\n-10^4 <= nums[i] <= 10^4",
  "approach": "Partition in place and continue into the portion containing the requested rank. Balanced partitions give expected linear time under random input order.",
  "source": "https://leetcode.com/problems/kth-largest-element-in-an-array",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0200-0299/0215.Kth%20Largest%20Element%20in%20an%20Array/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      3,
      2,
      1,
      5,
      6,
      4
     ],
     "k": 2
    },
    "expected": 5,
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      3,
      2,
      3,
      1,
      2,
      4,
      5,
      5,
      6
     ],
     "k": 4
    },
    "expected": 4,
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      4,
      4,
      1
     ],
     "k": 2
    },
    "expected": 4,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "nums": [
     3,
     2,
     1,
     5,
     6,
     4
    ],
    "k": 2
   },
   {
    "nums": [
     3,
     2,
     3,
     1,
     2,
     4,
     5,
     5,
     6
    ],
    "k": 4
   },
   {
    "nums": [
     4,
     4,
     1
    ],
    "k": 2
   }
  ],
  "keys": [
   "nums",
   "k"
  ],
  "view": "execution",
  "time": "O(n) average, O(n²) worst",
  "space": "O(log n) average, O(n) worst",
  "code": "function findKthLargest(nums, k) {\n  const n = nums.length;\n  k = n - k;\n  const quickSort = (l, r) => {\n    if (l === r) {\n      return nums[l];\n    }\n    let [i, j] = [l - 1, r + 1];\n    const x = nums[(l + r) >> 1];\n    while (i < j) {\n      while (nums[++i] < x);\n      while (nums[--j] > x);\n      if (i < j) {\n        [nums[i], nums[j]] = [nums[j], nums[i]];\n      }\n    }\n    if (j < k) {\n      return quickSort(j + 1, r);\n    }\n    return quickSort(l, j);\n  };\n  return quickSort(0, n - 1);\n}",
  "entry": "findKthLargest"
 },
 {
  "number": 692,
  "id": "lc-692",
  "title": "Top K Frequent Words",
  "groups": [
   "Heap / Top K"
  ],
  "group": "Heap / Top K",
  "level": "Medium",
  "method": "Bounded min heap",
  "description": "Given an array of strings words and an integer k, return the k most frequent strings.\nReturn the answer sorted by the frequency from highest to lowest. Sort the words with the same frequency by their lexicographical order.",
  "constraints": "\n1 <= words.length <= 500\n1 <= words[i].length <= 10\nwords[i] consists of lowercase English letters.\nk is in the range [1, The number of unique words[i]]\nFollow-up: Could you solve it in O(n log(k)) time and O(n) extra space?",
  "approach": "Count each word, then retain the k best candidates. For equal frequency the lexicographically larger word is the first to evict. Pop and reverse to obtain the requested order.",
  "source": "https://leetcode.com/problems/top-k-frequent-words",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0600-0699/0692.Top%20K%20Frequent%20Words/README_EN.md",
  "examples": [
   {
    "input": {
     "words": [
      "i",
      "love",
      "leetcode",
      "i",
      "love",
      "coding"
     ],
     "k": 2
    },
    "expected": [
     "i",
     "love"
    ],
    "origin": "Published example",
    "explanation": "\"i\" and \"love\" are the two most frequent words.\nNote that \"i\" comes before \"love\" due to a lower alphabetical order."
   },
   {
    "input": {
     "words": [
      "the",
      "day",
      "is",
      "sunny",
      "the",
      "the",
      "the",
      "sunny",
      "is",
      "is"
     ],
     "k": 4
    },
    "expected": [
     "the",
     "is",
     "sunny",
     "day"
    ],
    "origin": "Published example",
    "explanation": "\"the\", \"is\", \"sunny\" and \"day\" are the four most frequent words, with the number of occurrence being 4, 3, 2 and 1 respectively."
   },
   {
    "input": {
     "words": [
      "b",
      "a"
     ],
     "k": 2
    },
    "expected": [
     "a",
     "b"
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "words": [
     "i",
     "love",
     "leetcode",
     "i",
     "love",
     "coding"
    ],
    "k": 2
   },
   {
    "words": [
     "the",
     "day",
     "is",
     "sunny",
     "the",
     "the",
     "the",
     "sunny",
     "is",
     "is"
    ],
    "k": 4
   },
   {
    "words": [
     "b",
     "a"
    ],
    "k": 2
   }
  ],
  "keys": [
   "words",
   "k"
  ],
  "view": "execution",
  "time": "O(n + unique × log(k + 1)) word comparisons",
  "space": "O(unique + k)",
  "code": "function topKFrequent(words, k) {\n  const counts = new Map();\n  for (const word of words) counts.set(word, 1 + (counts.get(word) || 0));\n  const queue = new PriorityQueue(\n    (a, b) => counts.get(a) - counts.get(b) || b.localeCompare(a),\n  );\n  for (const word of counts.keys()) {\n    queue.enqueue(word);\n    if (queue.size() > k) queue.dequeue();\n  }\n  const result = [];\n  while (!queue.isEmpty()) result.push(queue.dequeue());\n  return result.reverse();\n}",
  "entry": "topKFrequent"
 },
 {
  "number": 703,
  "id": "lc-703",
  "title": "Kth Largest Element in a Stream",
  "groups": [
   "Heap / Top K"
  ],
  "group": "Heap / Top K",
  "level": "Easy",
  "method": "Priority Queue (Min Heap)",
  "description": "You are part of a university admissions office and need to keep track of the kth highest test score from applicants in real-time. This helps to determine cut-off marks for interviews and admissions dynamically as new applicants submit their scores.\nYou are tasked to implement a class which, for a given integer k, maintains a stream of test scores and continuously returns the kth highest test score after a new score has been submitted. More specifically, we are looking for the kth highest score in the sorted list of all scores.\nImplement the KthLargest class:\nKthLargest(int k, int[] nums) Initializes the object with the integer k and the stream of test scores nums.\nint add(int val) Adds a new test score val to the stream and returns the element representing the k^th largest element in the pool of test scores so far.",
  "constraints": "\n0 <= nums.length <= 10^4\n1 <= k <= nums.length + 1\n-10^4 <= nums[i] <= 10^4\n-10^4 <= val <= 10^4\nAt most 10^4 calls will be made to add.",
  "approach": "We maintain a priority queue (min heap) minQ.\n\nInitially, we add the elements of the array nums to minQ one by one, ensuring that the size of minQ does not exceed k. The time complexity is O(n log k).\n\nEach time a new element is added, if the size of minQ exceeds k, we pop the top element of the heap to ensure that the size of minQ is k. The time complexity is O(log k).\n\nIn this way, the elements in minQ are the largest k elements in the array nums, and the top element of the heap is the k^{th} largest element.\n\nThe space complexity is O(k).",
  "source": "https://leetcode.com/problems/kth-largest-element-in-a-stream",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0700-0799/0703.Kth%20Largest%20Element%20in%20a%20Stream/README_EN.md",
  "examples": [
   {
    "input": {
     "operations": [
      "KthLargest",
      "add",
      "add",
      "add",
      "add",
      "add"
     ],
     "arguments": [
      [
       3,
       [
        4,
        5,
        8,
        2
       ]
      ],
      [
       3
      ],
      [
       5
      ],
      [
       10
      ],
      [
       9
      ],
      [
       4
      ]
     ]
    },
    "expected": [
     null,
     4,
     5,
     5,
     8,
     8
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "operations": [
      "KthLargest",
      "add",
      "add",
      "add",
      "add"
     ],
     "arguments": [
      [
       4,
       [
        7,
        7,
        7,
        7,
        8,
        3
       ]
      ],
      [
       2
      ],
      [
       10
      ],
      [
       9
      ],
      [
       9
      ]
     ]
    },
    "expected": [
     null,
     7,
     7,
     7,
     8
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "operations": [
      "KthLargest",
      "add"
     ],
     "arguments": [
      [
       1,
       []
      ],
      [
       8
      ]
     ]
    },
    "expected": [
     null,
     8
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "operations": [
     "KthLargest",
     "add",
     "add",
     "add",
     "add",
     "add"
    ],
    "arguments": [
     [
      3,
      [
       4,
       5,
       8,
       2
      ]
     ],
     [
      3
     ],
     [
      5
     ],
     [
      10
     ],
     [
      9
     ],
     [
      4
     ]
    ]
   },
   {
    "operations": [
     "KthLargest",
     "add",
     "add",
     "add",
     "add"
    ],
    "arguments": [
     [
      4,
      [
       7,
       7,
       7,
       7,
       8,
       3
      ]
     ],
     [
      2
     ],
     [
      10
     ],
     [
      9
     ],
     [
      9
     ]
    ]
   },
   {
    "operations": [
     "KthLargest",
     "add"
    ],
    "arguments": [
     [
      1,
      []
     ],
     [
      8
     ]
    ]
   }
  ],
  "keys": [
   "operations",
   "arguments"
  ],
  "view": "execution",
  "time": "O(log(k + 1)) per add",
  "space": "O(k)",
  "code": "class KthLargest {\n  #k = 0;\n  #minQ = new MinPriorityQueue();\n  constructor(k, nums) {\n    this.#k = k;\n    for (const x of nums) {\n      this.add(x);\n    }\n  }\n  add(val) {\n    this.#minQ.enqueue(val);\n    if (this.#minQ.size() > this.#k) {\n      this.#minQ.dequeue();\n    }\n    return this.#minQ.front();\n  }\n}",
  "entry": "KthLargest"
 },
 {
  "number": 973,
  "id": "lc-973",
  "title": "K Closest Points to Origin",
  "groups": [
   "Heap / Top K"
  ],
  "group": "Heap / Top K",
  "level": "Medium",
  "method": "Randomized quickselect",
  "description": "Given an array of points where points[i] = [xi, yi] represents a point on the X-Y plane and an integer k, return the k closest points to the origin (0, 0).\nThe distance between two points on the X-Y plane is the Euclidean distance (i.e., √(x1 - x2)^2 + (y1 - y2)^2).\nYou may return the answer in any order. The answer is guaranteed to be unique (except for the order that it is in).",
  "constraints": "\n1 <= k <= points.length <= 10^4\n-10^4 <= xi, yi <= 10^4",
  "approach": "Partition the points around a sampled squared distance. Narrow the search to the partition containing the kth boundary. The first k points then form a valid answer.",
  "source": "https://leetcode.com/problems/k-closest-points-to-origin",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0900-0999/0973.K%20Closest%20Points%20to%20Origin/README_EN.md",
  "examples": [
   {
    "input": {
     "points": [
      [
       1,
       3
      ],
      [
       -2,
       2
      ]
     ],
     "k": 1
    },
    "expected": [
     [
      -2,
      2
     ]
    ],
    "origin": "Published example",
    "explanation": "The distance between (1, 3) and the origin is sqrt(10).\nThe distance between (-2, 2) and the origin is sqrt(8).\nSince sqrt(8) < sqrt(10), (-2, 2) is closer to the origin.\nWe only want the closest k = 1 points from the origin, so the answer is just [[-2,2]]."
   },
   {
    "input": {
     "points": [
      [
       3,
       3
      ],
      [
       5,
       -1
      ],
      [
       -2,
       4
      ]
     ],
     "k": 2
    },
    "expected": [
     [
      3,
      3
     ],
     [
      -2,
      4
     ]
    ],
    "origin": "Published example",
    "explanation": "The answer [[-2,4],[3,3]] would also be accepted."
   },
   {
    "input": {
     "points": [
      [
       0,
       0
      ],
      [
       2,
       2
      ]
     ],
     "k": 1
    },
    "expected": [
     [
      0,
      0
     ]
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "points": [
     [
      1,
      3
     ],
     [
      -2,
      2
     ]
    ],
    "k": 1
   },
   {
    "points": [
     [
      3,
      3
     ],
     [
      5,
      -1
     ],
     [
      -2,
      4
     ]
    ],
    "k": 2
   },
   {
    "points": [
     [
      0,
      0
     ],
     [
      2,
      2
     ]
    ],
    "k": 1
   }
  ],
  "keys": [
   "points",
   "k"
  ],
  "view": "execution",
  "time": "O(n) expected, O(n²) worst",
  "space": "O(1) plus output",
  "code": "function kClosest(points, k) {\n  const distance = (p) => p[0] * p[0] + p[1] * p[1];\n  let low = 0,\n    high = points.length - 1;\n  while (low < high) {\n    const pivot = distance(points[low + Math.floor(Math.random() * (high - low + 1))]);\n    let small = low,\n      scan = low,\n      large = high;\n    while (scan <= large) {\n      const d = distance(points[scan]);\n      if (d < pivot) {\n        [points[small], points[scan]] = [points[scan], points[small]];\n        small++;\n        scan++;\n      } else if (d > pivot) {\n        [points[scan], points[large]] = [points[large], points[scan]];\n        large--;\n      } else scan++;\n    }\n    if (k <= small) high = small - 1;\n    else if (k > large + 1) low = large + 1;\n    else break;\n  }\n  return points.slice(0, k);\n}",
  "entry": "kClosest"
 },
 {
  "number": 1046,
  "id": "lc-1046",
  "title": "Last Stone Weight",
  "groups": [
   "Heap / Top K"
  ],
  "group": "Heap / Top K",
  "level": "Easy",
  "method": "Heap / Top K",
  "description": "You are given an array of integers stones where stones[i] is the weight of the i^th stone.\nWe are playing a game with the stones. On each turn, we choose the heaviest two stones and smash them together. Suppose the heaviest two stones have weights x and y with x <= y. The result of this smash is:\nIf x == y, both stones are destroyed, and\nIf x != y, the stone of weight x is destroyed, and the stone of weight y has new weight y - x.\nAt the end of the game, there is at most one stone left.\nReturn the weight of the last remaining stone. If there are no stones left, return 0.",
  "constraints": "\n1 <= stones.length <= 30\n1 <= stones[i] <= 1000",
  "approach": "Remove the two heaviest stones from a max heap. Reinsert their difference if their weights differ, and repeat.",
  "source": "https://leetcode.com/problems/last-stone-weight",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/1000-1099/1046.Last%20Stone%20Weight/README_EN.md",
  "examples": [
   {
    "input": {
     "stones": [
      2,
      7,
      4,
      1,
      8,
      1
     ]
    },
    "expected": 1,
    "origin": "Published example",
    "explanation": "We combine 7 and 8 to get 1 so the array converts to [2,4,1,1,1] then,\nwe combine 2 and 4 to get 2 so the array converts to [2,1,1,1] then,\nwe combine 2 and 1 to get 1 so the array converts to [1,1,1] then,\nwe combine 1 and 1 to get 0 so the array converts to [1] then that's the value of the last stone."
   },
   {
    "input": {
     "stones": [
      1
     ]
    },
    "expected": 1,
    "origin": "Published example"
   },
   {
    "input": {
     "stones": [
      4,
      4
     ]
    },
    "expected": 0,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "stones": [
     2,
     7,
     4,
     1,
     8,
     1
    ]
   },
   {
    "stones": [
     1
    ]
   },
   {
    "stones": [
     4,
     4
    ]
   }
  ],
  "keys": [
   "stones"
  ],
  "view": "execution",
  "time": "O(n log n)",
  "space": "O(n)",
  "code": "function lastStoneWeight(stones) {\n  const pq = new MaxPriorityQueue();\n  for (const x of stones) {\n    pq.enqueue(x);\n  }\n  while (pq.size() > 1) {\n    const y = pq.dequeue();\n    const x = pq.dequeue();\n    if (x !== y) {\n      pq.enqueue(y - x);\n    }\n  }\n  return pq.isEmpty() ? 0 : pq.dequeue();\n}",
  "entry": "lastStoneWeight"
 },
 {
  "number": 56,
  "id": "lc-56",
  "title": "Merge Intervals",
  "groups": [
   "Intervals"
  ],
  "group": "Intervals",
  "level": "Medium",
  "method": "Sorting + One-pass Traversal",
  "description": "Given an array of intervals where intervals[i] = [starti, endi], merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.",
  "constraints": "\n1 <= intervals.length <= 10^4\nintervals[i].length == 2\n0 <= starti <= endi <= 10^4",
  "approach": "We can sort the intervals in ascending order by the left endpoint, and then traverse the intervals for merging operations.\n\nThe specific merging operation is as follows.\n\nFirst, we add the first interval to the answer. Then, we consider each subsequent interval in turn:\n\n- If the right endpoint of the last interval in the answer array is less than the left endpoint of the current interval, it means that the two intervals will not overlap, so we can directly add the current interval to the end of the answer array;\n- Otherwise, it means that the two intervals overlap. We need to use the right endpoint of the current interval to update the right endpoint of the last interval in the answer array, setting it to the larger of the two.\n\nFinally, we return the answer array.\n\nThe time complexity is O(n log n), and the space complexity is O(log n), where n is the number of intervals.",
  "source": "https://leetcode.com/problems/merge-intervals",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0000-0099/0056.Merge%20Intervals/README_EN.md",
  "examples": [
   {
    "input": {
     "intervals": [
      [
       1,
       3
      ],
      [
       2,
       6
      ],
      [
       8,
       10
      ],
      [
       15,
       18
      ]
     ]
    },
    "expected": [
     [
      1,
      6
     ],
     [
      8,
      10
     ],
     [
      15,
      18
     ]
    ],
    "origin": "Published example",
    "explanation": "Since intervals [1,3] and [2,6] overlap, merge them into [1,6]."
   },
   {
    "input": {
     "intervals": [
      [
       1,
       4
      ],
      [
       4,
       5
      ]
     ]
    },
    "expected": [
     [
      1,
      5
     ]
    ],
    "origin": "Published example",
    "explanation": "Intervals [1,4] and [4,5] are considered overlapping."
   },
   {
    "input": {
     "intervals": [
      [
       4,
       7
      ],
      [
       1,
       4
      ]
     ]
    },
    "expected": [
     [
      1,
      7
     ]
    ],
    "origin": "Published example",
    "explanation": "Intervals [1,4] and [4,7] are considered overlapping."
   }
  ],
  "cases": [
   {
    "intervals": [
     [
      1,
      3
     ],
     [
      2,
      6
     ],
     [
      8,
      10
     ],
     [
      15,
      18
     ]
    ]
   },
   {
    "intervals": [
     [
      1,
      4
     ],
     [
      4,
      5
     ]
    ]
   },
   {
    "intervals": [
     [
      4,
      7
     ],
     [
      1,
      4
     ]
    ]
   }
  ],
  "keys": [
   "intervals"
  ],
  "view": "execution",
  "time": "O(n log n)",
  "space": "O(n)",
  "code": "function merge(intervals) {\n  intervals.sort((a, b) => a[0] - b[0]);\n  const ans = [];\n  let [st, ed] = intervals[0];\n  for (const [s, e] of intervals.slice(1)) {\n    if (ed < s) {\n      ans.push([st, ed]);\n      [st, ed] = [s, e];\n    } else {\n      ed = Math.max(ed, e);\n    }\n  }\n  ans.push([st, ed]);\n  return ans;\n}",
  "entry": "merge"
 },
 {
  "number": 57,
  "id": "lc-57",
  "title": "Insert Interval",
  "groups": [
   "Intervals"
  ],
  "group": "Intervals",
  "level": "Medium",
  "method": "Linear interval merge",
  "description": "You are given an array of non-overlapping intervals intervals where intervals[i] = [starti, endi] represent the start and the end of the i^th interval and intervals is sorted in ascending order by starti. You are also given an interval newInterval = [start, end] that represents the start and end of another interval.\nTwo intervals are considered overlapping if they share at least one point.\nInsert newInterval into intervals such that intervals is still sorted in ascending order by starti and intervals still does not have any overlapping intervals (merge overlapping intervals if necessary).\nReturn intervals after the insertion.\nNote that you don't need to modify intervals in-place. You can make a new array and return it.",
  "constraints": "\n0 <= intervals.length <= 10^4\nintervals[i].length == 2\n0 <= starti <= endi <= 10^5\nintervals is sorted by starti in ascending order.\nnewInterval.length == 2\n0 <= start <= end <= 10^5",
  "approach": "Copy earlier intervals, expand the new interval across all overlaps, then append the remaining intervals.",
  "source": "https://leetcode.com/problems/insert-interval",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0000-0099/0057.Insert%20Interval/README_EN.md",
  "examples": [
   {
    "input": {
     "intervals": [
      [
       1,
       3
      ],
      [
       6,
       9
      ]
     ],
     "newInterval": [
      2,
      5
     ]
    },
    "expected": [
     [
      1,
      5
     ],
     [
      6,
      9
     ]
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "intervals": [
      [
       1,
       2
      ],
      [
       3,
       5
      ],
      [
       6,
       7
      ],
      [
       8,
       10
      ],
      [
       12,
       16
      ]
     ],
     "newInterval": [
      4,
      8
     ]
    },
    "expected": [
     [
      1,
      2
     ],
     [
      3,
      10
     ],
     [
      12,
      16
     ]
    ],
    "origin": "Published example",
    "explanation": "Because the new interval [4,8] overlaps with [3,5],[6,7],[8,10]."
   },
   {
    "input": {
     "intervals": [],
     "newInterval": [
      4,
      6
     ]
    },
    "expected": [
     [
      4,
      6
     ]
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "intervals": [
     [
      1,
      3
     ],
     [
      6,
      9
     ]
    ],
    "newInterval": [
     2,
     5
    ]
   },
   {
    "intervals": [
     [
      1,
      2
     ],
     [
      3,
      5
     ],
     [
      6,
      7
     ],
     [
      8,
      10
     ],
     [
      12,
      16
     ]
    ],
    "newInterval": [
     4,
     8
    ]
   },
   {
    "intervals": [],
    "newInterval": [
     4,
     6
    ]
   }
  ],
  "keys": [
   "intervals",
   "newInterval"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(n) output",
  "code": "function insert(intervals, newInterval) {\n  const result = [];\n  let i = 0,\n    [start, end] = newInterval;\n  while (i < intervals.length && intervals[i][1] < start) result.push(intervals[i++]);\n  while (i < intervals.length && intervals[i][0] <= end) {\n    start = Math.min(start, intervals[i][0]);\n    end = Math.max(end, intervals[i][1]);\n    i++;\n  }\n  result.push([start, end]);\n  while (i < intervals.length) result.push(intervals[i++]);\n  return result;\n}",
  "entry": "insert"
 },
 {
  "number": 252,
  "id": "lc-252",
  "title": "Meeting Rooms 🔒",
  "groups": [
   "Intervals"
  ],
  "group": "Intervals",
  "level": "Easy",
  "method": "Sorting",
  "description": "You are given an array of meeting times intervals where intervals[i] = [starti, endi].\nA person can attend all meetings if no two meeting intervals overlap. Meetings ending at time t and starting at time t do not overlap.\n​​​​​​​Return true if a person can attend all meetings. Otherwise, return false.",
  "constraints": "\n0 <= intervals.length <= 10^4\nintervals[i].length == 2\n0 <= starti < endi <= 10^6",
  "approach": "We sort the meetings based on their start times, and then iterate through the sorted meetings. If the start time of the current meeting is less than the end time of the previous meeting, it indicates that there is an overlap between the two meetings, and we return `false`. Otherwise, we continue iterating.\n\nIf no overlap is found by the end of the iteration, we return `true`.\n\nThe time complexity is O(n log n), and the space complexity is O(log n), where n is the number of meetings.",
  "source": "https://leetcode.com/problems/meeting-rooms",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0200-0299/0252.Meeting%20Rooms/README_EN.md",
  "examples": [
   {
    "input": {
     "intervals": [
      [
       0,
       30
      ],
      [
       5,
       10
      ],
      [
       15,
       20
      ]
     ]
    },
    "expected": false,
    "origin": "Published example"
   },
   {
    "input": {
     "intervals": [
      [
       7,
       10
      ],
      [
       2,
       4
      ]
     ]
    },
    "expected": true,
    "origin": "Published example"
   },
   {
    "input": {
     "intervals": [
      [
       0,
       1
      ],
      [
       1,
       2
      ]
     ]
    },
    "expected": true,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "intervals": [
     [
      0,
      30
     ],
     [
      5,
      10
     ],
     [
      15,
      20
     ]
    ]
   },
   {
    "intervals": [
     [
      7,
      10
     ],
     [
      2,
      4
     ]
    ]
   },
   {
    "intervals": [
     [
      0,
      1
     ],
     [
      1,
      2
     ]
    ]
   }
  ],
  "keys": [
   "intervals"
  ],
  "view": "execution",
  "time": "O(n log n)",
  "space": "O(n)",
  "code": "function canAttendMeetings(intervals) {\n  intervals.sort((a, b) => a[0] - b[0]);\n  for (let i = 1; i < intervals.length; ++i) {\n    if (intervals[i][0] < intervals[i - 1][1]) {\n      return false;\n    }\n  }\n  return true;\n}",
  "entry": "canAttendMeetings"
 },
 {
  "number": 253,
  "id": "lc-253",
  "title": "Meeting Rooms II 🔒",
  "groups": [
   "Intervals"
  ],
  "group": "Intervals",
  "level": "Medium",
  "method": "Sorted endpoints",
  "description": "Given an array of meeting time intervals intervals where intervals[i] = [starti, endi], return the minimum number of conference rooms required.",
  "constraints": "\n1 <= intervals.length <= 10^4\n0 <= starti < endi <= 10^6",
  "approach": "Sweep the start times. Reuse the earliest finished room when possible, otherwise reserve one more room.",
  "source": "https://leetcode.com/problems/meeting-rooms-ii",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0200-0299/0253.Meeting%20Rooms%20II/README_EN.md",
  "examples": [
   {
    "input": {
     "intervals": [
      [
       0,
       30
      ],
      [
       5,
       10
      ],
      [
       15,
       20
      ]
     ]
    },
    "expected": 2,
    "origin": "Published example"
   },
   {
    "input": {
     "intervals": [
      [
       7,
       10
      ],
      [
       2,
       4
      ]
     ]
    },
    "expected": 1,
    "origin": "Published example"
   },
   {
    "input": {
     "intervals": [
      [
       0,
       1
      ],
      [
       1,
       2
      ]
     ]
    },
    "expected": 1,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "intervals": [
     [
      0,
      30
     ],
     [
      5,
      10
     ],
     [
      15,
      20
     ]
    ]
   },
   {
    "intervals": [
     [
      7,
      10
     ],
     [
      2,
      4
     ]
    ]
   },
   {
    "intervals": [
     [
      0,
      1
     ],
     [
      1,
      2
     ]
    ]
   }
  ],
  "keys": [
   "intervals"
  ],
  "view": "execution",
  "time": "O(n log n)",
  "space": "O(n)",
  "code": "function minMeetingRooms(intervals) {\n  const starts = intervals.map((pair) => pair[0]).sort((a, b) => a - b);\n  const ends = intervals.map((pair) => pair[1]).sort((a, b) => a - b);\n  let end = 0,\n    rooms = 0;\n  for (const start of starts) {\n    if (start >= ends[end]) end++;\n    else rooms++;\n  }\n  return rooms;\n}",
  "entry": "minMeetingRooms"
 },
 {
  "number": 435,
  "id": "lc-435",
  "title": "Non-overlapping Intervals",
  "groups": [
   "Intervals"
  ],
  "group": "Intervals",
  "level": "Medium",
  "method": "Sorting + Greedy",
  "description": "Given an array of intervals intervals where intervals[i] = [starti, endi], return the minimum number of intervals you need to remove to make the rest of the intervals non-overlapping.\nNote that intervals which only touch at a point are non-overlapping. For example, [1, 2] and [2, 3] are non-overlapping.",
  "constraints": "\n1 <= intervals.length <= 10^5\nintervals[i].length == 2\n-5 * 10^4 <= starti < endi <= 5 * 10^4",
  "approach": "We first sort the intervals in ascending order by their right boundary. We use a variable pre to record the right boundary of the previous interval and a variable ans to record the number of intervals that need to be removed. Initially, ans = intervals.length.\n\nThen we iterate through the intervals. For each interval:\n\n- If the left boundary of the current interval is greater than or equal to pre, it means that this interval does not need to be removed. We directly update pre to the right boundary of the current interval and decrement ans by one;\n- Otherwise, it means that this interval needs to be removed, and we do not need to update pre and ans.\n\nFinally, we return ans.\n\nThe time complexity is O(n log n), and the space complexity is O(log n), where n is the number of intervals.",
  "source": "https://leetcode.com/problems/non-overlapping-intervals",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0400-0499/0435.Non-overlapping%20Intervals/README_EN.md",
  "examples": [
   {
    "input": {
     "intervals": [
      [
       1,
       2
      ],
      [
       2,
       3
      ],
      [
       3,
       4
      ],
      [
       1,
       3
      ]
     ]
    },
    "expected": 1,
    "origin": "Published example",
    "explanation": "[1,3] can be removed and the rest of the intervals are non-overlapping."
   },
   {
    "input": {
     "intervals": [
      [
       1,
       2
      ],
      [
       1,
       2
      ],
      [
       1,
       2
      ]
     ]
    },
    "expected": 2,
    "origin": "Published example",
    "explanation": "You need to remove two [1,2] to make the rest of the intervals non-overlapping."
   },
   {
    "input": {
     "intervals": [
      [
       1,
       2
      ],
      [
       2,
       3
      ]
     ]
    },
    "expected": 0,
    "origin": "Published example",
    "explanation": "You don't need to remove any of the intervals since they're already non-overlapping."
   }
  ],
  "cases": [
   {
    "intervals": [
     [
      1,
      2
     ],
     [
      2,
      3
     ],
     [
      3,
      4
     ],
     [
      1,
      3
     ]
    ]
   },
   {
    "intervals": [
     [
      1,
      2
     ],
     [
      1,
      2
     ],
     [
      1,
      2
     ]
    ]
   },
   {
    "intervals": [
     [
      1,
      2
     ],
     [
      2,
      3
     ]
    ]
   }
  ],
  "keys": [
   "intervals"
  ],
  "view": "execution",
  "time": "O(n log n)",
  "space": "O(n)",
  "code": "function eraseOverlapIntervals(intervals) {\n  intervals.sort((a, b) => a[1] - b[1]);\n  let [ans, pre] = [intervals.length, -Infinity];\n  for (const [l, r] of intervals) {\n    if (pre <= l) {\n      --ans;\n      pre = r;\n    }\n  }\n  return ans;\n}",
  "entry": "eraseOverlapIntervals"
 },
 {
  "number": 452,
  "id": "lc-452",
  "title": "Minimum Number of Arrows to Burst Balloons",
  "groups": [
   "Intervals"
  ],
  "group": "Intervals",
  "level": "Medium",
  "method": "Intervals",
  "description": "There are some spherical balloons taped onto a flat wall that represents the XY-plane. The balloons are represented as a 2D integer array points where points[i] = [xstart, xend] denotes a balloon whose horizontal diameter stretches between xstart and xend. You do not know the exact y-coordinates of the balloons.\nArrows can be shot up directly vertically (in the positive y-direction) from different points along the x-axis. A balloon with xstart and xend is burst by an arrow shot at x if xstart <= x <= xend. There is no limit to the number of arrows that can be shot. A shot arrow keeps traveling up infinitely, bursting any balloons in its path.\nGiven the array points, return the minimum number of arrows that must be shot to burst all balloons.",
  "constraints": "\n1 <= points.length <= 10^5\npoints[i].length == 2\n-2^31 <= xstart < xend <= 2^31 - 1",
  "approach": "Sort intervals by their right endpoints. Fire at the first available endpoint and start a new arrow only when the next interval begins beyond it.",
  "source": "https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0400-0499/0452.Minimum%20Number%20of%20Arrows%20to%20Burst%20Balloons/README_EN.md",
  "examples": [
   {
    "input": {
     "points": [
      [
       10,
       16
      ],
      [
       2,
       8
      ],
      [
       1,
       6
      ],
      [
       7,
       12
      ]
     ]
    },
    "expected": 2,
    "origin": "Published example",
    "explanation": "The balloons can be burst by 2 arrows:\n- Shoot an arrow at x = 6, bursting the balloons [2,8] and [1,6].\n- Shoot an arrow at x = 11, bursting the balloons [10,16] and [7,12]."
   },
   {
    "input": {
     "points": [
      [
       1,
       2
      ],
      [
       3,
       4
      ],
      [
       5,
       6
      ],
      [
       7,
       8
      ]
     ]
    },
    "expected": 4,
    "origin": "Published example",
    "explanation": "One arrow needs to be shot for each balloon for a total of 4 arrows."
   },
   {
    "input": {
     "points": [
      [
       1,
       2
      ],
      [
       2,
       3
      ],
      [
       3,
       4
      ],
      [
       4,
       5
      ]
     ]
    },
    "expected": 2,
    "origin": "Published example",
    "explanation": "The balloons can be burst by 2 arrows:\n- Shoot an arrow at x = 2, bursting the balloons [1,2] and [2,3].\n- Shoot an arrow at x = 4, bursting the balloons [3,4] and [4,5]."
   }
  ],
  "cases": [
   {
    "points": [
     [
      10,
      16
     ],
     [
      2,
      8
     ],
     [
      1,
      6
     ],
     [
      7,
      12
     ]
    ]
   },
   {
    "points": [
     [
      1,
      2
     ],
     [
      3,
      4
     ],
     [
      5,
      6
     ],
     [
      7,
      8
     ]
    ]
   },
   {
    "points": [
     [
      1,
      2
     ],
     [
      2,
      3
     ],
     [
      3,
      4
     ],
     [
      4,
      5
     ]
    ]
   }
  ],
  "keys": [
   "points"
  ],
  "view": "execution",
  "time": "O(n log n)",
  "space": "O(n)",
  "code": "function findMinArrowShots(points) {\n  points.sort((a, b) => a[1] - b[1]);\n  let ans = 0;\n  let last = -Infinity;\n  for (const [a, b] of points) {\n    if (last < a) {\n      ans++;\n      last = b;\n    }\n  }\n  return ans;\n}",
  "entry": "findMinArrowShots"
 },
 {
  "number": 45,
  "id": "lc-45",
  "title": "Jump Game II",
  "groups": [
   "Greedy Scheduling / Sorting"
  ],
  "group": "Greedy Scheduling / Sorting",
  "level": "Medium",
  "method": "Greedy Algorithm",
  "description": "You are given a 0-indexed array of integers nums of length n. You are initially positioned at index 0.\nEach element nums[i] represents the maximum length of a forward jump from index i. In other words, if you are at index i, you can jump to any index (i + j) where:\n0 <= j <= nums[i] and\ni + j < n\nReturn the minimum number of jumps to reach index n - 1. The test cases are generated such that you can reach index n - 1.",
  "constraints": "\n1 <= nums.length <= 10^4\n0 <= nums[i] <= 1000\nIt's guaranteed that you can reach nums[n - 1].",
  "approach": "We can use a variable mx to record the farthest position that can be reached from the current position, a variable last to record the position of the last jump, and a variable ans to record the number of jumps.\n\nNext, we traverse each position i in [0,..n - 2]. For each position i, we can calculate the farthest position that can be reached from the current position through i + nums[i]. We use mx to record this farthest position, that is, mx = max(mx, i + nums[i]). Then, we check whether the current position has reached the boundary of the last jump, that is, i = last. If it has reached, then we need to make a jump, update last to mx, and increase the number of jumps ans by 1.\n\nFinally, we return the number of jumps ans.\n\nThe time complexity is O(n), and the space complexity is O(1), where n is the length of the array.",
  "source": "https://leetcode.com/problems/jump-game-ii",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0000-0099/0045.Jump%20Game%20II/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      2,
      3,
      1,
      1,
      4
     ]
    },
    "expected": 2,
    "origin": "Published example",
    "explanation": "The minimum number of jumps to reach the last index is 2. Jump 1 step from index 0 to 1, then 3 steps to the last index."
   },
   {
    "input": {
     "nums": [
      2,
      3,
      0,
      1,
      4
     ]
    },
    "expected": 2,
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      0
     ]
    },
    "expected": 0,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "nums": [
     2,
     3,
     1,
     1,
     4
    ]
   },
   {
    "nums": [
     2,
     3,
     0,
     1,
     4
    ]
   },
   {
    "nums": [
     0
    ]
   }
  ],
  "keys": [
   "nums"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(1)",
  "code": "function jump(nums) {\n  let [ans, mx, last] = [0, 0, 0];\n  for (let i = 0; i < nums.length - 1; ++i) {\n    mx = Math.max(mx, i + nums[i]);\n    if (last === i) {\n      ++ans;\n      last = mx;\n    }\n  }\n  return ans;\n}",
  "entry": "jump"
 },
 {
  "number": 55,
  "id": "lc-55",
  "title": "Jump Game",
  "groups": [
   "Greedy Scheduling / Sorting"
  ],
  "group": "Greedy Scheduling / Sorting",
  "level": "Medium",
  "method": "Greedy",
  "description": "You are given an integer array nums. You are initially positioned at the array's first index, and each element in the array represents your maximum jump length at that position.\nReturn true if you can reach the last index, or false otherwise.",
  "constraints": "\n1 <= nums.length <= 10^4\n0 <= nums[i] <= 10^5",
  "approach": "We use a variable mx to maintain the farthest index that can currently be reached, initially mx = 0.\n\nWe traverse the array from left to right. For each position i we traverse, if mx < i, it means that the current position cannot be reached, so we directly return `false`. Otherwise, the farthest position that we can reach by jumping from position i is i+nums[i], we use i+nums[i] to update the value of mx, that is, mx = max(mx, i + nums[i]).\n\nAt the end of the traversal, we directly return `true`.\n\nThe time complexity is O(n), and the space complexity is O(1), where n is the length of the array.",
  "source": "https://leetcode.com/problems/jump-game",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0000-0099/0055.Jump%20Game/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      2,
      3,
      1,
      1,
      4
     ]
    },
    "expected": true,
    "origin": "Published example",
    "explanation": "Jump 1 step from index 0 to 1, then 3 steps to the last index."
   },
   {
    "input": {
     "nums": [
      3,
      2,
      1,
      0,
      4
     ]
    },
    "expected": false,
    "origin": "Published example",
    "explanation": "You will always arrive at index 3 no matter what. Its maximum jump length is 0, which makes it impossible to reach the last index."
   },
   {
    "input": {
     "nums": [
      0
     ]
    },
    "expected": true,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "nums": [
     2,
     3,
     1,
     1,
     4
    ]
   },
   {
    "nums": [
     3,
     2,
     1,
     0,
     4
    ]
   },
   {
    "nums": [
     0
    ]
   }
  ],
  "keys": [
   "nums"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(1)",
  "code": "function canJump(nums) {\n  let mx = 0;\n  for (let i = 0; i < nums.length; ++i) {\n    if (mx < i) {\n      return false;\n    }\n    mx = Math.max(mx, i + nums[i]);\n  }\n  return true;\n}",
  "entry": "canJump"
 },
 {
  "number": 406,
  "id": "lc-406",
  "title": "Queue Reconstruction by Height",
  "groups": [
   "Greedy Scheduling / Sorting"
  ],
  "group": "Greedy Scheduling / Sorting",
  "level": "Medium",
  "method": "Sort and insert",
  "description": "You are given an array of people, people, which are the attributes of some people in a queue (not necessarily in order). Each people[i] = [hi, ki] represents the i^th person of height hi with exactly ki other people in front who have a height greater than or equal to hi.\nReconstruct and return the queue that is represented by the input array people. The returned queue should be formatted as an array queue, where queue[j] = [hj, kj] is the attributes of the j^th person in the queue (queue[0] is the person at the front of the queue).",
  "constraints": "\n1 <= people.length <= 2000\n0 <= hi <= 10^6\n0 <= ki < people.length\nIt is guaranteed that the queue can be reconstructed.",
  "approach": "Process taller people first, breaking ties by ascending k. Insert each person at index k, leaving exactly k qualifying people in front.",
  "source": "https://leetcode.com/problems/queue-reconstruction-by-height",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0400-0499/0406.Queue%20Reconstruction%20by%20Height/README_EN.md",
  "examples": [
   {
    "input": {
     "people": [
      [
       7,
       0
      ],
      [
       4,
       4
      ],
      [
       7,
       1
      ],
      [
       5,
       0
      ],
      [
       6,
       1
      ],
      [
       5,
       2
      ]
     ]
    },
    "expected": [
     [
      5,
      0
     ],
     [
      7,
      0
     ],
     [
      5,
      2
     ],
     [
      6,
      1
     ],
     [
      4,
      4
     ],
     [
      7,
      1
     ]
    ],
    "origin": "Published example",
    "explanation": "Person 0 has height 5 with no other people taller or the same height in front.\nPerson 1 has height 7 with no other people taller or the same height in front.\nPerson 2 has height 5 with two persons taller or the same height in front, which is person 0 and 1.\nPerson 3 has height 6 with one person taller or the same height in front, which is person 1.\nPerson 4 has height 4 with four people taller or the same height in front, which are people 0, 1, 2, and 3.\nPerson 5 has height 7 with one person taller or the same height in front, which is person 1.\nHence [[5,0],[7,0],[5,2],[6,1],[4,4],[7,1]] is the reconstructed queue."
   },
   {
    "input": {
     "people": [
      [
       6,
       0
      ],
      [
       5,
       0
      ],
      [
       4,
       0
      ],
      [
       3,
       2
      ],
      [
       2,
       2
      ],
      [
       1,
       4
      ]
     ]
    },
    "expected": [
     [
      4,
      0
     ],
     [
      5,
      0
     ],
     [
      2,
      2
     ],
     [
      3,
      2
     ],
     [
      1,
      4
     ],
     [
      6,
      0
     ]
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "people": [
      [
       4,
       0
      ]
     ]
    },
    "expected": [
     [
      4,
      0
     ]
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "people": [
     [
      7,
      0
     ],
     [
      4,
      4
     ],
     [
      7,
      1
     ],
     [
      5,
      0
     ],
     [
      6,
      1
     ],
     [
      5,
      2
     ]
    ]
   },
   {
    "people": [
     [
      6,
      0
     ],
     [
      5,
      0
     ],
     [
      4,
      0
     ],
     [
      3,
      2
     ],
     [
      2,
      2
     ],
     [
      1,
      4
     ]
    ]
   },
   {
    "people": [
     [
      4,
      0
     ]
    ]
   }
  ],
  "keys": [
   "people"
  ],
  "view": "execution",
  "time": "O(n²)",
  "space": "O(n)",
  "code": "function reconstructQueue(people) {\n  people.sort((a, b) => b[0] - a[0] || a[1] - b[1]);\n  const queue = [];\n  for (const person of people) queue.splice(person[1], 0, person);\n  return queue;\n}",
  "entry": "reconstructQueue"
 },
 {
  "number": 621,
  "id": "lc-621",
  "title": "Task Scheduler",
  "groups": [
   "Greedy Scheduling / Sorting"
  ],
  "group": "Greedy Scheduling / Sorting",
  "level": "Medium",
  "method": "Frequency counting",
  "description": "You are given an array of CPU tasks, each labeled with a letter from A to Z, and a number n. Each CPU interval can be idle or allow the completion of one task. Tasks can be completed in any order, but there's a constraint: there has to be a gap of at least n intervals between two tasks with the same label.\nReturn the minimum number of CPU intervals required to complete all tasks.",
  "constraints": "\n1 <= tasks.length <= 10^4\ntasks[i] is an uppercase English letter.\n0 <= n <= 100",
  "approach": "Count task frequencies. The most frequent tasks define cooldown blocks. Other tasks fill those blocks before adding extra intervals.",
  "source": "https://leetcode.com/problems/task-scheduler",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0600-0699/0621.Task%20Scheduler/README_EN.md",
  "examples": [
   {
    "input": {
     "tasks": [
      "A",
      "A",
      "A",
      "B",
      "B",
      "B"
     ],
     "n": 2
    },
    "expected": 8,
    "origin": "Published example"
   },
   {
    "input": {
     "tasks": [
      "A",
      "C",
      "A",
      "B",
      "D",
      "B"
     ],
     "n": 1
    },
    "expected": 6,
    "origin": "Published example"
   },
   {
    "input": {
     "tasks": [
      "A",
      "A",
      "A",
      "B",
      "B",
      "B"
     ],
     "n": 3
    },
    "expected": 10,
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "tasks": [
     "A",
     "A",
     "A",
     "B",
     "B",
     "B"
    ],
    "n": 2
   },
   {
    "tasks": [
     "A",
     "C",
     "A",
     "B",
     "D",
     "B"
    ],
    "n": 1
   },
   {
    "tasks": [
     "A",
     "A",
     "A",
     "B",
     "B",
     "B"
    ],
    "n": 3
   }
  ],
  "keys": [
   "tasks",
   "n"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(1)",
  "code": "function leastInterval(tasks, n) {\n  const counts = new Map();\n  for (const task of tasks) counts.set(task, (counts.get(task) || 0) + 1);\n  const peak = Math.max(...counts.values());\n  const tied = [...counts.values()].filter((v) => v === peak).length;\n  return Math.max(tasks.length, (peak - 1) * (n + 1) + tied);\n}",
  "entry": "leastInterval"
 },
 {
  "number": 763,
  "id": "lc-763",
  "title": "Partition Labels",
  "groups": [
   "Greedy Scheduling / Sorting"
  ],
  "group": "Greedy Scheduling / Sorting",
  "level": "Medium",
  "method": "Greedy",
  "description": "You are given a string s. We want to partition the string into as many parts as possible so that each letter appears in at most one part. For example, the string \"ababcc\" can be partitioned into [\"abab\", \"cc\"], but partitions such as [\"aba\", \"bcc\"] or [\"ab\", \"ab\", \"cc\"] are invalid.\nNote that the partition is done so that after concatenating all the parts in order, the resultant string should be s.\nReturn a list of integers representing the size of these parts.",
  "constraints": "\n1 <= s.length <= 500\ns consists of lowercase English letters.",
  "approach": "We first use an array or hash table last to record the last occurrence of each letter in the string s.\n\nNext, we use a greedy approach to partition the string into as many segments as possible.\n\nTraverse the string s from left to right, while maintaining the start index j and end index i of the current segment, both initially set to 0.\n\nFor each letter c visited, get the last occurrence position last[c]. Since the end index of the current segment must not be less than last[c], let mx = max(mx, last[c]).\n\nWhen visiting the index mx, it means the current segment ends. The index range of the current segment is [j,.. i], and the length is i - j + 1. We add this length to the result array. Then set j = i + 1 and continue to find the next segment.\n\nRepeat the above process until the string traversal is complete to get the lengths of all segments.\n\nThe time complexity is O(n), and the space complexity is O(|Σ|), where n is the length of the string s, and |Σ| is the size of the character set. In this problem, |Σ| = 26.",
  "source": "https://leetcode.com/problems/partition-labels",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0700-0799/0763.Partition%20Labels/README_EN.md",
  "examples": [
   {
    "input": {
     "s": "ababcbacadefegdehijhklij"
    },
    "expected": [
     9,
     7,
     8
    ],
    "origin": "Published example",
    "explanation": "The partition is \"ababcbaca\", \"defegde\", \"hijhklij\".\nThis is a partition so that each letter appears in at most one part.\nA partition like \"ababcbacadefegde\", \"hijhklij\" is incorrect, because it splits s into less parts."
   },
   {
    "input": {
     "s": "eccbbbbdec"
    },
    "expected": [
     10
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "s": "aaaa"
    },
    "expected": [
     4
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "s": "ababcbacadefegdehijhklij"
   },
   {
    "s": "eccbbbbdec"
   },
   {
    "s": "aaaa"
   }
  ],
  "keys": [
   "s"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(alphabet)",
  "code": "function partitionLabels(s) {\n  const last = Array(26).fill(0);\n  const idx = (c) => c.charCodeAt(0) - 'a'.charCodeAt(0);\n  const n = s.length;\n  for (let i = 0; i < n; ++i) {\n    last[idx(s[i])] = i;\n  }\n  const ans = [];\n  for (let i = 0, j = 0, mx = 0; i < n; ++i) {\n    mx = Math.max(mx, last[idx(s[i])]);\n    if (mx === i) {\n      ans.push(i - j + 1);\n      j = i + 1;\n    }\n  }\n  return ans;\n}",
  "entry": "partitionLabels"
 },
 {
  "number": 134,
  "id": "lc-134",
  "title": "Gas Station",
  "groups": [
   "Greedy Scheduling / Sorting"
  ],
  "group": "Greedy Scheduling / Sorting",
  "level": "Medium",
  "method": "Greedy Scheduling / Sorting",
  "description": "There are n gas stations along a circular route, where the amount of gas at the i^th station is gas[i].\nYou have a car with an unlimited gas tank and it costs cost[i] of gas to travel from the i^th station to its next (i + 1)^th station. You begin the journey with an empty tank at one of the gas stations.\nGiven two integer arrays gas and cost, return the starting gas station's index if you can travel around the circuit once in the clockwise direction, otherwise return -1. If there exists a solution, it is guaranteed to be unique.",
  "constraints": "\nn == gas.length == cost.length\n1 <= n <= 10^5\n0 <= gas[i], cost[i] <= 10^4\nThe input is generated such that the answer is unique.",
  "approach": "Track total fuel and the running balance. Whenever a segment goes negative, move the candidate start to the following station.",
  "source": "https://leetcode.com/problems/gas-station",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0100-0199/0134.Gas%20Station/README_EN.md",
  "examples": [
   {
    "input": {
     "gas": [
      1,
      2,
      3,
      4,
      5
     ],
     "cost": [
      3,
      4,
      5,
      1,
      2
     ]
    },
    "expected": 3,
    "origin": "Published example",
    "explanation": "Start at station 3 (index 3) and fill up with 4 unit of gas. Your tank = 0 + 4 = 4\nTravel to station 4. Your tank = 4 - 1 + 5 = 8\nTravel to station 0. Your tank = 8 - 2 + 1 = 7\nTravel to station 1. Your tank = 7 - 3 + 2 = 6\nTravel to station 2. Your tank = 6 - 4 + 3 = 5\nTravel to station 3. The cost is 5. Your gas is just enough to travel back to station 3.\nTherefore, return 3 as the starting index."
   },
   {
    "input": {
     "gas": [
      2,
      3,
      4
     ],
     "cost": [
      3,
      4,
      3
     ]
    },
    "expected": -1,
    "origin": "Published example",
    "explanation": "You can't start at station 0 or 1, as there is not enough gas to travel to the next station.\nLet's start at station 2 and fill up with 4 unit of gas. Your tank = 0 + 4 = 4\nTravel to station 0. Your tank = 4 - 3 + 2 = 3\nTravel to station 1. Your tank = 3 - 3 + 3 = 3\nYou cannot travel back to station 2, as it requires 4 unit of gas but you only have 3.\nTherefore, you can't travel around the circuit once no matter where you start."
   },
   {
    "input": {
     "gas": [
      2
     ],
     "cost": [
      1
     ]
    },
    "expected": 0,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "gas": [
     1,
     2,
     3,
     4,
     5
    ],
    "cost": [
     3,
     4,
     5,
     1,
     2
    ]
   },
   {
    "gas": [
     2,
     3,
     4
    ],
    "cost": [
     3,
     4,
     3
    ]
   },
   {
    "gas": [
     2
    ],
    "cost": [
     1
    ]
   }
  ],
  "keys": [
   "gas",
   "cost"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(1)",
  "code": "function canCompleteCircuit(gas, cost) {\n  const n = gas.length;\n  let i = n - 1;\n  let j = n - 1;\n  let s = 0;\n  let cnt = 0;\n  while (cnt < n) {\n    s += gas[j] - cost[j];\n    ++cnt;\n    j = (j + 1) % n;\n    while (s < 0 && cnt < n) {\n      --i;\n      s += gas[i] - cost[i];\n      ++cnt;\n    }\n  }\n  return s < 0 ? -1 : i;\n}",
  "entry": "canCompleteCircuit"
 },
 {
  "number": 21,
  "id": "lc-21",
  "title": "Merge Two Sorted Lists",
  "groups": [
   "Linked List Manipulation"
  ],
  "group": "Linked List Manipulation",
  "level": "Easy",
  "method": "Merge with a tail pointer",
  "description": "You are given the heads of two sorted linked lists list1 and list2.\nMerge the two lists into one sorted list. The list should be made by splicing together the nodes of the first two lists.\nReturn the head of the merged linked list.",
  "constraints": "\nThe number of nodes in both lists is in the range [0, 50].\n-100 <= Node.val <= 100\nBoth list1 and list2 are sorted in non-decreasing order.",
  "approach": "Compare the two heads and link the smaller one after the output tail. Attach the remaining suffix when one list ends.",
  "source": "https://leetcode.com/problems/merge-two-sorted-lists",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0000-0099/0021.Merge%20Two%20Sorted%20Lists/README_EN.md",
  "examples": [
   {
    "input": {
     "list1": [
      1,
      2,
      4
     ],
     "list2": [
      1,
      3,
      4
     ]
    },
    "expected": [
     1,
     1,
     2,
     3,
     4,
     4
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "list1": [],
     "list2": []
    },
    "expected": [],
    "origin": "Published example"
   },
   {
    "input": {
     "list1": [],
     "list2": [
      0
     ]
    },
    "expected": [
     0
    ],
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "list1": [
     1,
     2,
     4
    ],
    "list2": [
     1,
     3,
     4
    ]
   },
   {
    "list1": [],
    "list2": []
   },
   {
    "list1": [],
    "list2": [
     0
    ]
   }
  ],
  "keys": [
   "list1",
   "list2"
  ],
  "view": "execution",
  "time": "O(n + m)",
  "space": "O(1)",
  "code": "function mergeTwoLists(list1, list2) {\n  const dummy = new ListNode();\n  let tail = dummy;\n  while (list1 && list2) {\n    if (list1.val <= list2.val) {\n      tail.next = list1;\n      list1 = list1.next;\n    } else {\n      tail.next = list2;\n      list2 = list2.next;\n    }\n    tail = tail.next;\n  }\n  tail.next = list1 || list2;\n  return dummy.next;\n}",
  "entry": "mergeTwoLists"
 },
 {
  "number": 23,
  "id": "lc-23",
  "title": "Merge k Sorted Lists",
  "groups": [
   "Linked List Manipulation"
  ],
  "group": "Linked List Manipulation",
  "level": "Hard",
  "method": "Priority Queue (Min Heap)",
  "description": "You are given an array of k linked-lists lists, each linked-list is sorted in ascending order.\nMerge all the linked-lists into one sorted linked-list and return it.",
  "constraints": "\nk == lists.length\n0 <= k <= 10^4\n0 <= lists[i].length <= 500\n-10^4 <= lists[i][j] <= 10^4\nlists[i] is sorted in ascending order.\nThe sum of lists[i].length will not exceed 10^4.",
  "approach": "We can create a min heap pq to maintain the head nodes of all linked lists. Each time, we take out the node with the smallest value from the min heap, add it to the end of the result linked list, and then add the next node of this node to the heap. Repeat the above steps until the heap is empty.\n\nThe time complexity is O(n log k), and the space complexity is O(k), where n is the total number of all linked list nodes, and k is the number of linked lists given in the problem.",
  "source": "https://leetcode.com/problems/merge-k-sorted-lists",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0000-0099/0023.Merge%20k%20Sorted%20Lists/README_EN.md",
  "examples": [
   {
    "input": {
     "lists": [
      [
       1,
       4,
       5
      ],
      [
       1,
       3,
       4
      ],
      [
       2,
       6
      ]
     ]
    },
    "expected": [
     1,
     1,
     2,
     3,
     4,
     4,
     5,
     6
    ],
    "origin": "Published example",
    "explanation": "The linked-lists are:\n[\n  1->4->5,\n  1->3->4,\n  2->6\n]\nmerging them into one sorted linked list:\n1->1->2->3->4->4->5->6"
   },
   {
    "input": {
     "lists": []
    },
    "expected": [],
    "origin": "Published example"
   },
   {
    "input": {
     "lists": [
      []
     ]
    },
    "expected": [],
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "lists": [
     [
      1,
      4,
      5
     ],
     [
      1,
      3,
      4
     ],
     [
      2,
      6
     ]
    ]
   },
   {
    "lists": []
   },
   {
    "lists": [
     []
    ]
   }
  ],
  "keys": [
   "lists"
  ],
  "view": "execution",
  "time": "O(total nodes × log(k + 1))",
  "space": "O(k)",
  "code": "function mergeKLists(lists) {\n  const pq = new PriorityQueue((a, b) => a.val - b.val);\n  lists.filter((head) => head).forEach((head) => pq.enqueue(head));\n  const dummy = new ListNode();\n  let cur = dummy;\n  while (!pq.isEmpty()) {\n    const node = pq.dequeue();\n    cur.next = node;\n    cur = cur.next;\n    if (node.next) {\n      pq.enqueue(node.next);\n    }\n  }\n  return dummy.next;\n}",
  "entry": "mergeKLists"
 },
 {
  "number": 24,
  "id": "lc-24",
  "title": "Swap Nodes in Pairs",
  "groups": [
   "Linked List Manipulation"
  ],
  "group": "Linked List Manipulation",
  "level": "Medium",
  "method": "Pairwise pointer swaps",
  "description": "Given a linked list, swap every two adjacent nodes and return its head. You must solve the problem without modifying the values in the list's nodes (i.e., only nodes themselves may be changed.)",
  "constraints": "\nThe number of nodes in the list is in the range [0, 100].\n0 <= Node.val <= 100",
  "approach": "Keep a predecessor before each pair. Redirect the pair’s three links, then advance to the first node of the next pair.",
  "source": "https://leetcode.com/problems/swap-nodes-in-pairs",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0000-0099/0024.Swap%20Nodes%20in%20Pairs/README_EN.md",
  "examples": [
   {
    "input": {
     "head": [
      1,
      2,
      3,
      4
     ]
    },
    "expected": [
     2,
     1,
     4,
     3
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "head": []
    },
    "expected": [],
    "origin": "Published example"
   },
   {
    "input": {
     "head": [
      1
     ]
    },
    "expected": [
     1
    ],
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "head": [
     1,
     2,
     3,
     4
    ]
   },
   {
    "head": []
   },
   {
    "head": [
     1
    ]
   }
  ],
  "keys": [
   "head"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(1)",
  "code": "function swapPairs(head) {\n  const dummy = new ListNode(0, head);\n  let previous = dummy;\n  while (previous.next?.next) {\n    const first = previous.next,\n      second = first.next;\n    first.next = second.next;\n    second.next = first;\n    previous.next = second;\n    previous = first;\n  }\n  return dummy.next;\n}",
  "entry": "swapPairs"
 },
 {
  "number": 25,
  "id": "lc-25",
  "title": "Reverse Nodes in k-Group",
  "groups": [
   "Linked List Manipulation"
  ],
  "group": "Linked List Manipulation",
  "level": "Hard",
  "method": "Simulation",
  "description": "Given the head of a linked list, reverse the nodes of the list k at a time, and return the modified list.\nk is a positive integer and is less than or equal to the length of the linked list. If the number of nodes is not a multiple of k then left-out nodes, in the end, should remain as it is.\nYou may not alter the values in the list's nodes, only nodes themselves may be changed.",
  "constraints": "\nThe number of nodes in the list is n.\n1 <= k <= n <= 5000\n0 <= Node.val <= 1000\nFollow-up: Can you solve the problem in O(1) extra memory space?",
  "approach": "We can simulate the entire reversal process according to the problem description.\n\nFirst, we define a helper function reverse to reverse a linked list. Then, we define a dummy head node dummy and set its next pointer to head.\n\nNext, we traverse the linked list, processing k nodes at a time. If the remaining nodes are fewer than k, we do not perform the reversal. Otherwise, we extract k nodes and call the reverse function to reverse these k nodes. Then, we connect the reversed linked list back to the original linked list. We continue to process the next k nodes until the entire linked list is traversed.\n\nThe time complexity is O(n), and the space complexity is O(1), where n is the length of the linked list.",
  "source": "https://leetcode.com/problems/reverse-nodes-in-k-group",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0000-0099/0025.Reverse%20Nodes%20in%20k-Group/README_EN.md",
  "examples": [
   {
    "input": {
     "head": [
      1,
      2,
      3,
      4,
      5
     ],
     "k": 2
    },
    "expected": [
     2,
     1,
     4,
     3,
     5
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "head": [
      1,
      2,
      3,
      4,
      5
     ],
     "k": 3
    },
    "expected": [
     3,
     2,
     1,
     4,
     5
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "head": [
      2,
      3,
      4
     ],
     "k": 3
    },
    "expected": [
     4,
     3,
     2
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "head": [
     1,
     2,
     3,
     4,
     5
    ],
    "k": 2
   },
   {
    "head": [
     1,
     2,
     3,
     4,
     5
    ],
    "k": 3
   },
   {
    "head": [
     2,
     3,
     4
    ],
    "k": 3
   }
  ],
  "keys": [
   "head",
   "k"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(1)",
  "code": "function reverseKGroup(head, k) {\n  const dummy = new ListNode(0, head);\n  let pre = dummy;\n  while (pre !== null) {\n    let cur = pre;\n    for (let i = 0; i < k; i++) {\n      cur = cur?.next || null;\n      if (cur === null) {\n        return dummy.next;\n      }\n    }\n    const node = pre.next;\n    const nxt = cur?.next || null;\n    cur.next = null;\n    pre.next = reverse(node);\n    node.next = nxt;\n    pre = node;\n  }\n  return dummy.next;\n}\nfunction reverse(head) {\n  let dummy = null;\n  let cur = head;\n  while (cur !== null) {\n    const nxt = cur.next;\n    cur.next = dummy;\n    dummy = cur;\n    cur = nxt;\n  }\n  return dummy;\n}",
  "entry": "reverseKGroup"
 },
 {
  "number": 92,
  "id": "lc-92",
  "title": "Reverse Linked List II",
  "groups": [
   "Linked List Manipulation"
  ],
  "group": "Linked List Manipulation",
  "level": "Medium",
  "method": "Simulation",
  "description": "Given the head of a singly linked list and two integers left and right where left <= right, reverse the nodes of the list from position left to position right, and return the reversed list.",
  "constraints": "\nThe number of nodes in the list is n.\n1 <= n <= 500\n-500 <= Node.val <= 500\n1 <= left <= right <= n\nFollow up: Could you do it in one pass?",
  "approach": "Define a dummy head node `dummy`, pointing to the head node `head` of the linked list. Then define a pointer `pre` pointing to `dummy`. Start traversing the linked list from the dummy head node. When you traverse to the left node, point `pre` to this node. Then start traversing `right - left + 1` times from this node, and insert the nodes you traverse into the back of `pre`. Finally, return `dummy.next`.\n\nThe time complexity is O(n), and the space complexity is O(1), where n is the length of the linked list.",
  "source": "https://leetcode.com/problems/reverse-linked-list-ii",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0000-0099/0092.Reverse%20Linked%20List%20II/README_EN.md",
  "examples": [
   {
    "input": {
     "head": [
      1,
      2,
      3,
      4,
      5
     ],
     "left": 2,
     "right": 4
    },
    "expected": [
     1,
     4,
     3,
     2,
     5
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "head": [
      5
     ],
     "left": 1,
     "right": 1
    },
    "expected": [
     5
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "head": [
      1,
      2
     ],
     "left": 1,
     "right": 2
    },
    "expected": [
     2,
     1
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "head": [
     1,
     2,
     3,
     4,
     5
    ],
    "left": 2,
    "right": 4
   },
   {
    "head": [
     5
    ],
    "left": 1,
    "right": 1
   },
   {
    "head": [
     1,
     2
    ],
    "left": 1,
    "right": 2
   }
  ],
  "keys": [
   "head",
   "left",
   "right"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(1)",
  "code": "function reverseBetween(head, left, right) {\n  const n = right - left;\n  if (n === 0) {\n    return head;\n  }\n  const dummy = new ListNode(0, head);\n  let pre = null;\n  let cur = dummy;\n  for (let i = 0; i < left; i++) {\n    pre = cur;\n    cur = cur.next;\n  }\n  const h = pre;\n  pre = null;\n  for (let i = 0; i <= n; i++) {\n    const next = cur.next;\n    cur.next = pre;\n    pre = cur;\n    cur = next;\n  }\n  h.next.next = cur;\n  h.next = pre;\n  return dummy.next;\n}",
  "entry": "reverseBetween"
 },
 {
  "number": 138,
  "id": "lc-138",
  "title": "Copy List with Random Pointer",
  "groups": [
   "Linked List Manipulation"
  ],
  "group": "Linked List Manipulation",
  "level": "Medium",
  "method": "Hash Table",
  "description": "A linked list of length n is given such that each node contains an additional random pointer, which could point to any node in the list, or null.\nConstruct a deep copy of the list. The deep copy should consist of exactly n brand new nodes, where each new node has its value set to the value of its corresponding original node. Both the next and random pointer of the new nodes should point to new nodes in the copied list such that the pointers in the original list and copied list represent the same list state. None of the pointers in the new list should point to nodes in the original list.\nFor example, if there are two nodes X and Y in the original list, where X.random --> Y, then for the corresponding two nodes x and y in the copied list, x.random --> y.\nReturn the head of the copied linked list.\nThe linked list is represented in the input/output as a list of n nodes. Each node is represented as a pair of [val, random_index] where:\nval: an integer representing Node.val\nrandom_index: the index of the node (range from 0 to n-1) that the random pointer points to, or null if it does not point to any node.\nYour code will only be given the head of the original linked list.",
  "constraints": "\n0 <= n <= 1000\n-10^4 <= Node.val <= 10^4\nNode.random is null or is pointing to some node in the linked list.",
  "approach": "We can define a dummy head node dummy and use a pointer tail to point to the dummy head node. Then, we traverse the linked list, copying each node and storing the mapping between each node and its copy in a hash table d, while also connecting the next pointers of the copied nodes.\n\nNext, we traverse the linked list again and use the mappings stored in the hash table to connect the random pointers of the copied nodes.\n\nThe time complexity is O(n), and the space complexity is O(n), where n is the length of the linked list.",
  "source": "https://leetcode.com/problems/copy-list-with-random-pointer",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0100-0199/0138.Copy%20List%20with%20Random%20Pointer/README_EN.md",
  "examples": [
   {
    "input": {
     "head": [
      [
       7,
       null
      ],
      [
       13,
       0
      ],
      [
       11,
       4
      ],
      [
       10,
       2
      ],
      [
       1,
       0
      ]
     ]
    },
    "expected": [
     [
      7,
      null
     ],
     [
      13,
      0
     ],
     [
      11,
      4
     ],
     [
      10,
      2
     ],
     [
      1,
      0
     ]
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "head": [
      [
       1,
       1
      ],
      [
       2,
       1
      ]
     ]
    },
    "expected": [
     [
      1,
      1
     ],
     [
      2,
      1
     ]
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "head": [
      [
       3,
       null
      ],
      [
       3,
       0
      ],
      [
       3,
       null
      ]
     ]
    },
    "expected": [
     [
      3,
      null
     ],
     [
      3,
      0
     ],
     [
      3,
      null
     ]
    ],
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "head": [
     [
      7,
      null
     ],
     [
      13,
      0
     ],
     [
      11,
      4
     ],
     [
      10,
      2
     ],
     [
      1,
      0
     ]
    ]
   },
   {
    "head": [
     [
      1,
      1
     ],
     [
      2,
      1
     ]
    ]
   },
   {
    "head": [
     [
      3,
      null
     ],
     [
      3,
      0
     ],
     [
      3,
      null
     ]
    ]
   }
  ],
  "keys": [
   "head"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(n)",
  "code": "function copyRandomList(head) {\n  const d = new Map();\n  const dummy = new _Node();\n  let tail = dummy;\n  for (let cur = head; cur; cur = cur.next) {\n    const node = new _Node(cur.val);\n    tail.next = node;\n    tail = node;\n    d.set(cur, node);\n  }\n  for (let cur = head; cur; cur = cur.next) {\n    d.get(cur).random = cur.random ? d.get(cur.random) : null;\n  }\n  return dummy.next;\n}",
  "entry": "copyRandomList"
 },
 {
  "number": 104,
  "id": "lc-104",
  "title": "Maximum Depth of Binary Tree",
  "groups": [
   "Tree DFS"
  ],
  "group": "Tree DFS",
  "level": "Easy",
  "method": "Recursion",
  "description": "Given the root of a binary tree, return its maximum depth.\nA binary tree's maximum depth is the number of nodes along the longest path from the root node down to the farthest leaf node.",
  "constraints": "\nThe number of nodes in the tree is in the range [0, 10^4].\n-100 <= Node.val <= 100",
  "approach": "Recursively traverse the left and right subtrees, calculate the maximum depth of the left and right subtrees, and then take the maximum value plus 1.\n\nThe time complexity is O(n), where n is the number of nodes in the binary tree. Each node is traversed only once in the recursion.",
  "source": "https://leetcode.com/problems/maximum-depth-of-binary-tree",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0100-0199/0104.Maximum%20Depth%20of%20Binary%20Tree/README_EN.md",
  "examples": [
   {
    "input": {
     "root": [
      3,
      9,
      20,
      null,
      null,
      15,
      7
     ]
    },
    "expected": 3,
    "origin": "Published example"
   },
   {
    "input": {
     "root": [
      1,
      null,
      2
     ]
    },
    "expected": 2,
    "origin": "Published example"
   },
   {
    "input": {
     "root": []
    },
    "expected": 0,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "root": [
     3,
     9,
     20,
     null,
     null,
     15,
     7
    ]
   },
   {
    "root": [
     1,
     null,
     2
    ]
   },
   {
    "root": []
   }
  ],
  "keys": [
   "root"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(height)",
  "code": "function maxDepth(root) {\n  if (root === null) {\n    return 0;\n  }\n  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));\n}",
  "entry": "maxDepth"
 },
 {
  "number": 112,
  "id": "lc-112",
  "title": "Path Sum",
  "groups": [
   "Tree DFS"
  ],
  "group": "Tree DFS",
  "level": "Easy",
  "method": "Recursion",
  "description": "Given the root of a binary tree and an integer targetSum, return true if the tree has a root-to-leaf path such that adding up all the values along the path equals targetSum.\nA leaf is a node with no children.",
  "constraints": "\nThe number of nodes in the tree is in the range [0, 5000].\n-1000 <= Node.val <= 1000\n-1000 <= targetSum <= 1000",
  "approach": "Starting from the root node, recursively traverse the tree and update the value of the node to the path sum from the root node to that node. When you traverse to a leaf node, determine whether this path sum is equal to the target value. If it is equal, return `true`, otherwise return `false`.\n\nThe time complexity is O(n), where n is the number of nodes in the binary tree. Each node is visited once.",
  "source": "https://leetcode.com/problems/path-sum",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0100-0199/0112.Path%20Sum/README_EN.md",
  "examples": [
   {
    "input": {
     "root": [
      5,
      4,
      8,
      11,
      null,
      13,
      4,
      7,
      2,
      null,
      null,
      null,
      1
     ],
     "targetSum": 22
    },
    "expected": true,
    "origin": "Published example",
    "explanation": "The root-to-leaf path with the target sum is shown."
   },
   {
    "input": {
     "root": [
      1,
      2,
      3
     ],
     "targetSum": 5
    },
    "expected": false,
    "origin": "Published example",
    "explanation": "There are two root-to-leaf paths in the tree:\n(1 --> 2): The sum is 3.\n(1 --> 3): The sum is 4.\nThere is no root-to-leaf path with sum = 5."
   },
   {
    "input": {
     "root": [],
     "targetSum": 0
    },
    "expected": false,
    "origin": "Published example",
    "explanation": "Since the tree is empty, there are no root-to-leaf paths."
   }
  ],
  "cases": [
   {
    "root": [
     5,
     4,
     8,
     11,
     null,
     13,
     4,
     7,
     2,
     null,
     null,
     null,
     1
    ],
    "targetSum": 22
   },
   {
    "root": [
     1,
     2,
     3
    ],
    "targetSum": 5
   },
   {
    "root": [],
    "targetSum": 0
   }
  ],
  "keys": [
   "root",
   "targetSum"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(height)",
  "code": "function hasPathSum(root, targetSum) {\n  if (root === null) {\n    return false;\n  }\n  const { val, left, right } = root;\n  if (left === null && right === null) {\n    return targetSum - val === 0;\n  }\n  return hasPathSum(left, targetSum - val) || hasPathSum(right, targetSum - val);\n}",
  "entry": "hasPathSum"
 },
 {
  "number": 113,
  "id": "lc-113",
  "title": "Path Sum II",
  "groups": [
   "Tree DFS"
  ],
  "group": "Tree DFS",
  "level": "Medium",
  "method": "DFS + backtracking",
  "description": "Given the root of a binary tree and an integer targetSum, return all root-to-leaf paths where the sum of the node values in the path equals targetSum. Each path should be returned as a list of the node values, not node references.\nA root-to-leaf path is a path starting from the root and ending at any leaf node. A leaf is a node with no children.",
  "constraints": "\nThe number of nodes in the tree is in the range [0, 5000].\n-1000 <= Node.val <= 1000\n-1000 <= targetSum <= 1000",
  "approach": "Track a root-to-node path and its remaining target, copying the path only when a leaf completes the required sum.",
  "source": "https://leetcode.com/problems/path-sum-ii",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0100-0199/0113.Path%20Sum%20II/README_EN.md",
  "examples": [
   {
    "input": {
     "root": [
      5,
      4,
      8,
      11,
      null,
      13,
      4,
      7,
      2,
      null,
      null,
      5,
      1
     ],
     "targetSum": 22
    },
    "expected": [
     [
      5,
      4,
      11,
      2
     ],
     [
      5,
      8,
      4,
      5
     ]
    ],
    "origin": "Published example",
    "explanation": "There are two paths whose sum equals targetSum:\n5 + 4 + 11 + 2 = 22\n5 + 8 + 4 + 5 = 22"
   },
   {
    "input": {
     "root": [
      1,
      2,
      3
     ],
     "targetSum": 5
    },
    "expected": [],
    "origin": "Published example"
   },
   {
    "input": {
     "root": [
      1,
      2
     ],
     "targetSum": 0
    },
    "expected": [],
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "root": [
     5,
     4,
     8,
     11,
     null,
     13,
     4,
     7,
     2,
     null,
     null,
     5,
     1
    ],
    "targetSum": 22
   },
   {
    "root": [
     1,
     2,
     3
    ],
    "targetSum": 5
   },
   {
    "root": [
     1,
     2
    ],
    "targetSum": 0
   }
  ],
  "keys": [
   "root",
   "targetSum"
  ],
  "view": "execution",
  "time": "O(n + output size)",
  "space": "O(height)",
  "code": "function pathSum(root, targetSum) {\n  const paths = [],\n    path = [];\n  function search(node, remaining) {\n    if (!node) return;\n    path.push(node.val);\n    remaining -= node.val;\n    if (!node.left && !node.right && remaining === 0) paths.push(path.slice());\n    search(node.left, remaining);\n    search(node.right, remaining);\n    path.pop();\n  }\n  search(root, targetSum);\n  return paths;\n}",
  "entry": "pathSum"
 },
 {
  "number": 543,
  "id": "lc-543",
  "title": "Diameter of Binary Tree",
  "groups": [
   "Tree DFS"
  ],
  "group": "Tree DFS",
  "level": "Easy",
  "method": "Enumeration + DFS",
  "description": "Given the root of a binary tree, return the length of the diameter of the tree.\nThe diameter of a binary tree is the length of the longest path between any two nodes in a tree. This path may or may not pass through the root.\nThe length of a path between two nodes is represented by the number of edges between them.",
  "constraints": "\nThe number of nodes in the tree is in the range [1, 10^4].\n-100 <= Node.val <= 100",
  "approach": "We can enumerate each node of the binary tree, and for each node, calculate the maximum depth of its left and right subtrees, l and r, respectively. The diameter of the node is l + r. The maximum diameter among all nodes is the diameter of the binary tree.\n\nThe time complexity is O(n), and the space complexity is O(n), where n is the number of nodes in the binary tree.",
  "source": "https://leetcode.com/problems/diameter-of-binary-tree",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0500-0599/0543.Diameter%20of%20Binary%20Tree/README_EN.md",
  "examples": [
   {
    "input": {
     "root": [
      1,
      2,
      3,
      4,
      5
     ]
    },
    "expected": 3,
    "origin": "Published example",
    "explanation": "3 is the length of the path [4,2,1,3] or [5,2,1,3]."
   },
   {
    "input": {
     "root": [
      1,
      2
     ]
    },
    "expected": 1,
    "origin": "Published example"
   },
   {
    "input": {
     "root": [
      9
     ]
    },
    "expected": 0,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "root": [
     1,
     2,
     3,
     4,
     5
    ]
   },
   {
    "root": [
     1,
     2
    ]
   },
   {
    "root": [
     9
    ]
   }
  ],
  "keys": [
   "root"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(height)",
  "code": "function diameterOfBinaryTree(root) {\n  let ans = 0;\n  const dfs = (root) => {\n    if (!root) {\n      return 0;\n    }\n    const [l, r] = [dfs(root.left), dfs(root.right)];\n    ans = Math.max(ans, l + r);\n    return 1 + Math.max(l, r);\n  };\n  dfs(root);\n  return ans;\n}",
  "entry": "diameterOfBinaryTree"
 },
 {
  "number": 124,
  "id": "lc-124",
  "title": "Binary Tree Maximum Path Sum",
  "groups": [
   "Tree DFS"
  ],
  "group": "Tree DFS",
  "level": "Hard",
  "method": "Recursion",
  "description": "A path in a binary tree is a sequence of nodes where each pair of adjacent nodes in the sequence has an edge connecting them. A node can only appear in the sequence at most once. Note that the path does not need to pass through the root.\nThe path sum of a path is the sum of the node's values in the path.\nGiven the root of a binary tree, return the maximum path sum of any non-empty path.",
  "constraints": "\nThe number of nodes in the tree is in the range [1, 3 * 10^4].\n-1000 <= Node.val <= 1000",
  "approach": "When thinking about the classic routine of recursion problems in binary trees, we consider:\n\n1. Termination condition (when to terminate recursion)\n2. Recursively process the left and right subtrees\n3. Merge the calculation results of the left and right subtrees\n\nFor this problem, we design a function dfs(root), which returns the maximum path sum of the binary tree with root as the root node.\n\nThe execution logic of the function dfs(root) is as follows:\n\nIf root does not exist, then dfs(root) returns 0;\n\nOtherwise, we recursively calculate the maximum path sum of the left and right subtrees of root, denoted as left and right. If left is less than 0, then we set it to 0, similarly, if right is less than 0, then we set it to 0.\n\nThen, we update the answer with root.val + left + right. Finally, the function returns root.val + max(left, right).\n\nIn the main function, we call dfs(root) to get the maximum path sum of each node, and the maximum value among them is the answer.\n\nThe time complexity is O(n), and the space complexity is O(n), where n is the number of nodes in the binary tree.",
  "source": "https://leetcode.com/problems/binary-tree-maximum-path-sum",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0100-0199/0124.Binary%20Tree%20Maximum%20Path%20Sum/README_EN.md",
  "examples": [
   {
    "input": {
     "root": [
      1,
      2,
      3
     ]
    },
    "expected": 6,
    "origin": "Published example",
    "explanation": "The optimal path is 2 -> 1 -> 3 with a path sum of 2 + 1 + 3 = 6."
   },
   {
    "input": {
     "root": [
      -10,
      9,
      20,
      null,
      null,
      15,
      7
     ]
    },
    "expected": 42,
    "origin": "Published example",
    "explanation": "The optimal path is 15 -> 20 -> 7 with a path sum of 15 + 20 + 7 = 42."
   },
   {
    "input": {
     "root": [
      -5
     ]
    },
    "expected": -5,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "root": [
     1,
     2,
     3
    ]
   },
   {
    "root": [
     -10,
     9,
     20,
     null,
     null,
     15,
     7
    ]
   },
   {
    "root": [
     -5
    ]
   }
  ],
  "keys": [
   "root"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(height)",
  "code": "function maxPathSum(root) {\n  let ans = -1001;\n  const dfs = (root) => {\n    if (!root) {\n      return 0;\n    }\n    const left = Math.max(0, dfs(root.left));\n    const right = Math.max(0, dfs(root.right));\n    ans = Math.max(ans, left + right + root.val);\n    return Math.max(left, right) + root.val;\n  };\n  dfs(root);\n  return ans;\n}",
  "entry": "maxPathSum"
 },
 {
  "number": 226,
  "id": "lc-226",
  "title": "Invert Binary Tree",
  "groups": [
   "Tree DFS"
  ],
  "group": "Tree DFS",
  "level": "Easy",
  "method": "Recursion",
  "description": "Given the root of a binary tree, invert the tree, and return its root.",
  "constraints": "\nThe number of nodes in the tree is in the range [0, 100].\n-100 <= Node.val <= 100",
  "approach": "First, we check if root is null. If it is, we return null. Then, we recursively invert the left and right subtrees, set the inverted right subtree as the new left subtree, and set the inverted left subtree as the new right subtree. Finally, we return root.\n\nThe time complexity is O(n), and the space complexity is O(n), where n is the number of nodes in the binary tree.",
  "source": "https://leetcode.com/problems/invert-binary-tree",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0200-0299/0226.Invert%20Binary%20Tree/README_EN.md",
  "examples": [
   {
    "input": {
     "root": [
      4,
      2,
      7,
      1,
      3,
      6,
      9
     ]
    },
    "expected": [
     4,
     7,
     2,
     9,
     6,
     3,
     1
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "root": [
      2,
      1,
      3
     ]
    },
    "expected": [
     2,
     3,
     1
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "root": []
    },
    "expected": [],
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "root": [
     4,
     2,
     7,
     1,
     3,
     6,
     9
    ]
   },
   {
    "root": [
     2,
     1,
     3
    ]
   },
   {
    "root": []
   }
  ],
  "keys": [
   "root"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(height)",
  "code": "function invertTree(root) {\n  if (!root) {\n    return root;\n  }\n  const l = invertTree(root.left);\n  const r = invertTree(root.right);\n  root.left = r;\n  root.right = l;\n  return root;\n}",
  "entry": "invertTree"
 },
 {
  "number": 102,
  "id": "lc-102",
  "title": "Binary Tree Level Order Traversal",
  "groups": [
   "Tree BFS / Level Order"
  ],
  "group": "Tree BFS / Level Order",
  "level": "Medium",
  "method": "BFS",
  "description": "Given the root of a binary tree, return the level order traversal of its nodes' values. (i.e., from left to right, level by level).",
  "constraints": "\nThe number of nodes in the tree is in the range [0, 2000].\n-1000 <= Node.val <= 1000",
  "approach": "We can use the BFS method to solve this problem. First, enqueue the root node, then continuously perform the following operations until the queue is empty:\n\n- Traverse all nodes in the current queue, store their values in a temporary array t, and then enqueue their child nodes.\n- Store the temporary array t in the answer array.\n\nFinally, return the answer array.\n\nThe time complexity is O(n), and the space complexity is O(n), where n is the number of nodes in the binary tree.",
  "source": "https://leetcode.com/problems/binary-tree-level-order-traversal",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0100-0199/0102.Binary%20Tree%20Level%20Order%20Traversal/README_EN.md",
  "examples": [
   {
    "input": {
     "root": [
      3,
      9,
      20,
      null,
      null,
      15,
      7
     ]
    },
    "expected": [
     [
      3
     ],
     [
      9,
      20
     ],
     [
      15,
      7
     ]
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "root": [
      1
     ]
    },
    "expected": [
     [
      1
     ]
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "root": []
    },
    "expected": [],
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "root": [
     3,
     9,
     20,
     null,
     null,
     15,
     7
    ]
   },
   {
    "root": [
     1
    ]
   },
   {
    "root": []
   }
  ],
  "keys": [
   "root"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(width) plus output",
  "code": "function levelOrder(root) {\n  const ans = [];\n  if (!root) {\n    return ans;\n  }\n  const q = [root];\n  while (q.length) {\n    const t = [];\n    const qq = [];\n    for (const { val, left, right } of q) {\n      t.push(val);\n      left && qq.push(left);\n      right && qq.push(right);\n    }\n    ans.push(t);\n    q.splice(0, q.length, ...qq);\n  }\n  return ans;\n}",
  "entry": "levelOrder"
 },
 {
  "number": 103,
  "id": "lc-103",
  "title": "Binary Tree Zigzag Level Order Traversal",
  "groups": [
   "Tree BFS / Level Order"
  ],
  "group": "Tree BFS / Level Order",
  "level": "Medium",
  "method": "BFS",
  "description": "Given the root of a binary tree, return the zigzag level order traversal of its nodes' values. (i.e., from left to right, then right to left for the next level and alternate between).",
  "constraints": "\nThe number of nodes in the tree is in the range [0, 2000].\n-100 <= Node.val <= 100",
  "approach": "To implement zigzag level order traversal, we need to add a flag `left` on the basis of level order traversal. This flag is used to mark the order of the node values in the current level. If `left` is `true`, the node values of the current level are stored in the result array `ans` from left to right. If `left` is `false`, the node values of the current level are stored in the result array `ans` from right to left.\n\nThe time complexity is O(n), and the space complexity is O(n), where n is the number of nodes in the binary tree.",
  "source": "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0100-0199/0103.Binary%20Tree%20Zigzag%20Level%20Order%20Traversal/README_EN.md",
  "examples": [
   {
    "input": {
     "root": [
      3,
      9,
      20,
      null,
      null,
      15,
      7
     ]
    },
    "expected": [
     [
      3
     ],
     [
      20,
      9
     ],
     [
      15,
      7
     ]
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "root": [
      1
     ]
    },
    "expected": [
     [
      1
     ]
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "root": []
    },
    "expected": [],
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "root": [
     3,
     9,
     20,
     null,
     null,
     15,
     7
    ]
   },
   {
    "root": [
     1
    ]
   },
   {
    "root": []
   }
  ],
  "keys": [
   "root"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(width) plus output",
  "code": "function zigzagLevelOrder(root) {\n  const ans = [];\n  if (!root) {\n    return ans;\n  }\n  const q = [root];\n  let left = 1;\n  while (q.length) {\n    const t = [];\n    const qq = [];\n    for (const { val, left, right } of q) {\n      t.push(val);\n      left && qq.push(left);\n      right && qq.push(right);\n    }\n    ans.push(left ? t : t.reverse());\n    q.splice(0, q.length, ...qq);\n    left ^= 1;\n  }\n  return ans;\n}",
  "entry": "zigzagLevelOrder"
 },
 {
  "number": 199,
  "id": "lc-199",
  "title": "Binary Tree Right Side View",
  "groups": [
   "Tree BFS / Level Order"
  ],
  "group": "Tree BFS / Level Order",
  "level": "Medium",
  "method": "BFS",
  "description": "Given the root of a binary tree, imagine yourself standing on the right side of it, return the values of the nodes you can see ordered from top to bottom.",
  "constraints": "\nThe number of nodes in the tree is in the range [0, 100].\n-100 <= Node.val <= 100",
  "approach": "We can use breadth-first search (BFS) and define a queue q to store the nodes. We start by putting the root node into the queue. Each time, we take out all the nodes of the current level from the queue. For the current node, we first check if the right subtree exists; if it does, we put the right subtree into the queue. Then, we check if the left subtree exists; if it does, we put the left subtree into the queue. This way, the first node taken out from the queue each time is the rightmost node of that level.\n\nThe time complexity is O(n), and the space complexity is O(n), where n is the number of nodes in the binary tree.",
  "source": "https://leetcode.com/problems/binary-tree-right-side-view",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0100-0199/0199.Binary%20Tree%20Right%20Side%20View/README_EN.md",
  "examples": [
   {
    "input": {
     "root": [
      1,
      2,
      3,
      null,
      5,
      null,
      4
     ]
    },
    "expected": [
     1,
     3,
     4
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "root": [
      1,
      2,
      3,
      4,
      null,
      null,
      null,
      5
     ]
    },
    "expected": [
     1,
     3,
     4,
     5
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "root": [
      1,
      null,
      3
     ]
    },
    "expected": [
     1,
     3
    ],
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "root": [
     1,
     2,
     3,
     null,
     5,
     null,
     4
    ]
   },
   {
    "root": [
     1,
     2,
     3,
     4,
     null,
     null,
     null,
     5
    ]
   },
   {
    "root": [
     1,
     null,
     3
    ]
   }
  ],
  "keys": [
   "root"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(width) plus output",
  "code": "function rightSideView(root) {\n  const ans = [];\n  if (!root) {\n    return ans;\n  }\n  const q = [root];\n  while (q.length > 0) {\n    ans.push(q[0].val);\n    const nq = [];\n    for (const { left, right } of q) {\n      if (right) {\n        nq.push(right);\n      }\n      if (left) {\n        nq.push(left);\n      }\n    }\n    q.length = 0;\n    q.push(...nq);\n  }\n  return ans;\n}",
  "entry": "rightSideView"
 },
 {
  "number": 515,
  "id": "lc-515",
  "title": "Find Largest Value in Each Tree Row",
  "groups": [
   "Tree BFS / Level Order"
  ],
  "group": "Tree BFS / Level Order",
  "level": "Medium",
  "method": "BFS",
  "description": "Given the root of a binary tree, return an array of the largest value in each row of the tree (0-indexed).",
  "constraints": "\nThe number of nodes in the tree will be in the range [0, 10^4].\n-2^31 <= Node.val <= 2^31 - 1",
  "approach": "We define a queue q and put the root node into the queue. Each time, we take out all the nodes of the current level from the queue, find the maximum value, and then put all the nodes of the next level into the queue until the queue is empty.\n\nThe time complexity is O(n), and the space complexity is O(n), where n is the number of nodes in the binary tree.",
  "source": "https://leetcode.com/problems/find-largest-value-in-each-tree-row",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0500-0599/0515.Find%20Largest%20Value%20in%20Each%20Tree%20Row/README_EN.md",
  "examples": [
   {
    "input": {
     "root": [
      1,
      3,
      2,
      5,
      3,
      null,
      9
     ]
    },
    "expected": [
     1,
     3,
     9
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "root": [
      1,
      2,
      3
     ]
    },
    "expected": [
     1,
     3
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "root": []
    },
    "expected": [],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "root": [
     1,
     3,
     2,
     5,
     3,
     null,
     9
    ]
   },
   {
    "root": [
     1,
     2,
     3
    ]
   },
   {
    "root": []
   }
  ],
  "keys": [
   "root"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(width) plus output",
  "code": "function largestValues(root) {\n  const ans = [];\n  if (!root) {\n    return ans;\n  }\n  const q = [root];\n  while (q.length) {\n    const nq = [];\n    let x = -Infinity;\n    for (const { val, left, right } of q) {\n      x = Math.max(x, val);\n      if (left) {\n        nq.push(left);\n      }\n      if (right) {\n        nq.push(right);\n      }\n    }\n    ans.push(x);\n    q.length = 0;\n    q.push(...nq);\n  }\n  return ans;\n}",
  "entry": "largestValues"
 },
 {
  "number": 637,
  "id": "lc-637",
  "title": "Average of Levels in Binary Tree",
  "groups": [
   "Tree BFS / Level Order"
  ],
  "group": "Tree BFS / Level Order",
  "level": "Easy",
  "method": "Level order",
  "description": "Given the root of a binary tree, return the average value of the nodes on each level in the form of an array. Answers within 10^-5 of the actual answer will be accepted.",
  "constraints": "\nThe number of nodes in the tree is in the range [1, 10^4].\n-2^31 <= Node.val <= 2^31 - 1",
  "approach": "Visit one level at a time, sum its node values and divide by the number of nodes before advancing.",
  "source": "https://leetcode.com/problems/average-of-levels-in-binary-tree",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0600-0699/0637.Average%20of%20Levels%20in%20Binary%20Tree/README_EN.md",
  "examples": [
   {
    "input": {
     "root": [
      3,
      9,
      20,
      null,
      null,
      15,
      7
     ]
    },
    "expected": [
     3,
     14.5,
     11
    ],
    "origin": "Published example",
    "explanation": "The average value of nodes on level 0 is 3, on level 1 is 14.5, and on level 2 is 11.\nHence return [3, 14.5, 11]."
   },
   {
    "input": {
     "root": [
      3,
      9,
      20,
      15,
      7
     ]
    },
    "expected": [
     3,
     14.5,
     11
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "root": [
      4
     ]
    },
    "expected": [
     4
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "root": [
     3,
     9,
     20,
     null,
     null,
     15,
     7
    ]
   },
   {
    "root": [
     3,
     9,
     20,
     15,
     7
    ]
   },
   {
    "root": [
     4
    ]
   }
  ],
  "keys": [
   "root"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(width)",
  "code": "function averageOfLevels(root) {\n  const averages = [];\n  let level = root ? [root] : [];\n  while (level.length) {\n    const next = [];\n    let sum = 0;\n    for (const node of level) {\n      sum += node.val;\n      if (node.left) next.push(node.left);\n      if (node.right) next.push(node.right);\n    }\n    averages.push(sum / level.length);\n    level = next;\n  }\n  return averages;\n}",
  "entry": "averageOfLevels"
 },
 {
  "number": 116,
  "id": "lc-116",
  "title": "Populating Next Right Pointers in Each Node",
  "groups": [
   "Tree BFS / Level Order"
  ],
  "group": "Tree BFS / Level Order",
  "level": "Medium",
  "method": "Level links",
  "description": "You are given a perfect binary tree where all leaves are on the same level, and every parent has two children. The binary tree has the following definition:\nstruct Node {\nint val;\nNode *left;\nNode *right;\nNode *next;\n}\nPopulate each next pointer to point to its next right node. If there is no next right node, the next pointer should be set to NULL.\nInitially, all next pointers are set to NULL.",
  "constraints": "\nThe number of nodes in the tree is in the range [0, 2^12 - 1].\n-1000 <= Node.val <= 1000\nFollow-up:\nYou may only use constant extra space.\nThe recursive approach is fine. You may assume implicit stack space does not count as extra space for this problem.",
  "approach": "Follow next pointers across each completed level. Connect siblings and then the adjacent children of neighboring parents. Descend through the leftmost node.",
  "source": "https://leetcode.com/problems/populating-next-right-pointers-in-each-node",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0100-0199/0116.Populating%20Next%20Right%20Pointers%20in%20Each%20Node/README_EN.md",
  "examples": [
   {
    "input": {
     "root": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
     ]
    },
    "expected": [
     1,
     "#",
     2,
     3,
     "#",
     4,
     5,
     6,
     7,
     "#"
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "root": []
    },
    "expected": [],
    "origin": "Published example",
    "explanation": "Given the above perfect binary tree (Figure A), your function should populate each next pointer to point to its next right node, just like in Figure B. The serialized output is in level order as connected by the next pointers, with '#' signifying the end of each level."
   },
   {
    "input": {
     "root": [
      4
     ]
    },
    "expected": [
     4,
     "#"
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "root": [
     1,
     2,
     3,
     4,
     5,
     6,
     7
    ]
   },
   {
    "root": []
   },
   {
    "root": [
     4
    ]
   }
  ],
  "keys": [
   "root"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(1)",
  "code": "function connect(root) {\n  let level = root;\n  while (level?.left) {\n    for (let node = level; node; node = node.next) {\n      node.left.next = node.right;\n      if (node.next) node.right.next = node.next.left;\n    }\n    level = level.left;\n  }\n  return root;\n}",
  "entry": "connect"
 },
 {
  "number": 98,
  "id": "lc-98",
  "title": "Validate Binary Search Tree",
  "groups": [
   "BST Problems"
  ],
  "group": "BST Problems",
  "level": "Medium",
  "method": "Recursion",
  "description": "Given the root of a binary tree, determine if it is a valid binary search tree (BST).\nA valid BST is defined as follows:\nThe left subtree of a node contains only nodes with keys strictly less than the node's key.\nThe right subtree of a node contains only nodes with keys strictly greater than the node's key.\nBoth the left and right subtrees must also be binary search trees.",
  "constraints": "\nThe number of nodes in the tree is in the range [1, 10^4].\n-2^31 <= Node.val <= 2^31 - 1",
  "approach": "We can perform a recursive in-order traversal on the binary tree. If the result of the traversal is strictly ascending, then this tree is a binary search tree.\n\nTherefore, we use a variable `prev` to save the last node we traversed. Initially, `prev = -∞`. Then we recursively traverse the left subtree. If the left subtree is not a binary search tree, we directly return `False`. Otherwise, we check whether the value of the current node is greater than `prev`. If not, we return `False`. Otherwise, we update `prev` to the value of the current node, and then recursively traverse the right subtree.\n\nThe time complexity is O(n), and the space complexity is O(n), where n is the number of nodes in the binary tree.",
  "source": "https://leetcode.com/problems/validate-binary-search-tree",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0000-0099/0098.Validate%20Binary%20Search%20Tree/README_EN.md",
  "examples": [
   {
    "input": {
     "root": [
      2,
      1,
      3
     ]
    },
    "expected": true,
    "origin": "Published example"
   },
   {
    "input": {
     "root": [
      5,
      1,
      4,
      null,
      null,
      3,
      6
     ]
    },
    "expected": false,
    "origin": "Published example",
    "explanation": "The root node's value is 5 but its right child's value is 4."
   },
   {
    "input": {
     "root": [
      5
     ]
    },
    "expected": true,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "root": [
     2,
     1,
     3
    ]
   },
   {
    "root": [
     5,
     1,
     4,
     null,
     null,
     3,
     6
    ]
   },
   {
    "root": [
     5
    ]
   }
  ],
  "keys": [
   "root"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(height)",
  "code": "function isValidBST(root) {\n  let prev = null;\n  const dfs = (root) => {\n    if (!root) {\n      return true;\n    }\n    if (!dfs(root.left)) {\n      return false;\n    }\n    if (prev && prev.val >= root.val) {\n      return false;\n    }\n    prev = root;\n    return dfs(root.right);\n  };\n  return dfs(root);\n}",
  "entry": "isValidBST"
 },
 {
  "number": 99,
  "id": "lc-99",
  "title": "Recover Binary Search Tree",
  "groups": [
   "BST Problems"
  ],
  "group": "BST Problems",
  "level": "Medium",
  "method": "Inorder traversal",
  "description": "You are given the root of a binary search tree (BST), where the values of exactly two nodes of the tree were swapped by mistake. Recover the tree without changing its structure.",
  "constraints": "\nThe number of nodes in the tree is in the range [2, 1000].\n-2^31 <= Node.val <= 2^31 - 1\nFollow up: A solution using O(n) space is pretty straight-forward. Could you devise a constant O(1) space solution?",
  "approach": "Inspect the inorder traversal for inversions. The first misplaced predecessor and last misplaced successor are the two values to exchange.",
  "source": "https://leetcode.com/problems/recover-binary-search-tree",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0000-0099/0099.Recover%20Binary%20Search%20Tree/README_EN.md",
  "examples": [
   {
    "input": {
     "root": [
      1,
      3,
      null,
      null,
      2
     ]
    },
    "expected": [
     3,
     1,
     null,
     null,
     2
    ],
    "origin": "Published example",
    "explanation": "3 cannot be a left child of 1 because 3 > 1. Swapping 1 and 3 makes the BST valid."
   },
   {
    "input": {
     "root": [
      3,
      1,
      4,
      null,
      null,
      2
     ]
    },
    "expected": [
     2,
     1,
     4,
     null,
     null,
     3
    ],
    "origin": "Published example",
    "explanation": "2 cannot be in the right subtree of 3 because 2 < 3. Swapping 2 and 3 makes the BST valid."
   },
   {
    "input": {
     "root": [
      2,
      3,
      1
     ]
    },
    "expected": [
     2,
     1,
     3
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "root": [
     1,
     3,
     null,
     null,
     2
    ]
   },
   {
    "root": [
     3,
     1,
     4,
     null,
     null,
     2
    ]
   },
   {
    "root": [
     2,
     3,
     1
    ]
   }
  ],
  "keys": [
   "root"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(height)",
  "code": "function recoverTree(root) {\n  let first = null,\n    second = null,\n    previous = null;\n  function visit(node) {\n    if (!node) return;\n    visit(node.left);\n    if (previous && previous.val > node.val) {\n      if (!first) first = previous;\n      second = node;\n    }\n    previous = node;\n    visit(node.right);\n  }\n  visit(root);\n  if (first && second) [first.val, second.val] = [second.val, first.val];\n}",
  "entry": "recoverTree"
 },
 {
  "number": 230,
  "id": "lc-230",
  "title": "Kth Smallest Element in a BST",
  "groups": [
   "BST Problems"
  ],
  "group": "BST Problems",
  "level": "Medium",
  "method": "Inorder traversal",
  "description": "Given the root of a binary search tree, and an integer k, return the k^th smallest value (1-indexed) of all the values of the nodes in the tree.",
  "constraints": "\nThe number of nodes in the tree is n.\n1 <= k <= n <= 10^4\n0 <= Node.val <= 10^4\nFollow up: If the BST is modified often (i.e., we can do insert and delete operations) and you need to find the kth smallest frequently, how would you optimize?",
  "approach": "Traverse in sorted order and count visited nodes. The kth visit identifies the requested key.",
  "source": "https://leetcode.com/problems/kth-smallest-element-in-a-bst",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0200-0299/0230.Kth%20Smallest%20Element%20in%20a%20BST/README_EN.md",
  "examples": [
   {
    "input": {
     "root": [
      3,
      1,
      4,
      null,
      2
     ],
     "k": 1
    },
    "expected": 1,
    "origin": "Published example"
   },
   {
    "input": {
     "root": [
      5,
      3,
      6,
      2,
      4,
      null,
      null,
      1
     ],
     "k": 3
    },
    "expected": 3,
    "origin": "Published example"
   },
   {
    "input": {
     "root": [
      4
     ],
     "k": 1
    },
    "expected": 4,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "root": [
     3,
     1,
     4,
     null,
     2
    ],
    "k": 1
   },
   {
    "root": [
     5,
     3,
     6,
     2,
     4,
     null,
     null,
     1
    ],
    "k": 3
   },
   {
    "root": [
     4
    ],
    "k": 1
   }
  ],
  "keys": [
   "root",
   "k"
  ],
  "view": "execution",
  "time": "O(height + k)",
  "space": "O(height)",
  "code": "function kthSmallest(root, k) {\n  const stack = [];\n  let node = root;\n  while (node || stack.length) {\n    while (node) {\n      stack.push(node);\n      node = node.left;\n    }\n    node = stack.pop();\n    if (--k === 0) return node.val;\n    node = node.right;\n  }\n}",
  "entry": "kthSmallest"
 },
 {
  "number": 235,
  "id": "lc-235",
  "title": "Lowest Common Ancestor of a Binary Search Tree",
  "groups": [
   "BST Problems"
  ],
  "group": "BST Problems",
  "level": "Medium",
  "method": "Iteration",
  "description": "Given a binary search tree (BST), find the lowest common ancestor (LCA) node of two given nodes in the BST.\nAccording to the definition of LCA on Wikipedia: “The lowest common ancestor is defined between two nodes p and q as the lowest node in T that has both p and q as descendants (where we allow a node to be a descendant of itself).”",
  "constraints": "\nThe number of nodes in the tree is in the range [2, 10^5].\n-10^9 <= Node.val <= 10^9\nAll Node.val are unique.\np != q\np and q will exist in the BST.",
  "approach": "Starting from the root node, we traverse the tree. If the current node's value is less than both p and q values, it means that p and q should be in the right subtree of the current node, so we move to the right child. If the current node's value is greater than both p and q values, it means that p and q should be in the left subtree, so we move to the left child. Otherwise, it means the current node is the lowest common ancestor of p and q, so we return the current node.\n\nThe time complexity is O(n), and the space complexity is O(1), where n is the number of nodes in the binary search tree.",
  "source": "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0200-0299/0235.Lowest%20Common%20Ancestor%20of%20a%20Binary%20Search%20Tree/README_EN.md",
  "examples": [
   {
    "input": {
     "root": [
      6,
      2,
      8,
      0,
      4,
      7,
      9,
      null,
      null,
      3,
      5
     ],
     "p": 2,
     "q": 8
    },
    "expected": 6,
    "origin": "Published example",
    "explanation": "The LCA of nodes 2 and 8 is 6."
   },
   {
    "input": {
     "root": [
      6,
      2,
      8,
      0,
      4,
      7,
      9,
      null,
      null,
      3,
      5
     ],
     "p": 2,
     "q": 4
    },
    "expected": 2,
    "origin": "Published example",
    "explanation": "The LCA of nodes 2 and 4 is 2, since a node can be a descendant of itself according to the LCA definition."
   },
   {
    "input": {
     "root": [
      2,
      1
     ],
     "p": 2,
     "q": 1
    },
    "expected": 2,
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "root": [
     6,
     2,
     8,
     0,
     4,
     7,
     9,
     null,
     null,
     3,
     5
    ],
    "p": 2,
    "q": 8
   },
   {
    "root": [
     6,
     2,
     8,
     0,
     4,
     7,
     9,
     null,
     null,
     3,
     5
    ],
    "p": 2,
    "q": 4
   },
   {
    "root": [
     2,
     1
    ],
    "p": 2,
    "q": 1
   }
  ],
  "keys": [
   "root",
   "p",
   "q"
  ],
  "view": "execution",
  "time": "O(height)",
  "space": "O(1)",
  "code": "function lowestCommonAncestor(root, p, q) {\n  while (root) {\n    if (root.val > p.val && root.val > q.val) {\n      root = root.left;\n    } else if (root.val < p.val && root.val < q.val) {\n      root = root.right;\n    } else {\n      return root;\n    }\n  }\n}",
  "entry": "lowestCommonAncestor"
 },
 {
  "number": 450,
  "id": "lc-450",
  "title": "Delete Node in a BST",
  "groups": [
   "BST Problems"
  ],
  "group": "BST Problems",
  "level": "Medium",
  "method": "BST Problems",
  "description": "Given a root node reference of a BST and a key, delete the node with the given key in the BST. Return the root node reference (possibly updated) of the BST.\nBasically, the deletion can be divided into two stages:\nSearch for a node to remove.\nIf the node is found, delete the node.",
  "constraints": "\nThe number of nodes in the tree is in the range [0, 10^4].\n-10^5 <= Node.val <= 10^5\nEach node has a unique value.\nroot is a valid binary search tree.\n-10^5 <= key <= 10^5\nFollow up: Could you solve it with time complexity O(height of tree)?",
  "approach": "Descend toward the key using the BST ordering. At the matching node, reconnect its surviving children while preserving that ordering.",
  "source": "https://leetcode.com/problems/delete-node-in-a-bst",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0400-0499/0450.Delete%20Node%20in%20a%20BST/README_EN.md",
  "examples": [
   {
    "input": {
     "root": [
      5,
      3,
      6,
      2,
      4,
      null,
      7
     ],
     "key": 3
    },
    "expected": [
     5,
     4,
     6,
     2,
     null,
     null,
     7
    ],
    "origin": "Published example",
    "explanation": "Given key to delete is 3. So we find the node with value 3 and delete it.\nOne valid answer is [5,4,6,2,null,null,7], shown in the above BST.\nPlease notice that another valid answer is [5,2,6,null,4,null,7] and it's also accepted."
   },
   {
    "input": {
     "root": [
      5,
      3,
      6,
      2,
      4,
      null,
      7
     ],
     "key": 0
    },
    "expected": [
     5,
     3,
     6,
     2,
     4,
     null,
     7
    ],
    "origin": "Published example",
    "explanation": "The tree does not contain a node with value = 0."
   },
   {
    "input": {
     "root": [],
     "key": 0
    },
    "expected": [],
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "root": [
     5,
     3,
     6,
     2,
     4,
     null,
     7
    ],
    "key": 3
   },
   {
    "root": [
     5,
     3,
     6,
     2,
     4,
     null,
     7
    ],
    "key": 0
   },
   {
    "root": [],
    "key": 0
   }
  ],
  "keys": [
   "root",
   "key"
  ],
  "view": "execution",
  "time": "O(height)",
  "space": "O(height)",
  "code": "function deleteNode(root, key) {\n  if (root == null) {\n    return root;\n  }\n  const { val, left, right } = root;\n  if (val > key) {\n    root.left = deleteNode(left, key);\n  } else if (val < key) {\n    root.right = deleteNode(right, key);\n  } else {\n    if (left == null && right == null) {\n      root = null;\n    } else if (left == null || right == null) {\n      root = left || right;\n    } else {\n      if (right.left == null) {\n        right.left = left;\n        root = right;\n      } else {\n        let minPreNode = right;\n        while (minPreNode.left.left != null) {\n          minPreNode = minPreNode.left;\n        }\n        const minVal = minPreNode.left.val;\n        root.val = minVal;\n        minPreNode.left = deleteNode(minPreNode.left, minVal);\n      }\n    }\n  }\n  return root;\n}",
  "entry": "deleteNode"
 },
 {
  "number": 700,
  "id": "lc-700",
  "title": "Search in a Binary Search Tree",
  "groups": [
   "BST Problems"
  ],
  "group": "BST Problems",
  "level": "Easy",
  "method": "Recursion",
  "description": "You are given the root of a binary search tree (BST) and an integer val.\nFind the node in the BST that the node's value equals val and return the subtree rooted with that node. If such a node does not exist, return null.",
  "constraints": "\nThe number of nodes in the tree is in the range [1, 5000].\n1 <= Node.val <= 10^7\nroot is a binary search tree.\n1 <= val <= 10^7",
  "approach": "We check if the current node is null or if the current node's value equals the target value. If so, we return the current node.\n\nOtherwise, if the current node's value is greater than the target value, we recursively search the left subtree; otherwise, we recursively search the right subtree.\n\nThe time complexity is O(n), and the space complexity is O(n), where n is the number of nodes in the binary tree.",
  "source": "https://leetcode.com/problems/search-in-a-binary-search-tree",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0700-0799/0700.Search%20in%20a%20Binary%20Search%20Tree/README_EN.md",
  "examples": [
   {
    "input": {
     "root": [
      4,
      2,
      7,
      1,
      3
     ],
     "val": 2
    },
    "expected": [
     2,
     1,
     3
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "root": [
      4,
      2,
      7,
      1,
      3
     ],
     "val": 5
    },
    "expected": [],
    "origin": "Published example"
   },
   {
    "input": {
     "root": [
      8
     ],
     "val": 8
    },
    "expected": [
     8
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "root": [
     4,
     2,
     7,
     1,
     3
    ],
    "val": 2
   },
   {
    "root": [
     4,
     2,
     7,
     1,
     3
    ],
    "val": 5
   },
   {
    "root": [
     8
    ],
    "val": 8
   }
  ],
  "keys": [
   "root",
   "val"
  ],
  "view": "execution",
  "time": "O(height)",
  "space": "O(height)",
  "code": "function searchBST(root, val) {\n  if (root === null || root.val === val) {\n    return root;\n  }\n  return root.val > val ? searchBST(root.left, val) : searchBST(root.right, val);\n}",
  "entry": "searchBST"
 },
 {
  "number": 46,
  "id": "lc-46",
  "title": "Permutations",
  "groups": [
   "Backtracking Basics"
  ],
  "group": "Backtracking Basics",
  "level": "Medium",
  "method": "DFS (Backtracking)",
  "description": "Given an array nums of distinct integers, return all the possible permutations. You can return the answer in any order.",
  "constraints": "\n1 <= nums.length <= 6\n-10 <= nums[i] <= 10\nAll the integers of nums are unique.",
  "approach": "We design a function dfs(i) to represent that the first i positions have been filled, and now we need to fill the i+1 position. We enumerate all possible numbers, if this number has not been filled, we fill in this number, and then continue to fill the next position, until all positions are filled.\n\nThe time complexity is O(nn!), where n is the length of the array. There are n! permutations in total, and each permutation takes O(n) time to construct.",
  "source": "https://leetcode.com/problems/permutations",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0000-0099/0046.Permutations/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      1,
      2,
      3
     ]
    },
    "expected": [
     [
      1,
      2,
      3
     ],
     [
      1,
      3,
      2
     ],
     [
      2,
      1,
      3
     ],
     [
      2,
      3,
      1
     ],
     [
      3,
      1,
      2
     ],
     [
      3,
      2,
      1
     ]
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      0,
      1
     ]
    },
    "expected": [
     [
      0,
      1
     ],
     [
      1,
      0
     ]
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      1
     ]
    },
    "expected": [
     [
      1
     ]
    ],
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "nums": [
     1,
     2,
     3
    ]
   },
   {
    "nums": [
     0,
     1
    ]
   },
   {
    "nums": [
     1
    ]
   }
  ],
  "keys": [
   "nums"
  ],
  "view": "execution",
  "time": "O(n × n!)",
  "space": "O(n) plus output",
  "code": "function permute(nums) {\n  const n = nums.length;\n  const ans = [];\n  const vis = Array(n).fill(false);\n  const t = Array(n).fill(0);\n  const dfs = (i) => {\n    if (i >= n) {\n      ans.push(t.slice());\n      return;\n    }\n    for (let j = 0; j < n; ++j) {\n      if (!vis[j]) {\n        vis[j] = true;\n        t[i] = nums[j];\n        dfs(i + 1);\n        vis[j] = false;\n      }\n    }\n  };\n  dfs(0);\n  return ans;\n}",
  "entry": "permute"
 },
 {
  "number": 47,
  "id": "lc-47",
  "title": "Permutations II",
  "groups": [
   "Backtracking Basics"
  ],
  "group": "Backtracking Basics",
  "level": "Medium",
  "method": "Sorting + Backtracking",
  "description": "Given a collection of numbers, nums, that might contain duplicates, return all possible unique permutations in any order.",
  "constraints": "\n1 <= nums.length <= 8\n-10 <= nums[i] <= 10",
  "approach": "We can first sort the array so that duplicate numbers are placed together, making it easier to remove duplicates.\n\nThen, we design a function dfs(i), which represents the current number to be placed at the i-th position. The specific implementation of the function is as follows:\n\n- If i = n, it means we have filled all positions, add the current permutation to the answer array, and then return.\n- Otherwise, we enumerate the number nums[j] for the i-th position, where the range of j is [0, n - 1]. We need to ensure that nums[j] has not been used and is different from the previously enumerated number to ensure that the current permutation is not duplicated. If the conditions are met, we can place nums[j] and continue to recursively fill the next position by calling dfs(i + 1). After the recursive call ends, we need to mark nums[j] as unused to facilitate subsequent enumeration.\n\nIn the main function, we first sort the array, then call dfs(0) to start filling from the 0th position, and finally return the answer array.\n\nThe time complexity is O(nn!), and the space complexity is O(n), where n is the length of the array. We need to perform n! enumerations, and each enumeration requires O(n) time to check for duplicates. Additionally, we need a marker array to mark whether each position has been used, so the space complexity is O(n).",
  "source": "https://leetcode.com/problems/permutations-ii",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0000-0099/0047.Permutations%20II/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      1,
      1,
      2
     ]
    },
    "expected": [
     [
      1,
      1,
      2
     ],
     [
      1,
      2,
      1
     ],
     [
      2,
      1,
      1
     ]
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      1,
      2,
      3
     ]
    },
    "expected": [
     [
      1,
      2,
      3
     ],
     [
      1,
      3,
      2
     ],
     [
      2,
      1,
      3
     ],
     [
      2,
      3,
      1
     ],
     [
      3,
      1,
      2
     ],
     [
      3,
      2,
      1
     ]
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      4
     ]
    },
    "expected": [
     [
      4
     ]
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "nums": [
     1,
     1,
     2
    ]
   },
   {
    "nums": [
     1,
     2,
     3
    ]
   },
   {
    "nums": [
     4
    ]
   }
  ],
  "keys": [
   "nums"
  ],
  "view": "execution",
  "time": "O(n × n!)",
  "space": "O(n) plus output",
  "code": "function permuteUnique(nums) {\n  nums.sort((a, b) => a - b);\n  const n = nums.length;\n  const ans = [];\n  const t = Array(n);\n  const vis = Array(n).fill(false);\n  const dfs = (i) => {\n    if (i === n) {\n      ans.push(t.slice());\n      return;\n    }\n    for (let j = 0; j < n; ++j) {\n      if (vis[j] || (j > 0 && nums[j] === nums[j - 1] && !vis[j - 1])) {\n        continue;\n      }\n      t[i] = nums[j];\n      vis[j] = true;\n      dfs(i + 1);\n      vis[j] = false;\n    }\n  };\n  dfs(0);\n  return ans;\n}",
  "entry": "permuteUnique"
 },
 {
  "number": 77,
  "id": "lc-77",
  "title": "Combinations",
  "groups": [
   "Backtracking Basics"
  ],
  "group": "Backtracking Basics",
  "level": "Medium",
  "method": "Backtracking (Two Ways)",
  "description": "Given two integers n and k, return all possible combinations of k numbers chosen from the range [1, n].\nYou may return the answer in any order.",
  "constraints": "\n1 <= n <= 20\n1 <= k <= n",
  "approach": "We design a function dfs(i), which represents starting the search from number i, with the current search path as t, and the answer as ans.\n\nThe execution logic of the function dfs(i) is as follows:\n\n- If the length of the current search path t equals k, then add the current search path to the answer and return.\n- If i \\gt n, it means the search has ended, return.\n- Otherwise, we can choose to add the number i to the search path t, and then continue the search, i.e., execute dfs(i + 1), and then remove the number i from the search path t; or we do not add the number i to the search path t, and directly execute dfs(i + 1).\n\nThe above method is actually enumerating whether to select the current number or not, and then recursively searching the next number. We can also enumerate the next number j to be selected, where i ≤ j ≤ n. If the next number to be selected is j, then we add the number j to the search path t, and then continue the search, i.e., execute dfs(j + 1), and then remove the number j from the search path t.\n\nIn the main function, we start the search from number 1, i.e., execute dfs(1).\n\nThe time complexity is O(k × C_n^k), and the space complexity is O(k), where C_n^k represents the combination number.",
  "source": "https://leetcode.com/problems/combinations",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0000-0099/0077.Combinations/README_EN.md",
  "examples": [
   {
    "input": {
     "n": 4,
     "k": 2
    },
    "expected": [
     [
      1,
      2
     ],
     [
      1,
      3
     ],
     [
      1,
      4
     ],
     [
      2,
      3
     ],
     [
      2,
      4
     ],
     [
      3,
      4
     ]
    ],
    "origin": "Published example",
    "explanation": "There are 4 choose 2 = 6 total combinations.\nNote that combinations are unordered, i.e., [1,2] and [2,1] are considered to be the same combination."
   },
   {
    "input": {
     "n": 1,
     "k": 1
    },
    "expected": [
     [
      1
     ]
    ],
    "origin": "Published example",
    "explanation": "There is 1 choose 1 = 1 total combination."
   },
   {
    "input": {
     "n": 2,
     "k": 2
    },
    "expected": [
     [
      1,
      2
     ]
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "n": 4,
    "k": 2
   },
   {
    "n": 1,
    "k": 1
   },
   {
    "n": 2,
    "k": 2
   }
  ],
  "keys": [
   "n",
   "k"
  ],
  "view": "execution",
  "time": "O(2ⁿ + k × C(n,k))",
  "space": "O(n) plus output",
  "code": "function combine(n, k) {\n  const ans = [];\n  const t = [];\n  const dfs = (i) => {\n    if (t.length === k) {\n      ans.push(t.slice());\n      return;\n    }\n    if (i > n) {\n      return;\n    }\n    t.push(i);\n    dfs(i + 1);\n    t.pop();\n    dfs(i + 1);\n  };\n  dfs(1);\n  return ans;\n}",
  "entry": "combine"
 },
 {
  "number": 78,
  "id": "lc-78",
  "title": "Subsets",
  "groups": [
   "Backtracking Basics"
  ],
  "group": "Backtracking Basics",
  "level": "Medium",
  "method": "DFS (Backtracking)",
  "description": "Given an integer array nums of unique elements, return all possible subsets (the power set).\nThe solution set must not contain duplicate subsets. Return the solution in any order.",
  "constraints": "\n1 <= nums.length <= 10\n-10 <= nums[i] <= 10\nAll the numbers of nums are unique.",
  "approach": "We design a function dfs(i), which represents starting the search from the ith element of the array for all subsets. The execution logic of the function dfs(i) is as follows:\n\n- If i = n, it means the current search has ended. Add the current subset t to the answer array ans, and then return.\n- Otherwise, we can choose not to select the current element and directly execute dfs(i + 1); or we can choose the current element, i.e., add the current element nums[i] to the subset t, and then execute dfs(i + 1). Note that we need to remove nums[i] from the subset t after executing dfs(i + 1) (backtracking).\n\nIn the main function, we call dfs(0), i.e., start searching all subsets from the first element of the array. Finally, return the answer array ans.\n\nThe time complexity is O(n 2^n), and the space complexity is O(n), where n is the length of the array. There are a total of 2^n subsets, and each subset takes O(n) time to construct.",
  "source": "https://leetcode.com/problems/subsets",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0000-0099/0078.Subsets/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      1,
      2,
      3
     ]
    },
    "expected": [
     [],
     [
      1
     ],
     [
      2
     ],
     [
      1,
      2
     ],
     [
      3
     ],
     [
      1,
      3
     ],
     [
      2,
      3
     ],
     [
      1,
      2,
      3
     ]
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      0
     ]
    },
    "expected": [
     [],
     [
      0
     ]
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      4
     ]
    },
    "expected": [
     [],
     [
      4
     ]
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "nums": [
     1,
     2,
     3
    ]
   },
   {
    "nums": [
     0
    ]
   },
   {
    "nums": [
     4
    ]
   }
  ],
  "keys": [
   "nums"
  ],
  "view": "execution",
  "time": "O(n × 2ⁿ)",
  "space": "O(n) plus output",
  "code": "function subsets(nums) {\n  const ans = [];\n  const t = [];\n  const dfs = (i) => {\n    if (i === nums.length) {\n      ans.push(t.slice());\n      return;\n    }\n    dfs(i + 1);\n    t.push(nums[i]);\n    dfs(i + 1);\n    t.pop();\n  };\n  dfs(0);\n  return ans;\n}",
  "entry": "subsets"
 },
 {
  "number": 90,
  "id": "lc-90",
  "title": "Subsets II",
  "groups": [
   "Backtracking Basics"
  ],
  "group": "Backtracking Basics",
  "level": "Medium",
  "method": "Sorting + DFS",
  "description": "Given an integer array nums that may contain duplicates, return all possible subsets (the power set).\nThe solution set must not contain duplicate subsets. Return the solution in any order.",
  "constraints": "\n1 <= nums.length <= 10\n-10 <= nums[i] <= 10",
  "approach": "We can first sort the array nums to facilitate deduplication.\n\nThen, we design a function dfs(i), which represents the current search for subsets starting from the i-th element. The execution logic of the function dfs(i) is as follows:\n\nIf i \\geq n, it means all elements have been searched, add the current subset to the answer array, and end the recursion.\n\nIf i < n, add the i-th element to the subset, execute dfs(i + 1), then remove the i-th element from the subset. Next, we check if the i-th element is the same as the next element. If they are the same, skip the element in a loop until we find the first element different from the i-th element, then execute dfs(i + 1).\n\nFinally, we only need to call dfs(0) and return the answer array.\n\nThe time complexity is O(n 2^n), and the space complexity is O(n), where n is the length of the array nums.",
  "source": "https://leetcode.com/problems/subsets-ii",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0000-0099/0090.Subsets%20II/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      1,
      2,
      2
     ]
    },
    "expected": [
     [],
     [
      1
     ],
     [
      1,
      2
     ],
     [
      1,
      2,
      2
     ],
     [
      2
     ],
     [
      2,
      2
     ]
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      0
     ]
    },
    "expected": [
     [],
     [
      0
     ]
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      4,
      4
     ]
    },
    "expected": [
     [],
     [
      4
     ],
     [
      4,
      4
     ]
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "nums": [
     1,
     2,
     2
    ]
   },
   {
    "nums": [
     0
    ]
   },
   {
    "nums": [
     4,
     4
    ]
   }
  ],
  "keys": [
   "nums"
  ],
  "view": "execution",
  "time": "O(n × 2ⁿ)",
  "space": "O(n) plus output",
  "code": "function subsetsWithDup(nums) {\n  nums.sort((a, b) => a - b);\n  const n = nums.length;\n  const t = [];\n  const ans = [];\n  const dfs = (i) => {\n    if (i >= n) {\n      ans.push([...t]);\n      return;\n    }\n    t.push(nums[i]);\n    dfs(i + 1);\n    t.pop();\n    while (i + 1 < n && nums[i] === nums[i + 1]) {\n      i++;\n    }\n    dfs(i + 1);\n  };\n  dfs(0);\n  return ans;\n}",
  "entry": "subsetsWithDup"
 },
 {
  "number": 39,
  "id": "lc-39",
  "title": "Combination Sum",
  "groups": [
   "Backtracking Basics"
  ],
  "group": "Backtracking Basics",
  "level": "Medium",
  "method": "Sorting + Pruning + Backtracking",
  "description": "Given an array of distinct integers candidates and a target integer target, return a list of all unique combinations of candidates where the chosen numbers sum to target. You may return the combinations in any order.\nThe same number may be chosen from candidates an unlimited number of times. Two combinations are unique if the frequency of at least one of the chosen numbers is different.\nThe test cases are generated such that the number of unique combinations that sum up to target is less than 150 combinations for the given input.",
  "constraints": "\n1 <= candidates.length <= 30\n2 <= candidates[i] <= 40\nAll elements of candidates are distinct.\n1 <= target <= 40",
  "approach": "We can first sort the array to facilitate pruning.\n\nNext, we design a function dfs(i, s), which means starting the search from index i with a remaining target value of s. Here, i and s are both non-negative integers, the current search path is t, and the answer is ans.\n\nIn the function dfs(i, s), we first check whether s is 0. If it is, we add the current search path t to the answer ans, and then return. If s \\lt candidates[i], it means that the elements of the current index and the following indices are all greater than the remaining target value s, and the path is invalid, so we return directly. Otherwise, we start the search from index i, and the search index range is j \\in [i, n), where n is the length of the array candidates. During the search, we add the element of the current index to the search path t, recursively call the function dfs(j, s - candidates[j]), and after the recursion ends, we remove the element of the current index from the search path t.\n\nIn the main function, we just need to call the function dfs(0, target) to get the answer.\n\nThe time complexity is O(2^n n), and the space complexity is O(n), where n is the length of the array candidates. Due to pruning, the actual time complexity is much less than O(2^n n).",
  "source": "https://leetcode.com/problems/combination-sum",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0000-0099/0039.Combination%20Sum/README_EN.md",
  "examples": [
   {
    "input": {
     "candidates": [
      2,
      3,
      6,
      7
     ],
     "target": 7
    },
    "expected": [
     [
      2,
      2,
      3
     ],
     [
      7
     ]
    ],
    "origin": "Published example",
    "explanation": "2 and 3 are candidates, and 2 + 2 + 3 = 7. Note that 2 can be used multiple times.\n7 is a candidate, and 7 = 7.\nThese are the only two combinations."
   },
   {
    "input": {
     "candidates": [
      2,
      3,
      5
     ],
     "target": 8
    },
    "expected": [
     [
      2,
      2,
      2,
      2
     ],
     [
      2,
      3,
      3
     ],
     [
      3,
      5
     ]
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "candidates": [
      2
     ],
     "target": 1
    },
    "expected": [],
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "candidates": [
     2,
     3,
     6,
     7
    ],
    "target": 7
   },
   {
    "candidates": [
     2,
     3,
     5
    ],
    "target": 8
   },
   {
    "candidates": [
     2
    ],
    "target": 1
   }
  ],
  "keys": [
   "candidates",
   "target"
  ],
  "view": "execution",
  "time": "O(n^(target/min + 1)) upper bound",
  "space": "O(target/min) plus output",
  "code": "function combinationSum(candidates, target) {\n  candidates.sort((a, b) => a - b);\n  const ans = [];\n  const t = [];\n  const dfs = (i, s) => {\n    if (s === 0) {\n      ans.push(t.slice());\n      return;\n    }\n    if (s < candidates[i]) {\n      return;\n    }\n    for (let j = i; j < candidates.length; ++j) {\n      t.push(candidates[j]);\n      dfs(j, s - candidates[j]);\n      t.pop();\n    }\n  };\n  dfs(0, target);\n  return ans;\n}",
  "entry": "combinationSum"
 },
 {
  "number": 40,
  "id": "lc-40",
  "title": "Combination Sum II",
  "groups": [
   "Backtracking with Constraints"
  ],
  "group": "Backtracking with Constraints",
  "level": "Medium",
  "method": "Sorting + Pruning + Backtracking",
  "description": "Given a collection of candidate numbers (candidates) and a target number (target), find all unique combinations in candidates where the candidate numbers sum to target.\nEach number in candidates may only be used once in the combination.\nNote: The solution set must not contain duplicate combinations.",
  "constraints": "\n1 <= candidates.length <= 100\n1 <= candidates[i] <= 50\n1 <= target <= 30",
  "approach": "We can first sort the array to facilitate pruning and skipping duplicate numbers.\n\nNext, we design a function dfs(i, s), which means starting the search from index i with a remaining target value of s. Here, i and s are both non-negative integers, the current search path is t, and the answer is ans.\n\nIn the function dfs(i, s), we first check whether s is 0. If it is, we add the current search path t to the answer ans, and then return. If i \\geq n or s \\lt candidates[i], the path is invalid, so we return directly. Otherwise, we start the search from index i, and the search index range is j \\in [i, n), where n is the length of the array candidates. During the search, if j \\gt i and candidates[j] = candidates[j - 1], it means that the current number is the same as the previous number, we can skip the current number because the previous number has been searched. Otherwise, we add the current number to the search path t, recursively call the function dfs(j + 1, s - candidates[j]), and after the recursion ends, we remove the current number from the search path t.\n\nWe can also change the implementation logic of the function dfs(i, s) to another form. If we choose the current number, we add the current number to the search path t, then recursively call the function dfs(i + 1, s - candidates[i]), and after the recursion ends, we remove the current number from the search path t. If we do not choose the current number, we can skip all numbers that are the same as the current number, then recursively call the function dfs(j, s), where j is the index of the first number that is different from the current number.\n\nIn the main function, we just need to call the function dfs(0, target) to get the answer.\n\nThe time complexity is O(2^n n), and the space complexity is O(n), where n is the length of the array candidates. Due to pruning, the actual time complexity is much less than O(2^n n).",
  "source": "https://leetcode.com/problems/combination-sum-ii",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0000-0099/0040.Combination%20Sum%20II/README_EN.md",
  "examples": [
   {
    "input": {
     "candidates": [
      10,
      1,
      2,
      7,
      6,
      1,
      5
     ],
     "target": 8
    },
    "expected": [
     [
      1,
      1,
      6
     ],
     [
      1,
      2,
      5
     ],
     [
      1,
      7
     ],
     [
      2,
      6
     ]
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "candidates": [
      2,
      5,
      2,
      1,
      2
     ],
     "target": 5
    },
    "expected": [
     [
      1,
      2,
      2
     ],
     [
      5
     ]
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "candidates": [
      3,
      3
     ],
     "target": 6
    },
    "expected": [
     [
      3,
      3
     ]
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "candidates": [
     10,
     1,
     2,
     7,
     6,
     1,
     5
    ],
    "target": 8
   },
   {
    "candidates": [
     2,
     5,
     2,
     1,
     2
    ],
    "target": 5
   },
   {
    "candidates": [
     3,
     3
    ],
    "target": 6
   }
  ],
  "keys": [
   "candidates",
   "target"
  ],
  "view": "execution",
  "time": "O(n × 2ⁿ)",
  "space": "O(n) plus output",
  "code": "function combinationSum2(candidates, target) {\n  candidates.sort((a, b) => a - b);\n  const ans = [];\n  const t = [];\n  const dfs = (i, s) => {\n    if (s === 0) {\n      ans.push(t.slice());\n      return;\n    }\n    if (i >= candidates.length || s < candidates[i]) {\n      return;\n    }\n    for (let j = i; j < candidates.length; j++) {\n      if (j > i && candidates[j] === candidates[j - 1]) {\n        continue;\n      }\n      t.push(candidates[j]);\n      dfs(j + 1, s - candidates[j]);\n      t.pop();\n    }\n  };\n  dfs(0, target);\n  return ans;\n}",
  "entry": "combinationSum2"
 },
 {
  "number": 17,
  "id": "lc-17",
  "title": "Letter Combinations of a Phone Number",
  "groups": [
   "Backtracking with Constraints"
  ],
  "group": "Backtracking with Constraints",
  "level": "Medium",
  "method": "Traversal",
  "description": "Given a string containing digits from 2-9 inclusive, return all possible letter combinations that the number could represent. Return the answer in any order.\nA mapping of digits to letters (just like on the telephone buttons) is given below. Note that 1 does not map to any letters.",
  "constraints": "\n1 <= digits.length <= 4\ndigits[i] is a digit in the range ['2', '9'].",
  "approach": "First, we use an array or hash table to store the letters corresponding to each digit. Then we traverse each digit, combine its corresponding letters with the previous results to get the new results.\n\nThe time complexity is O(4^n), and the space complexity is O(4^n), where n is the length of the input digits.",
  "source": "https://leetcode.com/problems/letter-combinations-of-a-phone-number",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0000-0099/0017.Letter%20Combinations%20of%20a%20Phone%20Number/README_EN.md",
  "examples": [
   {
    "input": {
     "digits": "23"
    },
    "expected": [
     "ad",
     "ae",
     "af",
     "bd",
     "be",
     "bf",
     "cd",
     "ce",
     "cf"
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "digits": "2"
    },
    "expected": [
     "a",
     "b",
     "c"
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "digits": "7"
    },
    "expected": [
     "p",
     "q",
     "r",
     "s"
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "digits": "23"
   },
   {
    "digits": "2"
   },
   {
    "digits": "7"
   }
  ],
  "keys": [
   "digits"
  ],
  "view": "execution",
  "time": "O(d × 4ᵈ)",
  "space": "O(d × 4ᵈ)",
  "code": "function letterCombinations(digits) {\n  if (digits.length === 0) {\n    return [];\n  }\n  const ans = [''];\n  const d = ['abc', 'def', 'ghi', 'jkl', 'mno', 'pqrs', 'tuv', 'wxyz'];\n  for (const i of digits) {\n    const s = d[+i - 2];\n    const t = [];\n    for (const a of ans) {\n      for (const b of s) {\n        t.push(a + b);\n      }\n    }\n    ans.splice(0, ans.length, ...t);\n  }\n  return ans;\n}",
  "entry": "letterCombinations"
 },
 {
  "number": 79,
  "id": "lc-79",
  "title": "Word Search",
  "groups": [
   "Backtracking with Constraints"
  ],
  "group": "Backtracking with Constraints",
  "level": "Medium",
  "method": "DFS (Backtracking)",
  "description": "Given an m x n grid of characters board and a string word, return true if word exists in the grid.\nThe word can be constructed from letters of sequentially adjacent cells, where adjacent cells are horizontally or vertically neighboring. The same letter cell may not be used more than once.",
  "constraints": "\nm == board.length\nn = board[i].length\n1 <= m, n <= 6\n1 <= word.length <= 15\nboard and word consists of only lowercase and uppercase English letters.\nFollow up: Could you use search pruning to make your solution faster with a larger board?",
  "approach": "We can enumerate each position (i, j) in the grid as the starting point of the search, and then start a depth-first search from the starting point. If we can search to the end of the word, it means the word exists, otherwise, it means the word does not exist.\n\nTherefore, we design a function dfs(i, j, k), which represents whether we can successfully search from the (i, j) position of the grid, starting from the kth character of the word. The execution steps of the function dfs(i, j, k) are as follows:\n\n- If k = |word|-1, it means that we have searched to the last character of the word. At this time, we only need to judge whether the character at the (i, j) position of the grid is equal to word[k]. If they are equal, it means the word exists, otherwise, it means the word does not exist. Whether the word exists or not, there is no need to continue to search, so return the result directly.\n- Otherwise, if the word[k] character is not equal to the character at the (i, j) position of the grid, it means that the search failed this time, so return `false` directly.\n- Otherwise, we temporarily store the character at the (i, j) position of the grid in c, and then modify the character at this position to a special character `'0'`, indicating that the character at this position has been used to prevent it from being reused in subsequent searches. Then we start from the up, down, left, and right directions of the (i, j) position to search for the k+1th character in the grid. If any direction is successful, it means the search is successful, otherwise, it means the search failed. At this time, we need to restore the character at the (i, j) position of the grid, that is, put c back to the (i, j) position (backtracking).\n\nIn the main function, we enumerate each position (i, j) in the grid as the starting point. If calling dfs(i, j, 0) returns `true`, it means the word exists, otherwise, it means the word does not exist, so return `false`.\n\nThe time complexity is O(mn 3^k), and the space complexity is O(min(mn, k)), where m and n are the number of rows and columns of the grid, respectively; and k is the length of the string word.",
  "source": "https://leetcode.com/problems/word-search",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0000-0099/0079.Word%20Search/README_EN.md",
  "examples": [
   {
    "input": {
     "board": [
      [
       "A",
       "B",
       "C",
       "E"
      ],
      [
       "S",
       "F",
       "C",
       "S"
      ],
      [
       "A",
       "D",
       "E",
       "E"
      ]
     ],
     "word": "ABCCED"
    },
    "expected": true,
    "origin": "Published example"
   },
   {
    "input": {
     "board": [
      [
       "A",
       "B",
       "C",
       "E"
      ],
      [
       "S",
       "F",
       "C",
       "S"
      ],
      [
       "A",
       "D",
       "E",
       "E"
      ]
     ],
     "word": "SEE"
    },
    "expected": true,
    "origin": "Published example"
   },
   {
    "input": {
     "board": [
      [
       "A",
       "B",
       "C",
       "E"
      ],
      [
       "S",
       "F",
       "C",
       "S"
      ],
      [
       "A",
       "D",
       "E",
       "E"
      ]
     ],
     "word": "ABCB"
    },
    "expected": false,
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "board": [
     [
      "A",
      "B",
      "C",
      "E"
     ],
     [
      "S",
      "F",
      "C",
      "S"
     ],
     [
      "A",
      "D",
      "E",
      "E"
     ]
    ],
    "word": "ABCCED"
   },
   {
    "board": [
     [
      "A",
      "B",
      "C",
      "E"
     ],
     [
      "S",
      "F",
      "C",
      "S"
     ],
     [
      "A",
      "D",
      "E",
      "E"
     ]
    ],
    "word": "SEE"
   },
   {
    "board": [
     [
      "A",
      "B",
      "C",
      "E"
     ],
     [
      "S",
      "F",
      "C",
      "S"
     ],
     [
      "A",
      "D",
      "E",
      "E"
     ]
    ],
    "word": "ABCB"
   }
  ],
  "keys": [
   "board",
   "word"
  ],
  "view": "execution",
  "time": "O(rows × columns × 3^word length)",
  "space": "O(word length)",
  "code": "function exist(board, word) {\n  const [m, n] = [board.length, board[0].length];\n  const dirs = [-1, 0, 1, 0, -1];\n  const dfs = (i, j, k) => {\n    if (k === word.length - 1) {\n      return board[i][j] === word[k];\n    }\n    if (board[i][j] !== word[k]) {\n      return false;\n    }\n    const c = board[i][j];\n    board[i][j] = '0';\n    for (let u = 0; u < 4; ++u) {\n      const [x, y] = [i + dirs[u], j + dirs[u + 1]];\n      const ok = x >= 0 && x < m && y >= 0 && y < n;\n      if (ok && board[x][y] !== '0' && dfs(x, y, k + 1)) {\n        return true;\n      }\n    }\n    board[i][j] = c;\n    return false;\n  };\n  for (let i = 0; i < m; ++i) {\n    for (let j = 0; j < n; ++j) {\n      if (dfs(i, j, 0)) {\n        return true;\n      }\n    }\n  }\n  return false;\n}",
  "entry": "exist"
 },
 {
  "number": 131,
  "id": "lc-131",
  "title": "Palindrome Partitioning",
  "groups": [
   "Backtracking with Constraints"
  ],
  "group": "Backtracking with Constraints",
  "level": "Medium",
  "method": "Preprocessing + DFS (Backtracking)",
  "description": "Given a string s, partition s such that every substring of the partition is a palindrome. Return all possible palindrome partitioning of s.",
  "constraints": "\n1 <= s.length <= 16\ns contains only lowercase English letters.",
  "approach": "We can use dynamic programming to preprocess whether any substring in the string is a palindrome, i.e., f[i][j] indicates whether the substring s[i..j] is a palindrome.\n\nNext, we design a function dfs(i), which represents starting from the i-th character of the string and partitioning it into several palindromic substrings, with the current partition scheme being t.\n\nIf i = |s|, it means the partitioning is complete, and we add t to the answer array and then return.\n\nOtherwise, we can start from i and enumerate the end position j from small to large. If s[i..j] is a palindrome, we add s[i..j] to t, then continue to recursively call dfs(j+1). When backtracking, we need to pop s[i..j].\n\nThe time complexity is O(n 2^n), and the space complexity is O(n^2), where n is the length of the string.",
  "source": "https://leetcode.com/problems/palindrome-partitioning",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0100-0199/0131.Palindrome%20Partitioning/README_EN.md",
  "examples": [
   {
    "input": {
     "s": "aab"
    },
    "expected": [
     [
      "a",
      "a",
      "b"
     ],
     [
      "aa",
      "b"
     ]
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "s": "a"
    },
    "expected": [
     [
      "a"
     ]
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "s": "aba"
    },
    "expected": [
     [
      "a",
      "b",
      "a"
     ],
     [
      "aba"
     ]
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "s": "aab"
   },
   {
    "s": "a"
   },
   {
    "s": "aba"
   }
  ],
  "keys": [
   "s"
  ],
  "view": "execution",
  "time": "O(n² + n × 2ⁿ)",
  "space": "O(n²) plus output",
  "code": "function partition(s) {\n  const n = s.length;\n  const f = Array.from({ length: n }, () => Array(n).fill(true));\n  for (let i = n - 1; i >= 0; --i) {\n    for (let j = i + 1; j < n; ++j) {\n      f[i][j] = s[i] === s[j] && f[i + 1][j - 1];\n    }\n  }\n  const ans = [];\n  const t = [];\n  const dfs = (i) => {\n    if (i === n) {\n      ans.push(t.slice());\n      return;\n    }\n    for (let j = i; j < n; ++j) {\n      if (f[i][j]) {\n        t.push(s.slice(i, j + 1));\n        dfs(j + 1);\n        t.pop();\n      }\n    }\n  };\n  dfs(0);\n  return ans;\n}",
  "entry": "partition"
 },
 {
  "number": 51,
  "id": "lc-51",
  "title": "N-Queens",
  "groups": [
   "Backtracking with Constraints"
  ],
  "group": "Backtracking with Constraints",
  "level": "Hard",
  "method": "DFS (Backtracking)",
  "description": "The n-queens puzzle is the problem of placing n queens on an n x n chessboard such that no two queens attack each other.\nGiven an integer n, return all distinct solutions to the n-queens puzzle. You may return the answer in any order.\nEach solution contains a distinct board configuration of the n-queens' placement, where 'Q' and '.' both indicate a queen and an empty space, respectively.",
  "constraints": "\n1 <= n <= 9",
  "approach": "We define three arrays col, dg, and udg to represent whether there is a queen in the column, the main diagonal, and the anti-diagonal, respectively. If there is a queen at position (i, j), then col[j], dg[i + j], and udg[n - i + j] are all 1. In addition, we use an array g to record the current state of the chessboard, where all elements in g are initially `'.'`.\n\nNext, we define a function dfs(i), which represents placing queens starting from the ith row.\n\nIn dfs(i), if i = n, it means that we have completed the placement of all queens. We put the current g into the answer array and end the recursion.\n\nOtherwise, we enumerate each column j of the current row. If there is no queen at position (i, j), that is, col[j], dg[i + j], and udg[n - i + j] are all 0, then we can place a queen, that is, change g[i][j] to `'Q'`, and set col[j], dg[i + j], and udg[n - i + j] to 1. Then we continue to search the next row, that is, call dfs(i + 1). After the recursion ends, we need to change g[i][j] back to `'.'` and set col[j], dg[i + j], and udg[n - i + j] to 0.\n\nIn the main function, we call dfs(0) to start recursion, and finally return the answer array.\n\nThe time complexity is O(n^2n!), and the space complexity is O(n), where n is the integer given in the problem.",
  "source": "https://leetcode.com/problems/n-queens",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0000-0099/0051.N-Queens/README_EN.md",
  "examples": [
   {
    "input": {
     "n": 4
    },
    "expected": [
     [
      ".Q..",
      "...Q",
      "Q...",
      "..Q."
     ],
     [
      "..Q.",
      "Q...",
      "...Q",
      ".Q.."
     ]
    ],
    "origin": "Published example",
    "explanation": "There exist two distinct solutions to the 4-queens puzzle as shown above"
   },
   {
    "input": {
     "n": 1
    },
    "expected": [
     [
      "Q"
     ]
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "n": 2
    },
    "expected": [],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "n": 4
   },
   {
    "n": 1
   },
   {
    "n": 2
   }
  ],
  "keys": [
   "n"
  ],
  "view": "execution",
  "time": "O(n² × n!) upper bound",
  "space": "O(n²) plus output",
  "code": "function solveNQueens(n) {\n  const col = Array(n).fill(0);\n  const dg = Array(n << 1).fill(0);\n  const udg = Array(n << 1).fill(0);\n  const ans = [];\n  const t = Array.from({ length: n }, () => Array(n).fill('.'));\n  const dfs = (i) => {\n    if (i === n) {\n      ans.push(t.map((x) => x.join('')));\n      return;\n    }\n    for (let j = 0; j < n; ++j) {\n      if (col[j] + dg[i + j] + udg[n - i + j] === 0) {\n        t[i][j] = 'Q';\n        col[j] = dg[i + j] = udg[n - i + j] = 1;\n        dfs(i + 1);\n        col[j] = dg[i + j] = udg[n - i + j] = 0;\n        t[i][j] = '.';\n      }\n    }\n  };\n  dfs(0);\n  return ans;\n}",
  "entry": "solveNQueens"
 },
 {
  "number": 52,
  "id": "lc-52",
  "title": "N-Queens II",
  "groups": [
   "Backtracking with Constraints"
  ],
  "group": "Backtracking with Constraints",
  "level": "Hard",
  "method": "Backtracking",
  "description": "The n-queens puzzle is the problem of placing n queens on an n x n chessboard such that no two queens attack each other.\nGiven an integer n, return the number of distinct solutions to the n-queens puzzle.",
  "constraints": "\n1 <= n <= 9",
  "approach": "We design a function dfs(i), which represents starting the search from the ith row, and the results of the search are added to the answer.\n\nIn the ith row, we enumerate each column of the ith row. If the current column does not conflict with the queens placed before, then we can place a queen, and then continue to search the next row, that is, call dfs(i + 1).\n\nIf a conflict occurs, then we skip the current column and continue to enumerate the next column.\n\nTo determine whether a conflict occurs, we need to use three arrays to record whether a queen has been placed in each column, each positive diagonal, and each negative diagonal, respectively.\n\nSpecifically, we use the cols array to record whether a queen has been placed in each column, the dg array to record whether a queen has been placed in each positive diagonal, and the udg array to record whether a queen has been placed in each negative diagonal.\n\nThe time complexity is O(n!), and the space complexity is O(n), where n is the number of queens.",
  "source": "https://leetcode.com/problems/n-queens-ii",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0000-0099/0052.N-Queens%20II/README_EN.md",
  "examples": [
   {
    "input": {
     "n": 4
    },
    "expected": 2,
    "origin": "Published example",
    "explanation": "There are two distinct solutions to the 4-queens puzzle as shown."
   },
   {
    "input": {
     "n": 1
    },
    "expected": 1,
    "origin": "Published example"
   },
   {
    "input": {
     "n": 2
    },
    "expected": 0,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "n": 4
   },
   {
    "n": 1
   },
   {
    "n": 2
   }
  ],
  "keys": [
   "n"
  ],
  "view": "execution",
  "time": "O(n² × n!) upper bound",
  "space": "O(n²) plus output",
  "code": "function totalNQueens(n) {\n  const cols = Array(10).fill(false);\n  const dg = Array(20).fill(false);\n  const udg = Array(20).fill(false);\n  let ans = 0;\n  const dfs = (i) => {\n    if (i === n) {\n      ++ans;\n      return;\n    }\n    for (let j = 0; j < n; ++j) {\n      let [a, b] = [i + j, i - j + n];\n      if (cols[j] || dg[a] || udg[b]) {\n        continue;\n      }\n      cols[j] = dg[a] = udg[b] = true;\n      dfs(i + 1);\n      cols[j] = dg[a] = udg[b] = false;\n    }\n  };\n  dfs(0);\n  return ans;\n}",
  "entry": "totalNQueens"
 },
 {
  "number": 200,
  "id": "lc-200",
  "title": "Number of Islands",
  "groups": [
   "Graph BFS / DFS"
  ],
  "group": "Graph BFS / DFS",
  "level": "Medium",
  "method": "DFS",
  "description": "Given an m x n 2D binary grid grid which represents a map of '1's (land) and '0's (water), return the number of islands.\nAn island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically. You may assume all four edges of the grid are all surrounded by water.",
  "constraints": "\nm == grid.length\nn == grid[i].length\n1 <= m, n <= 300\ngrid[i][j] is '0' or '1'.",
  "approach": "We can use depth-first search (DFS) to traverse each island. We iterate through each cell (i, j) in the grid. If the cell's value is '1', it means we have found a new island. We can start a DFS from this cell, marking all connected land cells as '0' to avoid duplicate counting. Each time we find a new island, we increment the island count by 1.\n\nThe time complexity is O(mn), and the space complexity is O(mn), where m and n are the number of rows and columns in the grid, respectively.",
  "source": "https://leetcode.com/problems/number-of-islands",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0200-0299/0200.Number%20of%20Islands/README_EN.md",
  "examples": [
   {
    "input": {
     "grid": [
      [
       "1",
       "1",
       "1",
       "1",
       "0"
      ],
      [
       "1",
       "1",
       "0",
       "1",
       "0"
      ],
      [
       "1",
       "1",
       "0",
       "0",
       "0"
      ],
      [
       "0",
       "0",
       "0",
       "0",
       "0"
      ]
     ]
    },
    "expected": 1,
    "origin": "Published example"
   },
   {
    "input": {
     "grid": [
      [
       "1",
       "1",
       "0",
       "0",
       "0"
      ],
      [
       "1",
       "1",
       "0",
       "0",
       "0"
      ],
      [
       "0",
       "0",
       "1",
       "0",
       "0"
      ],
      [
       "0",
       "0",
       "0",
       "1",
       "1"
      ]
     ]
    },
    "expected": 3,
    "origin": "Published example"
   },
   {
    "input": {
     "grid": [
      [
       "0"
      ]
     ]
    },
    "expected": 0,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "grid": [
     [
      "1",
      "1",
      "1",
      "1",
      "0"
     ],
     [
      "1",
      "1",
      "0",
      "1",
      "0"
     ],
     [
      "1",
      "1",
      "0",
      "0",
      "0"
     ],
     [
      "0",
      "0",
      "0",
      "0",
      "0"
     ]
    ]
   },
   {
    "grid": [
     [
      "1",
      "1",
      "0",
      "0",
      "0"
     ],
     [
      "1",
      "1",
      "0",
      "0",
      "0"
     ],
     [
      "0",
      "0",
      "1",
      "0",
      "0"
     ],
     [
      "0",
      "0",
      "0",
      "1",
      "1"
     ]
    ]
   },
   {
    "grid": [
     [
      "0"
     ]
    ]
   }
  ],
  "keys": [
   "grid"
  ],
  "view": "execution",
  "time": "O(rows × columns)",
  "space": "O(rows × columns)",
  "code": "function numIslands(grid) {\n  const m = grid.length;\n  const n = grid[0].length;\n  let ans = 0;\n  const dirs = [-1, 0, 1, 0, -1];\n  const dfs = (i, j) => {\n    grid[i][j] = '0';\n    for (let k = 0; k < 4; ++k) {\n      const x = i + dirs[k];\n      const y = j + dirs[k + 1];\n      if (grid[x]?.[y] === '1') {\n        dfs(x, y);\n      }\n    }\n  };\n  for (let i = 0; i < m; ++i) {\n    for (let j = 0; j < n; ++j) {\n      if (grid[i][j] === '1') {\n        dfs(i, j);\n        ans++;\n      }\n    }\n  }\n  return ans;\n}",
  "entry": "numIslands"
 },
 {
  "number": 695,
  "id": "lc-695",
  "title": "Max Area of Island",
  "groups": [
   "Graph BFS / DFS"
  ],
  "group": "Graph BFS / DFS",
  "level": "Medium",
  "method": "Graph BFS / DFS",
  "description": "You are given an m x n binary matrix grid. An island is a group of 1's (representing land) connected 4-directionally (horizontal or vertical.) You may assume all four edges of the grid are surrounded by water.\nThe area of an island is the number of cells with a value 1 in the island.\nReturn the maximum area of an island in grid. If there is no island, return 0.",
  "constraints": "\nm == grid.length\nn == grid[i].length\n1 <= m, n <= 50\ngrid[i][j] is either 0 or 1.",
  "approach": "Start a traversal at each unvisited land cell, count its connected component and retain the largest area.",
  "source": "https://leetcode.com/problems/max-area-of-island",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0600-0699/0695.Max%20Area%20of%20Island/README_EN.md",
  "examples": [
   {
    "input": {
     "grid": [
      [
       0,
       0,
       1,
       0,
       0,
       0,
       0,
       1,
       0,
       0,
       0,
       0,
       0
      ],
      [
       0,
       0,
       0,
       0,
       0,
       0,
       0,
       1,
       1,
       1,
       0,
       0,
       0
      ],
      [
       0,
       1,
       1,
       0,
       1,
       0,
       0,
       0,
       0,
       0,
       0,
       0,
       0
      ],
      [
       0,
       1,
       0,
       0,
       1,
       1,
       0,
       0,
       1,
       0,
       1,
       0,
       0
      ],
      [
       0,
       1,
       0,
       0,
       1,
       1,
       0,
       0,
       1,
       1,
       1,
       0,
       0
      ],
      [
       0,
       0,
       0,
       0,
       0,
       0,
       0,
       0,
       0,
       0,
       1,
       0,
       0
      ],
      [
       0,
       0,
       0,
       0,
       0,
       0,
       0,
       1,
       1,
       1,
       0,
       0,
       0
      ],
      [
       0,
       0,
       0,
       0,
       0,
       0,
       0,
       1,
       1,
       0,
       0,
       0,
       0
      ]
     ]
    },
    "expected": 6,
    "origin": "Published example",
    "explanation": "The answer is not 11, because the island must be connected 4-directionally."
   },
   {
    "input": {
     "grid": [
      [
       0,
       0,
       0,
       0,
       0,
       0,
       0,
       0
      ]
     ]
    },
    "expected": 0,
    "origin": "Published example"
   },
   {
    "input": {
     "grid": [
      [
       1
      ]
     ]
    },
    "expected": 1,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "grid": [
     [
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      0
     ],
     [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      1,
      1,
      1,
      0,
      0,
      0
     ],
     [
      0,
      1,
      1,
      0,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
     ],
     [
      0,
      1,
      0,
      0,
      1,
      1,
      0,
      0,
      1,
      0,
      1,
      0,
      0
     ],
     [
      0,
      1,
      0,
      0,
      1,
      1,
      0,
      0,
      1,
      1,
      1,
      0,
      0
     ],
     [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      1,
      0,
      0
     ],
     [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      1,
      1,
      1,
      0,
      0,
      0
     ],
     [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      1,
      1,
      0,
      0,
      0,
      0
     ]
    ]
   },
   {
    "grid": [
     [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
     ]
    ]
   },
   {
    "grid": [
     [
      1
     ]
    ]
   }
  ],
  "keys": [
   "grid"
  ],
  "view": "execution",
  "time": "O(rows × columns)",
  "space": "O(rows × columns)",
  "code": "function maxAreaOfIsland(grid) {\n  const m = grid.length;\n  const n = grid[0].length;\n  const dirs = [-1, 0, 1, 0, -1];\n  const dfs = (i, j) => {\n    if (grid[i][j] === 0) {\n      return 0;\n    }\n    let ans = 1;\n    grid[i][j] = 0;\n    for (let k = 0; k < 4; ++k) {\n      const [x, y] = [i + dirs[k], j + dirs[k + 1]];\n      if (x >= 0 && x < m && y >= 0 && y < n) {\n        ans += dfs(x, y);\n      }\n    }\n    return ans;\n  };\n  let ans = 0;\n  for (let i = 0; i < m; ++i) {\n    for (let j = 0; j < n; ++j) {\n      ans = Math.max(ans, dfs(i, j));\n    }\n  }\n  return ans;\n}",
  "entry": "maxAreaOfIsland"
 },
 {
  "number": 733,
  "id": "lc-733",
  "title": "Flood Fill",
  "groups": [
   "Graph BFS / DFS"
  ],
  "group": "Graph BFS / DFS",
  "level": "Easy",
  "method": "DFS",
  "description": "You are given an image represented by an m x n grid of integers image, where image[i][j] represents the pixel value of the image. You are also given three integers sr, sc, and color. Your task is to perform a flood fill on the image starting from the pixel image[sr][sc].\nTo perform a flood fill:\nBegin with the starting pixel and change its color to color.\nPerform the same process for each pixel that is directly adjacent (pixels that share a side with the original pixel, either horizontally or vertically) and shares the same color as the starting pixel.\nKeep repeating this process by checking neighboring pixels of the updated pixels and modifying their color if it matches the original color of the starting pixel.\nThe process stops when there are no more adjacent pixels of the original color to update.\nReturn the modified image after performing the flood fill.",
  "constraints": "\nm == image.length\nn == image[i].length\n1 <= m, n <= 50\n0 <= image[i][j], color < 2^16\n0 <= sr < m\n0 <= sc < n",
  "approach": "We denote the initial pixel's color as oc. If oc is not equal to the target color color, we start a depth-first search from (sr, sc) to change the color of all eligible pixels to the target color.\n\nThe time complexity is O(mn), and the space complexity is O(mn), where m and n are the number of rows and columns of the 2D array image, respectively.",
  "source": "https://leetcode.com/problems/flood-fill",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0700-0799/0733.Flood%20Fill/README_EN.md",
  "examples": [
   {
    "input": {
     "image": [
      [
       1,
       1,
       1
      ],
      [
       1,
       1,
       0
      ],
      [
       1,
       0,
       1
      ]
     ],
     "sr": 1,
     "sc": 1,
     "color": 2
    },
    "expected": [
     [
      2,
      2,
      2
     ],
     [
      2,
      2,
      0
     ],
     [
      2,
      0,
      1
     ]
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "image": [
      [
       0,
       0,
       0
      ],
      [
       0,
       0,
       0
      ]
     ],
     "sr": 0,
     "sc": 0,
     "color": 0
    },
    "expected": [
     [
      0,
      0,
      0
     ],
     [
      0,
      0,
      0
     ]
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "image": [
      [
       0
      ]
     ],
     "sr": 0,
     "sc": 0,
     "color": 3
    },
    "expected": [
     [
      3
     ]
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "image": [
     [
      1,
      1,
      1
     ],
     [
      1,
      1,
      0
     ],
     [
      1,
      0,
      1
     ]
    ],
    "sr": 1,
    "sc": 1,
    "color": 2
   },
   {
    "image": [
     [
      0,
      0,
      0
     ],
     [
      0,
      0,
      0
     ]
    ],
    "sr": 0,
    "sc": 0,
    "color": 0
   },
   {
    "image": [
     [
      0
     ]
    ],
    "sr": 0,
    "sc": 0,
    "color": 3
   }
  ],
  "keys": [
   "image",
   "sr",
   "sc",
   "color"
  ],
  "view": "execution",
  "time": "O(rows × columns)",
  "space": "O(rows × columns)",
  "code": "function floodFill(image, sr, sc, color) {\n  const [m, n] = [image.length, image[0].length];\n  const oc = image[sr][sc];\n  if (oc === color) {\n    return image;\n  }\n  const dirs = [-1, 0, 1, 0, -1];\n  const dfs = (i, j) => {\n    image[i][j] = color;\n    for (let k = 0; k < 4; k++) {\n      const [x, y] = [i + dirs[k], j + dirs[k + 1]];\n      if (x >= 0 && x < m && y >= 0 && y < n && image[x][y] === oc) {\n        dfs(x, y);\n      }\n    }\n  };\n  dfs(sr, sc);\n  return image;\n}",
  "entry": "floodFill"
 },
 {
  "number": 994,
  "id": "lc-994",
  "title": "Rotting Oranges",
  "groups": [
   "Graph BFS / DFS"
  ],
  "group": "Graph BFS / DFS",
  "level": "Medium",
  "method": "BFS",
  "description": "You are given an m x n grid where each cell can have one of three values:\n0 representing an empty cell,\n1 representing a fresh orange, or\n2 representing a rotten orange.\nEvery minute, any fresh orange that is 4-directionally adjacent to a rotten orange becomes rotten.\nReturn the minimum number of minutes that must elapse until no cell has a fresh orange. If this is impossible, return -1.",
  "constraints": "\nm == grid.length\nn == grid[i].length\n1 <= m, n <= 10\ngrid[i][j] is 0, 1, or 2.",
  "approach": "First, we traverse the entire grid once, count the number of fresh oranges, denoted as cnt, and add the coordinates of all rotten oranges to the queue q.\n\nNext, we perform a breadth-first search. In each round of the search, we let all the rotten oranges in the queue rot the fresh oranges in four directions, until the queue is empty or the number of fresh oranges is 0.\n\nFinally, if the number of fresh oranges is 0, we return the current round number, otherwise, we return -1.\n\nThe time complexity is O(mn), and the space complexity is O(mn), where m and n are the number of rows and columns of the grid, respectively.",
  "source": "https://leetcode.com/problems/rotting-oranges",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0900-0999/0994.Rotting%20Oranges/README_EN.md",
  "examples": [
   {
    "input": {
     "grid": [
      [
       2,
       1,
       1
      ],
      [
       1,
       1,
       0
      ],
      [
       0,
       1,
       1
      ]
     ]
    },
    "expected": 4,
    "origin": "Published example"
   },
   {
    "input": {
     "grid": [
      [
       2,
       1,
       1
      ],
      [
       0,
       1,
       1
      ],
      [
       1,
       0,
       1
      ]
     ]
    },
    "expected": -1,
    "origin": "Published example",
    "explanation": "The orange in the bottom left corner (row 2, column 0) is never rotten, because rotting only happens 4-directionally."
   },
   {
    "input": {
     "grid": [
      [
       0,
       2
      ]
     ]
    },
    "expected": 0,
    "origin": "Published example",
    "explanation": "Since there are already no fresh oranges at minute 0, the answer is just 0."
   }
  ],
  "cases": [
   {
    "grid": [
     [
      2,
      1,
      1
     ],
     [
      1,
      1,
      0
     ],
     [
      0,
      1,
      1
     ]
    ]
   },
   {
    "grid": [
     [
      2,
      1,
      1
     ],
     [
      0,
      1,
      1
     ],
     [
      1,
      0,
      1
     ]
    ]
   },
   {
    "grid": [
     [
      0,
      2
     ]
    ]
   }
  ],
  "keys": [
   "grid"
  ],
  "view": "execution",
  "time": "O(rows × columns)",
  "space": "O(rows × columns)",
  "code": "function orangesRotting(grid) {\n  const m = grid.length;\n  const n = grid[0].length;\n  const q = [];\n  let cnt = 0;\n  for (let i = 0; i < m; ++i) {\n    for (let j = 0; j < n; ++j) {\n      if (grid[i][j] === 1) {\n        cnt++;\n      } else if (grid[i][j] === 2) {\n        q.push([i, j]);\n      }\n    }\n  }\n  const dirs = [-1, 0, 1, 0, -1];\n  for (let ans = 1; q.length && cnt; ++ans) {\n    const t = [];\n    for (const [i, j] of q) {\n      for (let d = 0; d < 4; ++d) {\n        const [x, y] = [i + dirs[d], j + dirs[d + 1]];\n        if (x >= 0 && x < m && y >= 0 && y < n && grid[x][y] === 1) {\n          grid[x][y] = 2;\n          t.push([x, y]);\n          if (--cnt === 0) {\n            return ans;\n          }\n        }\n      }\n    }\n    q.splice(0, q.length, ...t);\n  }\n  return cnt > 0 ? -1 : 0;\n}",
  "entry": "orangesRotting"
 },
 {
  "number": 1091,
  "id": "lc-1091",
  "title": "Shortest Path in Binary Matrix",
  "groups": [
   "Graph BFS / DFS"
  ],
  "group": "Graph BFS / DFS",
  "level": "Medium",
  "method": "Graph BFS / DFS",
  "description": "Given an n x n binary matrix grid, return the length of the shortest clear path in the matrix. If there is no clear path, return -1.\nA clear path in a binary matrix is a path from the top-left cell (i.e., (0, 0)) to the bottom-right cell (i.e., (n - 1, n - 1)) such that:\nAll the visited cells of the path are 0.\nAll the adjacent cells of the path are 8-directionally connected (i.e., they are different and they share an edge or a corner).\nThe length of a clear path is the number of visited cells of this path.",
  "constraints": "\nn == grid.length\nn == grid[i].length\n1 <= n <= 100\ngrid[i][j] is 0 or 1",
  "approach": "Explore passable cells in breadth-first layers using eight directions. The first arrival at the destination uses the fewest cells.",
  "source": "https://leetcode.com/problems/shortest-path-in-binary-matrix",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/1000-1099/1091.Shortest%20Path%20in%20Binary%20Matrix/README_EN.md",
  "examples": [
   {
    "input": {
     "grid": [
      [
       0,
       1
      ],
      [
       1,
       0
      ]
     ]
    },
    "expected": 2,
    "origin": "Published example"
   },
   {
    "input": {
     "grid": [
      [
       0,
       0,
       0
      ],
      [
       1,
       1,
       0
      ],
      [
       1,
       1,
       0
      ]
     ]
    },
    "expected": 4,
    "origin": "Published example"
   },
   {
    "input": {
     "grid": [
      [
       1,
       0,
       0
      ],
      [
       1,
       1,
       0
      ],
      [
       1,
       1,
       0
      ]
     ]
    },
    "expected": -1,
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "grid": [
     [
      0,
      1
     ],
     [
      1,
      0
     ]
    ]
   },
   {
    "grid": [
     [
      0,
      0,
      0
     ],
     [
      1,
      1,
      0
     ],
     [
      1,
      1,
      0
     ]
    ]
   },
   {
    "grid": [
     [
      1,
      0,
      0
     ],
     [
      1,
      1,
      0
     ],
     [
      1,
      1,
      0
     ]
    ]
   }
  ],
  "keys": [
   "grid"
  ],
  "view": "execution",
  "time": "O(rows × columns)",
  "space": "O(rows × columns)",
  "code": "function shortestPathBinaryMatrix(grid) {\n  if (grid[0][0]) {\n    return -1;\n  }\n  const max = grid.length - 1;\n  grid[0][0] = 1;\n  let q = [[0, 0]];\n  for (let ans = 1; q.length > 0; ++ans) {\n    const nq = [];\n    for (const [i, j] of q) {\n      if (i === max && j === max) {\n        return ans;\n      }\n      for (let x = i - 1; x <= i + 1; ++x) {\n        for (let y = j - 1; y <= j + 1; ++y) {\n          if (grid[x]?.[y] === 0) {\n            grid[x][y] = 1;\n            nq.push([x, y]);\n          }\n        }\n      }\n    }\n    q = nq;\n  }\n  return -1;\n}",
  "entry": "shortestPathBinaryMatrix"
 },
 {
  "number": 1254,
  "id": "lc-1254",
  "title": "Number of Closed Islands",
  "groups": [
   "Graph BFS / DFS"
  ],
  "group": "Graph BFS / DFS",
  "level": "Medium",
  "method": "DFS",
  "description": "Given a 2D grid consists of 0s (land) and 1s (water). An island is a maximal 4-directionally connected group of 0s and a closed island is an island totally (all left, top, right, bottom) surrounded by 1s.\nReturn the number of closed islands.",
  "constraints": "\n1 <= grid.length, grid[0].length <= 100\n0 <= grid[i][j] <=1",
  "approach": "We traverse the matrix, and for each piece of land, we perform a depth-first search to find all the land connected to it. Then we check if there is any land on the boundary. If there is, it is not a closed island; otherwise, it is a closed island, and we increment the answer by one.\n\nFinally, we return the answer.\n\nThe time complexity is O(mn), and the space complexity is O(mn), where m and n are the number of rows and columns in the matrix, respectively.",
  "source": "https://leetcode.com/problems/number-of-closed-islands",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/1200-1299/1254.Number%20of%20Closed%20Islands/README_EN.md",
  "examples": [
   {
    "input": {
     "grid": [
      [
       1,
       1,
       1,
       1,
       1,
       1,
       1,
       0
      ],
      [
       1,
       0,
       0,
       0,
       0,
       1,
       1,
       0
      ],
      [
       1,
       0,
       1,
       0,
       1,
       1,
       1,
       0
      ],
      [
       1,
       0,
       0,
       0,
       0,
       1,
       0,
       1
      ],
      [
       1,
       1,
       1,
       1,
       1,
       1,
       1,
       0
      ]
     ]
    },
    "expected": 2,
    "origin": "Published example"
   },
   {
    "input": {
     "grid": [
      [
       0,
       0,
       1,
       0,
       0
      ],
      [
       0,
       1,
       0,
       1,
       0
      ],
      [
       0,
       1,
       1,
       1,
       0
      ]
     ]
    },
    "expected": 1,
    "origin": "Published example"
   },
   {
    "input": {
     "grid": [
      [
       1,
       1,
       1,
       1,
       1,
       1,
       1
      ],
      [
       1,
       0,
       0,
       0,
       0,
       0,
       1
      ],
      [
       1,
       0,
       1,
       1,
       1,
       0,
       1
      ],
      [
       1,
       0,
       1,
       0,
       1,
       0,
       1
      ],
      [
       1,
       0,
       1,
       1,
       1,
       0,
       1
      ],
      [
       1,
       0,
       0,
       0,
       0,
       0,
       1
      ],
      [
       1,
       1,
       1,
       1,
       1,
       1,
       1
      ]
     ]
    },
    "expected": 2,
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "grid": [
     [
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0
     ],
     [
      1,
      0,
      0,
      0,
      0,
      1,
      1,
      0
     ],
     [
      1,
      0,
      1,
      0,
      1,
      1,
      1,
      0
     ],
     [
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      1
     ],
     [
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0
     ]
    ]
   },
   {
    "grid": [
     [
      0,
      0,
      1,
      0,
      0
     ],
     [
      0,
      1,
      0,
      1,
      0
     ],
     [
      0,
      1,
      1,
      1,
      0
     ]
    ]
   },
   {
    "grid": [
     [
      1,
      1,
      1,
      1,
      1,
      1,
      1
     ],
     [
      1,
      0,
      0,
      0,
      0,
      0,
      1
     ],
     [
      1,
      0,
      1,
      1,
      1,
      0,
      1
     ],
     [
      1,
      0,
      1,
      0,
      1,
      0,
      1
     ],
     [
      1,
      0,
      1,
      1,
      1,
      0,
      1
     ],
     [
      1,
      0,
      0,
      0,
      0,
      0,
      1
     ],
     [
      1,
      1,
      1,
      1,
      1,
      1,
      1
     ]
    ]
   }
  ],
  "keys": [
   "grid"
  ],
  "view": "execution",
  "time": "O(rows × columns)",
  "space": "O(rows × columns)",
  "code": "function closedIsland(grid) {\n  const m = grid.length;\n  const n = grid[0].length;\n  const dirs = [-1, 0, 1, 0, -1];\n  const dfs = (i, j) => {\n    let res = i > 0 && j > 0 && i < m - 1 && j < n - 1 ? 1 : 0;\n    grid[i][j] = 1;\n    for (let k = 0; k < 4; ++k) {\n      const [x, y] = [i + dirs[k], j + dirs[k + 1]];\n      if (x >= 0 && y >= 0 && x < m && y < n && grid[x][y] === 0) {\n        res &= dfs(x, y);\n      }\n    }\n    return res;\n  };\n  let ans = 0;\n  for (let i = 0; i < m; ++i) {\n    for (let j = 0; j < n; j++) {\n      if (grid[i][j] === 0) {\n        ans += dfs(i, j);\n      }\n    }\n  }\n  return ans;\n}",
  "entry": "closedIsland"
 },
 {
  "number": 207,
  "id": "lc-207",
  "title": "Course Schedule",
  "groups": [
   "Topological Sort / DAG"
  ],
  "group": "Topological Sort / DAG",
  "level": "Medium",
  "method": "Topological Sorting",
  "description": "There are a total of numCourses courses you have to take, labeled from 0 to numCourses - 1. You are given an array prerequisites where prerequisites[i] = [ai, bi] indicates that you must take course bi first if you want to take course ai.\nFor example, the pair [0, 1], indicates that to take course 0 you have to first take course 1.\nReturn true if you can finish all courses. Otherwise, return false.",
  "constraints": "\n1 <= numCourses <= 2000\n0 <= prerequisites.length <= 5000\nprerequisites[i].length == 2\n0 <= ai, bi < numCourses\nAll the pairs prerequisites[i] are unique.",
  "approach": "For this problem, we can consider the courses as nodes in a graph, and prerequisites as edges in the graph. Thus, we can transform this problem into determining whether there is a cycle in the directed graph.\n\nSpecifically, we can use the idea of topological sorting. For each node with an in-degree of 0, we reduce the in-degree of its out-degree nodes by 1, until all nodes have been traversed.\n\nIf all nodes have been traversed, it means there is no cycle in the graph, and we can complete all courses; otherwise, we cannot complete all courses.\n\nThe time complexity is O(n + m), and the space complexity is O(n + m), where n and m are the number of courses and prerequisites respectively.",
  "source": "https://leetcode.com/problems/course-schedule",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0200-0299/0207.Course%20Schedule/README_EN.md",
  "examples": [
   {
    "input": {
     "numCourses": 2,
     "prerequisites": [
      [
       1,
       0
      ]
     ]
    },
    "expected": true,
    "origin": "Published example",
    "explanation": "There are a total of 2 courses to take. \nTo take course 1 you should have finished course 0. So it is possible."
   },
   {
    "input": {
     "numCourses": 2,
     "prerequisites": [
      [
       1,
       0
      ],
      [
       0,
       1
      ]
     ]
    },
    "expected": false,
    "origin": "Published example",
    "explanation": "There are a total of 2 courses to take. \nTo take course 1 you should have finished course 0, and to take course 0 you should also have finished course 1. So it is impossible."
   },
   {
    "input": {
     "numCourses": 1,
     "prerequisites": []
    },
    "expected": true,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "numCourses": 2,
    "prerequisites": [
     [
      1,
      0
     ]
    ]
   },
   {
    "numCourses": 2,
    "prerequisites": [
     [
      1,
      0
     ],
     [
      0,
      1
     ]
    ]
   },
   {
    "numCourses": 1,
    "prerequisites": []
   }
  ],
  "keys": [
   "numCourses",
   "prerequisites"
  ],
  "view": "execution",
  "time": "O(V + E)",
  "space": "O(V + E)",
  "code": "function canFinish(numCourses, prerequisites) {\n  const g = Array.from({ length: numCourses }, () => []);\n  const indeg = Array(numCourses).fill(0);\n  for (const [a, b] of prerequisites) {\n    g[b].push(a);\n    indeg[a]++;\n  }\n  const q = [];\n  for (let i = 0; i < numCourses; ++i) {\n    if (indeg[i] === 0) {\n      q.push(i);\n    }\n  }\n  for (const i of q) {\n    --numCourses;\n    for (const j of g[i]) {\n      if (--indeg[j] === 0) {\n        q.push(j);\n      }\n    }\n  }\n  return numCourses === 0;\n}",
  "entry": "canFinish"
 },
 {
  "number": 210,
  "id": "lc-210",
  "title": "Course Schedule II",
  "groups": [
   "Topological Sort / DAG"
  ],
  "group": "Topological Sort / DAG",
  "level": "Medium",
  "method": "Topological Sort / DAG",
  "description": "There are a total of numCourses courses you have to take, labeled from 0 to numCourses - 1. You are given an array prerequisites where prerequisites[i] = [ai, bi] indicates that you must take course bi first if you want to take course ai.\nFor example, the pair [0, 1], indicates that to take course 0 you have to first take course 1.\nReturn the ordering of courses you should take to finish all courses. If there are many valid answers, return any of them. If it is impossible to finish all courses, return an empty array.",
  "constraints": "\n1 <= numCourses <= 2000\n0 <= prerequisites.length <= numCourses * (numCourses - 1)\nprerequisites[i].length == 2\n0 <= ai, bi < numCourses\nai != bi\nAll the pairs [ai, bi] are distinct.",
  "approach": "Order prerequisites before dependent courses. A remaining dependency cycle makes a complete ordering impossible.",
  "source": "https://leetcode.com/problems/course-schedule-ii",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0200-0299/0210.Course%20Schedule%20II/README_EN.md",
  "examples": [
   {
    "input": {
     "numCourses": 2,
     "prerequisites": [
      [
       1,
       0
      ]
     ]
    },
    "expected": [
     0,
     1
    ],
    "origin": "Published example",
    "explanation": "There are a total of 2 courses to take. To take course 1 you should have finished course 0. So the correct course order is [0,1]."
   },
   {
    "input": {
     "numCourses": 4,
     "prerequisites": [
      [
       1,
       0
      ],
      [
       2,
       0
      ],
      [
       3,
       1
      ],
      [
       3,
       2
      ]
     ]
    },
    "expected": [
     0,
     2,
     1,
     3
    ],
    "origin": "Published example",
    "explanation": "There are a total of 4 courses to take. To take course 3 you should have finished both courses 1 and 2. Both courses 1 and 2 should be taken after you finished course 0.\nSo one correct course order is [0,1,2,3]. Another correct ordering is [0,2,1,3]."
   },
   {
    "input": {
     "numCourses": 1,
     "prerequisites": []
    },
    "expected": [
     0
    ],
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "numCourses": 2,
    "prerequisites": [
     [
      1,
      0
     ]
    ]
   },
   {
    "numCourses": 4,
    "prerequisites": [
     [
      1,
      0
     ],
     [
      2,
      0
     ],
     [
      3,
      1
     ],
     [
      3,
      2
     ]
    ]
   },
   {
    "numCourses": 1,
    "prerequisites": []
   }
  ],
  "keys": [
   "numCourses",
   "prerequisites"
  ],
  "view": "execution",
  "time": "O(V + E)",
  "space": "O(V + E)",
  "code": "function findOrder(numCourses, prerequisites) {\n  const g = Array.from({ length: numCourses }, () => []);\n  const indeg = new Array(numCourses).fill(0);\n  for (const [a, b] of prerequisites) {\n    g[b].push(a);\n    indeg[a]++;\n  }\n  const q = [];\n  for (let i = 0; i < numCourses; ++i) {\n    if (indeg[i] === 0) {\n      q.push(i);\n    }\n  }\n  const ans = [];\n  while (q.length) {\n    const i = q.shift();\n    ans.push(i);\n    for (const j of g[i]) {\n      if (--indeg[j] === 0) {\n        q.push(j);\n      }\n    }\n  }\n  return ans.length === numCourses ? ans : [];\n}",
  "entry": "findOrder"
 },
 {
  "number": 802,
  "id": "lc-802",
  "title": "Find Eventual Safe States",
  "groups": [
   "Topological Sort / DAG"
  ],
  "group": "Topological Sort / DAG",
  "level": "Medium",
  "method": "Reverse topological sort",
  "description": "There is a directed graph of n nodes with each node labeled from 0 to n - 1. The graph is represented by a 0-indexed 2D integer array graph where graph[i] is an integer array of nodes adjacent to node i, meaning there is an edge from node i to each node in graph[i].\nA node is a terminal node if there are no outgoing edges. A node is a safe node if every possible path starting from that node leads to a terminal node (or another safe node).\nReturn an array containing all the safe nodes of the graph. The answer should be sorted in ascending order.",
  "constraints": "\nn == graph.length\n1 <= n <= 10^4\n0 <= graph[i].length <= n\n0 <= graph[i][j] <= n - 1\ngraph[i] is sorted in a strictly increasing order.\nThe graph may contain self-loops.\nThe number of edges in the graph will be in the range [1, 4 * 10^4].",
  "approach": "Reverse the graph and count outgoing edges. Remove terminal vertices and propagate safety to predecessors that have no remaining outgoing edges.",
  "source": "https://leetcode.com/problems/find-eventual-safe-states",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0800-0899/0802.Find%20Eventual%20Safe%20States/README_EN.md",
  "examples": [
   {
    "input": {
     "graph": [
      [
       1,
       2
      ],
      [
       2,
       3
      ],
      [
       5
      ],
      [
       0
      ],
      [
       5
      ],
      [],
      []
     ]
    },
    "expected": [
     2,
     4,
     5,
     6
    ],
    "origin": "Published example",
    "explanation": "The given graph is shown above.\nNodes 5 and 6 are terminal nodes as there are no outgoing edges from either of them.\nEvery path starting at nodes 2, 4, 5, and 6 all lead to either node 5 or 6."
   },
   {
    "input": {
     "graph": [
      [
       1,
       2,
       3,
       4
      ],
      [
       1,
       2
      ],
      [
       3,
       4
      ],
      [
       0,
       4
      ],
      []
     ]
    },
    "expected": [
     4
    ],
    "origin": "Published example",
    "explanation": "Only node 4 is a terminal node, and every path starting at node 4 leads to node 4."
   },
   {
    "input": {
     "graph": [
      []
     ]
    },
    "expected": [
     0
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "graph": [
     [
      1,
      2
     ],
     [
      2,
      3
     ],
     [
      5
     ],
     [
      0
     ],
     [
      5
     ],
     [],
     []
    ]
   },
   {
    "graph": [
     [
      1,
      2,
      3,
      4
     ],
     [
      1,
      2
     ],
     [
      3,
      4
     ],
     [
      0,
      4
     ],
     []
    ]
   },
   {
    "graph": [
     []
    ]
   }
  ],
  "keys": [
   "graph"
  ],
  "view": "execution",
  "time": "O(V + E)",
  "space": "O(V + E)",
  "code": "function eventualSafeNodes(graph) {\n  const reverse = graph.map(() => []),\n    degree = graph.map((row) => row.length);\n  const queue = [],\n    safe = Array(graph.length).fill(false);\n  for (let u = 0; u < graph.length; u++) {\n    for (const v of graph[u]) reverse[v].push(u);\n    if (!degree[u]) queue.push(u);\n  }\n  for (let i = 0; i < queue.length; i++) {\n    const u = queue[i];\n    safe[u] = true;\n    for (const v of reverse[u]) if (--degree[v] === 0) queue.push(v);\n  }\n  return graph.map((_, i) => i).filter((i) => safe[i]);\n}",
  "entry": "eventualSafeNodes"
 },
 {
  "number": 1462,
  "id": "lc-1462",
  "title": "Course Schedule IV",
  "groups": [
   "Topological Sort / DAG"
  ],
  "group": "Topological Sort / DAG",
  "level": "Medium",
  "method": "Topological sort + bitsets",
  "description": "There are a total of numCourses courses you have to take, labeled from 0 to numCourses - 1. You are given an array prerequisites where prerequisites[i] = [ai, bi] indicates that you must take course ai first if you want to take course bi.\nFor example, the pair [0, 1] indicates that you have to take course 0 before you can take course 1.\nPrerequisites can also be indirect. If course a is a prerequisite of course b, and course b is a prerequisite of course c, then course a is a prerequisite of course c.\nYou are also given an array queries where queries[j] = [uj, vj]. For the j^th query, you should answer whether course uj is a prerequisite of course vj or not.\nReturn a boolean array answer, where answer[j] is the answer to the j^th query.",
  "constraints": "\n2 <= numCourses <= 100\n0 <= prerequisites.length <= (numCourses * (numCourses - 1) / 2)\nprerequisites[i].length == 2\n0 <= ai, bi <= numCourses - 1\nai != bi\nAll the pairs [ai, bi] are unique.\nThe prerequisites graph has no cycles.\n1 <= queries.length <= 10^4\n0 <= ui, vi <= numCourses - 1\nui != vi",
  "approach": "Process courses in prerequisite order. Propagate each course’s ancestor bits to its dependents and answer queries by testing the corresponding bit.",
  "source": "https://leetcode.com/problems/course-schedule-iv",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/1400-1499/1462.Course%20Schedule%20IV/README_EN.md",
  "examples": [
   {
    "input": {
     "numCourses": 2,
     "prerequisites": [
      [
       1,
       0
      ]
     ],
     "queries": [
      [
       0,
       1
      ],
      [
       1,
       0
      ]
     ]
    },
    "expected": [
     false,
     true
    ],
    "origin": "Published example",
    "explanation": "The pair [1, 0] indicates that you have to take course 1 before you can take course 0.\nCourse 0 is not a prerequisite of course 1, but the opposite is true."
   },
   {
    "input": {
     "numCourses": 2,
     "prerequisites": [],
     "queries": [
      [
       1,
       0
      ],
      [
       0,
       1
      ]
     ]
    },
    "expected": [
     false,
     false
    ],
    "origin": "Published example",
    "explanation": "There are no prerequisites, and each course is independent."
   },
   {
    "input": {
     "numCourses": 3,
     "prerequisites": [
      [
       1,
       2
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ]
     ],
     "queries": [
      [
       1,
       0
      ],
      [
       1,
       2
      ]
     ]
    },
    "expected": [
     true,
     true
    ],
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "numCourses": 2,
    "prerequisites": [
     [
      1,
      0
     ]
    ],
    "queries": [
     [
      0,
      1
     ],
     [
      1,
      0
     ]
    ]
   },
   {
    "numCourses": 2,
    "prerequisites": [],
    "queries": [
     [
      1,
      0
     ],
     [
      0,
      1
     ]
    ]
   },
   {
    "numCourses": 3,
    "prerequisites": [
     [
      1,
      2
     ],
     [
      1,
      0
     ],
     [
      2,
      0
     ]
    ],
    "queries": [
     [
      1,
      0
     ],
     [
      1,
      2
     ]
    ]
   }
  ],
  "keys": [
   "numCourses",
   "prerequisites",
   "queries"
  ],
  "view": "execution",
  "time": "O((V + E + Q) × ⌈V/word size⌉)",
  "space": "O(V² bits + E)",
  "code": "function checkIfPrerequisite(numCourses, prerequisites, queries) {\n  const graph = Array.from({ length: numCourses }, () => []),\n    degree = Array(numCourses).fill(0);\n  const ancestors = Array(numCourses).fill(0n);\n  for (const [u, v] of prerequisites) {\n    graph[u].push(v);\n    degree[v]++;\n  }\n  const queue = [];\n  for (let i = 0; i < numCourses; i++) if (!degree[i]) queue.push(i);\n  for (let i = 0; i < queue.length; i++) {\n    const u = queue[i];\n    for (const v of graph[u]) {\n      ancestors[v] |= ancestors[u] | (1n << BigInt(u));\n      if (--degree[v] === 0) queue.push(v);\n    }\n  }\n  return queries.map(([u, v]) => (ancestors[v] & (1n << BigInt(u))) !== 0n);\n}",
  "entry": "checkIfPrerequisite"
 },
 {
  "number": 1203,
  "id": "lc-1203",
  "title": "Sort Items by Groups Respecting Dependencies",
  "groups": [
   "Topological Sort / DAG"
  ],
  "group": "Topological Sort / DAG",
  "level": "Hard",
  "method": "Topological Sorting",
  "description": "There are n items each belonging to zero or one of m groups where group[i] is the group that the i-th item belongs to and it's equal to -1 if the i-th item belongs to no group. The items and the groups are zero indexed. A group can have no item belonging to it.\nReturn a sorted list of the items such that:\nThe items that belong to the same group are next to each other in the sorted list.\nThere are some relations between these items where beforeItems[i] is a list containing all the items that should come before the i-th item in the sorted array (to the left of the i-th item).\nReturn any solution if there is more than one solution and return an empty list if there is no solution.",
  "constraints": "\n1 <= m <= n <= 3 * 10^4\ngroup.length == beforeItems.length == n\n-1 <= group[i] <= m - 1\n0 <= beforeItems[i].length <= n - 1\n0 <= beforeItems[i][j] <= n - 1\ni != beforeItems[i][j]\nbeforeItems[i] does not contain duplicates elements.",
  "approach": "First, we traverse the array group. For each project, if it does not belong to any group, we create a new group for it with the ID m, and increment m. This ensures that all projects belong to some group. Then, we use an array groupItems to record the projects contained in each group. The array index is the group ID, and the array value is the list of projects in the group.\n\nNext, we need to build the graph. For each project, we need to build two types of graphs: one for the projects and one for the groups. We traverse the array group. For the current project i, its group is group[i]. We traverse beforeItems[i], and for each project j in it, if group[i] = group[j], it means that i and j belong to the same group. We add an edge j \\to i in the project graph. Otherwise, it means that i and j belong to different groups. We add an edge group[j] \\to group[i] in the group graph, and update the corresponding in-degree array.\n\nNext, we perform topological sorting on the group graph to get the sorted group list groupOrder. If the length of the sorted list is not equal to the total number of groups, it means that the sorting cannot be completed, so we return an empty list. Otherwise, we traverse groupOrder, and for each group gi, we perform topological sorting on the project list groupItems[gi] to get the sorted project list itemOrder. If the length of the sorted list is not equal to the total number of projects in the group, it means that the sorting cannot be completed, so we return an empty list. Otherwise, we add the projects in itemOrder to the answer array, and finally return this answer array.\n\nThe time complexity is O(n + m), and the space complexity is O(n + m), where n and m are the total number of projects and groups, respectively.",
  "source": "https://leetcode.com/problems/sort-items-by-groups-respecting-dependencies",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/1200-1299/1203.Sort%20Items%20by%20Groups%20Respecting%20Dependencies/README_EN.md",
  "examples": [
   {
    "input": {
     "n": 8,
     "m": 2,
     "group": [
      -1,
      -1,
      1,
      0,
      0,
      1,
      0,
      -1
     ],
     "beforeItems": [
      [],
      [
       6
      ],
      [
       5
      ],
      [
       6
      ],
      [
       3,
       6
      ],
      [],
      [],
      []
     ]
    },
    "expected": [
     6,
     3,
     4,
     1,
     5,
     2,
     0,
     7
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "n": 8,
     "m": 2,
     "group": [
      -1,
      -1,
      1,
      0,
      0,
      1,
      0,
      -1
     ],
     "beforeItems": [
      [],
      [
       6
      ],
      [
       5
      ],
      [
       6
      ],
      [
       3
      ],
      [],
      [
       4
      ],
      []
     ]
    },
    "expected": [],
    "origin": "Published example",
    "explanation": "This is the same as example 1 except that 4 needs to be before 6 in the sorted list."
   },
   {
    "input": {
     "n": 2,
     "m": 1,
     "group": [
      0,
      0
     ],
     "beforeItems": [
      [],
      [
       0
      ]
     ]
    },
    "expected": [
     0,
     1
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "n": 8,
    "m": 2,
    "group": [
     -1,
     -1,
     1,
     0,
     0,
     1,
     0,
     -1
    ],
    "beforeItems": [
     [],
     [
      6
     ],
     [
      5
     ],
     [
      6
     ],
     [
      3,
      6
     ],
     [],
     [],
     []
    ]
   },
   {
    "n": 8,
    "m": 2,
    "group": [
     -1,
     -1,
     1,
     0,
     0,
     1,
     0,
     -1
    ],
    "beforeItems": [
     [],
     [
      6
     ],
     [
      5
     ],
     [
      6
     ],
     [
      3
     ],
     [],
     [
      4
     ],
     []
    ]
   },
   {
    "n": 2,
    "m": 1,
    "group": [
     0,
     0
    ],
    "beforeItems": [
     [],
     [
      0
     ]
    ]
   }
  ],
  "keys": [
   "n",
   "m",
   "group",
   "beforeItems"
  ],
  "view": "execution",
  "time": "O(n + groups + prerequisites)",
  "space": "O(n + groups + prerequisites)",
  "code": "function sortItems(n, m, group, beforeItems) {\n  let idx = m;\n  const groupItems = new Array(n + m).fill(0).map(() => []);\n  const itemDegree = new Array(n).fill(0);\n  const gorupDegree = new Array(n + m).fill(0);\n  const itemGraph = new Array(n).fill(0).map(() => []);\n  const groupGraph = new Array(n + m).fill(0).map(() => []);\n  for (let i = 0; i < n; ++i) {\n    if (group[i] === -1) {\n      group[i] = idx++;\n    }\n    groupItems[group[i]].push(i);\n  }\n  for (let i = 0; i < n; ++i) {\n    for (const j of beforeItems[i]) {\n      if (group[i] === group[j]) {\n        ++itemDegree[i];\n        itemGraph[j].push(i);\n      } else {\n        ++gorupDegree[group[i]];\n        groupGraph[group[j]].push(group[i]);\n      }\n    }\n  }\n  let items = new Array(n + m).fill(0).map((_, i) => i);\n  const topoSort = (graph, degree, items) => {\n    const q = [];\n    for (const i of items) {\n      if (degree[i] === 0) {\n        q.push(i);\n      }\n    }\n    const ans = [];\n    while (q.length) {\n      const i = q.pop();\n      ans.push(i);\n      for (const j of graph[i]) {\n        if (--degree[j] === 0) {\n          q.push(j);\n        }\n      }\n    }\n    return ans.length === items.length ? ans : [];\n  };\n  const groupOrder = topoSort(groupGraph, gorupDegree, items);\n  if (groupOrder.length === 0) {\n    return [];\n  }\n  const ans = [];\n  for (const gi of groupOrder) {\n    items = groupItems[gi];\n    const itemOrder = topoSort(itemGraph, itemDegree, items);\n    if (itemOrder.length !== items.length) {\n      return [];\n    }\n    ans.push(...itemOrder);\n  }\n  return ans;\n}",
  "entry": "sortItems"
 },
 {
  "number": 2115,
  "id": "lc-2115",
  "title": "Find All Possible Recipes from Given Supplies",
  "groups": [
   "Topological Sort / DAG"
  ],
  "group": "Topological Sort / DAG",
  "level": "Medium",
  "method": "Topological traversal",
  "description": "You have information about n different recipes. You are given a string array recipes and a 2D string array ingredients. The i^th recipe has the name recipes[i], and you can create it if you have all the needed ingredients from ingredients[i]. A recipe can also be an ingredient for other recipes, i.e., ingredients[i] may contain a string that is in recipes.\nYou are also given a string array supplies containing all the ingredients that you initially have, and you have an infinite supply of all of them.\nReturn a list of all the recipes that you can create. You may return the answer in any order.\nNote that two recipes may contain each other in their ingredients.",
  "constraints": "\nn == recipes.length == ingredients.length\n1 <= n <= 100\n1 <= ingredients[i].length, supplies.length <= 100\n1 <= recipes[i].length, ingredients[i][j].length, supplies[k].length <= 10\nrecipes[i], ingredients[i][j], and supplies[k] consist only of lowercase English letters.\nAll the values of recipes and supplies combined are unique.\nEach ingredients[i] does not contain any duplicate values.",
  "approach": "Track each recipe’s missing ingredients. Whenever a supply becomes available, decrement its dependents and enqueue newly unlocked recipes.",
  "source": "https://leetcode.com/problems/find-all-possible-recipes-from-given-supplies",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/2100-2199/2115.Find%20All%20Possible%20Recipes%20from%20Given%20Supplies/README_EN.md",
  "examples": [
   {
    "input": {
     "recipes": [
      "bread"
     ],
     "ingredients": [
      [
       "yeast",
       "flour"
      ]
     ],
     "supplies": [
      "yeast",
      "flour",
      "corn"
     ]
    },
    "expected": [
     "bread"
    ],
    "origin": "Published example",
    "explanation": "We can create \"bread\" since we have the ingredients \"yeast\" and \"flour\"."
   },
   {
    "input": {
     "recipes": [
      "bread",
      "sandwich"
     ],
     "ingredients": [
      [
       "yeast",
       "flour"
      ],
      [
       "bread",
       "meat"
      ]
     ],
     "supplies": [
      "yeast",
      "flour",
      "meat"
     ]
    },
    "expected": [
     "bread",
     "sandwich"
    ],
    "origin": "Published example",
    "explanation": "We can create \"bread\" since we have the ingredients \"yeast\" and \"flour\".\nWe can create \"sandwich\" since we have the ingredient \"meat\" and can create the ingredient \"bread\"."
   },
   {
    "input": {
     "recipes": [
      "bread",
      "sandwich",
      "burger"
     ],
     "ingredients": [
      [
       "yeast",
       "flour"
      ],
      [
       "bread",
       "meat"
      ],
      [
       "sandwich",
       "meat",
       "bread"
      ]
     ],
     "supplies": [
      "yeast",
      "flour",
      "meat"
     ]
    },
    "expected": [
     "bread",
     "sandwich",
     "burger"
    ],
    "origin": "Published example",
    "explanation": "We can create \"bread\" since we have the ingredients \"yeast\" and \"flour\".\nWe can create \"sandwich\" since we have the ingredient \"meat\" and can create the ingredient \"bread\".\nWe can create \"burger\" since we have the ingredient \"meat\" and can create the ingredients \"bread\" and \"sandwich\"."
   }
  ],
  "cases": [
   {
    "recipes": [
     "bread"
    ],
    "ingredients": [
     [
      "yeast",
      "flour"
     ]
    ],
    "supplies": [
     "yeast",
     "flour",
     "corn"
    ]
   },
   {
    "recipes": [
     "bread",
     "sandwich"
    ],
    "ingredients": [
     [
      "yeast",
      "flour"
     ],
     [
      "bread",
      "meat"
     ]
    ],
    "supplies": [
     "yeast",
     "flour",
     "meat"
    ]
   },
   {
    "recipes": [
     "bread",
     "sandwich",
     "burger"
    ],
    "ingredients": [
     [
      "yeast",
      "flour"
     ],
     [
      "bread",
      "meat"
     ],
     [
      "sandwich",
      "meat",
      "bread"
     ]
    ],
    "supplies": [
     "yeast",
     "flour",
     "meat"
    ]
   }
  ],
  "keys": [
   "recipes",
   "ingredients",
   "supplies"
  ],
  "view": "execution",
  "time": "O(recipes + supplies + ingredients)",
  "space": "O(recipes + ingredients + supplies)",
  "code": "function findAllRecipes(recipes, ingredients, supplies) {\n  const waiting = new Map(),\n    needed = ingredients.map((row) => row.length);\n  const queue = supplies.slice(),\n    result = [];\n  for (let i = 0; i < recipes.length; i++) {\n    for (const part of ingredients[i]) {\n      if (!waiting.has(part)) waiting.set(part, []);\n      waiting.get(part).push(i);\n    }\n  }\n  for (let i = 0; i < queue.length; i++) {\n    for (const recipe of waiting.get(queue[i]) || []) {\n      if (--needed[recipe] === 0) {\n        queue.push(recipes[recipe]);\n        result.push(recipes[recipe]);\n      }\n    }\n  }\n  return result;\n}",
  "entry": "findAllRecipes"
 },
 {
  "number": 547,
  "id": "lc-547",
  "title": "Number of Provinces",
  "groups": [
   "Union Find / DSU"
  ],
  "group": "Union Find / DSU",
  "level": "Medium",
  "method": "Union find",
  "description": "There are n cities. Some of them are connected, while some are not. If city a is connected directly with city b, and city b is connected directly with city c, then city a is connected indirectly with city c.\nA province is a group of directly or indirectly connected cities and no other cities outside of the group.\nYou are given an n x n matrix isConnected where isConnected[i][j] = 1 if the i^th city and the j^th city are directly connected, and isConnected[i][j] = 0 otherwise.\nReturn the total number of provinces.",
  "constraints": "\n1 <= n <= 200\nn == isConnected.length\nn == isConnected[i].length\nisConnected[i][j] is 1 or 0.\nisConnected[i][i] == 1\nisConnected[i][j] == isConnected[j][i]",
  "approach": "Scan the upper triangle of the adjacency matrix. Merge the endpoints of each connection and decrement the component count on successful merges.",
  "source": "https://leetcode.com/problems/number-of-provinces",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0500-0599/0547.Number%20of%20Provinces/README_EN.md",
  "examples": [
   {
    "input": {
     "isConnected": [
      [
       1,
       1,
       0
      ],
      [
       1,
       1,
       0
      ],
      [
       0,
       0,
       1
      ]
     ]
    },
    "expected": 2,
    "origin": "Published example"
   },
   {
    "input": {
     "isConnected": [
      [
       1,
       0,
       0
      ],
      [
       0,
       1,
       0
      ],
      [
       0,
       0,
       1
      ]
     ]
    },
    "expected": 3,
    "origin": "Published example"
   },
   {
    "input": {
     "isConnected": [
      [
       1
      ]
     ]
    },
    "expected": 1,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "isConnected": [
     [
      1,
      1,
      0
     ],
     [
      1,
      1,
      0
     ],
     [
      0,
      0,
      1
     ]
    ]
   },
   {
    "isConnected": [
     [
      1,
      0,
      0
     ],
     [
      0,
      1,
      0
     ],
     [
      0,
      0,
      1
     ]
    ]
   },
   {
    "isConnected": [
     [
      1
     ]
    ]
   }
  ],
  "keys": [
   "isConnected"
  ],
  "view": "execution",
  "time": "O(n² α(n)) amortized with balanced unions",
  "space": "O(n)",
  "code": "function findCircleNum(isConnected) {\n  const n = isConnected.length,\n    parent = Array.from({ length: n }, (_, i) => i);\n  const size = Array(n).fill(1);\n  function root(i) {\n    while (parent[i] !== i) {\n      parent[i] = parent[parent[i]];\n      i = parent[i];\n    }\n    return i;\n  }\n  let provinces = n;\n  for (let i = 0; i < n; i++) {\n    for (let j = i + 1; j < n; j++) {\n      if (!isConnected[i][j]) continue;\n      let a = root(i),\n        b = root(j);\n      if (a !== b) {\n        if (size[a] < size[b]) [a, b] = [b, a];\n        parent[b] = a;\n        size[a] += size[b];\n        provinces--;\n      }\n    }\n  }\n  return provinces;\n}",
  "entry": "findCircleNum"
 },
 {
  "number": 684,
  "id": "lc-684",
  "title": "Redundant Connection",
  "groups": [
   "Union Find / DSU"
  ],
  "group": "Union Find / DSU",
  "level": "Medium",
  "method": "Union-Find",
  "description": "In this problem, a tree is an undirected graph that is connected and has no cycles.\nYou are given a graph that started as a tree with n nodes labeled from 1 to n, with one additional edge added. The added edge has two different vertices chosen from 1 to n, and was not an edge that already existed. The graph is represented as an array edges of length n where edges[i] = [ai, bi] indicates that there is an edge between nodes ai and bi in the graph.\nReturn an edge that can be removed so that the resulting graph is a tree of n nodes. If there are multiple answers, return the answer that occurs last in the input.",
  "constraints": "\nn == edges.length\n3 <= n <= 1000\nedges[i].length == 2\n1 <= ai < bi <= edges.length\nai != bi\nThere are no repeated edges.\nThe given graph is connected.",
  "approach": "According to the problem description, we need to find an edge that can be removed so that the remaining part is a tree with n nodes. We can traverse each edge and determine whether the two nodes of this edge are in the same connected component. If they are in the same connected component, it means this edge is redundant and can be removed, so we directly return this edge. Otherwise, we merge the two nodes connected by this edge into the same connected component.\n\nThe time complexity is O(n log n), and the space complexity is O(n), where n is the number of edges.",
  "source": "https://leetcode.com/problems/redundant-connection",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0600-0699/0684.Redundant%20Connection/README_EN.md",
  "examples": [
   {
    "input": {
     "edges": [
      [
       1,
       2
      ],
      [
       1,
       3
      ],
      [
       2,
       3
      ]
     ]
    },
    "expected": [
     2,
     3
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "edges": [
      [
       1,
       2
      ],
      [
       2,
       3
      ],
      [
       3,
       4
      ],
      [
       1,
       4
      ],
      [
       1,
       5
      ]
     ]
    },
    "expected": [
     1,
     4
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "edges": [
      [
       1,
       2
      ],
      [
       2,
       3
      ],
      [
       1,
       3
      ]
     ]
    },
    "expected": [
     1,
     3
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "edges": [
     [
      1,
      2
     ],
     [
      1,
      3
     ],
     [
      2,
      3
     ]
    ]
   },
   {
    "edges": [
     [
      1,
      2
     ],
     [
      2,
      3
     ],
     [
      3,
      4
     ],
     [
      1,
      4
     ],
     [
      1,
      5
     ]
    ]
   },
   {
    "edges": [
     [
      1,
      2
     ],
     [
      2,
      3
     ],
     [
      1,
      3
     ]
    ]
   }
  ],
  "keys": [
   "edges"
  ],
  "view": "execution",
  "time": "O((V + E) log V) upper bound",
  "space": "O(V)",
  "code": "function findRedundantConnection(edges) {\n  const n = edges.length;\n  const p = Array.from({ length: n }, (_, i) => i);\n  const find = (x) => {\n    if (p[x] !== x) {\n      p[x] = find(p[x]);\n    }\n    return p[x];\n  };\n  for (let i = 0; ; ++i) {\n    const pa = find(edges[i][0] - 1);\n    const pb = find(edges[i][1] - 1);\n    if (pa === pb) {\n      return edges[i];\n    }\n    p[pa] = pb;\n  }\n}",
  "entry": "findRedundantConnection"
 },
 {
  "number": 1319,
  "id": "lc-1319",
  "title": "Number of Operations to Make Network Connected",
  "groups": [
   "Union Find / DSU"
  ],
  "group": "Union Find / DSU",
  "level": "Medium",
  "method": "Union-Find",
  "description": "There are n computers numbered from 0 to n - 1 connected by ethernet cables connections forming a network where connections[i] = [ai, bi] represents a connection between computers ai and bi. Any computer can reach any other computer directly or indirectly through the network.\nYou are given an initial computer network connections. You can extract certain cables between two directly connected computers, and place them between any pair of disconnected computers to make them directly connected.\nReturn the minimum number of times you need to do this in order to make all the computers connected. If it is not possible, return -1.",
  "constraints": "\n1 <= n <= 10^5\n1 <= connections.length <= min(n * (n - 1) / 2, 10^5)\nconnections[i].length == 2\n0 <= ai, bi < n\nai != bi\nThere are no repeated connections.\nNo two computers are connected by more than one cable.",
  "approach": "We can use a union-find data structure to maintain the connectivity between computers. Traverse all connections, and for each connection (a, b), if a and b are already connected, then this connection is redundant, and we increment the count of redundant connections. Otherwise, we connect a and b, and decrement the number of connected components.\n\nFinally, if the number of connected components minus one is greater than the number of redundant connections, it means we cannot connect all computers, so we return -1. Otherwise, we return the number of connected components minus one.\n\nThe time complexity is O(m log n), and the space complexity is O(n), where n and m are the number of computers and the number of connections, respectively.",
  "source": "https://leetcode.com/problems/number-of-operations-to-make-network-connected",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/1300-1399/1319.Number%20of%20Operations%20to%20Make%20Network%20Connected/README_EN.md",
  "examples": [
   {
    "input": {
     "n": 4,
     "connections": [
      [
       0,
       1
      ],
      [
       0,
       2
      ],
      [
       1,
       2
      ]
     ]
    },
    "expected": 1,
    "origin": "Published example",
    "explanation": "Remove cable between computer 1 and 2 and place between computers 1 and 3."
   },
   {
    "input": {
     "n": 6,
     "connections": [
      [
       0,
       1
      ],
      [
       0,
       2
      ],
      [
       0,
       3
      ],
      [
       1,
       2
      ],
      [
       1,
       3
      ]
     ]
    },
    "expected": 2,
    "origin": "Published example"
   },
   {
    "input": {
     "n": 6,
     "connections": [
      [
       0,
       1
      ],
      [
       0,
       2
      ],
      [
       0,
       3
      ],
      [
       1,
       2
      ]
     ]
    },
    "expected": -1,
    "origin": "Published example",
    "explanation": "There are not enough cables."
   }
  ],
  "cases": [
   {
    "n": 4,
    "connections": [
     [
      0,
      1
     ],
     [
      0,
      2
     ],
     [
      1,
      2
     ]
    ]
   },
   {
    "n": 6,
    "connections": [
     [
      0,
      1
     ],
     [
      0,
      2
     ],
     [
      0,
      3
     ],
     [
      1,
      2
     ],
     [
      1,
      3
     ]
    ]
   },
   {
    "n": 6,
    "connections": [
     [
      0,
      1
     ],
     [
      0,
      2
     ],
     [
      0,
      3
     ],
     [
      1,
      2
     ]
    ]
   }
  ],
  "keys": [
   "n",
   "connections"
  ],
  "view": "execution",
  "time": "O((V + E) log V) upper bound",
  "space": "O(V)",
  "code": "function makeConnected(n, connections) {\n  const p = Array.from({ length: n }, (_, i) => i);\n  const find = (x) => {\n    if (p[x] !== x) {\n      p[x] = find(p[x]);\n    }\n    return p[x];\n  };\n  let cnt = 0;\n  for (const [a, b] of connections) {\n    const [pa, pb] = [find(a), find(b)];\n    if (pa === pb) {\n      ++cnt;\n    } else {\n      p[pa] = pb;\n      --n;\n    }\n  }\n  return cnt >= n - 1 ? n - 1 : -1;\n}",
  "entry": "makeConnected"
 },
 {
  "number": 1579,
  "id": "lc-1579",
  "title": "Remove Max Number of Edges to Keep Graph Fully Traversable",
  "groups": [
   "Union Find / DSU"
  ],
  "group": "Union Find / DSU",
  "level": "Hard",
  "method": "Disjoint sets",
  "description": "Alice and Bob have an undirected graph of n nodes and three types of edges:\nType 1: Can be traversed by Alice only.\nType 2: Can be traversed by Bob only.\nType 3: Can be traversed by both Alice and Bob.\nGiven an array edges where edges[i] = [typei, ui, vi] represents a bidirectional edge of type typei between nodes ui and vi, find the maximum number of edges you can remove so that after removing the edges, the graph can still be fully traversed by both Alice and Bob. The graph is fully traversed by Alice and Bob if starting from any node, they can reach all other nodes.\nReturn the maximum number of edges you can remove, or return -1 if Alice and Bob cannot fully traverse the graph.",
  "constraints": "\n1 <= n <= 10^5\n1 <= edges.length <= min(10^5, 3 * n * (n - 1) / 2)\nedges[i].length == 3\n1 <= typei <= 3\n1 <= ui < vi <= n\nAll tuples (typei, ui, vi) are distinct.",
  "approach": "Process shared edges first in two disjoint-set forests. Add private edges only when they join components. Count unused edges if both graphs connect.",
  "source": "https://leetcode.com/problems/remove-max-number-of-edges-to-keep-graph-fully-traversable",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/1500-1599/1579.Remove%20Max%20Number%20of%20Edges%20to%20Keep%20Graph%20Fully%20Traversable/README_EN.md",
  "examples": [
   {
    "input": {
     "n": 4,
     "edges": [
      [
       3,
       1,
       2
      ],
      [
       3,
       2,
       3
      ],
      [
       1,
       1,
       3
      ],
      [
       1,
       2,
       4
      ],
      [
       1,
       1,
       2
      ],
      [
       2,
       3,
       4
      ]
     ]
    },
    "expected": 2,
    "origin": "Published example",
    "explanation": "If we remove the 2 edges [1,1,2] and [1,1,3]. The graph will still be fully traversable by Alice and Bob. Removing any additional edge will not make it so. So the maximum number of edges we can remove is 2."
   },
   {
    "input": {
     "n": 4,
     "edges": [
      [
       3,
       1,
       2
      ],
      [
       3,
       2,
       3
      ],
      [
       1,
       1,
       4
      ],
      [
       2,
       1,
       4
      ]
     ]
    },
    "expected": 0,
    "origin": "Published example",
    "explanation": "Notice that removing any edge will not make the graph fully traversable by Alice and Bob."
   },
   {
    "input": {
     "n": 4,
     "edges": [
      [
       3,
       2,
       3
      ],
      [
       1,
       1,
       2
      ],
      [
       2,
       3,
       4
      ]
     ]
    },
    "expected": -1,
    "origin": "Published example",
    "explanation": "In the current graph, Alice cannot reach node 4 from the other nodes. Likewise, Bob cannot reach 1. Therefore it's impossible to make the graph fully traversable."
   }
  ],
  "cases": [
   {
    "n": 4,
    "edges": [
     [
      3,
      1,
      2
     ],
     [
      3,
      2,
      3
     ],
     [
      1,
      1,
      3
     ],
     [
      1,
      2,
      4
     ],
     [
      1,
      1,
      2
     ],
     [
      2,
      3,
      4
     ]
    ]
   },
   {
    "n": 4,
    "edges": [
     [
      3,
      1,
      2
     ],
     [
      3,
      2,
      3
     ],
     [
      1,
      1,
      4
     ],
     [
      2,
      1,
      4
     ]
    ]
   },
   {
    "n": 4,
    "edges": [
     [
      3,
      2,
      3
     ],
     [
      1,
      1,
      2
     ],
     [
      2,
      3,
      4
     ]
    ]
   }
  ],
  "keys": [
   "n",
   "edges"
  ],
  "view": "execution",
  "time": "O(E log V)",
  "space": "O(V)",
  "code": "function maxNumEdgesToRemove(n, edges) {\n  function forest() {\n    const parent = Array.from({ length: n + 1 }, (_, i) => i);\n    function find(x) {\n      while (x !== parent[x]) {\n        parent[x] = parent[parent[x]];\n        x = parent[x];\n      }\n      return x;\n    }\n    return (a, b) => {\n      a = find(a);\n      b = find(b);\n      if (a === b) return false;\n      parent[a] = b;\n      return true;\n    };\n  }\n  const alice = forest(),\n    bob = forest();\n  let a = 1,\n    b = 1,\n    used = 0;\n  for (const [type, u, v] of edges) {\n    if (type === 3 && alice(u, v)) {\n      bob(u, v);\n      a++;\n      b++;\n      used++;\n    }\n  }\n  for (const [type, u, v] of edges) {\n    if (type === 1 && alice(u, v)) {\n      a++;\n      used++;\n    }\n    if (type === 2 && bob(u, v)) {\n      b++;\n      used++;\n    }\n  }\n  return a === n && b === n ? edges.length - used : -1;\n}",
  "entry": "maxNumEdgesToRemove"
 },
 {
  "number": 990,
  "id": "lc-990",
  "title": "Satisfiability of Equality Equations",
  "groups": [
   "Union Find / DSU"
  ],
  "group": "Union Find / DSU",
  "level": "Medium",
  "method": "Union Find / DSU",
  "description": "You are given an array of strings equations that represent relationships between variables where each string equations[i] is of length 4 and takes one of two different forms: \"xi==yi\" or \"xi!=yi\".Here, xi and yi are lowercase letters (not necessarily different) that represent one-letter variable names.\nReturn true if it is possible to assign integers to variable names so as to satisfy all the given equations, or false otherwise.",
  "constraints": "\n1 <= equations.length <= 500\nequations[i].length == 4\nequations[i][0] is a lowercase letter.\nequations[i][1] is either '=' or '!'.\nequations[i][2] is '='.\nequations[i][3] is a lowercase letter.",
  "approach": "Merge all equality relationships into sets. Check that both sides of every inequality belong to different sets.",
  "source": "https://leetcode.com/problems/satisfiability-of-equality-equations",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0900-0999/0990.Satisfiability%20of%20Equality%20Equations/README_EN.md",
  "examples": [
   {
    "input": {
     "equations": [
      "a==b",
      "b!=a"
     ]
    },
    "expected": false,
    "origin": "Published example",
    "explanation": "If we assign say, a = 1 and b = 1, then the first equation is satisfied, but not the second.\nThere is no way to assign the variables to satisfy both equations."
   },
   {
    "input": {
     "equations": [
      "b==a",
      "a==b"
     ]
    },
    "expected": true,
    "origin": "Published example",
    "explanation": "We could assign a = 1 and b = 1 to satisfy both equations."
   },
   {
    "input": {
     "equations": [
      "a!=a"
     ]
    },
    "expected": false,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "equations": [
     "a==b",
     "b!=a"
    ]
   },
   {
    "equations": [
     "b==a",
     "a==b"
    ]
   },
   {
    "equations": [
     "a!=a"
    ]
   }
  ],
  "keys": [
   "equations"
  ],
  "view": "execution",
  "time": "O(n) for 26 letters",
  "space": "O(1)",
  "code": "class UnionFind {\n  parent;\n  constructor() {\n    this.parent = Array.from({ length: 26 }).map((_, i) => i);\n  }\n  find(index) {\n    if (this.parent[index] === index) {\n      return index;\n    }\n    this.parent[index] = this.find(this.parent[index]);\n    return this.parent[index];\n  }\n  union(index1, index2) {\n    this.parent[this.find(index1)] = this.find(index2);\n  }\n}\nfunction equationsPossible(equations) {\n  const uf = new UnionFind();\n  for (const [a, s, _, b] of equations) {\n    if (s === '=') {\n      const index1 = a.charCodeAt(0) - 'a'.charCodeAt(0);\n      const index2 = b.charCodeAt(0) - 'a'.charCodeAt(0);\n      uf.union(index1, index2);\n    }\n  }\n  for (const [a, s, _, b] of equations) {\n    if (s === '!') {\n      const index1 = a.charCodeAt(0) - 'a'.charCodeAt(0);\n      const index2 = b.charCodeAt(0) - 'a'.charCodeAt(0);\n      if (uf.find(index1) === uf.find(index2)) {\n        return false;\n      }\n    }\n  }\n  return true;\n}",
  "entry": "equationsPossible"
 },
 {
  "number": 1202,
  "id": "lc-1202",
  "title": "Smallest String With Swaps",
  "groups": [
   "Union Find / DSU"
  ],
  "group": "Union Find / DSU",
  "level": "Medium",
  "method": "Union-Find",
  "description": "You are given a string s, and an array of pairs of indices in the string pairs where pairs[i] = [a, b] indicates 2 indices(0-indexed) of the string.\nYou can swap the characters at any pair of indices in the given pairs any number of times.\nReturn the lexicographically smallest string that s can be changed to after using the swaps.",
  "constraints": "\n1 <= s.length <= 10^5\n0 <= pairs.length <= 10^5\n0 <= pairs[i][0], pairs[i][1] < s.length\ns only contains lower case English letters.",
  "approach": "We notice that the index pairs have transitivity, i.e., if a and b can be swapped, and b and c can be swapped, then a and c can also be swapped. Therefore, we can consider using a union-find data structure to maintain the connectivity of these index pairs, and sort the characters belonging to the same connected component in lexicographical order.\n\nFinally, we traverse the string. For the character at the current position, we replace it with the smallest character in the connected component, then remove this character from the connected component, and continue to traverse the string.\n\nThe time complexity is O(n log n + m \\alpha(m)), and the space complexity is O(n), where n and m are the length of the string and the number of index pairs, respectively, and \\alpha is the inverse Ackermann function.",
  "source": "https://leetcode.com/problems/smallest-string-with-swaps",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/1200-1299/1202.Smallest%20String%20With%20Swaps/README_EN.md",
  "examples": [
   {
    "input": {
     "s": "dcab",
     "pairs": [
      [
       0,
       3
      ],
      [
       1,
       2
      ]
     ]
    },
    "expected": "bacd",
    "origin": "Published example",
    "explanation": "Swap s[0] and s[3], s = \"bcad\"\nSwap s[1] and s[2], s = \"bacd\""
   },
   {
    "input": {
     "s": "dcab",
     "pairs": [
      [
       0,
       3
      ],
      [
       1,
       2
      ],
      [
       0,
       2
      ]
     ]
    },
    "expected": "abcd",
    "origin": "Published example",
    "explanation": "Swap s[0] and s[3], s = \"bcad\"\nSwap s[0] and s[2], s = \"acbd\"\nSwap s[1] and s[2], s = \"abcd\""
   },
   {
    "input": {
     "s": "cba",
     "pairs": [
      [
       0,
       1
      ],
      [
       1,
       2
      ]
     ]
    },
    "expected": "abc",
    "origin": "Published example",
    "explanation": "Swap s[0] and s[1], s = \"bca\"\nSwap s[1] and s[2], s = \"bac\"\nSwap s[0] and s[1], s = \"abc\""
   }
  ],
  "cases": [
   {
    "s": "dcab",
    "pairs": [
     [
      0,
      3
     ],
     [
      1,
      2
     ]
    ]
   },
   {
    "s": "dcab",
    "pairs": [
     [
      0,
      3
     ],
     [
      1,
      2
     ],
     [
      0,
      2
     ]
    ]
   },
   {
    "s": "cba",
    "pairs": [
     [
      0,
      1
     ],
     [
      1,
      2
     ]
    ]
   }
  ],
  "keys": [
   "s",
   "pairs"
  ],
  "view": "execution",
  "time": "O((n + pairs) log n)",
  "space": "O(n)",
  "code": "function smallestStringWithSwaps(s, pairs) {\n  const n = s.length;\n  const p = new Array(n).fill(0).map((_, i) => i);\n  const find = (x) => {\n    if (p[x] !== x) {\n      p[x] = find(p[x]);\n    }\n    return p[x];\n  };\n  const d = new Array(n).fill(0).map(() => []);\n  for (const [a, b] of pairs) {\n    p[find(a)] = find(b);\n  }\n  for (let i = 0; i < n; ++i) {\n    d[find(i)].push(s[i]);\n  }\n  for (const e of d) {\n    e.sort((a, b) => b.charCodeAt(0) - a.charCodeAt(0));\n  }\n  const ans = [];\n  for (let i = 0; i < n; ++i) {\n    ans.push(d[find(i)].pop());\n  }\n  return ans.join('');\n}",
  "entry": "smallestStringWithSwaps"
 },
 {
  "number": 743,
  "id": "lc-743",
  "title": "Network Delay Time",
  "groups": [
   "Shortest Path"
  ],
  "group": "Shortest Path",
  "level": "Medium",
  "method": "Dijkstra",
  "description": "You are given a network of n nodes, labeled from 1 to n. You are also given times, a list of travel times as directed edges times[i] = (ui, vi, wi), where ui is the source node, vi is the target node, and wi is the time it takes for a signal to travel from source to target.\nWe will send a signal from a given node k. Return the minimum time it takes for all the n nodes to receive the signal. If it is impossible for all the n nodes to receive the signal, return -1.",
  "constraints": "\n1 <= k <= n <= 100\n1 <= times.length <= 6000\ntimes[i].length == 3\n1 <= ui, vi <= n\nui != vi\n0 <= wi <= 100\nAll the pairs (ui, vi) are unique. (i.e., no multiple edges.)",
  "approach": "Relax outgoing edges in order of arrival time using a min heap. The last finite arrival is the answer if every node is reachable.",
  "source": "https://leetcode.com/problems/network-delay-time",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0700-0799/0743.Network%20Delay%20Time/README_EN.md",
  "examples": [
   {
    "input": {
     "times": [
      [
       2,
       1,
       1
      ],
      [
       2,
       3,
       1
      ],
      [
       3,
       4,
       1
      ]
     ],
     "n": 4,
     "k": 2
    },
    "expected": 2,
    "origin": "Published example"
   },
   {
    "input": {
     "times": [
      [
       1,
       2,
       1
      ]
     ],
     "n": 2,
     "k": 1
    },
    "expected": 1,
    "origin": "Published example"
   },
   {
    "input": {
     "times": [
      [
       1,
       2,
       1
      ]
     ],
     "n": 2,
     "k": 2
    },
    "expected": -1,
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "times": [
     [
      2,
      1,
      1
     ],
     [
      2,
      3,
      1
     ],
     [
      3,
      4,
      1
     ]
    ],
    "n": 4,
    "k": 2
   },
   {
    "times": [
     [
      1,
      2,
      1
     ]
    ],
    "n": 2,
    "k": 1
   },
   {
    "times": [
     [
      1,
      2,
      1
     ]
    ],
    "n": 2,
    "k": 2
   }
  ],
  "keys": [
   "times",
   "n",
   "k"
  ],
  "view": "execution",
  "time": "O((V + E) log E)",
  "space": "O(V + E)",
  "code": "function networkDelayTime(times, n, k) {\n  const graph = Array.from({ length: n + 1 }, () => []);\n  for (const [u, v, w] of times) graph[u].push([v, w]);\n  const distance = Array(n + 1).fill(Infinity);\n  const queue = new PriorityQueue((a, b) => a[0] - b[0]);\n  distance[k] = 0;\n  queue.enqueue([0, k]);\n  while (!queue.isEmpty()) {\n    const [d, u] = queue.dequeue();\n    if (d !== distance[u]) continue;\n    for (const [v, w] of graph[u]) {\n      if (d + w < distance[v]) {\n        distance[v] = d + w;\n        queue.enqueue([distance[v], v]);\n      }\n    }\n  }\n  const latest = Math.max(...distance.slice(1));\n  return latest === Infinity ? -1 : latest;\n}",
  "entry": "networkDelayTime"
 },
 {
  "number": 787,
  "id": "lc-787",
  "title": "Cheapest Flights Within K Stops",
  "groups": [
   "Shortest Path"
  ],
  "group": "Shortest Path",
  "level": "Medium",
  "method": "Bounded Bellman–Ford",
  "description": "There are n cities connected by some number of flights. You are given an array flights where flights[i] = [fromi, toi, pricei] indicates that there is a flight from city fromi to city toi with cost pricei.\nYou are also given three integers src, dst, and k, return the cheapest price from src to dst with at most k stops. If there is no such route, return -1.",
  "constraints": "\n2 <= n <= 100\n0 <= flights.length <= (n * (n - 1) / 2)\nflights[i].length == 3\n0 <= fromi, toi < n\nfromi != toi\n1 <= pricei <= 10^4\nThere will not be any multiple flights between two cities.\n0 <= src, dst, k < n\nsrc != dst",
  "approach": "Relax every flight using costs from the previous pass only. After k+1 passes the costs describe paths using at most k+1 flights.",
  "source": "https://leetcode.com/problems/cheapest-flights-within-k-stops",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0700-0799/0787.Cheapest%20Flights%20Within%20K%20Stops/README_EN.md",
  "examples": [
   {
    "input": {
     "n": 4,
     "flights": [
      [
       0,
       1,
       100
      ],
      [
       1,
       2,
       100
      ],
      [
       2,
       0,
       100
      ],
      [
       1,
       3,
       600
      ],
      [
       2,
       3,
       200
      ]
     ],
     "src": 0,
     "dst": 3,
     "k": 1
    },
    "expected": 700,
    "origin": "Published example",
    "explanation": "The graph is shown above.\nThe optimal path with at most 1 stop from city 0 to 3 is marked in red and has cost 100 + 600 = 700.\nNote that the path through cities [0,1,2,3] is cheaper but is invalid because it uses 2 stops."
   },
   {
    "input": {
     "n": 3,
     "flights": [
      [
       0,
       1,
       100
      ],
      [
       1,
       2,
       100
      ],
      [
       0,
       2,
       500
      ]
     ],
     "src": 0,
     "dst": 2,
     "k": 1
    },
    "expected": 200,
    "origin": "Published example",
    "explanation": "The graph is shown above.\nThe optimal path with at most 1 stop from city 0 to 2 is marked in red and has cost 100 + 100 = 200."
   },
   {
    "input": {
     "n": 3,
     "flights": [
      [
       0,
       1,
       100
      ],
      [
       1,
       2,
       100
      ],
      [
       0,
       2,
       500
      ]
     ],
     "src": 0,
     "dst": 2,
     "k": 0
    },
    "expected": 500,
    "origin": "Published example",
    "explanation": "The graph is shown above.\nThe optimal path with no stops from city 0 to 2 is marked in red and has cost 500."
   }
  ],
  "cases": [
   {
    "n": 4,
    "flights": [
     [
      0,
      1,
      100
     ],
     [
      1,
      2,
      100
     ],
     [
      2,
      0,
      100
     ],
     [
      1,
      3,
      600
     ],
     [
      2,
      3,
      200
     ]
    ],
    "src": 0,
    "dst": 3,
    "k": 1
   },
   {
    "n": 3,
    "flights": [
     [
      0,
      1,
      100
     ],
     [
      1,
      2,
      100
     ],
     [
      0,
      2,
      500
     ]
    ],
    "src": 0,
    "dst": 2,
    "k": 1
   },
   {
    "n": 3,
    "flights": [
     [
      0,
      1,
      100
     ],
     [
      1,
      2,
      100
     ],
     [
      0,
      2,
      500
     ]
    ],
    "src": 0,
    "dst": 2,
    "k": 0
   }
  ],
  "keys": [
   "n",
   "flights",
   "src",
   "dst",
   "k"
  ],
  "view": "execution",
  "time": "O((k + 1)(V + E))",
  "space": "O(V)",
  "code": "function findCheapestPrice(n, flights, src, dst, k) {\n  let cost = Array(n).fill(Infinity);\n  cost[src] = 0;\n  for (let pass = 0; pass <= k; pass++) {\n    const next = cost.slice();\n    for (const [from, to, price] of flights)\n      next[to] = Math.min(next[to], cost[from] + price);\n    cost = next;\n  }\n  return cost[dst] === Infinity ? -1 : cost[dst];\n}",
  "entry": "findCheapestPrice"
 },
 {
  "number": 1514,
  "id": "lc-1514",
  "title": "Path with Maximum Probability",
  "groups": [
   "Shortest Path"
  ],
  "group": "Shortest Path",
  "level": "Medium",
  "method": "Heap-Optimized Dijkstra Algorithm",
  "description": "You are given an undirected weighted graph of n nodes (0-indexed), represented by an edge list where edges[i] = [a, b] is an undirected edge connecting the nodes a and b with a probability of success of traversing that edge succProb[i].\nGiven two nodes start and end, find the path with the maximum probability of success to go from start to end and return its success probability.\nIf there is no path from start to end, return 0. Your answer will be accepted if it differs from the correct answer by at most 1e-5.",
  "constraints": "\n2 <= n <= 10^4\n0 <= start, end < n\nstart != end\n0 <= a, b < n\na != b\n0 <= succProb.length == edges.length <= 2*10^4\n0 <= succProb[i] <= 1\nThere is at most one edge between every two nodes.",
  "approach": "We can use Dijkstra's algorithm to find the shortest path, but here we modify it slightly to find the path with the maximum probability.\n\nWe use a priority queue (max-heap) pq to store the probability from the starting point to each node and the node's identifier. Initially, we set the probability of the starting point to 1 and the probabilities of the other nodes to 0, then add the starting point to pq.\n\nIn each iteration, we take out the node a with the highest probability from pq and its probability w. If the probability of node a is already greater than w, we can skip this node. Otherwise, we traverse all adjacent edges (a, b) of a. If the probability of b is less than the probability of a multiplied by the probability of (a, b), we update the probability of b and add b to pq.\n\nFinally, we obtain the maximum probability from the starting point to the endpoint.\n\nThe time complexity is O(m log m), and the space complexity is O(m), where m is the number of edges.",
  "source": "https://leetcode.com/problems/path-with-maximum-probability",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/1500-1599/1514.Path%20with%20Maximum%20Probability/README_EN.md",
  "examples": [
   {
    "input": {
     "n": 3,
     "edges": [
      [
       0,
       1
      ],
      [
       1,
       2
      ],
      [
       0,
       2
      ]
     ],
     "succProb": [
      0.5,
      0.5,
      0.2
     ],
     "start": 0,
     "end": 2
    },
    "expected": 0.25,
    "origin": "Published example",
    "explanation": "There are two paths from start to end, one having a probability of success = 0.2 and the other has 0.5 * 0.5 = 0.25."
   },
   {
    "input": {
     "n": 3,
     "edges": [
      [
       0,
       1
      ],
      [
       1,
       2
      ],
      [
       0,
       2
      ]
     ],
     "succProb": [
      0.5,
      0.5,
      0.3
     ],
     "start": 0,
     "end": 2
    },
    "expected": 0.3,
    "origin": "Published example"
   },
   {
    "input": {
     "n": 3,
     "edges": [
      [
       0,
       1
      ]
     ],
     "succProb": [
      0.5
     ],
     "start": 0,
     "end": 2
    },
    "expected": 0,
    "origin": "Published example",
    "explanation": "There is no path between 0 and 2."
   }
  ],
  "cases": [
   {
    "n": 3,
    "edges": [
     [
      0,
      1
     ],
     [
      1,
      2
     ],
     [
      0,
      2
     ]
    ],
    "succProb": [
     0.5,
     0.5,
     0.2
    ],
    "start": 0,
    "end": 2
   },
   {
    "n": 3,
    "edges": [
     [
      0,
      1
     ],
     [
      1,
      2
     ],
     [
      0,
      2
     ]
    ],
    "succProb": [
     0.5,
     0.5,
     0.3
    ],
    "start": 0,
    "end": 2
   },
   {
    "n": 3,
    "edges": [
     [
      0,
      1
     ]
    ],
    "succProb": [
     0.5
    ],
    "start": 0,
    "end": 2
   }
  ],
  "keys": [
   "n",
   "edges",
   "succProb",
   "start",
   "end"
  ],
  "view": "execution",
  "time": "O((V + E) log(E + 1))",
  "space": "O(V + E)",
  "code": "function maxProbability(n, edges, succProb, start_node, end_node) {\n  const pq = new PriorityQueue((a, b) => b[0] - a[0]);\n  const g = Array.from({ length: n }, () => []);\n  for (let i = 0; i < edges.length; ++i) {\n    const [a, b] = edges[i];\n    g[a].push([b, succProb[i]]);\n    g[b].push([a, succProb[i]]);\n  }\n  const dist = Array.from({ length: n }, () => 0);\n  dist[start_node] = 1;\n  pq.enqueue([1, start_node]);\n  while (!pq.isEmpty()) {\n    const [w, a] = pq.dequeue();\n    if (dist[a] > w) {\n      continue;\n    }\n    for (const [b, p] of g[a]) {\n      const nw = w * p;\n      if (nw > dist[b]) {\n        dist[b] = nw;\n        pq.enqueue([nw, b]);\n      }\n    }\n  }\n  return dist[end_node];\n}",
  "entry": "maxProbability"
 },
 {
  "number": 1631,
  "id": "lc-1631",
  "title": "Path With Minimum Effort",
  "groups": [
   "Shortest Path"
  ],
  "group": "Shortest Path",
  "level": "Medium",
  "method": "Union-Find",
  "description": "You are a hiker preparing for an upcoming hike. You are given heights, a 2D array of size rows x columns, where heights[row][col] represents the height of cell (row, col). You are situated in the top-left cell, (0, 0), and you hope to travel to the bottom-right cell, (rows-1, columns-1) (i.e., 0-indexed). You can move up, down, left, or right, and you wish to find a route that requires the minimum effort.\nA route's effort is the maximum absolute difference in heights between two consecutive cells of the route.\nReturn the minimum effort required to travel from the top-left cell to the bottom-right cell.",
  "constraints": "\nrows == heights.length\ncolumns == heights[i].length\n1 <= rows, columns <= 100\n1 <= heights[i][j] <= 10^6",
  "approach": "For this problem, we can treat each cell as a node in a graph, and the absolute difference in height between two adjacent cells as the weight of the edge. Therefore, this problem is to solve the connectivity problem from the top-left node to the bottom-right node.\n\nWe first construct a set of edges, then sort them in ascending order of edge weight, and add edges one by one until the top-left node and the bottom-right node are connected. At this point, the weight of the edge is the minimum physical consumption value required by the problem.\n\nThe time complexity is O(mn log(mn)), and the space complexity is O(mn), where m and n are the number of rows and columns in the two-dimensional array, respectively.",
  "source": "https://leetcode.com/problems/path-with-minimum-effort",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/1600-1699/1631.Path%20With%20Minimum%20Effort/README_EN.md",
  "examples": [
   {
    "input": {
     "heights": [
      [
       1,
       2,
       2
      ],
      [
       3,
       8,
       2
      ],
      [
       5,
       3,
       5
      ]
     ]
    },
    "expected": 2,
    "origin": "Published example",
    "explanation": "The route of [1,3,5,3,5] has a maximum absolute difference of 2 in consecutive cells.\nThis is better than the route of [1,2,2,2,5], where the maximum absolute difference is 3."
   },
   {
    "input": {
     "heights": [
      [
       1,
       2,
       3
      ],
      [
       3,
       8,
       4
      ],
      [
       5,
       3,
       5
      ]
     ]
    },
    "expected": 1,
    "origin": "Published example",
    "explanation": "The route of [1,2,3,4,5] has a maximum absolute difference of 1 in consecutive cells, which is better than route [1,3,5,3,5]."
   },
   {
    "input": {
     "heights": [
      [
       1,
       2,
       1,
       1,
       1
      ],
      [
       1,
       2,
       1,
       2,
       1
      ],
      [
       1,
       2,
       1,
       2,
       1
      ],
      [
       1,
       2,
       1,
       2,
       1
      ],
      [
       1,
       1,
       1,
       2,
       1
      ]
     ]
    },
    "expected": 0,
    "origin": "Published example",
    "explanation": "This route does not require any effort."
   }
  ],
  "cases": [
   {
    "heights": [
     [
      1,
      2,
      2
     ],
     [
      3,
      8,
      2
     ],
     [
      5,
      3,
      5
     ]
    ]
   },
   {
    "heights": [
     [
      1,
      2,
      3
     ],
     [
      3,
      8,
      4
     ],
     [
      5,
      3,
      5
     ]
    ]
   },
   {
    "heights": [
     [
      1,
      2,
      1,
      1,
      1
     ],
     [
      1,
      2,
      1,
      2,
      1
     ],
     [
      1,
      2,
      1,
      2,
      1
     ],
     [
      1,
      2,
      1,
      2,
      1
     ],
     [
      1,
      1,
      1,
      2,
      1
     ]
    ]
   }
  ],
  "keys": [
   "heights"
  ],
  "view": "execution",
  "time": "O(cells × log cells)",
  "space": "O(cells)",
  "code": "class UnionFind {\n  p;\n  size;\n  constructor(n) {\n    this.p = Array.from({ length: n }, (_, i) => i);\n    this.size = Array(n).fill(1);\n  }\n  find(x) {\n    if (this.p[x] !== x) {\n      this.p[x] = this.find(this.p[x]);\n    }\n    return this.p[x];\n  }\n  union(a, b) {\n    const pa = this.find(a);\n    const pb = this.find(b);\n    if (pa === pb) {\n      return false;\n    }\n    if (this.size[pa] > this.size[pb]) {\n      this.p[pb] = pa;\n      this.size[pa] += this.size[pb];\n    } else {\n      this.p[pa] = pb;\n      this.size[pb] += this.size[pa];\n    }\n    return true;\n  }\n  connected(a, b) {\n    return this.find(a) === this.find(b);\n  }\n}\nfunction minimumEffortPath(heights) {\n  const m = heights.length;\n  const n = heights[0].length;\n  const uf = new UnionFind(m * n);\n  const edges = [];\n  const dirs = [1, 0, 1];\n  for (let i = 0; i < m; ++i) {\n    for (let j = 0; j < n; ++j) {\n      for (let k = 0; k < 2; ++k) {\n        const x = i + dirs[k];\n        const y = j + dirs[k + 1];\n        if (x >= 0 && x < m && y >= 0 && y < n) {\n          const d = Math.abs(heights[i][j] - heights[x][y]);\n          edges.push([d, i * n + j, x * n + y]);\n        }\n      }\n    }\n  }\n  edges.sort((a, b) => a[0] - b[0]);\n  for (const [h, a, b] of edges) {\n    uf.union(a, b);\n    if (uf.connected(0, m * n - 1)) {\n      return h;\n    }\n  }\n  return 0;\n}",
  "entry": "minimumEffortPath"
 },
 {
  "number": 1334,
  "id": "lc-1334",
  "title": "Find the City With the Smallest Number of Neighbors at a Threshold Distance",
  "groups": [
   "Shortest Path"
  ],
  "group": "Shortest Path",
  "level": "Medium",
  "method": "Shortest Path",
  "description": "There are n cities numbered from 0 to n-1. Given the array edges where edges[i] = [fromi, toi, weighti] represents a bidirectional and weighted edge between cities fromi and toi, and given the integer distanceThreshold.\nReturn the city with the smallest number of cities that are reachable through some path and whose distance is at most distanceThreshold, If there are multiple such cities, return the city with the greatest number.\nNotice that the distance of a path connecting cities i and j is equal to the sum of the edges' weights along that path.",
  "constraints": "\n2 <= n <= 100\n1 <= edges.length <= n * (n - 1) / 2\nedges[i].length == 3\n0 <= fromi < toi < n\n1 <= weighti, distanceThreshold <= 10^4\nAll pairs (fromi, toi) are distinct.",
  "approach": "Compute shortest distances between cities and count each city’s neighbors within the threshold. Prefer the larger index when counts tie.",
  "source": "https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/1300-1399/1334.Find%20the%20City%20With%20the%20Smallest%20Number%20of%20Neighbors%20at%20a%20Threshold%20Distance/README_EN.md",
  "examples": [
   {
    "input": {
     "n": 4,
     "edges": [
      [
       0,
       1,
       3
      ],
      [
       1,
       2,
       1
      ],
      [
       1,
       3,
       4
      ],
      [
       2,
       3,
       1
      ]
     ],
     "distanceThreshold": 4
    },
    "expected": 3,
    "origin": "Published example",
    "explanation": "The figure above describes the graph. \nThe neighboring cities at a distanceThreshold = 4 for each city are:\nCity 0 -> [City 1, City 2] \nCity 1 -> [City 0, City 2, City 3] \nCity 2 -> [City 0, City 1, City 3] \nCity 3 -> [City 1, City 2] \nCities 0 and 3 have 2 neighboring cities at a distanceThreshold = 4, but we have to return city 3 since it has the greatest number."
   },
   {
    "input": {
     "n": 5,
     "edges": [
      [
       0,
       1,
       2
      ],
      [
       0,
       4,
       8
      ],
      [
       1,
       2,
       3
      ],
      [
       1,
       4,
       2
      ],
      [
       2,
       3,
       1
      ],
      [
       3,
       4,
       1
      ]
     ],
     "distanceThreshold": 2
    },
    "expected": 0,
    "origin": "Published example",
    "explanation": "The figure above describes the graph. \nThe neighboring cities at a distanceThreshold = 2 for each city are:\nCity 0 -> [City 1] \nCity 1 -> [City 0, City 4] \nCity 2 -> [City 3, City 4] \nCity 3 -> [City 2, City 4]\nCity 4 -> [City 1, City 2, City 3] \nThe city 0 has 1 neighboring city at a distanceThreshold = 2."
   },
   {
    "input": {
     "n": 2,
     "edges": [
      [
       0,
       1,
       7
      ]
     ],
     "distanceThreshold": 3
    },
    "expected": 1,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "n": 4,
    "edges": [
     [
      0,
      1,
      3
     ],
     [
      1,
      2,
      1
     ],
     [
      1,
      3,
      4
     ],
     [
      2,
      3,
      1
     ]
    ],
    "distanceThreshold": 4
   },
   {
    "n": 5,
    "edges": [
     [
      0,
      1,
      2
     ],
     [
      0,
      4,
      8
     ],
     [
      1,
      2,
      3
     ],
     [
      1,
      4,
      2
     ],
     [
      2,
      3,
      1
     ],
     [
      3,
      4,
      1
     ]
    ],
    "distanceThreshold": 2
   },
   {
    "n": 2,
    "edges": [
     [
      0,
      1,
      7
     ]
    ],
    "distanceThreshold": 3
   }
  ],
  "keys": [
   "n",
   "edges",
   "distanceThreshold"
  ],
  "view": "execution",
  "time": "O(V³)",
  "space": "O(V²)",
  "code": "function findTheCity(n, edges, distanceThreshold) {\n  const g = Array.from({ length: n }, () => Array(n).fill(Infinity));\n  const dist = Array(n).fill(Infinity);\n  const vis = Array(n).fill(false);\n  for (const [f, t, w] of edges) {\n    g[f][t] = g[t][f] = w;\n  }\n  const dijkstra = (u) => {\n    dist.fill(Infinity);\n    vis.fill(false);\n    dist[u] = 0;\n    for (let i = 0; i < n; ++i) {\n      let k = -1;\n      for (let j = 0; j < n; ++j) {\n        if (!vis[j] && (k === -1 || dist[j] < dist[k])) {\n          k = j;\n        }\n      }\n      vis[k] = true;\n      for (let j = 0; j < n; ++j) {\n        dist[j] = Math.min(dist[j], dist[k] + g[k][j]);\n      }\n    }\n    return dist.filter((d) => d <= distanceThreshold).length;\n  };\n  let ans = n;\n  let cnt = Infinity;\n  for (let i = n - 1; i >= 0; --i) {\n    const t = dijkstra(i);\n    if (t < cnt) {\n      cnt = t;\n      ans = i;\n    }\n  }\n  return ans;\n}",
  "entry": "findTheCity"
 },
 {
  "number": 1976,
  "id": "lc-1976",
  "title": "Number of Ways to Arrive at Destination",
  "groups": [
   "Shortest Path"
  ],
  "group": "Shortest Path",
  "level": "Medium",
  "method": "Dijkstra + path counts",
  "description": "You are in a city that consists of n intersections numbered from 0 to n - 1 with bi-directional roads between some intersections. The inputs are generated such that you can reach any intersection from any other intersection and that there is at most one road between any two intersections.\nYou are given an integer n and a 2D integer array roads where roads[i] = [ui, vi, timei] means that there is a road between intersections ui and vi that takes timei minutes to travel. You want to know in how many ways you can travel from intersection 0 to intersection n - 1 in the shortest amount of time.\nReturn the number of ways you can arrive at your destination in the shortest amount of time. Since the answer may be large, return it modulo 10^9 + 7.",
  "constraints": "\n1 <= n <= 200\nn - 1 <= roads.length <= n * (n - 1) / 2\nroads[i].length == 3\n0 <= ui, vi <= n - 1\n1 <= timei <= 10^9\nui != vi\nThere is at most one road connecting any two intersections.\nYou can reach any intersection from any other intersection.",
  "approach": "Take the closest unsettled distance from a min heap. Replace the path count for shorter routes and add counts for equally short routes, modulo 1,000,000,007.",
  "source": "https://leetcode.com/problems/number-of-ways-to-arrive-at-destination",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/1900-1999/1976.Number%20of%20Ways%20to%20Arrive%20at%20Destination/README_EN.md",
  "examples": [
   {
    "input": {
     "n": 7,
     "roads": [
      [
       0,
       6,
       7
      ],
      [
       0,
       1,
       2
      ],
      [
       1,
       2,
       3
      ],
      [
       1,
       3,
       3
      ],
      [
       6,
       3,
       3
      ],
      [
       3,
       5,
       1
      ],
      [
       6,
       5,
       1
      ],
      [
       2,
       5,
       1
      ],
      [
       0,
       4,
       5
      ],
      [
       4,
       6,
       2
      ]
     ]
    },
    "expected": 4,
    "origin": "Published example",
    "explanation": "The shortest amount of time it takes to go from intersection 0 to intersection 6 is 7 minutes.\nThe four ways to get there in 7 minutes are:\n- 0 ➝ 6\n- 0 ➝ 4 ➝ 6\n- 0 ➝ 1 ➝ 2 ➝ 5 ➝ 6\n- 0 ➝ 1 ➝ 3 ➝ 5 ➝ 6"
   },
   {
    "input": {
     "n": 2,
     "roads": [
      [
       1,
       0,
       10
      ]
     ]
    },
    "expected": 1,
    "origin": "Published example",
    "explanation": "There is only one way to go from intersection 0 to intersection 1, and it takes 10 minutes."
   },
   {
    "input": {
     "n": 2,
     "roads": [
      [
       0,
       1,
       5
      ]
     ]
    },
    "expected": 1,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "n": 7,
    "roads": [
     [
      0,
      6,
      7
     ],
     [
      0,
      1,
      2
     ],
     [
      1,
      2,
      3
     ],
     [
      1,
      3,
      3
     ],
     [
      6,
      3,
      3
     ],
     [
      3,
      5,
      1
     ],
     [
      6,
      5,
      1
     ],
     [
      2,
      5,
      1
     ],
     [
      0,
      4,
      5
     ],
     [
      4,
      6,
      2
     ]
    ]
   },
   {
    "n": 2,
    "roads": [
     [
      1,
      0,
      10
     ]
    ]
   },
   {
    "n": 2,
    "roads": [
     [
      0,
      1,
      5
     ]
    ]
   }
  ],
  "keys": [
   "n",
   "roads"
  ],
  "view": "execution",
  "time": "O((V + E) log E)",
  "space": "O(V + E)",
  "code": "function countPaths(n, roads) {\n  const graph = Array.from({ length: n }, () => []);\n  for (const [u, v, w] of roads) {\n    graph[u].push([v, w]);\n    graph[v].push([u, w]);\n  }\n  const distance = Array(n).fill(Infinity),\n    ways = Array(n).fill(0);\n  const queue = new PriorityQueue((a, b) => a[0] - b[0]);\n  queue.enqueue([0, 0]);\n  distance[0] = 0;\n  ways[0] = 1;\n  while (!queue.isEmpty()) {\n    const [d, u] = queue.dequeue();\n    if (d !== distance[u]) continue;\n    for (const [v, w] of graph[u]) {\n      const candidate = d + w;\n      if (candidate < distance[v]) {\n        distance[v] = candidate;\n        ways[v] = ways[u];\n        queue.enqueue([candidate, v]);\n      } else if (candidate === distance[v]) ways[v] = (ways[v] + ways[u]) % 1000000007;\n    }\n  }\n  return ways[n - 1];\n}",
  "entry": "countPaths"
 },
 {
  "number": 1584,
  "id": "lc-1584",
  "title": "Min Cost to Connect All Points",
  "groups": [
   "MST / Graph Greedy"
  ],
  "group": "MST / Graph Greedy",
  "level": "Medium",
  "method": "Prim’s algorithm",
  "description": "You are given an array points representing integer coordinates of some points on a 2D-plane, where points[i] = [xi, yi].\nThe cost of connecting two points [xi, yi] and [xj, yj] is the manhattan distance between them: |xi - xj| + |yi - yj|, where |val| denotes the absolute value of val.\nReturn the minimum cost to make all points connected. All points are connected if there is exactly one simple path between any two points.",
  "constraints": "\n1 <= points.length <= 1000\n-10^6 <= xi, yi <= 10^6\nAll pairs (xi, yi) are distinct.",
  "approach": "Connect points by minimum spanning tree cost, using Manhattan distance as each possible edge weight.",
  "source": "https://leetcode.com/problems/min-cost-to-connect-all-points",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/1500-1599/1584.Min%20Cost%20to%20Connect%20All%20Points/README_EN.md",
  "examples": [
   {
    "input": {
     "points": [
      [
       0,
       0
      ],
      [
       2,
       2
      ],
      [
       3,
       10
      ],
      [
       5,
       2
      ],
      [
       7,
       0
      ]
     ]
    },
    "expected": 20,
    "origin": "Published example",
    "explanation": "We can connect the points as shown above to get the minimum cost of 20.\nNotice that there is a unique path between every pair of points."
   },
   {
    "input": {
     "points": [
      [
       3,
       12
      ],
      [
       -2,
       5
      ],
      [
       -4,
       1
      ]
     ]
    },
    "expected": 18,
    "origin": "Published example"
   },
   {
    "input": {
     "points": [
      [
       0,
       0
      ]
     ]
    },
    "expected": 0,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "points": [
     [
      0,
      0
     ],
     [
      2,
      2
     ],
     [
      3,
      10
     ],
     [
      5,
      2
     ],
     [
      7,
      0
     ]
    ]
   },
   {
    "points": [
     [
      3,
      12
     ],
     [
      -2,
      5
     ],
     [
      -4,
      1
     ]
    ]
   },
   {
    "points": [
     [
      0,
      0
     ]
    ]
   }
  ],
  "keys": [
   "points"
  ],
  "view": "execution",
  "time": "O(n²)",
  "space": "O(n)",
  "code": "function minCostConnectPoints(points) {\n  const distance = points.map(() => Infinity),\n    used = points.map(() => false);\n  distance[0] = 0;\n  let cost = 0;\n  for (let step = 0; step < points.length; step++) {\n    let closest = -1;\n    for (let i = 0; i < points.length; i++)\n      if (!used[i] && (closest === -1 || distance[i] < distance[closest])) closest = i;\n    used[closest] = true;\n    cost += distance[closest];\n    const [x, y] = points[closest];\n    for (let i = 0; i < points.length; i++) {\n      if (!used[i])\n        distance[i] = Math.min(\n          distance[i],\n          Math.abs(x - points[i][0]) + Math.abs(y - points[i][1]),\n        );\n    }\n  }\n  return cost;\n}",
  "entry": "minCostConnectPoints"
 },
 {
  "number": 1135,
  "id": "lc-1135",
  "title": "Connecting Cities With Minimum Cost 🔒",
  "groups": [
   "MST / Graph Greedy"
  ],
  "group": "MST / Graph Greedy",
  "level": "Medium",
  "method": "Kruskal's Algorithm",
  "description": "There are n cities labeled from 1 to n. You are given the integer n and an array connections where connections[i] = [xi, yi, costi] indicates that the cost of connecting city xi and city yi (bidirectional connection) is costi.\nReturn the minimum cost to connect all the n cities such that there is at least one path between each pair of cities. If it is impossible to connect all the n cities, return -1,\nThe cost is the sum of the connections' costs used.",
  "constraints": "\n1 <= n <= 10^4\n1 <= connections.length <= 10^4\nconnections[i].length == 3\n1 <= xi, yi <= n\nxi != yi\n0 <= costi <= 10^5",
  "approach": "Kruskal's algorithm is a greedy algorithm used to compute the minimum spanning tree.\n\nThe basic idea of Kruskal's algorithm is to select the smallest edge from the edge set each time. If the two vertices connected by this edge are not in the same connected component, then add this edge to the minimum spanning tree, otherwise discard this edge.\n\nFor this problem, we can sort the edges in ascending order of connection cost, use a union-find set to maintain connected components, select the smallest edge each time, and if the two vertices connected by this edge are not in the same connected component, then merge these two vertices and accumulate the connection cost. If a situation occurs where the number of connected components is 1, it means that all vertices are connected, and we return the accumulated connection cost, otherwise, we return -1.\n\nThe time complexity is O(m log m), and the space complexity is O(n), where m and n are the number of edges and vertices, respectively.",
  "source": "https://leetcode.com/problems/connecting-cities-with-minimum-cost",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/1100-1199/1135.Connecting%20Cities%20With%20Minimum%20Cost/README_EN.md",
  "examples": [
   {
    "input": {
     "n": 3,
     "connections": [
      [
       1,
       2,
       5
      ],
      [
       1,
       3,
       6
      ],
      [
       2,
       3,
       1
      ]
     ]
    },
    "expected": 6,
    "origin": "Published example",
    "explanation": "Choosing any 2 edges will connect all cities so we choose the minimum 2."
   },
   {
    "input": {
     "n": 4,
     "connections": [
      [
       1,
       2,
       3
      ],
      [
       3,
       4,
       4
      ]
     ]
    },
    "expected": -1,
    "origin": "Published example",
    "explanation": "There is no way to connect all cities even if all edges are used."
   },
   {
    "input": {
     "n": 2,
     "connections": [
      [
       1,
       2,
       3
      ]
     ]
    },
    "expected": 3,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "n": 3,
    "connections": [
     [
      1,
      2,
      5
     ],
     [
      1,
      3,
      6
     ],
     [
      2,
      3,
      1
     ]
    ]
   },
   {
    "n": 4,
    "connections": [
     [
      1,
      2,
      3
     ],
     [
      3,
      4,
      4
     ]
    ]
   },
   {
    "n": 2,
    "connections": [
     [
      1,
      2,
      3
     ]
    ]
   }
  ],
  "keys": [
   "n",
   "connections"
  ],
  "view": "execution",
  "time": "O((V + E) log(V + E))",
  "space": "O(V + E)",
  "code": "function minimumCost(n, connections) {\n  const p = Array.from({ length: n }, (_, i) => i);\n  const find = (x) => {\n    if (p[x] !== x) {\n      p[x] = find(p[x]);\n    }\n    return p[x];\n  };\n  connections.sort((a, b) => a[2] - b[2]);\n  let ans = 0;\n  for (const [x, y, cost] of connections) {\n    if (find(x - 1) === find(y - 1)) {\n      continue;\n    }\n    p[find(x - 1)] = find(y - 1);\n    ans += cost;\n    if (--n === 1) {\n      return ans;\n    }\n  }\n  return -1;\n}",
  "entry": "minimumCost"
 },
 {
  "number": 1168,
  "id": "lc-1168",
  "title": "Optimize Water Distribution in a Village 🔒",
  "groups": [
   "MST / Graph Greedy"
  ],
  "group": "MST / Graph Greedy",
  "level": "Hard",
  "method": "Kruskal's Algorithm (Minimum Spanning Tree)",
  "description": "There are n houses in a village. We want to supply water for all the houses by building wells and laying pipes.\nFor each house i, we can either build a well inside it directly with cost wells[i - 1] (note the -1 due to 0-indexing), or pipe in water from another well to it. The costs to lay pipes between houses are given by the array pipes where each pipes[j] = [house1j, house2j, costj] represents the cost to connect house1j and house2j together using a pipe. Connections are bidirectional, and there could be multiple valid connections between the same two houses with different costs.\nReturn the minimum total cost to supply water to all houses.",
  "constraints": "\n2 <= n <= 10^4\nwells.length == n\n0 <= wells[i] <= 10^5\n1 <= pipes.length <= 10^4\npipes[j].length == 3\n1 <= house1j, house2j <= n\n0 <= costj <= 10^5\nhouse1j != house2j",
  "approach": "We assume that there is a well with the number 0. Then we can consider the connectivity between each house and the well 0 as an edge, and the weight of each edge is the cost of building a well for that house. At the same time, we consider the connectivity between each house as an edge, and the weight of each edge is the cost of laying a pipe. In this way, we can transform this problem into finding the minimum spanning tree of an undirected graph.\n\nWe can use Kruskal's algorithm to find the minimum spanning tree of the undirected graph. First, we add an edge between the well 0 and the house to the pipes array, and then sort the pipes array in ascending order of edge weights. Then, we traverse each edge. If this edge connects different connected components, we choose this edge and merge the corresponding connected components. If the current connected component is exactly 1, then we have found the minimum spanning tree. The answer at this time is the current edge weight, and we return it.\n\nThe time complexity is O((m + n) log (m + n)), and the space complexity is O(m + n), where m and n are the lengths of the pipes array and the wells array, respectively.",
  "source": "https://leetcode.com/problems/optimize-water-distribution-in-a-village",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/1100-1199/1168.Optimize%20Water%20Distribution%20in%20a%20Village/README_EN.md",
  "examples": [
   {
    "input": {
     "n": 3,
     "wells": [
      1,
      2,
      2
     ],
     "pipes": [
      [
       1,
       2,
       1
      ],
      [
       2,
       3,
       1
      ]
     ]
    },
    "expected": 3,
    "origin": "Published example",
    "explanation": "The image shows the costs of connecting houses using pipes.\nThe best strategy is to build a well in the first house with cost 1 and connect the other houses to it with cost 2 so the total cost is 3."
   },
   {
    "input": {
     "n": 2,
     "wells": [
      1,
      1
     ],
     "pipes": [
      [
       1,
       2,
       1
      ],
      [
       1,
       2,
       2
      ]
     ]
    },
    "expected": 2,
    "origin": "Published example",
    "explanation": "We can supply water with cost two using one of the three options:\nOption 1:\n  - Build a well inside house 1 with cost 1.\n  - Build a well inside house 2 with cost 1.\nThe total cost will be 2.\nOption 2:\n  - Build a well inside house 1 with cost 1.\n  - Connect house 2 with house 1 with cost 1.\nThe total cost will be 2.\nOption 3:\n  - Build a well inside house 2 with cost 1.\n  - Connect house 1 with house 2 with cost 1.\nThe total cost will be 2.\nNote that we can connect houses 1 and 2 with cost 1 or with cost 2 but we will always choose the cheapest option."
   },
   {
    "input": {
     "n": 2,
     "wells": [
      3,
      5
     ],
     "pipes": [
      [
       1,
       2,
       1
      ]
     ]
    },
    "expected": 4,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "n": 3,
    "wells": [
     1,
     2,
     2
    ],
    "pipes": [
     [
      1,
      2,
      1
     ],
     [
      2,
      3,
      1
     ]
    ]
   },
   {
    "n": 2,
    "wells": [
     1,
     1
    ],
    "pipes": [
     [
      1,
      2,
      1
     ],
     [
      1,
      2,
      2
     ]
    ]
   },
   {
    "n": 2,
    "wells": [
     3,
     5
    ],
    "pipes": [
     [
      1,
      2,
      1
     ]
    ]
   }
  ],
  "keys": [
   "n",
   "wells",
   "pipes"
  ],
  "view": "execution",
  "time": "O((V + E) log(V + E))",
  "space": "O(V + E)",
  "code": "function minCostToSupplyWater(n, wells, pipes) {\n  for (let i = 0; i < n; ++i) {\n    pipes.push([0, i + 1, wells[i]]);\n  }\n  pipes.sort((a, b) => a[2] - b[2]);\n  const p = Array(n + 1)\n    .fill(0)\n    .map((_, i) => i);\n  const find = (x) => {\n    if (p[x] !== x) {\n      p[x] = find(p[x]);\n    }\n    return p[x];\n  };\n  let ans = 0;\n  for (const [a, b, c] of pipes) {\n    const pa = find(a);\n    const pb = find(b);\n    if (pa === pb) {\n      continue;\n    }\n    p[pa] = pb;\n    ans += c;\n    if (--n === 0) {\n      break;\n    }\n  }\n  return ans;\n}",
  "entry": "minCostToSupplyWater"
 },
 {
  "number": 1489,
  "id": "lc-1489",
  "title": "Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree",
  "groups": [
   "MST / Graph Greedy"
  ],
  "group": "MST / Graph Greedy",
  "level": "Hard",
  "method": "Kruskal + bridges",
  "description": "Given a weighted undirected connected graph with n vertices numbered from 0 to n - 1, and an array edges where edges[i] = [ai, bi, weighti] represents a bidirectional and weighted edge between nodes ai and bi. A minimum spanning tree (MST) is a subset of the graph's edges that connects all vertices without cycles and with the minimum possible total edge weight.\nFind all the critical and pseudo-critical edges in the given graph's minimum spanning tree (MST). An MST edge whose deletion from the graph would cause the MST weight to increase is called a critical edge. On the other hand, a pseudo-critical edge is that which can appear in some MSTs but not all.\nNote that you can return the indices of the edges in any order.",
  "constraints": "\n2 <= n <= 100\n1 <= edges.length <= min(200, n * (n - 1) / 2)\nedges[i].length == 3\n0 <= ai < bi < n\n1 <= weighti <= 1000\nAll pairs (ai, bi) are distinct.",
  "approach": "Process equal-weight edges together after contracting all lighter edges. A bridge in the remaining multigraph must appear in every optimum tree. Other eligible edges can appear in some optimum tree. Join the group before processing heavier weights.",
  "source": "https://leetcode.com/problems/find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/1400-1499/1489.Find%20Critical%20and%20Pseudo-Critical%20Edges%20in%20Minimum%20Spanning%20Tree/README_EN.md",
  "examples": [
   {
    "input": {
     "n": 5,
     "edges": [
      [
       0,
       1,
       1
      ],
      [
       1,
       2,
       1
      ],
      [
       2,
       3,
       2
      ],
      [
       0,
       3,
       2
      ],
      [
       0,
       4,
       3
      ],
      [
       3,
       4,
       3
      ],
      [
       1,
       4,
       6
      ]
     ]
    },
    "expected": [
     [
      0,
      1
     ],
     [
      2,
      3,
      4,
      5
     ]
    ],
    "origin": "Published example",
    "explanation": "The figure above describes the graph.\nThe following figure shows all the possible MSTs:\n\nNotice that the two edges 0 and 1 appear in all MSTs, therefore they are critical edges, so we return them in the first list of the output.\nThe edges 2, 3, 4, and 5 are only part of some MSTs, therefore they are considered pseudo-critical edges. We add them to the second list of the output."
   },
   {
    "input": {
     "n": 4,
     "edges": [
      [
       0,
       1,
       1
      ],
      [
       1,
       2,
       1
      ],
      [
       2,
       3,
       1
      ],
      [
       0,
       3,
       1
      ]
     ]
    },
    "expected": [
     [],
     [
      0,
      1,
      2,
      3
     ]
    ],
    "origin": "Published example",
    "explanation": "We can observe that since all 4 edges have equal weight, choosing any 3 edges from the given 4 will yield an MST. Therefore all 4 edges are pseudo-critical."
   },
   {
    "input": {
     "n": 3,
     "edges": [
      [
       0,
       1,
       1
      ],
      [
       1,
       2,
       1
      ],
      [
       0,
       2,
       1
      ]
     ]
    },
    "expected": [
     [],
     [
      0,
      1,
      2
     ]
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "n": 5,
    "edges": [
     [
      0,
      1,
      1
     ],
     [
      1,
      2,
      1
     ],
     [
      2,
      3,
      2
     ],
     [
      0,
      3,
      2
     ],
     [
      0,
      4,
      3
     ],
     [
      3,
      4,
      3
     ],
     [
      1,
      4,
      6
     ]
    ]
   },
   {
    "n": 4,
    "edges": [
     [
      0,
      1,
      1
     ],
     [
      1,
      2,
      1
     ],
     [
      2,
      3,
      1
     ],
     [
      0,
      3,
      1
     ]
    ]
   },
   {
    "n": 3,
    "edges": [
     [
      0,
      1,
      1
     ],
     [
      1,
      2,
      1
     ],
     [
      0,
      2,
      1
     ]
    ]
   }
  ],
  "keys": [
   "n",
   "edges"
  ],
  "view": "execution",
  "time": "O(E log E + V)",
  "space": "O(V + E)",
  "code": "function findCriticalAndPseudoCriticalEdges(n, edges) {\n  const sorted = edges\n    .map(([u, v, w], id) => ({ u, v, w, id }))\n    .sort((a, b) => a.w - b.w);\n  const parent = Array.from({ length: n }, (_, i) => i),\n    size = Array(n).fill(1);\n  function root(x) {\n    while (x !== parent[x]) {\n      parent[x] = parent[parent[x]];\n      x = parent[x];\n    }\n    return x;\n  }\n  const critical = [],\n    pseudo = [];\n  for (let start = 0; start < sorted.length;) {\n    let end = start;\n    const graph = new Map(),\n      eligible = [];\n    while (end < sorted.length && sorted[end].w === sorted[start].w) {\n      const { u, v, id } = sorted[end++],\n        a = root(u),\n        b = root(v);\n      if (a === b) continue;\n      if (!graph.has(a)) graph.set(a, []);\n      if (!graph.has(b)) graph.set(b, []);\n      graph.get(a).push([b, id]);\n      graph.get(b).push([a, id]);\n      eligible.push(id);\n    }\n    const seen = new Map(),\n      low = new Map(),\n      bridges = new Set();\n    let clock = 0;\n    function visit(u, via) {\n      seen.set(u, ++clock);\n      low.set(u, clock);\n      for (const [v, id] of graph.get(u)) {\n        if (id === via) continue;\n        if (!seen.has(v)) {\n          visit(v, id);\n          low.set(u, Math.min(low.get(u), low.get(v)));\n          if (low.get(v) > seen.get(u)) bridges.add(id);\n        } else low.set(u, Math.min(low.get(u), seen.get(v)));\n      }\n    }\n    for (const u of graph.keys()) if (!seen.has(u)) visit(u, -1);\n    for (const id of eligible) {\n      if (bridges.has(id)) critical.push(id);\n      else pseudo.push(id);\n      let a = root(edges[id][0]),\n        b = root(edges[id][1]);\n      if (a !== b) {\n        if (size[a] < size[b]) [a, b] = [b, a];\n        parent[b] = a;\n        size[a] += size[b];\n      }\n    }\n    start = end;\n  }\n  return [critical, pseudo];\n}",
  "entry": "findCriticalAndPseudoCriticalEdges"
 },
 {
  "number": 778,
  "id": "lc-778",
  "title": "Swim in Rising Water",
  "groups": [
   "MST / Graph Greedy"
  ],
  "group": "MST / Graph Greedy",
  "level": "Hard",
  "method": "Union Find",
  "description": "You are given an n x n integer matrix grid where each value grid[i][j] represents the elevation at that point (i, j).\nIt starts raining, and water gradually rises over time. At time t, the water level is t, meaning any cell with elevation less than equal to t is submerged or reachable.\nYou can swim from a square to another 4-directionally adjacent square if and only if the elevation of both squares individually are at most t. You can swim infinite distances in zero time. Of course, you must stay within the boundaries of the grid during your swim.\nReturn the minimum time until you can reach the bottom right square (n - 1, n - 1) if you start at the top left square (0, 0).",
  "constraints": "\nn == grid.length\nn == grid[i].length\n1 <= n <= 50\n0 <= grid[i][j] < n^2\nEach value grid[i][j] is unique.",
  "approach": "We can map each position (i, j) to an ID id = i × n + j, and use a union-find data structure to maintain connected components.\n\nFirst, we use a one-dimensional array hi to record the position ID corresponding to each height, i.e., hi[h] represents the position ID with height h.\n\nThen we traverse from height 0 to height n^2 - 1. For each height t, we merge position hi[t] with its four adjacent positions that have heights not exceeding t. If after merging, position 0 and position n^2 - 1 are connected, then we have found the minimum time t, and we return t.\n\nThe time complexity is O(n^2 log n), and the space complexity is O(n^2), where n is the side length of the matrix.",
  "source": "https://leetcode.com/problems/swim-in-rising-water",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0700-0799/0778.Swim%20in%20Rising%20Water/README_EN.md",
  "examples": [
   {
    "input": {
     "grid": [
      [
       0,
       2
      ],
      [
       1,
       3
      ]
     ]
    },
    "expected": 3,
    "origin": "Published example",
    "explanation": "At time 0, you are in grid location (0, 0).\nYou cannot go anywhere else because 4-directionally adjacent neighbors have a higher elevation than t = 0.\nYou cannot reach point (1, 1) until time 3.\nWhen the depth of water is 3, we can swim anywhere inside the grid."
   },
   {
    "input": {
     "grid": [
      [
       0,
       1,
       2,
       3,
       4
      ],
      [
       24,
       23,
       22,
       21,
       5
      ],
      [
       12,
       13,
       14,
       15,
       16
      ],
      [
       11,
       17,
       18,
       19,
       20
      ],
      [
       10,
       9,
       8,
       7,
       6
      ]
     ]
    },
    "expected": 16,
    "origin": "Published example",
    "explanation": "The final route is shown.\nWe need to wait until time 16 so that (0, 0) and (4, 4) are connected."
   },
   {
    "input": {
     "grid": [
      [
       0
      ]
     ]
    },
    "expected": 0,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "grid": [
     [
      0,
      2
     ],
     [
      1,
      3
     ]
    ]
   },
   {
    "grid": [
     [
      0,
      1,
      2,
      3,
      4
     ],
     [
      24,
      23,
      22,
      21,
      5
     ],
     [
      12,
      13,
      14,
      15,
      16
     ],
     [
      11,
      17,
      18,
      19,
      20
     ],
     [
      10,
      9,
      8,
      7,
      6
     ]
    ]
   },
   {
    "grid": [
     [
      0
     ]
    ]
   }
  ],
  "keys": [
   "grid"
  ],
  "view": "execution",
  "time": "O(cells × log cells) upper bound",
  "space": "O(cells)",
  "code": "function swimInWater(grid) {\n  const n = grid.length;\n  const m = n * n;\n  const p = Array.from({ length: m }, (_, i) => i);\n  const hi = new Array(m);\n  const find = (x) => (p[x] === x ? x : (p[x] = find(p[x])));\n  for (let i = 0; i < n; ++i) {\n    for (let j = 0; j < n; ++j) {\n      hi[grid[i][j]] = i * n + j;\n    }\n  }\n  const dirs = [-1, 0, 1, 0, -1];\n  for (let t = 0; t < m; ++t) {\n    const id = hi[t];\n    const x = Math.floor(id / n);\n    const y = id % n;\n    for (let k = 0; k < 4; ++k) {\n      const nx = x + dirs[k];\n      const ny = y + dirs[k + 1];\n      if (nx >= 0 && nx < n && ny >= 0 && ny < n && grid[nx][ny] <= t) {\n        p[find(x * n + y)] = find(nx * n + ny);\n      }\n    }\n    if (find(0) === find(m - 1)) {\n      return t;\n    }\n  }\n  return 0;\n}",
  "entry": "swimInWater"
 },
 {
  "number": 1102,
  "id": "lc-1102",
  "title": "Path With Maximum Minimum Value 🔒",
  "groups": [
   "MST / Graph Greedy"
  ],
  "group": "MST / Graph Greedy",
  "level": "Medium",
  "method": "Sorting + Union-Find",
  "description": "Given an m x n integer matrix grid, return the maximum score of a path starting at (0, 0) and ending at (m - 1, n - 1) moving in the 4 cardinal directions.\nThe score of a path is the minimum value in that path.\nFor example, the score of the path 8 → 4 → 5 → 9 is 4.",
  "constraints": "\nm == grid.length\nn == grid[i].length\n1 <= m, n <= 100\n0 <= grid[i][j] <= 10^9",
  "approach": "First, we construct a triplet (v, i, j) for each element in the matrix, where v represents the element value, and i and j represent the row and column of the element in the matrix, respectively. Then we sort these triplets in descending order by element value and store them in a list q.\n\nNext, we take out the triplets from q in order, use the corresponding element value as the score of the path, and mark the position as visited. Then we check the four adjacent positions (up, down, left, and right) of this position. If an adjacent position has been visited, we merge this position with the current position. If we find that the position (0, 0) and the position (m - 1, n - 1) have been merged, we can directly return the score of the current path as the answer.\n\nThe time complexity is O(mn(log (mn) + \\alpha(mn))), where m and n are the number of rows and columns of the matrix, respectively.",
  "source": "https://leetcode.com/problems/path-with-maximum-minimum-value",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/1100-1199/1102.Path%20With%20Maximum%20Minimum%20Value/README_EN.md",
  "examples": [
   {
    "input": {
     "grid": [
      [
       5,
       4,
       5
      ],
      [
       1,
       2,
       6
      ],
      [
       7,
       4,
       6
      ]
     ]
    },
    "expected": 4,
    "origin": "Published example",
    "explanation": "The path with the maximum score is highlighted in yellow."
   },
   {
    "input": {
     "grid": [
      [
       2,
       2,
       1,
       2,
       2,
       2
      ],
      [
       1,
       2,
       2,
       2,
       1,
       2
      ]
     ]
    },
    "expected": 2,
    "origin": "Published example"
   },
   {
    "input": {
     "grid": [
      [
       3,
       4,
       6,
       3,
       4
      ],
      [
       0,
       2,
       1,
       1,
       7
      ],
      [
       8,
       8,
       3,
       2,
       7
      ],
      [
       3,
       2,
       4,
       9,
       8
      ],
      [
       4,
       1,
       2,
       0,
       0
      ],
      [
       4,
       6,
       5,
       4,
       3
      ]
     ]
    },
    "expected": 3,
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "grid": [
     [
      5,
      4,
      5
     ],
     [
      1,
      2,
      6
     ],
     [
      7,
      4,
      6
     ]
    ]
   },
   {
    "grid": [
     [
      2,
      2,
      1,
      2,
      2,
      2
     ],
     [
      1,
      2,
      2,
      2,
      1,
      2
     ]
    ]
   },
   {
    "grid": [
     [
      3,
      4,
      6,
      3,
      4
     ],
     [
      0,
      2,
      1,
      1,
      7
     ],
     [
      8,
      8,
      3,
      2,
      7
     ],
     [
      3,
      2,
      4,
      9,
      8
     ],
     [
      4,
      1,
      2,
      0,
      0
     ],
     [
      4,
      6,
      5,
      4,
      3
     ]
    ]
   }
  ],
  "keys": [
   "grid"
  ],
  "view": "execution",
  "time": "O(cells × log cells)",
  "space": "O(cells)",
  "code": "function maximumMinimumPath(grid) {\n  const m = grid.length;\n  const n = grid[0].length;\n  const p = Array(m * n)\n    .fill(0)\n    .map((_, i) => i);\n  const q = [];\n  for (let i = 0; i < m; ++i) {\n    for (let j = 0; j < n; ++j) {\n      q.push([grid[i][j], i, j]);\n    }\n  }\n  q.sort((a, b) => b[0] - a[0]);\n  const find = (x) => {\n    if (p[x] !== x) {\n      p[x] = find(p[x]);\n    }\n    return p[x];\n  };\n  const dirs = [-1, 0, 1, 0, -1];\n  const vis = Array(m)\n    .fill(0)\n    .map(() => Array(n).fill(false));\n  let ans = 0;\n  for (let k = 0; find(0) !== find(m * n - 1); ++k) {\n    const [t, i, j] = q[k];\n    ans = t;\n    vis[i][j] = true;\n    for (let d = 0; d < 4; ++d) {\n      const [x, y] = [i + dirs[d], j + dirs[d + 1]];\n      if (x >= 0 && x < m && y >= 0 && y < n && vis[x][y]) {\n        p[find(i * n + j)] = find(x * n + y);\n      }\n    }\n  }\n  return ans;\n}",
  "entry": "maximumMinimumPath"
 },
 {
  "number": 208,
  "id": "lc-208",
  "title": "Implement Trie (Prefix Tree)",
  "groups": [
   "Trie"
  ],
  "group": "Trie",
  "level": "Medium",
  "method": "Trie (Prefix Tree)",
  "description": "A trie (pronounced as \"try\") or prefix tree is a tree data structure used to efficiently store and retrieve keys in a dataset of strings. There are various applications of this data structure, such as autocomplete and spellchecker.\nImplement the Trie class:\nTrie() Initializes the trie object.\nvoid insert(String word) Inserts the string word into the trie.\nboolean search(String word) Returns true if the string word is in the trie (i.e., was inserted before), and false otherwise.\nboolean startsWith(String prefix) Returns true if there is a previously inserted string word that has the prefix prefix, and false otherwise.",
  "constraints": "\n1 <= word.length, prefix.length <= 2000\nword and prefix consist only of lowercase English letters.\nAt most 3 * 10^4 calls in total will be made to insert, search, and startsWith.",
  "approach": "Each node in the trie contains two parts:\n\n1. An array of pointers to child nodes `children`. For this problem, the array length is 26, representing the number of lowercase English letters. `children[0]` corresponds to lowercase letter 'a', ..., and `children[25]` corresponds to lowercase letter 'z'.\n2. A boolean field isEnd indicating whether the node is the end of a string.\n\n### 1. Insert a String\n\nWe start from the root of the trie and insert the string. For the child node corresponding to the current character, there are two cases:\n\n- The child node exists. Move along the pointer to the child node and continue processing the next character.\n- The child node does not exist. Create a new child node, record it in the corresponding position of the `children` array, then move along the pointer to the child node and continue searching for the next character.\n\nRepeat the above steps until the last character of the string is processed, then mark the current node as the end of the string.\n\n### 2. Search for a Prefix\n\nWe start from the root of the trie and search for the prefix. For the child node corresponding to the current character, there are two cases:\n\n- The child node exists. Move along the pointer to the child node and continue searching for the next character.\n- The child node does not exist. This means the trie does not contain the prefix, so return a null pointer.\n\nRepeat the above steps until a null pointer is returned or the last character of the prefix is searched.\n\nIf we search to the end of the prefix, it means the trie contains the prefix. Additionally, if the isEnd of the node corresponding to the end of the prefix is true, it means the trie contains the string.\n\nThe time complexity for inserting a string is O(m|Σ|), and the time complexity for searching a prefix is O(m), where m is the length of the string and |Σ| is the size of the character set (26 in this problem). The space complexity is O(qm|Σ|), where q is the number of inserted strings.",
  "source": "https://leetcode.com/problems/implement-trie-prefix-tree",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0200-0299/0208.Implement%20Trie%20%28Prefix%20Tree%29/README_EN.md",
  "examples": [
   {
    "input": {
     "operations": [
      "Trie",
      "insert",
      "search",
      "search",
      "startsWith",
      "insert",
      "search"
     ],
     "arguments": [
      [],
      [
       "apple"
      ],
      [
       "apple"
      ],
      [
       "app"
      ],
      [
       "app"
      ],
      [
       "app"
      ],
      [
       "app"
      ]
     ]
    },
    "expected": [
     null,
     null,
     true,
     false,
     true,
     null,
     true
    ],
    "origin": "Published example",
    "explanation": "Trie trie = new Trie();\ntrie.insert(\"apple\");\ntrie.search(\"apple\");   // return True\ntrie.search(\"app\");     // return False\ntrie.startsWith(\"app\"); // return True\ntrie.insert(\"app\");\ntrie.search(\"app\");     // return True"
   },
   {
    "input": {
     "operations": [
      "Trie",
      "insert",
      "search"
     ],
     "arguments": [
      [],
      [
       "a"
      ],
      [
       "a"
      ]
     ]
    },
    "expected": [
     null,
     null,
     true
    ],
    "origin": "VisualCode practice"
   },
   {
    "input": {
     "operations": [
      "Trie",
      "startsWith"
     ],
     "arguments": [
      [],
      [
       "z"
      ]
     ]
    },
    "expected": [
     null,
     false
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "operations": [
     "Trie",
     "insert",
     "search",
     "search",
     "startsWith",
     "insert",
     "search"
    ],
    "arguments": [
     [],
     [
      "apple"
     ],
     [
      "apple"
     ],
     [
      "app"
     ],
     [
      "app"
     ],
     [
      "app"
     ],
     [
      "app"
     ]
    ]
   },
   {
    "operations": [
     "Trie",
     "insert",
     "search"
    ],
    "arguments": [
     [],
     [
      "a"
     ],
     [
      "a"
     ]
    ]
   },
   {
    "operations": [
     "Trie",
     "startsWith"
    ],
    "arguments": [
     [],
     [
      "z"
     ]
    ]
   }
  ],
  "keys": [
   "operations",
   "arguments"
  ],
  "view": "execution",
  "time": "O(word length) per operation",
  "space": "O(total inserted letters)",
  "code": "class TrieNode {\n  children;\n  isEnd;\n  constructor() {\n    this.children = new Array(26);\n    this.isEnd = false;\n  }\n}\nclass Trie {\n  root;\n  constructor() {\n    this.root = new TrieNode();\n  }\n  insert(word) {\n    let head = this.root;\n    for (let char of word) {\n      let index = char.charCodeAt(0) - 97;\n      if (!head.children[index]) {\n        head.children[index] = new TrieNode();\n      }\n      head = head.children[index];\n    }\n    head.isEnd = true;\n  }\n  search(word) {\n    let head = this.searchPrefix(word);\n    return head != null && head.isEnd;\n  }\n  startsWith(prefix) {\n    return this.searchPrefix(prefix) != null;\n  }\n  searchPrefix(prefix) {\n    let head = this.root;\n    for (let char of prefix) {\n      let index = char.charCodeAt(0) - 97;\n      if (!head.children[index]) return null;\n      head = head.children[index];\n    }\n    return head;\n  }\n}",
  "entry": "Trie"
 },
 {
  "number": 211,
  "id": "lc-211",
  "title": "Design Add and Search Words Data Structure",
  "groups": [
   "Trie"
  ],
  "group": "Trie",
  "level": "Medium",
  "method": "Trie",
  "description": "Design a data structure that supports adding new words and finding if a string matches any previously added string.\nImplement the WordDictionary class:\nWordDictionary() Initializes the object.\nvoid addWord(word) Adds word to the data structure, it can be matched later.\nbool search(word) Returns true if there is any string in the data structure that matches word or false otherwise. word may contain dots '.' where dots can be matched with any letter.",
  "constraints": "\n1 <= word.length <= 25\nword in addWord consists of lowercase English letters.\nword in search consist of '.' or lowercase English letters.\nThere will be at most 2 dots in word for search queries.\nAt most 10^4 calls will be made to addWord and search.",
  "approach": "Follow trie edges for literal letters and branch over all child letters for a dot. A match must end at a complete word.",
  "source": "https://leetcode.com/problems/design-add-and-search-words-data-structure",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0200-0299/0211.Design%20Add%20and%20Search%20Words%20Data%20Structure/README_EN.md",
  "examples": [
   {
    "input": {
     "operations": [
      "WordDictionary",
      "addWord",
      "addWord",
      "addWord",
      "search",
      "search",
      "search",
      "search"
     ],
     "arguments": [
      [],
      [
       "bad"
      ],
      [
       "dad"
      ],
      [
       "mad"
      ],
      [
       "pad"
      ],
      [
       "bad"
      ],
      [
       ".ad"
      ],
      [
       "b.."
      ]
     ]
    },
    "expected": [
     null,
     null,
     null,
     null,
     false,
     true,
     true,
     true
    ],
    "origin": "Published example",
    "explanation": "WordDictionary wordDictionary = new WordDictionary();\nwordDictionary.addWord(\"bad\");\nwordDictionary.addWord(\"dad\");\nwordDictionary.addWord(\"mad\");\nwordDictionary.search(\"pad\"); // return False\nwordDictionary.search(\"bad\"); // return True\nwordDictionary.search(\".ad\"); // return True\nwordDictionary.search(\"b..\"); // return True"
   },
   {
    "input": {
     "operations": [
      "WordDictionary",
      "addWord",
      "search"
     ],
     "arguments": [
      [],
      [
       "at"
      ],
      [
       "a."
      ]
     ]
    },
    "expected": [
     null,
     null,
     true
    ],
    "origin": "VisualCode practice"
   },
   {
    "input": {
     "operations": [
      "WordDictionary",
      "search"
     ],
     "arguments": [
      [],
      [
       "a"
      ]
     ]
    },
    "expected": [
     null,
     false
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "operations": [
     "WordDictionary",
     "addWord",
     "addWord",
     "addWord",
     "search",
     "search",
     "search",
     "search"
    ],
    "arguments": [
     [],
     [
      "bad"
     ],
     [
      "dad"
     ],
     [
      "mad"
     ],
     [
      "pad"
     ],
     [
      "bad"
     ],
     [
      ".ad"
     ],
     [
      "b.."
     ]
    ]
   },
   {
    "operations": [
     "WordDictionary",
     "addWord",
     "search"
    ],
    "arguments": [
     [],
     [
      "at"
     ],
     [
      "a."
     ]
    ]
   },
   {
    "operations": [
     "WordDictionary",
     "search"
    ],
    "arguments": [
     [],
     [
      "a"
     ]
    ]
   }
  ],
  "keys": [
   "operations",
   "arguments"
  ],
  "view": "execution",
  "time": "O(length) add, O(26^dots × length) search",
  "space": "O(total inserted letters)",
  "code": "class WordDictionary {\n  constructor() {\n    this.root = new Map();\n  }\n  addWord(word) {\n    let node = this.root;\n    for (const ch of word) {\n      if (!node.has(ch)) node.set(ch, new Map());\n      node = node.get(ch);\n    }\n    node.set('$', true);\n  }\n  search(word) {\n    function match(node, i) {\n      if (i === word.length) return node.has('$');\n      if (word[i] !== '.') return node.has(word[i]) && match(node.get(word[i]), i + 1);\n      for (const [letter, child] of node) {\n        if (letter !== '$' && match(child, i + 1)) return true;\n      }\n      return false;\n    }\n    return match(this.root, 0);\n  }\n}",
  "entry": "WordDictionary"
 },
 {
  "number": 212,
  "id": "lc-212",
  "title": "Word Search II",
  "groups": [
   "Trie"
  ],
  "group": "Trie",
  "level": "Hard",
  "method": "Trie",
  "description": "Given an m x n board of characters and a list of strings words, return all words on the board.\nEach word must be constructed from letters of sequentially adjacent cells, where adjacent cells are horizontally or vertically neighboring. The same letter cell may not be used more than once in a word.",
  "constraints": "\nm == board.length\nn == board[i].length\n1 <= m, n <= 12\nboard[i][j] is a lowercase English letter.\n1 <= words.length <= 3 * 10^4\n1 <= words[i].length <= 10\nwords[i] consists of lowercase English letters.\nAll the strings of words are unique.",
  "approach": "Combine a trie of candidate words with a grid search. Stop exploring whenever the current path cannot prefix a word.",
  "source": "https://leetcode.com/problems/word-search-ii",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0200-0299/0212.Word%20Search%20II/README_EN.md",
  "examples": [
   {
    "input": {
     "board": [
      [
       "o",
       "a",
       "a",
       "n"
      ],
      [
       "e",
       "t",
       "a",
       "e"
      ],
      [
       "i",
       "h",
       "k",
       "r"
      ],
      [
       "i",
       "f",
       "l",
       "v"
      ]
     ],
     "words": [
      "oath",
      "pea",
      "eat",
      "rain"
     ]
    },
    "expected": [
     "eat",
     "oath"
    ],
    "origin": "Published example"
   },
   {
    "input": {
     "board": [
      [
       "a",
       "b"
      ],
      [
       "c",
       "d"
      ]
     ],
     "words": [
      "abcb"
     ]
    },
    "expected": [],
    "origin": "Published example"
   },
   {
    "input": {
     "board": [
      [
       "a"
      ]
     ],
     "words": [
      "a",
      "b"
     ]
    },
    "expected": [
     "a"
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "board": [
     [
      "o",
      "a",
      "a",
      "n"
     ],
     [
      "e",
      "t",
      "a",
      "e"
     ],
     [
      "i",
      "h",
      "k",
      "r"
     ],
     [
      "i",
      "f",
      "l",
      "v"
     ]
    ],
    "words": [
     "oath",
     "pea",
     "eat",
     "rain"
    ]
   },
   {
    "board": [
     [
      "a",
      "b"
     ],
     [
      "c",
      "d"
     ]
    ],
    "words": [
     "abcb"
    ]
   },
   {
    "board": [
     [
      "a"
     ]
    ],
    "words": [
     "a",
     "b"
    ]
   }
  ],
  "keys": [
   "board",
   "words"
  ],
  "view": "execution",
  "time": "O(dictionary letters + cells × 4^max word length)",
  "space": "O(dictionary letters + max word length)",
  "code": "class Trie {\n  children;\n  ref;\n  constructor() {\n    this.children = new Array(26);\n    this.ref = -1;\n  }\n  insert(w, ref) {\n    let node = this;\n    for (let i = 0; i < w.length; i++) {\n      const c = w.charCodeAt(i) - 97;\n      if (node.children[c] == null) {\n        node.children[c] = new Trie();\n      }\n      node = node.children[c];\n    }\n    node.ref = ref;\n  }\n}\nfunction findWords(board, words) {\n  const tree = new Trie();\n  for (let i = 0; i < words.length; ++i) {\n    tree.insert(words[i], i);\n  }\n  const m = board.length;\n  const n = board[0].length;\n  const ans = [];\n  const dirs = [-1, 0, 1, 0, -1];\n  const dfs = (node, i, j) => {\n    const idx = board[i][j].charCodeAt(0) - 97;\n    if (node.children[idx] == null) {\n      return;\n    }\n    node = node.children[idx];\n    if (node.ref != -1) {\n      ans.push(words[node.ref]);\n      node.ref = -1;\n    }\n    const c = board[i][j];\n    board[i][j] = '#';\n    for (let k = 0; k < 4; ++k) {\n      const x = i + dirs[k];\n      const y = j + dirs[k + 1];\n      if (x >= 0 && x < m && y >= 0 && y < n && board[x][y] != '#') {\n        dfs(node, x, y);\n      }\n    }\n    board[i][j] = c;\n  };\n  for (let i = 0; i < m; ++i) {\n    for (let j = 0; j < n; ++j) {\n      dfs(tree, i, j);\n    }\n  }\n  return ans;\n}",
  "entry": "findWords"
 },
 {
  "number": 648,
  "id": "lc-648",
  "title": "Replace Words",
  "groups": [
   "Trie"
  ],
  "group": "Trie",
  "level": "Medium",
  "method": "Trie",
  "description": "In English, we have a concept called root, which can be followed by some other word to form another longer word - let's call this word derivative. For example, when the root \"help\" is followed by the word \"ful\", we can form a derivative \"helpful\".\nGiven a dictionary consisting of many roots and a sentence consisting of words separated by spaces, replace all the derivatives in the sentence with the root forming it. If a derivative can be replaced by more than one root, replace it with the root that has the shortest length.\nReturn the sentence after the replacement.",
  "constraints": "\n1 <= dictionary.length <= 1000\n1 <= dictionary[i].length <= 100\ndictionary[i] consists of only lower-case letters.\n1 <= sentence.length <= 10^6\nsentence consists of only lower-case letters and spaces.\nThe number of words in sentence is in the range [1, 1000]\nThe length of each word in sentence is in the range [1, 1000]\nEvery two consecutive words in sentence will be separated by exactly one space.\nsentence does not have leading or trailing spaces.",
  "approach": "We can use a trie to store all the roots in the dictionary. Define the trie node class Trie, which contains an array children of length 26 to store child nodes, and a boolean variable is\\_end to mark whether it is a complete root.\n\nFor each root, we insert it into the trie. For each word in the sentence, we search for its shortest root in the trie. If found, we replace the word; otherwise, we keep it unchanged.\n\nThe time complexity is O(n|w| + L), and the space complexity is O(n|w|), where n and |w| are the number of roots in the dictionary and the average length, respectively, and L is the total length of words in the sentence.",
  "source": "https://leetcode.com/problems/replace-words",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0600-0699/0648.Replace%20Words/README_EN.md",
  "examples": [
   {
    "input": {
     "dictionary": [
      "cat",
      "bat",
      "rat"
     ],
     "sentence": "the cattle was rattled by the battery"
    },
    "expected": "the cat was rat by the bat",
    "origin": "Published example"
   },
   {
    "input": {
     "dictionary": [
      "a",
      "b",
      "c"
     ],
     "sentence": "aadsfasf absbs bbab cadsfafs"
    },
    "expected": "a a b c",
    "origin": "Published example"
   },
   {
    "input": {
     "dictionary": [
      "c"
     ],
     "sentence": "cat cow"
    },
    "expected": "c c",
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "dictionary": [
     "cat",
     "bat",
     "rat"
    ],
    "sentence": "the cattle was rattled by the battery"
   },
   {
    "dictionary": [
     "a",
     "b",
     "c"
    ],
    "sentence": "aadsfasf absbs bbab cadsfafs"
   },
   {
    "dictionary": [
     "c"
    ],
    "sentence": "cat cow"
   }
  ],
  "keys": [
   "dictionary",
   "sentence"
  ],
  "view": "execution",
  "time": "O(dictionary letters + sentence length)",
  "space": "O(dictionary letters + sentence length)",
  "code": "class Trie {\n  children;\n  isEnd;\n  constructor() {\n    this.children = new Array(26).fill(null);\n    this.isEnd = false;\n  }\n  insert(w) {\n    let node = this;\n    for (const c of w) {\n      const idx = c.charCodeAt(0) - 97;\n      if (!node.children[idx]) {\n        node.children[idx] = new Trie();\n      }\n      node = node.children[idx];\n    }\n    node.isEnd = true;\n  }\n  search(w) {\n    let node = this;\n    for (let i = 0; i < w.length; i++) {\n      const idx = w.charCodeAt(i) - 97;\n      if (!node.children[idx]) {\n        return w;\n      }\n      node = node.children[idx];\n      if (node.isEnd) {\n        return w.slice(0, i + 1);\n      }\n    }\n    return w;\n  }\n}\nfunction replaceWords(dictionary, sentence) {\n  const trie = new Trie();\n  for (const w of dictionary) {\n    trie.insert(w);\n  }\n  return sentence\n    .split(' ')\n    .map((w) => trie.search(w))\n    .join(' ');\n}",
  "entry": "replaceWords"
 },
 {
  "number": 677,
  "id": "lc-677",
  "title": "Map Sum Pairs",
  "groups": [
   "Trie"
  ],
  "group": "Trie",
  "level": "Medium",
  "method": "Hash Table + Trie",
  "description": "Design a map that allows you to do the following:\nMaps a string key to a given value.\nReturns the sum of the values that have a key with a prefix equal to a given string.\nImplement the MapSum class:\nMapSum() Initializes the MapSum object.\nvoid insert(String key, int val) Inserts the key-val pair into the map. If the key already existed, the original key-value pair will be overridden to the new one.\nint sum(string prefix) Returns the sum of all the pairs' value whose key starts with the prefix.",
  "constraints": "\n1 <= key.length, prefix.length <= 50\nkey and prefix consist of only lowercase English letters.\n1 <= val <= 1000\nAt most 50 calls will be made to insert and sum.",
  "approach": "We use a hash table d to store key-value pairs and a trie t to store the prefix sums of the key-value pairs. Each node in the trie contains two pieces of information:\n\n- val: the total sum of the values of the key-value pairs with this node as the prefix\n- `children`: an array of length 26 that stores the child nodes of this node\n\nWhen inserting a key-value pair (key, val), we first check if the key exists in the hash table. If it does, the val of each node in the trie needs to subtract the original value of the key and then add the new value. If it does not exist, the val of each node in the trie needs to add the new value.\n\nWhen querying the prefix sum, we start from the root node of the trie and traverse the prefix string. If the current node's child nodes do not contain the character, it means the prefix does not exist in the trie, and we return 0. Otherwise, we continue to traverse the next character until we finish traversing the prefix string and return the val of the current node.\n\nIn terms of time complexity, the time complexity of inserting a key-value pair is O(n), where n is the length of the key. The time complexity of querying the prefix sum is O(m), where m is the length of the prefix.\n\nThe space complexity is O(nm × C), where n and m are the number of keys and the maximum length of the keys, respectively; and C is the size of the character set, which is 26 in this problem.",
  "source": "https://leetcode.com/problems/map-sum-pairs",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0600-0699/0677.Map%20Sum%20Pairs/README_EN.md",
  "examples": [
   {
    "input": {
     "operations": [
      "MapSum",
      "insert",
      "sum",
      "insert",
      "sum"
     ],
     "arguments": [
      [],
      [
       "apple",
       3
      ],
      [
       "ap"
      ],
      [
       "app",
       2
      ],
      [
       "ap"
      ]
     ]
    },
    "expected": [
     null,
     null,
     3,
     null,
     5
    ],
    "origin": "Published example",
    "explanation": "MapSum mapSum = new MapSum();\nmapSum.insert(\"apple\", 3);  \nmapSum.sum(\"ap\");           // return 3 (apple = 3)\nmapSum.insert(\"app\", 2);    \nmapSum.sum(\"ap\");           // return 5 (apple + app = 3 + 2 = 5)"
   },
   {
    "input": {
     "operations": [
      "MapSum",
      "insert",
      "insert",
      "sum"
     ],
     "arguments": [
      [],
      [
       "x",
       2
      ],
      [
       "x",
       5
      ],
      [
       "x"
      ]
     ]
    },
    "expected": [
     null,
     null,
     null,
     5
    ],
    "origin": "VisualCode practice"
   },
   {
    "input": {
     "operations": [
      "MapSum",
      "sum"
     ],
     "arguments": [
      [],
      [
       "z"
      ]
     ]
    },
    "expected": [
     null,
     0
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "operations": [
     "MapSum",
     "insert",
     "sum",
     "insert",
     "sum"
    ],
    "arguments": [
     [],
     [
      "apple",
      3
     ],
     [
      "ap"
     ],
     [
      "app",
      2
     ],
     [
      "ap"
     ]
    ]
   },
   {
    "operations": [
     "MapSum",
     "insert",
     "insert",
     "sum"
    ],
    "arguments": [
     [],
     [
      "x",
      2
     ],
     [
      "x",
      5
     ],
     [
      "x"
     ]
    ]
   },
   {
    "operations": [
     "MapSum",
     "sum"
    ],
    "arguments": [
     [],
     [
      "z"
     ]
    ]
   }
  ],
  "keys": [
   "operations",
   "arguments"
  ],
  "view": "execution",
  "time": "O(key length) per operation",
  "space": "O(total distinct key letters)",
  "code": "class Trie {\n  children;\n  val;\n  constructor() {\n    this.children = new Array(26);\n    this.val = 0;\n  }\n  insert(w, x) {\n    let node = this;\n    for (const c of w) {\n      const i = c.charCodeAt(0) - 97;\n      if (!node.children[i]) {\n        node.children[i] = new Trie();\n      }\n      node = node.children[i];\n      node.val += x;\n    }\n  }\n  search(w) {\n    let node = this;\n    for (const c of w) {\n      const i = c.charCodeAt(0) - 97;\n      if (!node.children[i]) {\n        return 0;\n      }\n      node = node.children[i];\n    }\n    return node.val;\n  }\n}\nclass MapSum {\n  d;\n  t;\n  constructor() {\n    this.d = new Map();\n    this.t = new Trie();\n  }\n  insert(key, val) {\n    const x = val - (this.d.get(key) ?? 0);\n    this.d.set(key, val);\n    this.t.insert(key, x);\n  }\n  sum(prefix) {\n    return this.t.search(prefix);\n  }\n}",
  "entry": "MapSum"
 },
 {
  "number": 1268,
  "id": "lc-1268",
  "title": "Search Suggestions System",
  "groups": [
   "Trie"
  ],
  "group": "Trie",
  "level": "Medium",
  "method": "Sorted trie suggestions",
  "description": "You are given an array of strings products and a string searchWord.\nDesign a system that suggests at most three product names from products after each character of searchWord is typed. Suggested products should have common prefix with searchWord. If there are more than three products with a common prefix return the three lexicographically minimums products.\nReturn a list of lists of the suggested products after each character of searchWord is typed.",
  "constraints": "\n1 <= products.length <= 1000\n1 <= products[i].length <= 3000\n1 <= sum(products[i].length) <= 2 * 10^4\nAll the strings of products are unique.\nproducts[i] consists of lowercase English letters.\n1 <= searchWord.length <= 1000\nsearchWord consists of lowercase English letters.",
  "approach": "Insert sorted products into a trie. Store at most three suggestions per prefix, then follow the search word one character at a time.",
  "source": "https://leetcode.com/problems/search-suggestions-system",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/1200-1299/1268.Search%20Suggestions%20System/README_EN.md",
  "examples": [
   {
    "input": {
     "products": [
      "mobile",
      "mouse",
      "moneypot",
      "monitor",
      "mousepad"
     ],
     "searchWord": "mouse"
    },
    "expected": [
     [
      "mobile",
      "moneypot",
      "monitor"
     ],
     [
      "mobile",
      "moneypot",
      "monitor"
     ],
     [
      "mouse",
      "mousepad"
     ],
     [
      "mouse",
      "mousepad"
     ],
     [
      "mouse",
      "mousepad"
     ]
    ],
    "origin": "Published example",
    "explanation": "products sorted lexicographically = [\"mobile\",\"moneypot\",\"monitor\",\"mouse\",\"mousepad\"].\nAfter typing m and mo all products match and we show user [\"mobile\",\"moneypot\",\"monitor\"].\nAfter typing mou, mous and mouse the system suggests [\"mouse\",\"mousepad\"]."
   },
   {
    "input": {
     "products": [
      "havana"
     ],
     "searchWord": "havana"
    },
    "expected": [
     [
      "havana"
     ],
     [
      "havana"
     ],
     [
      "havana"
     ],
     [
      "havana"
     ],
     [
      "havana"
     ],
     [
      "havana"
     ]
    ],
    "origin": "Published example",
    "explanation": "The only word \"havana\" will be always suggested while typing the search word."
   },
   {
    "input": {
     "products": [
      "cat",
      "car"
     ],
     "searchWord": "ca"
    },
    "expected": [
     [
      "car",
      "cat"
     ],
     [
      "car",
      "cat"
     ]
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "products": [
     "mobile",
     "mouse",
     "moneypot",
     "monitor",
     "mousepad"
    ],
    "searchWord": "mouse"
   },
   {
    "products": [
     "havana"
    ],
    "searchWord": "havana"
   },
   {
    "products": [
     "cat",
     "car"
    ],
    "searchWord": "ca"
   }
  ],
  "keys": [
   "products",
   "searchWord"
  ],
  "view": "execution",
  "time": "O(sort + total letters + query length)",
  "space": "O(total letters)",
  "code": "function suggestedProducts(products, searchWord) {\n  const root = { children: new Map(), top: [] };\n  for (const word of [...products].sort()) {\n    let node = root;\n    for (const ch of word) {\n      if (!node.children.has(ch)) node.children.set(ch, { children: new Map(), top: [] });\n      node = node.children.get(ch);\n      if (node.top.length < 3) node.top.push(word);\n    }\n  }\n  const result = [];\n  let node = root;\n  for (const ch of searchWord) {\n    node = node?.children.get(ch);\n    result.push(node?.top || []);\n  }\n  return result;\n}",
  "entry": "suggestedProducts"
 },
 {
  "number": 136,
  "id": "lc-136",
  "title": "Single Number",
  "groups": [
   "Bit Manipulation"
  ],
  "group": "Bit Manipulation",
  "level": "Easy",
  "method": "Bitwise Operation",
  "description": "Given a non-empty array of integers nums, every element appears twice except for one. Find that single one.\nYou must implement a solution with a linear runtime complexity and use only constant extra space.",
  "constraints": "\n1 <= nums.length <= 3 * 10^4\n-3 * 10^4 <= nums[i] <= 3 * 10^4\nEach element in the array appears twice except for one element which appears only once.",
  "approach": "The XOR operation has the following properties:\n\n- Any number XOR 0 is still the original number, i.e., x \\oplus 0 = x;\n- Any number XOR itself is 0, i.e., x \\oplus x = 0;\n\nPerforming XOR operation on all elements in the array will result in the number that only appears once.\n\nThe time complexity is O(n), and the space complexity is O(1), where n is the length of the array.",
  "source": "https://leetcode.com/problems/single-number",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0100-0199/0136.Single%20Number/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      2,
      2,
      1
     ]
    },
    "expected": 1,
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      4,
      1,
      2,
      1,
      2
     ]
    },
    "expected": 4,
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      1
     ]
    },
    "expected": 1,
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "nums": [
     2,
     2,
     1
    ]
   },
   {
    "nums": [
     4,
     1,
     2,
     1,
     2
    ]
   },
   {
    "nums": [
     1
    ]
   }
  ],
  "keys": [
   "nums"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(1)",
  "code": "function singleNumber(nums) {\n  return nums.reduce((r, v) => r ^ v);\n}",
  "entry": "singleNumber"
 },
 {
  "number": 137,
  "id": "lc-137",
  "title": "Single Number II",
  "groups": [
   "Bit Manipulation"
  ],
  "group": "Bit Manipulation",
  "level": "Medium",
  "method": "Bitwise Operation",
  "description": "Given an integer array nums where every element appears three times except for one, which appears exactly once. Find the single element and return it.\nYou must implement a solution with a linear runtime complexity and use only constant extra space.",
  "constraints": "\n1 <= nums.length <= 3 * 10^4\n-2^31 <= nums[i] <= 2^31 - 1\nEach element in nums appears exactly three times except for one element which appears once.",
  "approach": "We can enumerate each binary bit i, and for each binary bit, we calculate the sum of all numbers on that bit. If the sum of the numbers on that bit can be divided by 3, then the number that only appears once on that bit is 0, otherwise it is 1.\n\nThe time complexity is O(n log M), and the space complexity is O(1), where n and M are the length of the array and the range of elements in the array, respectively.\n\nThe C++ implementation adds INT_MIN for the sign bit instead of left-shifting a signed integer into overflow.",
  "source": "https://leetcode.com/problems/single-number-ii",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0100-0199/0137.Single%20Number%20II/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      2,
      2,
      3,
      2
     ]
    },
    "expected": 3,
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      0,
      1,
      0,
      1,
      0,
      1,
      99
     ]
    },
    "expected": 99,
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      -1,
      -1,
      -1,
      5
     ]
    },
    "expected": 5,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "nums": [
     2,
     2,
     3,
     2
    ]
   },
   {
    "nums": [
     0,
     1,
     0,
     1,
     0,
     1,
     99
    ]
   },
   {
    "nums": [
     -1,
     -1,
     -1,
     5
    ]
   }
  ],
  "keys": [
   "nums"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(1)",
  "code": "function singleNumber(nums) {\n  let ans = 0;\n  for (let i = 0; i < 32; i++) {\n    const cnt = nums.reduce((r, num) => r + ((num >> i) & 1), 0);\n    ans |= (cnt % 3) << i;\n  }\n  return ans;\n}",
  "entry": "singleNumber"
 },
 {
  "number": 191,
  "id": "lc-191",
  "title": "Number of 1 Bits",
  "groups": [
   "Bit Manipulation"
  ],
  "group": "Bit Manipulation",
  "level": "Easy",
  "method": "Bit Manipulation",
  "description": "Given a positive integer n, write a function that returns the number of set bits in its binary representation (also known as the Hamming weight).",
  "constraints": "\n1 <= n <= 2^31 - 1\nFollow up: If this function is called many times, how would you optimize it?",
  "approach": "Count set bits by inspecting the binary representation of the input.",
  "source": "https://leetcode.com/problems/number-of-1-bits",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0100-0199/0191.Number%20of%201%20Bits/README_EN.md",
  "examples": [
   {
    "input": {
     "n": 11
    },
    "expected": 3,
    "origin": "Published example"
   },
   {
    "input": {
     "n": 128
    },
    "expected": 1,
    "origin": "Published example"
   },
   {
    "input": {
     "n": 2147483645
    },
    "expected": 30,
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "n": 11
   },
   {
    "n": 128
   },
   {
    "n": 2147483645
   }
  ],
  "keys": [
   "n"
  ],
  "view": "execution",
  "time": "O(32)",
  "space": "O(1)",
  "code": "function hammingWeight(n) {\n  let ans = 0;\n  while (n !== 0) {\n    ans++;\n    n &= n - 1;\n  }\n  return ans;\n}",
  "entry": "hammingWeight"
 },
 {
  "number": 338,
  "id": "lc-338",
  "title": "Counting Bits",
  "groups": [
   "Bit Manipulation"
  ],
  "group": "Bit Manipulation",
  "level": "Easy",
  "method": "Bit Manipulation",
  "description": "Given an integer n, return an array ans of length n + 1 such that for each i (0 <= i <= n), ans[i] is the number of 1's in the binary representation of i.\nDo not solve it with built-in functions (i.e., like __builtin_popcount in C++).",
  "constraints": "\n0 <= n <= 10^5\nFollow up:\nIt is very easy to come up with a solution with a runtime of O(n log n). Can you do it in linear time O(n) and possibly in a single pass?",
  "approach": "Build the bit counts for 0 through n, reusing the count of a smaller value for each new integer.",
  "source": "https://leetcode.com/problems/counting-bits",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0300-0399/0338.Counting%20Bits/README_EN.md",
  "examples": [
   {
    "input": {
     "n": 2
    },
    "expected": [
     0,
     1,
     1
    ],
    "origin": "Published example",
    "explanation": "0 --> 0\n1 --> 1\n2 --> 10"
   },
   {
    "input": {
     "n": 5
    },
    "expected": [
     0,
     1,
     1,
     2,
     1,
     2
    ],
    "origin": "Published example",
    "explanation": "0 --> 0\n1 --> 1\n2 --> 10\n3 --> 11\n4 --> 100\n5 --> 101"
   },
   {
    "input": {
     "n": 0
    },
    "expected": [
     0
    ],
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "n": 2
   },
   {
    "n": 5
   },
   {
    "n": 0
   }
  ],
  "keys": [
   "n"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(n) output",
  "code": "function countBits(n) {\n  const ans = Array(n + 1).fill(0);\n  for (let i = 0; i <= n; ++i) {\n    ans[i] = bitCount(i);\n  }\n  return ans;\n}\nfunction bitCount(n) {\n  let count = 0;\n  while (n) {\n    n &= n - 1;\n    ++count;\n  }\n  return count;\n}",
  "entry": "countBits"
 },
 {
  "number": 268,
  "id": "lc-268",
  "title": "Missing Number",
  "groups": [
   "Bit Manipulation"
  ],
  "group": "Bit Manipulation",
  "level": "Easy",
  "method": "Bitwise Operation",
  "description": "Given an array nums containing n distinct numbers in the range [0, n], return the only number in the range that is missing from the array.",
  "constraints": "\nn == nums.length\n1 <= n <= 10^4\n0 <= nums[i] <= n\nAll the numbers of nums are unique.\nFollow up: Could you implement a solution using only O(1) extra space complexity and O(n) runtime complexity?",
  "approach": "The XOR operation has the following properties:\n\n- Any number XOR 0 is still the original number, i.e., x \\oplus 0 = x;\n- Any number XOR itself is 0, i.e., x \\oplus x = 0;\n\nTherefore, we can traverse the array, perform XOR operation between each element and the numbers [0,..n], and the final result will be the missing number.\n\nThe time complexity is O(n), and the space complexity is O(1), where n is the length of the array.",
  "source": "https://leetcode.com/problems/missing-number",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0200-0299/0268.Missing%20Number/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      3,
      0,
      1
     ]
    },
    "expected": 2,
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      0,
      1
     ]
    },
    "expected": 2,
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      9,
      6,
      4,
      2,
      3,
      5,
      7,
      0,
      1
     ]
    },
    "expected": 8,
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "nums": [
     3,
     0,
     1
    ]
   },
   {
    "nums": [
     0,
     1
    ]
   },
   {
    "nums": [
     9,
     6,
     4,
     2,
     3,
     5,
     7,
     0,
     1
    ]
   }
  ],
  "keys": [
   "nums"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(1)",
  "code": "function missingNumber(nums) {\n  const n = nums.length;\n  let ans = n;\n  for (let i = 0; i < n; ++i) {\n    ans ^= i ^ nums[i];\n  }\n  return ans;\n}",
  "entry": "missingNumber"
 },
 {
  "number": 190,
  "id": "lc-190",
  "title": "Reverse Bits",
  "groups": [
   "Bit Manipulation"
  ],
  "group": "Bit Manipulation",
  "level": "Easy",
  "method": "Bit Manipulation",
  "description": "Reverse bits of a given 32 bits signed integer.",
  "constraints": "\n0 <= n <= 2^31 - 2\nn is even.\nFollow up: If this function is called many times, how would you optimize it?",
  "approach": "We can extract each bit of n from the lowest bit to the highest bit, and then place it at the corresponding position of ans.\n\nFor example, for the i-th bit, we can extract the i-th bit of n and place it at the (31 - i)-th bit of ans by (n \\& 1) \\ll (31 - i), and then right shift n by one bit.\n\nThe time complexity is O(log n), and the space complexity is O(1).",
  "source": "https://leetcode.com/problems/reverse-bits",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0100-0199/0190.Reverse%20Bits/README_EN.md",
  "examples": [
   {
    "input": {
     "n": 43261596
    },
    "expected": 964176192,
    "origin": "Published example"
   },
   {
    "input": {
     "n": 2147483644
    },
    "expected": 1073741822,
    "origin": "Published example"
   },
   {
    "input": {
     "n": 2
    },
    "expected": 1073741824,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "n": 43261596
   },
   {
    "n": 2147483644
   },
   {
    "n": 2
   }
  ],
  "keys": [
   "n"
  ],
  "view": "execution",
  "time": "O(32)",
  "space": "O(1)",
  "code": "function reverseBits(n) {\n  let ans = 0;\n  for (let i = 0; i < 32 && n; ++i) {\n    ans |= (n & 1) << (31 - i);\n    n >>= 1;\n  }\n  return ans >>> 0;\n}",
  "entry": "reverseBits"
 },
 {
  "number": 70,
  "id": "lc-70",
  "title": "Climbing Stairs",
  "groups": [
   "1D Dynamic Programming"
  ],
  "group": "1D Dynamic Programming",
  "level": "Easy",
  "method": "Rolling dynamic programming",
  "description": "You are climbing a staircase. It takes n steps to reach the top.\nEach time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?",
  "constraints": "\n1 <= n <= 45",
  "approach": "Each staircase count is the sum of the preceding two counts. Advance a pair of rolling values until the required step.",
  "source": "https://leetcode.com/problems/climbing-stairs",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0000-0099/0070.Climbing%20Stairs/README_EN.md",
  "examples": [
   {
    "input": {
     "n": 2
    },
    "expected": 2,
    "origin": "Published example",
    "explanation": "There are two ways to climb to the top.\n1. 1 step + 1 step\n2. 2 steps"
   },
   {
    "input": {
     "n": 3
    },
    "expected": 3,
    "origin": "Published example",
    "explanation": "There are three ways to climb to the top.\n1. 1 step + 1 step + 1 step\n2. 1 step + 2 steps\n3. 2 steps + 1 step"
   },
   {
    "input": {
     "n": 1
    },
    "expected": 1,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "n": 2
   },
   {
    "n": 3
   },
   {
    "n": 1
   }
  ],
  "keys": [
   "n"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(1)",
  "code": "function climbStairs(n) {\n  let p = 1;\n  let q = 1;\n  for (let i = 1; i < n; i++) {\n    [p, q] = [q, p + q];\n  }\n  return q;\n}",
  "entry": "climbStairs"
 },
 {
  "number": 198,
  "id": "lc-198",
  "title": "House Robber",
  "groups": [
   "1D Dynamic Programming"
  ],
  "group": "1D Dynamic Programming",
  "level": "Medium",
  "method": "Rolling DP",
  "description": "You are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed, the only constraint stopping you from robbing each of them is that adjacent houses have security systems connected and it will automatically contact the police if two adjacent houses were broken into on the same night.\nGiven an integer array nums representing the amount of money of each house, return the maximum amount of money you can rob tonight without alerting the police.",
  "constraints": "\n1 <= nums.length <= 100\n0 <= nums[i] <= 400",
  "approach": "At each house compare skipping it with robbing it plus the best result two houses earlier. Keep only the previous two results.",
  "source": "https://leetcode.com/problems/house-robber",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0100-0199/0198.House%20Robber/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      1,
      2,
      3,
      1
     ]
    },
    "expected": 4,
    "origin": "Published example",
    "explanation": "Rob house 1 (money = 1) and then rob house 3 (money = 3).\nTotal amount you can rob = 1 + 3 = 4."
   },
   {
    "input": {
     "nums": [
      2,
      7,
      9,
      3,
      1
     ]
    },
    "expected": 12,
    "origin": "Published example",
    "explanation": "Rob house 1 (money = 2), rob house 3 (money = 9) and rob house 5 (money = 1).\nTotal amount you can rob = 2 + 9 + 1 = 12."
   },
   {
    "input": {
     "nums": [
      7
     ]
    },
    "expected": 7,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "nums": [
     1,
     2,
     3,
     1
    ]
   },
   {
    "nums": [
     2,
     7,
     9,
     3,
     1
    ]
   },
   {
    "nums": [
     7
    ]
   }
  ],
  "keys": [
   "nums"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(1)",
  "code": "function rob(nums) {\n  let twoBack = 0,\n    oneBack = 0;\n  for (const value of nums) {\n    const best = Math.max(oneBack, twoBack + value);\n    twoBack = oneBack;\n    oneBack = best;\n  }\n  return oneBack;\n}",
  "entry": "rob"
 },
 {
  "number": 213,
  "id": "lc-213",
  "title": "House Robber II",
  "groups": [
   "1D Dynamic Programming"
  ],
  "group": "1D Dynamic Programming",
  "level": "Medium",
  "method": "Dynamic Programming",
  "description": "You are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed. All houses at this place are arranged in a circle. That means the first house is the neighbor of the last one. Meanwhile, adjacent houses have a security system connected, and it will automatically contact the police if two adjacent houses were broken into on the same night.\nGiven an integer array nums representing the amount of money of each house, return the maximum amount of money you can rob tonight without alerting the police.",
  "constraints": "\n1 <= nums.length <= 100\n0 <= nums[i] <= 1000",
  "approach": "The circular arrangement means that at most one of the first and last houses can be chosen for theft, so this circular arrangement problem can be reduced to two single-row house problems.\n\nThe time complexity is O(n), and the space complexity is O(1), where n is the length of the array.",
  "source": "https://leetcode.com/problems/house-robber-ii",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0200-0299/0213.House%20Robber%20II/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      2,
      3,
      2
     ]
    },
    "expected": 3,
    "origin": "Published example",
    "explanation": "You cannot rob house 1 (money = 2) and then rob house 3 (money = 2), because they are adjacent houses."
   },
   {
    "input": {
     "nums": [
      1,
      2,
      3,
      1
     ]
    },
    "expected": 4,
    "origin": "Published example",
    "explanation": "Rob house 1 (money = 1) and then rob house 3 (money = 3).\nTotal amount you can rob = 1 + 3 = 4."
   },
   {
    "input": {
     "nums": [
      1,
      2,
      3
     ]
    },
    "expected": 3,
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "nums": [
     2,
     3,
     2
    ]
   },
   {
    "nums": [
     1,
     2,
     3,
     1
    ]
   },
   {
    "nums": [
     1,
     2,
     3
    ]
   }
  ],
  "keys": [
   "nums"
  ],
  "view": "execution",
  "time": "O(n)",
  "space": "O(1)",
  "code": "function rob(nums) {\n  const n = nums.length;\n  if (n === 1) {\n    return nums[0];\n  }\n  const robRange = (l, r) => {\n    let [f, g] = [0, 0];\n    for (; l <= r; ++l) {\n      [f, g] = [Math.max(f, g), f + nums[l]];\n    }\n    return Math.max(f, g);\n  };\n  return Math.max(robRange(0, n - 2), robRange(1, n - 1));\n}",
  "entry": "rob"
 },
 {
  "number": 322,
  "id": "lc-322",
  "title": "Coin Change",
  "groups": [
   "1D Dynamic Programming"
  ],
  "group": "1D Dynamic Programming",
  "level": "Medium",
  "method": "Minimum-count DP",
  "description": "You are given an integer array coins representing coins of different denominations and an integer amount representing a total amount of money.\nReturn the fewest number of coins that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return -1.\nYou may assume that you have an infinite number of each kind of coin.",
  "constraints": "\n1 <= coins.length <= 12\n1 <= coins[i] <= 2^31 - 1\n0 <= amount <= 10^4",
  "approach": "For every sum, try each possible final coin and extend the best reachable remainder by one.",
  "source": "https://leetcode.com/problems/coin-change",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0300-0399/0322.Coin%20Change/README_EN.md",
  "examples": [
   {
    "input": {
     "coins": [
      1,
      2,
      5
     ],
     "amount": 11
    },
    "expected": 3,
    "origin": "Published example",
    "explanation": "11 = 5 + 5 + 1"
   },
   {
    "input": {
     "coins": [
      2
     ],
     "amount": 3
    },
    "expected": -1,
    "origin": "Published example"
   },
   {
    "input": {
     "coins": [
      1
     ],
     "amount": 0
    },
    "expected": 0,
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "coins": [
     1,
     2,
     5
    ],
    "amount": 11
   },
   {
    "coins": [
     2
    ],
    "amount": 3
   },
   {
    "coins": [
     1
    ],
    "amount": 0
   }
  ],
  "keys": [
   "coins",
   "amount"
  ],
  "view": "execution",
  "time": "O(amount × coins)",
  "space": "O(amount)",
  "code": "function coinChange(coins, amount) {\n  const count = Array(amount + 1).fill(Infinity);\n  count[0] = 0;\n  for (let sum = 1; sum <= amount; sum++) {\n    for (const coin of coins)\n      if (coin <= sum) count[sum] = Math.min(count[sum], count[sum - coin] + 1);\n  }\n  return count[amount] === Infinity ? -1 : count[amount];\n}",
  "entry": "coinChange"
 },
 {
  "number": 279,
  "id": "lc-279",
  "title": "Perfect Squares",
  "groups": [
   "1D Dynamic Programming"
  ],
  "group": "1D Dynamic Programming",
  "level": "Medium",
  "method": "Dynamic programming",
  "description": "Given an integer n, return the least number of perfect square numbers that sum to n.\nA perfect square is an integer that is the square of an integer; in other words, it is the product of some integer with itself. For example, 1, 4, 9, and 16 are perfect squares while 3 and 11 are not.",
  "constraints": "\n1 <= n <= 10^4",
  "approach": "Compute the minimum square count for smaller sums and use those results to build the answer for n.",
  "source": "https://leetcode.com/problems/perfect-squares",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0200-0299/0279.Perfect%20Squares/README_EN.md",
  "examples": [
   {
    "input": {
     "n": 12
    },
    "expected": 3,
    "origin": "Published example",
    "explanation": "12 = 4 + 4 + 4."
   },
   {
    "input": {
     "n": 13
    },
    "expected": 2,
    "origin": "Published example",
    "explanation": "13 = 4 + 9."
   },
   {
    "input": {
     "n": 1
    },
    "expected": 1,
    "origin": "VisualCode practice"
   }
  ],
  "cases": [
   {
    "n": 12
   },
   {
    "n": 13
   },
   {
    "n": 1
   }
  ],
  "keys": [
   "n"
  ],
  "view": "execution",
  "time": "O(n√n)",
  "space": "O(n)",
  "code": "function numSquares(n) {\n  const best = Array(n + 1).fill(Infinity);\n  best[0] = 0;\n  for (let value = 1; value <= n; value++) {\n    for (let root = 1; root * root <= value; root++) {\n      best[value] = Math.min(best[value], best[value - root * root] + 1);\n    }\n  }\n  return best[n];\n}",
  "entry": "numSquares"
 },
 {
  "number": 300,
  "id": "lc-300",
  "title": "Longest Increasing Subsequence",
  "groups": [
   "1D Dynamic Programming"
  ],
  "group": "1D Dynamic Programming",
  "level": "Medium",
  "method": "Binary-search tails",
  "description": "Given an integer array nums, return the length of the longest strictly increasing subsequence.",
  "constraints": "\n1 <= nums.length <= 2500\n-10^4 <= nums[i] <= 10^4\nFollow up: Can you come up with an algorithm that runs in O(n log(n)) time complexity?",
  "approach": "Track the smallest possible tail at each subsequence length. Binary search finds the first tail that can be replaced.",
  "source": "https://leetcode.com/problems/longest-increasing-subsequence",
  "reference": "https://github.com/doocs/leetcode/blob/d48ee9565dbee85b98dd8289ef4f85d3cd8a5527/solution/0300-0399/0300.Longest%20Increasing%20Subsequence/README_EN.md",
  "examples": [
   {
    "input": {
     "nums": [
      10,
      9,
      2,
      5,
      3,
      7,
      101,
      18
     ]
    },
    "expected": 4,
    "origin": "Published example",
    "explanation": "The longest increasing subsequence is [2,3,7,101], therefore the length is 4."
   },
   {
    "input": {
     "nums": [
      0,
      1,
      0,
      3,
      2,
      3
     ]
    },
    "expected": 4,
    "origin": "Published example"
   },
   {
    "input": {
     "nums": [
      7,
      7,
      7,
      7,
      7,
      7,
      7
     ]
    },
    "expected": 1,
    "origin": "Published example"
   }
  ],
  "cases": [
   {
    "nums": [
     10,
     9,
     2,
     5,
     3,
     7,
     101,
     18
    ]
   },
   {
    "nums": [
     0,
     1,
     0,
     3,
     2,
     3
    ]
   },
   {
    "nums": [
     7,
     7,
     7,
     7,
     7,
     7,
     7
    ]
   }
  ],
  "keys": [
   "nums"
  ],
  "view": "execution",
  "time": "O(n log n)",
  "space": "O(n)",
  "code": "function lengthOfLIS(nums) {\n  const tails = [];\n  for (const value of nums) {\n    let left = 0,\n      right = tails.length;\n    while (left < right) {\n      const mid = (left + right) >> 1;\n      if (tails[mid] < value) left = mid + 1;\n      else right = mid;\n    }\n    tails[left] = value;\n  }\n  return tails.length;\n}",
  "entry": "lengthOfLIS"
 }
];
