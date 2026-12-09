// Instrumented JavaScript adaptations. Sources are linked in each catalog entry.
export const algorithms = {
  3(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function lengthOfLongestSubstring(s) {
  recordStep(2, () => ({
    get s() {
      return s;
    }
  }));
  let ans = 0;
  recordStep(3, () => ({
    get s() {
      return s;
    },
    get ans() {
      return ans;
    }
  }));
  const cnt = new Map();
  recordStep(4, () => ({
    get s() {
      return s;
    },
    get ans() {
      return ans;
    },
    get cnt() {
      return cnt;
    }
  }));
  const n = s.length;
  recordStep(5, () => ({
    get s() {
      return s;
    },
    get ans() {
      return ans;
    },
    get cnt() {
      return cnt;
    },
    get n() {
      return n;
    }
  }));
  for (let l = 0, r = 0; r < n; ++r) {
    recordStep(6, () => ({
      get l() {
        return l;
      },
      get r() {
        return r;
      },
      get s() {
        return s;
      },
      get ans() {
        return ans;
      },
      get cnt() {
        return cnt;
      },
      get n() {
        return n;
      }
    }));
    cnt.set(s[r], (cnt.get(s[r]) || 0) + 1);
    recordStep(7, () => ({
      get l() {
        return l;
      },
      get r() {
        return r;
      },
      get s() {
        return s;
      },
      get ans() {
        return ans;
      },
      get cnt() {
        return cnt;
      },
      get n() {
        return n;
      }
    }));
    while (cnt.get(s[r]) > 1) {
      recordStep(8, () => ({
        get l() {
          return l;
        },
        get r() {
          return r;
        },
        get s() {
          return s;
        },
        get ans() {
          return ans;
        },
        get cnt() {
          return cnt;
        },
        get n() {
          return n;
        }
      }));
      cnt.set(s[l], cnt.get(s[l]) - 1);
      recordStep(9, () => ({
        get l() {
          return l;
        },
        get r() {
          return r;
        },
        get s() {
          return s;
        },
        get ans() {
          return ans;
        },
        get cnt() {
          return cnt;
        },
        get n() {
          return n;
        }
      }));
      ++l;
    }
    recordStep(11, () => ({
      get l() {
        return l;
      },
      get r() {
        return r;
      },
      get s() {
        return s;
      },
      get ans() {
        return ans;
      },
      get cnt() {
        return cnt;
      },
      get n() {
        return n;
      }
    }));
    ans = Math.max(ans, r - l + 1);
  }
  recordStep(13, () => ({
    get s() {
      return s;
    },
    get ans() {
      return ans;
    },
    get cnt() {
      return cnt;
    },
    get n() {
      return n;
    }
  }));
  return ans;
}
return lengthOfLongestSubstring;
},
  76(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function minWindow(s, t) {
  recordStep(2, () => ({
    get s() {
      return s;
    },
    get t() {
      return t;
    }
  }));
  const need = Array(128).fill(0);
  recordStep(3, () => ({
    get s() {
      return s;
    },
    get t() {
      return t;
    },
    get need() {
      return need;
    }
  }));
  const window = Array(128).fill(0);
  recordStep(4, () => ({
    get s() {
      return s;
    },
    get t() {
      return t;
    },
    get need() {
      return need;
    },
    get window() {
      return window;
    }
  }));
  for (let i = 0; i < t.length; i++) {
    recordStep(5, () => ({
      get i() {
        return i;
      },
      get s() {
        return s;
      },
      get t() {
        return t;
      },
      get need() {
        return need;
      },
      get window() {
        return window;
      }
    }));
    need[t.charCodeAt(i)]++;
  }
  recordStep(7, () => ({
    get s() {
      return s;
    },
    get t() {
      return t;
    },
    get need() {
      return need;
    },
    get window() {
      return window;
    }
  }));
  const [m, n] = [s.length, t.length];
  recordStep(8, () => ({
    get s() {
      return s;
    },
    get t() {
      return t;
    },
    get need() {
      return need;
    },
    get window() {
      return window;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    }
  }));
  let [k, mi, cnt] = [-1, m + 1, 0];
  recordStep(9, () => ({
    get s() {
      return s;
    },
    get t() {
      return t;
    },
    get need() {
      return need;
    },
    get window() {
      return window;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get k() {
      return k;
    },
    get mi() {
      return mi;
    },
    get cnt() {
      return cnt;
    }
  }));
  for (let l = 0, r = 0; r < m; r++) {
    recordStep(10, () => ({
      get l() {
        return l;
      },
      get r() {
        return r;
      },
      get s() {
        return s;
      },
      get t() {
        return t;
      },
      get need() {
        return need;
      },
      get window() {
        return window;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get k() {
        return k;
      },
      get mi() {
        return mi;
      },
      get cnt() {
        return cnt;
      }
    }));
    let c = s.charCodeAt(r);
    recordStep(11, () => ({
      get c() {
        return c;
      },
      get l() {
        return l;
      },
      get r() {
        return r;
      },
      get s() {
        return s;
      },
      get t() {
        return t;
      },
      get need() {
        return need;
      },
      get window() {
        return window;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get k() {
        return k;
      },
      get mi() {
        return mi;
      },
      get cnt() {
        return cnt;
      }
    }));
    if (++window[c] <= need[c]) {
      recordStep(12, () => ({
        get c() {
          return c;
        },
        get l() {
          return l;
        },
        get r() {
          return r;
        },
        get s() {
          return s;
        },
        get t() {
          return t;
        },
        get need() {
          return need;
        },
        get window() {
          return window;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get k() {
          return k;
        },
        get mi() {
          return mi;
        },
        get cnt() {
          return cnt;
        }
      }));
      cnt++;
    }
    recordStep(14, () => ({
      get c() {
        return c;
      },
      get l() {
        return l;
      },
      get r() {
        return r;
      },
      get s() {
        return s;
      },
      get t() {
        return t;
      },
      get need() {
        return need;
      },
      get window() {
        return window;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get k() {
        return k;
      },
      get mi() {
        return mi;
      },
      get cnt() {
        return cnt;
      }
    }));
    while (cnt === n) {
      recordStep(15, () => ({
        get c() {
          return c;
        },
        get l() {
          return l;
        },
        get r() {
          return r;
        },
        get s() {
          return s;
        },
        get t() {
          return t;
        },
        get need() {
          return need;
        },
        get window() {
          return window;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get k() {
          return k;
        },
        get mi() {
          return mi;
        },
        get cnt() {
          return cnt;
        }
      }));
      if (r - l + 1 < mi) {
        recordStep(16, () => ({
          get c() {
            return c;
          },
          get l() {
            return l;
          },
          get r() {
            return r;
          },
          get s() {
            return s;
          },
          get t() {
            return t;
          },
          get need() {
            return need;
          },
          get window() {
            return window;
          },
          get m() {
            return m;
          },
          get n() {
            return n;
          },
          get k() {
            return k;
          },
          get mi() {
            return mi;
          },
          get cnt() {
            return cnt;
          }
        }));
        mi = r - l + 1;
        recordStep(17, () => ({
          get c() {
            return c;
          },
          get l() {
            return l;
          },
          get r() {
            return r;
          },
          get s() {
            return s;
          },
          get t() {
            return t;
          },
          get need() {
            return need;
          },
          get window() {
            return window;
          },
          get m() {
            return m;
          },
          get n() {
            return n;
          },
          get k() {
            return k;
          },
          get mi() {
            return mi;
          },
          get cnt() {
            return cnt;
          }
        }));
        k = l;
      }
      recordStep(19, () => ({
        get c() {
          return c;
        },
        get l() {
          return l;
        },
        get r() {
          return r;
        },
        get s() {
          return s;
        },
        get t() {
          return t;
        },
        get need() {
          return need;
        },
        get window() {
          return window;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get k() {
          return k;
        },
        get mi() {
          return mi;
        },
        get cnt() {
          return cnt;
        }
      }));
      c = s.charCodeAt(l);
      recordStep(20, () => ({
        get c() {
          return c;
        },
        get l() {
          return l;
        },
        get r() {
          return r;
        },
        get s() {
          return s;
        },
        get t() {
          return t;
        },
        get need() {
          return need;
        },
        get window() {
          return window;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get k() {
          return k;
        },
        get mi() {
          return mi;
        },
        get cnt() {
          return cnt;
        }
      }));
      if (window[c] <= need[c]) {
        recordStep(21, () => ({
          get c() {
            return c;
          },
          get l() {
            return l;
          },
          get r() {
            return r;
          },
          get s() {
            return s;
          },
          get t() {
            return t;
          },
          get need() {
            return need;
          },
          get window() {
            return window;
          },
          get m() {
            return m;
          },
          get n() {
            return n;
          },
          get k() {
            return k;
          },
          get mi() {
            return mi;
          },
          get cnt() {
            return cnt;
          }
        }));
        cnt--;
      }
      recordStep(23, () => ({
        get c() {
          return c;
        },
        get l() {
          return l;
        },
        get r() {
          return r;
        },
        get s() {
          return s;
        },
        get t() {
          return t;
        },
        get need() {
          return need;
        },
        get window() {
          return window;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get k() {
          return k;
        },
        get mi() {
          return mi;
        },
        get cnt() {
          return cnt;
        }
      }));
      window[c]--;
      recordStep(24, () => ({
        get c() {
          return c;
        },
        get l() {
          return l;
        },
        get r() {
          return r;
        },
        get s() {
          return s;
        },
        get t() {
          return t;
        },
        get need() {
          return need;
        },
        get window() {
          return window;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get k() {
          return k;
        },
        get mi() {
          return mi;
        },
        get cnt() {
          return cnt;
        }
      }));
      l++;
    }
  }
  recordStep(27, () => ({
    get s() {
      return s;
    },
    get t() {
      return t;
    },
    get need() {
      return need;
    },
    get window() {
      return window;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get k() {
      return k;
    },
    get mi() {
      return mi;
    },
    get cnt() {
      return cnt;
    }
  }));
  return k < 0 ? '' : s.substring(k, k + mi);
}
return minWindow;
},
  209(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function minSubArrayLen(target, nums) {
  recordStep(2, () => ({
    get target() {
      return target;
    },
    get nums() {
      return nums;
    }
  }));
  let left = 0,
    total = 0,
    best = Infinity;
  recordStep(5, () => ({
    get target() {
      return target;
    },
    get nums() {
      return nums;
    },
    get left() {
      return left;
    },
    get total() {
      return total;
    },
    get best() {
      return best;
    }
  }));
  for (let right = 0; right < nums.length; right++) {
    recordStep(6, () => ({
      get right() {
        return right;
      },
      get target() {
        return target;
      },
      get nums() {
        return nums;
      },
      get left() {
        return left;
      },
      get total() {
        return total;
      },
      get best() {
        return best;
      }
    }));
    total += nums[right];
    recordStep(7, () => ({
      get right() {
        return right;
      },
      get target() {
        return target;
      },
      get nums() {
        return nums;
      },
      get left() {
        return left;
      },
      get total() {
        return total;
      },
      get best() {
        return best;
      }
    }));
    while (total >= target) {
      recordStep(8, () => ({
        get right() {
          return right;
        },
        get target() {
          return target;
        },
        get nums() {
          return nums;
        },
        get left() {
          return left;
        },
        get total() {
          return total;
        },
        get best() {
          return best;
        }
      }));
      best = Math.min(best, right - left + 1);
      recordStep(9, () => ({
        get right() {
          return right;
        },
        get target() {
          return target;
        },
        get nums() {
          return nums;
        },
        get left() {
          return left;
        },
        get total() {
          return total;
        },
        get best() {
          return best;
        }
      }));
      total -= nums[left++];
    }
  }
  recordStep(12, () => ({
    get target() {
      return target;
    },
    get nums() {
      return nums;
    },
    get left() {
      return left;
    },
    get total() {
      return total;
    },
    get best() {
      return best;
    }
  }));
  return best === Infinity ? 0 : best;
}
return minSubArrayLen;
},
  424(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function characterReplacement(s, k) {
  recordStep(2, () => ({
    get s() {
      return s;
    },
    get k() {
      return k;
    }
  }));
  const idx = c => c.charCodeAt(0) - 65;
  recordStep(3, () => ({
    get s() {
      return s;
    },
    get k() {
      return k;
    },
    get idx() {
      return idx;
    }
  }));
  const cnt = Array(26).fill(0);
  recordStep(4, () => ({
    get s() {
      return s;
    },
    get k() {
      return k;
    },
    get idx() {
      return idx;
    },
    get cnt() {
      return cnt;
    }
  }));
  const n = s.length;
  recordStep(5, () => ({
    get s() {
      return s;
    },
    get k() {
      return k;
    },
    get idx() {
      return idx;
    },
    get cnt() {
      return cnt;
    },
    get n() {
      return n;
    }
  }));
  let [l, mx] = [0, 0];
  recordStep(6, () => ({
    get s() {
      return s;
    },
    get k() {
      return k;
    },
    get idx() {
      return idx;
    },
    get cnt() {
      return cnt;
    },
    get n() {
      return n;
    },
    get l() {
      return l;
    },
    get mx() {
      return mx;
    }
  }));
  for (let r = 0; r < n; ++r) {
    recordStep(7, () => ({
      get r() {
        return r;
      },
      get s() {
        return s;
      },
      get k() {
        return k;
      },
      get idx() {
        return idx;
      },
      get cnt() {
        return cnt;
      },
      get n() {
        return n;
      },
      get l() {
        return l;
      },
      get mx() {
        return mx;
      }
    }));
    mx = Math.max(mx, ++cnt[idx(s[r])]);
    recordStep(8, () => ({
      get r() {
        return r;
      },
      get s() {
        return s;
      },
      get k() {
        return k;
      },
      get idx() {
        return idx;
      },
      get cnt() {
        return cnt;
      },
      get n() {
        return n;
      },
      get l() {
        return l;
      },
      get mx() {
        return mx;
      }
    }));
    if (r - l + 1 - mx > k) {
      recordStep(9, () => ({
        get r() {
          return r;
        },
        get s() {
          return s;
        },
        get k() {
          return k;
        },
        get idx() {
          return idx;
        },
        get cnt() {
          return cnt;
        },
        get n() {
          return n;
        },
        get l() {
          return l;
        },
        get mx() {
          return mx;
        }
      }));
      --cnt[idx(s[l++])];
    }
  }
  recordStep(12, () => ({
    get s() {
      return s;
    },
    get k() {
      return k;
    },
    get idx() {
      return idx;
    },
    get cnt() {
      return cnt;
    },
    get n() {
      return n;
    },
    get l() {
      return l;
    },
    get mx() {
      return mx;
    }
  }));
  return n - l;
}
return characterReplacement;
},
  567(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function checkInclusion(s1, s2) {
  recordStep(2, () => ({
    get s1() {
      return s1;
    },
    get s2() {
      return s2;
    }
  }));
  let need = 0;
  recordStep(3, () => ({
    get s1() {
      return s1;
    },
    get s2() {
      return s2;
    },
    get need() {
      return need;
    }
  }));
  const cnt = Array(26).fill(0);
  recordStep(4, () => ({
    get s1() {
      return s1;
    },
    get s2() {
      return s2;
    },
    get need() {
      return need;
    },
    get cnt() {
      return cnt;
    }
  }));
  const a = 'a'.charCodeAt(0);
  recordStep(5, () => ({
    get s1() {
      return s1;
    },
    get s2() {
      return s2;
    },
    get need() {
      return need;
    },
    get cnt() {
      return cnt;
    },
    get a() {
      return a;
    }
  }));
  for (const c of s1) {
    recordStep(6, () => ({
      get c() {
        return c;
      },
      get s1() {
        return s1;
      },
      get s2() {
        return s2;
      },
      get need() {
        return need;
      },
      get cnt() {
        return cnt;
      },
      get a() {
        return a;
      }
    }));
    if (++cnt[c.charCodeAt(0) - a] === 1) {
      recordStep(7, () => ({
        get c() {
          return c;
        },
        get s1() {
          return s1;
        },
        get s2() {
          return s2;
        },
        get need() {
          return need;
        },
        get cnt() {
          return cnt;
        },
        get a() {
          return a;
        }
      }));
      need++;
    }
  }
  recordStep(10, () => ({
    get s1() {
      return s1;
    },
    get s2() {
      return s2;
    },
    get need() {
      return need;
    },
    get cnt() {
      return cnt;
    },
    get a() {
      return a;
    }
  }));
  const [m, n] = [s1.length, s2.length];
  recordStep(11, () => ({
    get s1() {
      return s1;
    },
    get s2() {
      return s2;
    },
    get need() {
      return need;
    },
    get cnt() {
      return cnt;
    },
    get a() {
      return a;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    }
  }));
  for (let i = 0; i < n; i++) {
    recordStep(12, () => ({
      get i() {
        return i;
      },
      get s1() {
        return s1;
      },
      get s2() {
        return s2;
      },
      get need() {
        return need;
      },
      get cnt() {
        return cnt;
      },
      get a() {
        return a;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      }
    }));
    let c = s2.charCodeAt(i) - a;
    recordStep(13, () => ({
      get c() {
        return c;
      },
      get i() {
        return i;
      },
      get s1() {
        return s1;
      },
      get s2() {
        return s2;
      },
      get need() {
        return need;
      },
      get cnt() {
        return cnt;
      },
      get a() {
        return a;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      }
    }));
    if (--cnt[c] === 0) {
      recordStep(14, () => ({
        get c() {
          return c;
        },
        get i() {
          return i;
        },
        get s1() {
          return s1;
        },
        get s2() {
          return s2;
        },
        get need() {
          return need;
        },
        get cnt() {
          return cnt;
        },
        get a() {
          return a;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        }
      }));
      need--;
    }
    recordStep(16, () => ({
      get c() {
        return c;
      },
      get i() {
        return i;
      },
      get s1() {
        return s1;
      },
      get s2() {
        return s2;
      },
      get need() {
        return need;
      },
      get cnt() {
        return cnt;
      },
      get a() {
        return a;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      }
    }));
    if (i >= m) {
      recordStep(17, () => ({
        get c() {
          return c;
        },
        get i() {
          return i;
        },
        get s1() {
          return s1;
        },
        get s2() {
          return s2;
        },
        get need() {
          return need;
        },
        get cnt() {
          return cnt;
        },
        get a() {
          return a;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        }
      }));
      c = s2.charCodeAt(i - m) - a;
      recordStep(18, () => ({
        get c() {
          return c;
        },
        get i() {
          return i;
        },
        get s1() {
          return s1;
        },
        get s2() {
          return s2;
        },
        get need() {
          return need;
        },
        get cnt() {
          return cnt;
        },
        get a() {
          return a;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        }
      }));
      if (++cnt[c] === 1) {
        recordStep(19, () => ({
          get c() {
            return c;
          },
          get i() {
            return i;
          },
          get s1() {
            return s1;
          },
          get s2() {
            return s2;
          },
          get need() {
            return need;
          },
          get cnt() {
            return cnt;
          },
          get a() {
            return a;
          },
          get m() {
            return m;
          },
          get n() {
            return n;
          }
        }));
        need++;
      }
    }
    recordStep(22, () => ({
      get c() {
        return c;
      },
      get i() {
        return i;
      },
      get s1() {
        return s1;
      },
      get s2() {
        return s2;
      },
      get need() {
        return need;
      },
      get cnt() {
        return cnt;
      },
      get a() {
        return a;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      }
    }));
    if (need === 0) {
      recordStep(23, () => ({
        get c() {
          return c;
        },
        get i() {
          return i;
        },
        get s1() {
          return s1;
        },
        get s2() {
          return s2;
        },
        get need() {
          return need;
        },
        get cnt() {
          return cnt;
        },
        get a() {
          return a;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        }
      }));
      return true;
    }
  }
  recordStep(26, () => ({
    get s1() {
      return s1;
    },
    get s2() {
      return s2;
    },
    get need() {
      return need;
    },
    get cnt() {
      return cnt;
    },
    get a() {
      return a;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    }
  }));
  return false;
}
return checkInclusion;
},
  904(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function totalFruit(fruits) {
  recordStep(2, () => ({
    get fruits() {
      return fruits;
    }
  }));
  const n = fruits.length;
  recordStep(3, () => ({
    get fruits() {
      return fruits;
    },
    get n() {
      return n;
    }
  }));
  const cnt = new Map();
  recordStep(4, () => ({
    get fruits() {
      return fruits;
    },
    get n() {
      return n;
    },
    get cnt() {
      return cnt;
    }
  }));
  let ans = 0;
  recordStep(5, () => ({
    get fruits() {
      return fruits;
    },
    get n() {
      return n;
    },
    get cnt() {
      return cnt;
    },
    get ans() {
      return ans;
    }
  }));
  for (let i = 0, j = 0; i < n; ++i) {
    recordStep(6, () => ({
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get fruits() {
        return fruits;
      },
      get n() {
        return n;
      },
      get cnt() {
        return cnt;
      },
      get ans() {
        return ans;
      }
    }));
    cnt.set(fruits[i], (cnt.get(fruits[i]) || 0) + 1);
    recordStep(7, () => ({
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get fruits() {
        return fruits;
      },
      get n() {
        return n;
      },
      get cnt() {
        return cnt;
      },
      get ans() {
        return ans;
      }
    }));
    for (; cnt.size > 2; ++j) {
      recordStep(8, () => ({
        get i() {
          return i;
        },
        get j() {
          return j;
        },
        get fruits() {
          return fruits;
        },
        get n() {
          return n;
        },
        get cnt() {
          return cnt;
        },
        get ans() {
          return ans;
        }
      }));
      cnt.set(fruits[j], cnt.get(fruits[j]) - 1);
      recordStep(9, () => ({
        get i() {
          return i;
        },
        get j() {
          return j;
        },
        get fruits() {
          return fruits;
        },
        get n() {
          return n;
        },
        get cnt() {
          return cnt;
        },
        get ans() {
          return ans;
        }
      }));
      if (!cnt.get(fruits[j])) {
        recordStep(10, () => ({
          get i() {
            return i;
          },
          get j() {
            return j;
          },
          get fruits() {
            return fruits;
          },
          get n() {
            return n;
          },
          get cnt() {
            return cnt;
          },
          get ans() {
            return ans;
          }
        }));
        cnt.delete(fruits[j]);
      }
    }
    recordStep(13, () => ({
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get fruits() {
        return fruits;
      },
      get n() {
        return n;
      },
      get cnt() {
        return cnt;
      },
      get ans() {
        return ans;
      }
    }));
    ans = Math.max(ans, i - j + 1);
  }
  recordStep(15, () => ({
    get fruits() {
      return fruits;
    },
    get n() {
      return n;
    },
    get cnt() {
      return cnt;
    },
    get ans() {
      return ans;
    }
  }));
  return ans;
}
return totalFruit;
},
  11(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function maxArea(height) {
  recordStep(2, () => ({
    get height() {
      return height;
    }
  }));
  let [l, r] = [0, height.length - 1];
  recordStep(3, () => ({
    get height() {
      return height;
    },
    get l() {
      return l;
    },
    get r() {
      return r;
    }
  }));
  let ans = 0;
  recordStep(4, () => ({
    get height() {
      return height;
    },
    get l() {
      return l;
    },
    get r() {
      return r;
    },
    get ans() {
      return ans;
    }
  }));
  while (l < r) {
    recordStep(5, () => ({
      get height() {
        return height;
      },
      get l() {
        return l;
      },
      get r() {
        return r;
      },
      get ans() {
        return ans;
      }
    }));
    const t = Math.min(height[l], height[r]) * (r - l);
    recordStep(6, () => ({
      get t() {
        return t;
      },
      get height() {
        return height;
      },
      get l() {
        return l;
      },
      get r() {
        return r;
      },
      get ans() {
        return ans;
      }
    }));
    ans = Math.max(ans, t);
    recordStep(7, () => ({
      get t() {
        return t;
      },
      get height() {
        return height;
      },
      get l() {
        return l;
      },
      get r() {
        return r;
      },
      get ans() {
        return ans;
      }
    }));
    if (height[l] < height[r]) {
      recordStep(8, () => ({
        get t() {
          return t;
        },
        get height() {
          return height;
        },
        get l() {
          return l;
        },
        get r() {
          return r;
        },
        get ans() {
          return ans;
        }
      }));
      ++l;
    } else {
      recordStep(10, () => ({
        get t() {
          return t;
        },
        get height() {
          return height;
        },
        get l() {
          return l;
        },
        get r() {
          return r;
        },
        get ans() {
          return ans;
        }
      }));
      --r;
    }
  }
  recordStep(13, () => ({
    get height() {
      return height;
    },
    get l() {
      return l;
    },
    get r() {
      return r;
    },
    get ans() {
      return ans;
    }
  }));
  return ans;
}
return maxArea;
},
  15(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function threeSum(nums) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    }
  }));
  nums.sort((a, b) => a - b);
  recordStep(3, () => ({
    get nums() {
      return nums;
    }
  }));
  const ans = [];
  recordStep(4, () => ({
    get nums() {
      return nums;
    },
    get ans() {
      return ans;
    }
  }));
  const n = nums.length;
  recordStep(5, () => ({
    get nums() {
      return nums;
    },
    get ans() {
      return ans;
    },
    get n() {
      return n;
    }
  }));
  for (let i = 0; i < n - 2 && nums[i] <= 0; i++) {
    recordStep(6, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get ans() {
        return ans;
      },
      get n() {
        return n;
      }
    }));
    if (i > 0 && nums[i] === nums[i - 1]) {
      recordStep(7, () => ({
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get ans() {
          return ans;
        },
        get n() {
          return n;
        }
      }));
      continue;
    }
    recordStep(9, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get ans() {
        return ans;
      },
      get n() {
        return n;
      }
    }));
    let j = i + 1;
    recordStep(10, () => ({
      get j() {
        return j;
      },
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get ans() {
        return ans;
      },
      get n() {
        return n;
      }
    }));
    let k = n - 1;
    recordStep(11, () => ({
      get j() {
        return j;
      },
      get k() {
        return k;
      },
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get ans() {
        return ans;
      },
      get n() {
        return n;
      }
    }));
    while (j < k) {
      recordStep(12, () => ({
        get j() {
          return j;
        },
        get k() {
          return k;
        },
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get ans() {
          return ans;
        },
        get n() {
          return n;
        }
      }));
      const x = nums[i] + nums[j] + nums[k];
      recordStep(13, () => ({
        get x() {
          return x;
        },
        get j() {
          return j;
        },
        get k() {
          return k;
        },
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get ans() {
          return ans;
        },
        get n() {
          return n;
        }
      }));
      if (x < 0) {
        recordStep(14, () => ({
          get x() {
            return x;
          },
          get j() {
            return j;
          },
          get k() {
            return k;
          },
          get i() {
            return i;
          },
          get nums() {
            return nums;
          },
          get ans() {
            return ans;
          },
          get n() {
            return n;
          }
        }));
        ++j;
      } else if (x > 0) {
        recordStep(16, () => ({
          get x() {
            return x;
          },
          get j() {
            return j;
          },
          get k() {
            return k;
          },
          get i() {
            return i;
          },
          get nums() {
            return nums;
          },
          get ans() {
            return ans;
          },
          get n() {
            return n;
          }
        }));
        --k;
      } else {
        recordStep(18, () => ({
          get x() {
            return x;
          },
          get j() {
            return j;
          },
          get k() {
            return k;
          },
          get i() {
            return i;
          },
          get nums() {
            return nums;
          },
          get ans() {
            return ans;
          },
          get n() {
            return n;
          }
        }));
        ans.push([nums[i], nums[j++], nums[k--]]);
        recordStep(19, () => ({
          get x() {
            return x;
          },
          get j() {
            return j;
          },
          get k() {
            return k;
          },
          get i() {
            return i;
          },
          get nums() {
            return nums;
          },
          get ans() {
            return ans;
          },
          get n() {
            return n;
          }
        }));
        while (j < k && nums[j] === nums[j - 1]) {
          recordStep(20, () => ({
            get x() {
              return x;
            },
            get j() {
              return j;
            },
            get k() {
              return k;
            },
            get i() {
              return i;
            },
            get nums() {
              return nums;
            },
            get ans() {
              return ans;
            },
            get n() {
              return n;
            }
          }));
          ++j;
        }
        recordStep(22, () => ({
          get x() {
            return x;
          },
          get j() {
            return j;
          },
          get k() {
            return k;
          },
          get i() {
            return i;
          },
          get nums() {
            return nums;
          },
          get ans() {
            return ans;
          },
          get n() {
            return n;
          }
        }));
        while (j < k && nums[k] === nums[k + 1]) {
          recordStep(23, () => ({
            get x() {
              return x;
            },
            get j() {
              return j;
            },
            get k() {
              return k;
            },
            get i() {
              return i;
            },
            get nums() {
              return nums;
            },
            get ans() {
              return ans;
            },
            get n() {
              return n;
            }
          }));
          --k;
        }
      }
    }
  }
  recordStep(28, () => ({
    get nums() {
      return nums;
    },
    get ans() {
      return ans;
    },
    get n() {
      return n;
    }
  }));
  return ans;
}
return threeSum;
},
  16(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function threeSumClosest(nums, target) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    },
    get target() {
      return target;
    }
  }));
  nums.sort((a, b) => a - b);
  recordStep(3, () => ({
    get nums() {
      return nums;
    },
    get target() {
      return target;
    }
  }));
  let ans = Infinity;
  recordStep(4, () => ({
    get nums() {
      return nums;
    },
    get target() {
      return target;
    },
    get ans() {
      return ans;
    }
  }));
  const n = nums.length;
  recordStep(5, () => ({
    get nums() {
      return nums;
    },
    get target() {
      return target;
    },
    get ans() {
      return ans;
    },
    get n() {
      return n;
    }
  }));
  for (let i = 0; i < n; ++i) {
    recordStep(6, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get target() {
        return target;
      },
      get ans() {
        return ans;
      },
      get n() {
        return n;
      }
    }));
    let j = i + 1;
    recordStep(7, () => ({
      get j() {
        return j;
      },
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get target() {
        return target;
      },
      get ans() {
        return ans;
      },
      get n() {
        return n;
      }
    }));
    let k = n - 1;
    recordStep(8, () => ({
      get j() {
        return j;
      },
      get k() {
        return k;
      },
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get target() {
        return target;
      },
      get ans() {
        return ans;
      },
      get n() {
        return n;
      }
    }));
    while (j < k) {
      recordStep(9, () => ({
        get j() {
          return j;
        },
        get k() {
          return k;
        },
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get target() {
          return target;
        },
        get ans() {
          return ans;
        },
        get n() {
          return n;
        }
      }));
      const t = nums[i] + nums[j] + nums[k];
      recordStep(10, () => ({
        get t() {
          return t;
        },
        get j() {
          return j;
        },
        get k() {
          return k;
        },
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get target() {
          return target;
        },
        get ans() {
          return ans;
        },
        get n() {
          return n;
        }
      }));
      if (t === target) {
        recordStep(11, () => ({
          get t() {
            return t;
          },
          get j() {
            return j;
          },
          get k() {
            return k;
          },
          get i() {
            return i;
          },
          get nums() {
            return nums;
          },
          get target() {
            return target;
          },
          get ans() {
            return ans;
          },
          get n() {
            return n;
          }
        }));
        return t;
      }
      recordStep(13, () => ({
        get t() {
          return t;
        },
        get j() {
          return j;
        },
        get k() {
          return k;
        },
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get target() {
          return target;
        },
        get ans() {
          return ans;
        },
        get n() {
          return n;
        }
      }));
      if (Math.abs(t - target) < Math.abs(ans - target)) {
        recordStep(14, () => ({
          get t() {
            return t;
          },
          get j() {
            return j;
          },
          get k() {
            return k;
          },
          get i() {
            return i;
          },
          get nums() {
            return nums;
          },
          get target() {
            return target;
          },
          get ans() {
            return ans;
          },
          get n() {
            return n;
          }
        }));
        ans = t;
      }
      recordStep(16, () => ({
        get t() {
          return t;
        },
        get j() {
          return j;
        },
        get k() {
          return k;
        },
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get target() {
          return target;
        },
        get ans() {
          return ans;
        },
        get n() {
          return n;
        }
      }));
      if (t > target) {
        recordStep(17, () => ({
          get t() {
            return t;
          },
          get j() {
            return j;
          },
          get k() {
            return k;
          },
          get i() {
            return i;
          },
          get nums() {
            return nums;
          },
          get target() {
            return target;
          },
          get ans() {
            return ans;
          },
          get n() {
            return n;
          }
        }));
        --k;
      } else {
        recordStep(19, () => ({
          get t() {
            return t;
          },
          get j() {
            return j;
          },
          get k() {
            return k;
          },
          get i() {
            return i;
          },
          get nums() {
            return nums;
          },
          get target() {
            return target;
          },
          get ans() {
            return ans;
          },
          get n() {
            return n;
          }
        }));
        ++j;
      }
    }
  }
  recordStep(23, () => ({
    get nums() {
      return nums;
    },
    get target() {
      return target;
    },
    get ans() {
      return ans;
    },
    get n() {
      return n;
    }
  }));
  return ans;
}
return threeSumClosest;
},
  18(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function fourSum(nums, target) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    },
    get target() {
      return target;
    }
  }));
  const n = nums.length;
  recordStep(3, () => ({
    get nums() {
      return nums;
    },
    get target() {
      return target;
    },
    get n() {
      return n;
    }
  }));
  const ans = [];
  recordStep(4, () => ({
    get nums() {
      return nums;
    },
    get target() {
      return target;
    },
    get n() {
      return n;
    },
    get ans() {
      return ans;
    }
  }));
  if (n < 4) {
    recordStep(5, () => ({
      get nums() {
        return nums;
      },
      get target() {
        return target;
      },
      get n() {
        return n;
      },
      get ans() {
        return ans;
      }
    }));
    return ans;
  }
  recordStep(7, () => ({
    get nums() {
      return nums;
    },
    get target() {
      return target;
    },
    get n() {
      return n;
    },
    get ans() {
      return ans;
    }
  }));
  nums.sort((a, b) => a - b);
  recordStep(8, () => ({
    get nums() {
      return nums;
    },
    get target() {
      return target;
    },
    get n() {
      return n;
    },
    get ans() {
      return ans;
    }
  }));
  for (let i = 0; i < n - 3; ++i) {
    recordStep(9, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get target() {
        return target;
      },
      get n() {
        return n;
      },
      get ans() {
        return ans;
      }
    }));
    if (i > 0 && nums[i] === nums[i - 1]) {
      recordStep(10, () => ({
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get target() {
          return target;
        },
        get n() {
          return n;
        },
        get ans() {
          return ans;
        }
      }));
      continue;
    }
    recordStep(12, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get target() {
        return target;
      },
      get n() {
        return n;
      },
      get ans() {
        return ans;
      }
    }));
    for (let j = i + 1; j < n - 2; ++j) {
      recordStep(13, () => ({
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get target() {
          return target;
        },
        get n() {
          return n;
        },
        get ans() {
          return ans;
        }
      }));
      if (j > i + 1 && nums[j] === nums[j - 1]) {
        recordStep(14, () => ({
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get nums() {
            return nums;
          },
          get target() {
            return target;
          },
          get n() {
            return n;
          },
          get ans() {
            return ans;
          }
        }));
        continue;
      }
      recordStep(16, () => ({
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get target() {
          return target;
        },
        get n() {
          return n;
        },
        get ans() {
          return ans;
        }
      }));
      let [k, l] = [j + 1, n - 1];
      recordStep(17, () => ({
        get k() {
          return k;
        },
        get l() {
          return l;
        },
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get target() {
          return target;
        },
        get n() {
          return n;
        },
        get ans() {
          return ans;
        }
      }));
      while (k < l) {
        recordStep(18, () => ({
          get k() {
            return k;
          },
          get l() {
            return l;
          },
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get nums() {
            return nums;
          },
          get target() {
            return target;
          },
          get n() {
            return n;
          },
          get ans() {
            return ans;
          }
        }));
        const x = nums[i] + nums[j] + nums[k] + nums[l];
        recordStep(19, () => ({
          get x() {
            return x;
          },
          get k() {
            return k;
          },
          get l() {
            return l;
          },
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get nums() {
            return nums;
          },
          get target() {
            return target;
          },
          get n() {
            return n;
          },
          get ans() {
            return ans;
          }
        }));
        if (x < target) {
          recordStep(20, () => ({
            get x() {
              return x;
            },
            get k() {
              return k;
            },
            get l() {
              return l;
            },
            get j() {
              return j;
            },
            get i() {
              return i;
            },
            get nums() {
              return nums;
            },
            get target() {
              return target;
            },
            get n() {
              return n;
            },
            get ans() {
              return ans;
            }
          }));
          ++k;
        } else if (x > target) {
          recordStep(22, () => ({
            get x() {
              return x;
            },
            get k() {
              return k;
            },
            get l() {
              return l;
            },
            get j() {
              return j;
            },
            get i() {
              return i;
            },
            get nums() {
              return nums;
            },
            get target() {
              return target;
            },
            get n() {
              return n;
            },
            get ans() {
              return ans;
            }
          }));
          --l;
        } else {
          recordStep(24, () => ({
            get x() {
              return x;
            },
            get k() {
              return k;
            },
            get l() {
              return l;
            },
            get j() {
              return j;
            },
            get i() {
              return i;
            },
            get nums() {
              return nums;
            },
            get target() {
              return target;
            },
            get n() {
              return n;
            },
            get ans() {
              return ans;
            }
          }));
          ans.push([nums[i], nums[j], nums[k++], nums[l--]]);
          recordStep(25, () => ({
            get x() {
              return x;
            },
            get k() {
              return k;
            },
            get l() {
              return l;
            },
            get j() {
              return j;
            },
            get i() {
              return i;
            },
            get nums() {
              return nums;
            },
            get target() {
              return target;
            },
            get n() {
              return n;
            },
            get ans() {
              return ans;
            }
          }));
          while (k < l && nums[k] === nums[k - 1]) {
            recordStep(26, () => ({
              get x() {
                return x;
              },
              get k() {
                return k;
              },
              get l() {
                return l;
              },
              get j() {
                return j;
              },
              get i() {
                return i;
              },
              get nums() {
                return nums;
              },
              get target() {
                return target;
              },
              get n() {
                return n;
              },
              get ans() {
                return ans;
              }
            }));
            ++k;
          }
          recordStep(28, () => ({
            get x() {
              return x;
            },
            get k() {
              return k;
            },
            get l() {
              return l;
            },
            get j() {
              return j;
            },
            get i() {
              return i;
            },
            get nums() {
              return nums;
            },
            get target() {
              return target;
            },
            get n() {
              return n;
            },
            get ans() {
              return ans;
            }
          }));
          while (k < l && nums[l] === nums[l + 1]) {
            recordStep(29, () => ({
              get x() {
                return x;
              },
              get k() {
                return k;
              },
              get l() {
                return l;
              },
              get j() {
                return j;
              },
              get i() {
                return i;
              },
              get nums() {
                return nums;
              },
              get target() {
                return target;
              },
              get n() {
                return n;
              },
              get ans() {
                return ans;
              }
            }));
            --l;
          }
        }
      }
    }
  }
  recordStep(35, () => ({
    get nums() {
      return nums;
    },
    get target() {
      return target;
    },
    get n() {
      return n;
    },
    get ans() {
      return ans;
    }
  }));
  return ans;
}
return fourSum;
},
  42(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function trap(height) {
  recordStep(2, () => ({
    get height() {
      return height;
    }
  }));
  let left = 0,
    right = height.length - 1,
    leftMax = 0,
    rightMax = 0,
    water = 0;
  recordStep(7, () => ({
    get height() {
      return height;
    },
    get left() {
      return left;
    },
    get right() {
      return right;
    },
    get leftMax() {
      return leftMax;
    },
    get rightMax() {
      return rightMax;
    },
    get water() {
      return water;
    }
  }));
  while (left <= right) {
    recordStep(8, () => ({
      get height() {
        return height;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      },
      get leftMax() {
        return leftMax;
      },
      get rightMax() {
        return rightMax;
      },
      get water() {
        return water;
      }
    }));
    if (leftMax <= rightMax) {
      recordStep(9, () => ({
        get height() {
          return height;
        },
        get left() {
          return left;
        },
        get right() {
          return right;
        },
        get leftMax() {
          return leftMax;
        },
        get rightMax() {
          return rightMax;
        },
        get water() {
          return water;
        }
      }));
      leftMax = Math.max(leftMax, height[left]);
      recordStep(10, () => ({
        get height() {
          return height;
        },
        get left() {
          return left;
        },
        get right() {
          return right;
        },
        get leftMax() {
          return leftMax;
        },
        get rightMax() {
          return rightMax;
        },
        get water() {
          return water;
        }
      }));
      water += leftMax - height[left++];
    } else {
      recordStep(12, () => ({
        get height() {
          return height;
        },
        get left() {
          return left;
        },
        get right() {
          return right;
        },
        get leftMax() {
          return leftMax;
        },
        get rightMax() {
          return rightMax;
        },
        get water() {
          return water;
        }
      }));
      rightMax = Math.max(rightMax, height[right]);
      recordStep(13, () => ({
        get height() {
          return height;
        },
        get left() {
          return left;
        },
        get right() {
          return right;
        },
        get leftMax() {
          return leftMax;
        },
        get rightMax() {
          return rightMax;
        },
        get water() {
          return water;
        }
      }));
      water += rightMax - height[right--];
    }
  }
  recordStep(16, () => ({
    get height() {
      return height;
    },
    get left() {
      return left;
    },
    get right() {
      return right;
    },
    get leftMax() {
      return leftMax;
    },
    get rightMax() {
      return rightMax;
    },
    get water() {
      return water;
    }
  }));
  return water;
}
return trap;
},
  167(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function twoSum(numbers, target) {
  recordStep(2, () => ({
    get numbers() {
      return numbers;
    },
    get target() {
      return target;
    }
  }));
  let left = 0,
    right = numbers.length - 1;
  recordStep(4, () => ({
    get numbers() {
      return numbers;
    },
    get target() {
      return target;
    },
    get left() {
      return left;
    },
    get right() {
      return right;
    }
  }));
  while (left < right) {
    recordStep(5, () => ({
      get numbers() {
        return numbers;
      },
      get target() {
        return target;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      }
    }));
    const sum = numbers[left] + numbers[right];
    recordStep(6, () => ({
      get sum() {
        return sum;
      },
      get numbers() {
        return numbers;
      },
      get target() {
        return target;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      }
    }));
    if (sum === target) {
      recordStep(6, () => ({
        get sum() {
          return sum;
        },
        get numbers() {
          return numbers;
        },
        get target() {
          return target;
        },
        get left() {
          return left;
        },
        get right() {
          return right;
        }
      }));
      return [left + 1, right + 1];
    }
    recordStep(7, () => ({
      get sum() {
        return sum;
      },
      get numbers() {
        return numbers;
      },
      get target() {
        return target;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      }
    }));
    if (sum < target) {
      recordStep(7, () => ({
        get sum() {
          return sum;
        },
        get numbers() {
          return numbers;
        },
        get target() {
          return target;
        },
        get left() {
          return left;
        },
        get right() {
          return right;
        }
      }));
      left++;
    } else {
      recordStep(8, () => ({
        get sum() {
          return sum;
        },
        get numbers() {
          return numbers;
        },
        get target() {
          return target;
        },
        get left() {
          return left;
        },
        get right() {
          return right;
        }
      }));
      right--;
    }
  }
  recordStep(10, () => ({
    get numbers() {
      return numbers;
    },
    get target() {
      return target;
    },
    get left() {
      return left;
    },
    get right() {
      return right;
    }
  }));
  return [];
}
return twoSum;
},
  141(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function hasCycle(head) {
  recordStep(2, () => ({
    get head() {
      return head;
    }
  }));
  let slow = head,
    fast = head;
  recordStep(4, () => ({
    get head() {
      return head;
    },
    get slow() {
      return slow;
    },
    get fast() {
      return fast;
    }
  }));
  while (fast && fast.next) {
    recordStep(5, () => ({
      get head() {
        return head;
      },
      get slow() {
        return slow;
      },
      get fast() {
        return fast;
      }
    }));
    slow = slow.next;
    recordStep(6, () => ({
      get head() {
        return head;
      },
      get slow() {
        return slow;
      },
      get fast() {
        return fast;
      }
    }));
    fast = fast.next.next;
    recordStep(7, () => ({
      get head() {
        return head;
      },
      get slow() {
        return slow;
      },
      get fast() {
        return fast;
      }
    }));
    if (slow === fast) {
      recordStep(7, () => ({
        get head() {
          return head;
        },
        get slow() {
          return slow;
        },
        get fast() {
          return fast;
        }
      }));
      return true;
    }
  }
  recordStep(9, () => ({
    get head() {
      return head;
    },
    get slow() {
      return slow;
    },
    get fast() {
      return fast;
    }
  }));
  return false;
}
return hasCycle;
},
  142(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function detectCycle(head) {
  recordStep(2, () => ({
    get head() {
      return head;
    }
  }));
  let [slow, fast] = [head, head];
  recordStep(3, () => ({
    get head() {
      return head;
    },
    get slow() {
      return slow;
    },
    get fast() {
      return fast;
    }
  }));
  while (fast && fast.next) {
    recordStep(4, () => ({
      get head() {
        return head;
      },
      get slow() {
        return slow;
      },
      get fast() {
        return fast;
      }
    }));
    slow = slow.next;
    recordStep(5, () => ({
      get head() {
        return head;
      },
      get slow() {
        return slow;
      },
      get fast() {
        return fast;
      }
    }));
    fast = fast.next.next;
    recordStep(6, () => ({
      get head() {
        return head;
      },
      get slow() {
        return slow;
      },
      get fast() {
        return fast;
      }
    }));
    if (slow === fast) {
      recordStep(7, () => ({
        get head() {
          return head;
        },
        get slow() {
          return slow;
        },
        get fast() {
          return fast;
        }
      }));
      let ans = head;
      recordStep(8, () => ({
        get ans() {
          return ans;
        },
        get head() {
          return head;
        },
        get slow() {
          return slow;
        },
        get fast() {
          return fast;
        }
      }));
      while (ans !== slow) {
        recordStep(9, () => ({
          get ans() {
            return ans;
          },
          get head() {
            return head;
          },
          get slow() {
            return slow;
          },
          get fast() {
            return fast;
          }
        }));
        ans = ans.next;
        recordStep(10, () => ({
          get ans() {
            return ans;
          },
          get head() {
            return head;
          },
          get slow() {
            return slow;
          },
          get fast() {
            return fast;
          }
        }));
        slow = slow.next;
      }
      recordStep(12, () => ({
        get ans() {
          return ans;
        },
        get head() {
          return head;
        },
        get slow() {
          return slow;
        },
        get fast() {
          return fast;
        }
      }));
      return ans;
    }
  }
  recordStep(15, () => ({
    get head() {
      return head;
    },
    get slow() {
      return slow;
    },
    get fast() {
      return fast;
    }
  }));
  return null;
}
return detectCycle;
},
  19(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function removeNthFromEnd(head, n) {
  recordStep(2, () => ({
    get head() {
      return head;
    },
    get n() {
      return n;
    }
  }));
  const dummy = new ListNode(0, head);
  recordStep(3, () => ({
    get head() {
      return head;
    },
    get n() {
      return n;
    },
    get dummy() {
      return dummy;
    }
  }));
  let fast = dummy;
  recordStep(4, () => ({
    get head() {
      return head;
    },
    get n() {
      return n;
    },
    get dummy() {
      return dummy;
    },
    get fast() {
      return fast;
    }
  }));
  let slow = dummy;
  recordStep(5, () => ({
    get head() {
      return head;
    },
    get n() {
      return n;
    },
    get dummy() {
      return dummy;
    },
    get fast() {
      return fast;
    },
    get slow() {
      return slow;
    }
  }));
  while (n--) {
    recordStep(6, () => ({
      get head() {
        return head;
      },
      get n() {
        return n;
      },
      get dummy() {
        return dummy;
      },
      get fast() {
        return fast;
      },
      get slow() {
        return slow;
      }
    }));
    fast = fast.next;
  }
  recordStep(8, () => ({
    get head() {
      return head;
    },
    get n() {
      return n;
    },
    get dummy() {
      return dummy;
    },
    get fast() {
      return fast;
    },
    get slow() {
      return slow;
    }
  }));
  while (fast.next) {
    recordStep(9, () => ({
      get head() {
        return head;
      },
      get n() {
        return n;
      },
      get dummy() {
        return dummy;
      },
      get fast() {
        return fast;
      },
      get slow() {
        return slow;
      }
    }));
    slow = slow.next;
    recordStep(10, () => ({
      get head() {
        return head;
      },
      get n() {
        return n;
      },
      get dummy() {
        return dummy;
      },
      get fast() {
        return fast;
      },
      get slow() {
        return slow;
      }
    }));
    fast = fast.next;
  }
  recordStep(12, () => ({
    get head() {
      return head;
    },
    get n() {
      return n;
    },
    get dummy() {
      return dummy;
    },
    get fast() {
      return fast;
    },
    get slow() {
      return slow;
    }
  }));
  slow.next = slow.next.next;
  recordStep(13, () => ({
    get head() {
      return head;
    },
    get n() {
      return n;
    },
    get dummy() {
      return dummy;
    },
    get fast() {
      return fast;
    },
    get slow() {
      return slow;
    }
  }));
  return dummy.next;
}
return removeNthFromEnd;
},
  876(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function middleNode(head) {
  recordStep(2, () => ({
    get head() {
      return head;
    }
  }));
  let fast = head,
    slow = head;
  recordStep(4, () => ({
    get head() {
      return head;
    },
    get fast() {
      return fast;
    },
    get slow() {
      return slow;
    }
  }));
  while (fast != null && fast.next != null) {
    recordStep(5, () => ({
      get head() {
        return head;
      },
      get fast() {
        return fast;
      },
      get slow() {
        return slow;
      }
    }));
    fast = fast.next.next;
    recordStep(6, () => ({
      get head() {
        return head;
      },
      get fast() {
        return fast;
      },
      get slow() {
        return slow;
      }
    }));
    slow = slow.next;
  }
  recordStep(8, () => ({
    get head() {
      return head;
    },
    get fast() {
      return fast;
    },
    get slow() {
      return slow;
    }
  }));
  return slow;
}
return middleNode;
},
  160(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function getIntersectionNode(headA, headB) {
  recordStep(2, () => ({
    get headA() {
      return headA;
    },
    get headB() {
      return headB;
    }
  }));
  let [a, b] = [headA, headB];
  recordStep(3, () => ({
    get headA() {
      return headA;
    },
    get headB() {
      return headB;
    },
    get a() {
      return a;
    },
    get b() {
      return b;
    }
  }));
  while (a !== b) {
    recordStep(4, () => ({
      get headA() {
        return headA;
      },
      get headB() {
        return headB;
      },
      get a() {
        return a;
      },
      get b() {
        return b;
      }
    }));
    a = a ? a.next : headB;
    recordStep(5, () => ({
      get headA() {
        return headA;
      },
      get headB() {
        return headB;
      },
      get a() {
        return a;
      },
      get b() {
        return b;
      }
    }));
    b = b ? b.next : headA;
  }
  recordStep(7, () => ({
    get headA() {
      return headA;
    },
    get headB() {
      return headB;
    },
    get a() {
      return a;
    },
    get b() {
      return b;
    }
  }));
  return a;
}
return getIntersectionNode;
},
  234(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function isPalindrome(head) {
  recordStep(2, () => ({
    get head() {
      return head;
    }
  }));
  let slow = head,
    fast = head.next;
  recordStep(4, () => ({
    get head() {
      return head;
    },
    get slow() {
      return slow;
    },
    get fast() {
      return fast;
    }
  }));
  while (fast != null && fast.next != null) {
    recordStep(5, () => ({
      get head() {
        return head;
      },
      get slow() {
        return slow;
      },
      get fast() {
        return fast;
      }
    }));
    slow = slow.next;
    recordStep(6, () => ({
      get head() {
        return head;
      },
      get slow() {
        return slow;
      },
      get fast() {
        return fast;
      }
    }));
    fast = fast.next.next;
  }
  recordStep(8, () => ({
    get head() {
      return head;
    },
    get slow() {
      return slow;
    },
    get fast() {
      return fast;
    }
  }));
  let cur = slow.next;
  recordStep(9, () => ({
    get head() {
      return head;
    },
    get slow() {
      return slow;
    },
    get fast() {
      return fast;
    },
    get cur() {
      return cur;
    }
  }));
  slow.next = null;
  recordStep(10, () => ({
    get head() {
      return head;
    },
    get slow() {
      return slow;
    },
    get fast() {
      return fast;
    },
    get cur() {
      return cur;
    }
  }));
  let prev = null;
  recordStep(11, () => ({
    get head() {
      return head;
    },
    get slow() {
      return slow;
    },
    get fast() {
      return fast;
    },
    get cur() {
      return cur;
    },
    get prev() {
      return prev;
    }
  }));
  while (cur != null) {
    recordStep(12, () => ({
      get head() {
        return head;
      },
      get slow() {
        return slow;
      },
      get fast() {
        return fast;
      },
      get cur() {
        return cur;
      },
      get prev() {
        return prev;
      }
    }));
    let t = cur.next;
    recordStep(13, () => ({
      get t() {
        return t;
      },
      get head() {
        return head;
      },
      get slow() {
        return slow;
      },
      get fast() {
        return fast;
      },
      get cur() {
        return cur;
      },
      get prev() {
        return prev;
      }
    }));
    cur.next = prev;
    recordStep(14, () => ({
      get t() {
        return t;
      },
      get head() {
        return head;
      },
      get slow() {
        return slow;
      },
      get fast() {
        return fast;
      },
      get cur() {
        return cur;
      },
      get prev() {
        return prev;
      }
    }));
    prev = cur;
    recordStep(15, () => ({
      get t() {
        return t;
      },
      get head() {
        return head;
      },
      get slow() {
        return slow;
      },
      get fast() {
        return fast;
      },
      get cur() {
        return cur;
      },
      get prev() {
        return prev;
      }
    }));
    cur = t;
  }
  recordStep(17, () => ({
    get head() {
      return head;
    },
    get slow() {
      return slow;
    },
    get fast() {
      return fast;
    },
    get cur() {
      return cur;
    },
    get prev() {
      return prev;
    }
  }));
  while (prev != null) {
    recordStep(18, () => ({
      get head() {
        return head;
      },
      get slow() {
        return slow;
      },
      get fast() {
        return fast;
      },
      get cur() {
        return cur;
      },
      get prev() {
        return prev;
      }
    }));
    if (prev.val != head.val) {
      recordStep(18, () => ({
        get head() {
          return head;
        },
        get slow() {
          return slow;
        },
        get fast() {
          return fast;
        },
        get cur() {
          return cur;
        },
        get prev() {
          return prev;
        }
      }));
      return false;
    }
    recordStep(19, () => ({
      get head() {
        return head;
      },
      get slow() {
        return slow;
      },
      get fast() {
        return fast;
      },
      get cur() {
        return cur;
      },
      get prev() {
        return prev;
      }
    }));
    prev = prev.next;
    recordStep(20, () => ({
      get head() {
        return head;
      },
      get slow() {
        return slow;
      },
      get fast() {
        return fast;
      },
      get cur() {
        return cur;
      },
      get prev() {
        return prev;
      }
    }));
    head = head.next;
  }
  recordStep(22, () => ({
    get head() {
      return head;
    },
    get slow() {
      return slow;
    },
    get fast() {
      return fast;
    },
    get cur() {
      return cur;
    },
    get prev() {
      return prev;
    }
  }));
  return true;
}
return isPalindrome;
},
  33(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function search(nums, target) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    },
    get target() {
      return target;
    }
  }));
  const n = nums.length;
  recordStep(3, () => ({
    get nums() {
      return nums;
    },
    get target() {
      return target;
    },
    get n() {
      return n;
    }
  }));
  let left = 0,
    right = n - 1;
  recordStep(5, () => ({
    get nums() {
      return nums;
    },
    get target() {
      return target;
    },
    get n() {
      return n;
    },
    get left() {
      return left;
    },
    get right() {
      return right;
    }
  }));
  while (left < right) {
    recordStep(6, () => ({
      get nums() {
        return nums;
      },
      get target() {
        return target;
      },
      get n() {
        return n;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      }
    }));
    const mid = left + right >> 1;
    recordStep(7, () => ({
      get mid() {
        return mid;
      },
      get nums() {
        return nums;
      },
      get target() {
        return target;
      },
      get n() {
        return n;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      }
    }));
    if (nums[0] <= nums[mid]) {
      recordStep(8, () => ({
        get mid() {
          return mid;
        },
        get nums() {
          return nums;
        },
        get target() {
          return target;
        },
        get n() {
          return n;
        },
        get left() {
          return left;
        },
        get right() {
          return right;
        }
      }));
      if (nums[0] <= target && target <= nums[mid]) {
        recordStep(9, () => ({
          get mid() {
            return mid;
          },
          get nums() {
            return nums;
          },
          get target() {
            return target;
          },
          get n() {
            return n;
          },
          get left() {
            return left;
          },
          get right() {
            return right;
          }
        }));
        right = mid;
      } else {
        recordStep(11, () => ({
          get mid() {
            return mid;
          },
          get nums() {
            return nums;
          },
          get target() {
            return target;
          },
          get n() {
            return n;
          },
          get left() {
            return left;
          },
          get right() {
            return right;
          }
        }));
        left = mid + 1;
      }
    } else {
      recordStep(14, () => ({
        get mid() {
          return mid;
        },
        get nums() {
          return nums;
        },
        get target() {
          return target;
        },
        get n() {
          return n;
        },
        get left() {
          return left;
        },
        get right() {
          return right;
        }
      }));
      if (nums[mid] < target && target <= nums[n - 1]) {
        recordStep(15, () => ({
          get mid() {
            return mid;
          },
          get nums() {
            return nums;
          },
          get target() {
            return target;
          },
          get n() {
            return n;
          },
          get left() {
            return left;
          },
          get right() {
            return right;
          }
        }));
        left = mid + 1;
      } else {
        recordStep(17, () => ({
          get mid() {
            return mid;
          },
          get nums() {
            return nums;
          },
          get target() {
            return target;
          },
          get n() {
            return n;
          },
          get left() {
            return left;
          },
          get right() {
            return right;
          }
        }));
        right = mid;
      }
    }
  }
  recordStep(21, () => ({
    get nums() {
      return nums;
    },
    get target() {
      return target;
    },
    get n() {
      return n;
    },
    get left() {
      return left;
    },
    get right() {
      return right;
    }
  }));
  return nums[left] == target ? left : -1;
}
return search;
},
  34(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function searchRange(nums, target) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    },
    get target() {
      return target;
    }
  }));
  const search = x => {
    recordStep(3, () => ({
      get x() {
        return x;
      },
      get nums() {
        return nums;
      },
      get target() {
        return target;
      },
      get search() {
        return search;
      }
    }));
    let [left, right] = [0, nums.length];
    recordStep(4, () => ({
      get x() {
        return x;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      },
      get nums() {
        return nums;
      },
      get target() {
        return target;
      },
      get search() {
        return search;
      }
    }));
    while (left < right) {
      recordStep(5, () => ({
        get x() {
          return x;
        },
        get left() {
          return left;
        },
        get right() {
          return right;
        },
        get nums() {
          return nums;
        },
        get target() {
          return target;
        },
        get search() {
          return search;
        }
      }));
      const mid = left + right >> 1;
      recordStep(6, () => ({
        get mid() {
          return mid;
        },
        get x() {
          return x;
        },
        get left() {
          return left;
        },
        get right() {
          return right;
        },
        get nums() {
          return nums;
        },
        get target() {
          return target;
        },
        get search() {
          return search;
        }
      }));
      if (nums[mid] >= x) {
        recordStep(7, () => ({
          get mid() {
            return mid;
          },
          get x() {
            return x;
          },
          get left() {
            return left;
          },
          get right() {
            return right;
          },
          get nums() {
            return nums;
          },
          get target() {
            return target;
          },
          get search() {
            return search;
          }
        }));
        right = mid;
      } else {
        recordStep(9, () => ({
          get mid() {
            return mid;
          },
          get x() {
            return x;
          },
          get left() {
            return left;
          },
          get right() {
            return right;
          },
          get nums() {
            return nums;
          },
          get target() {
            return target;
          },
          get search() {
            return search;
          }
        }));
        left = mid + 1;
      }
    }
    recordStep(12, () => ({
      get x() {
        return x;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      },
      get nums() {
        return nums;
      },
      get target() {
        return target;
      },
      get search() {
        return search;
      }
    }));
    return left;
  };
  recordStep(14, () => ({
    get nums() {
      return nums;
    },
    get target() {
      return target;
    },
    get search() {
      return search;
    }
  }));
  const l = search(target);
  recordStep(15, () => ({
    get nums() {
      return nums;
    },
    get target() {
      return target;
    },
    get search() {
      return search;
    },
    get l() {
      return l;
    }
  }));
  const r = search(target + 1);
  recordStep(16, () => ({
    get nums() {
      return nums;
    },
    get target() {
      return target;
    },
    get search() {
      return search;
    },
    get l() {
      return l;
    },
    get r() {
      return r;
    }
  }));
  return l === r ? [-1, -1] : [l, r - 1];
}
return searchRange;
},
  35(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function searchInsert(nums, target) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    },
    get target() {
      return target;
    }
  }));
  let [l, r] = [0, nums.length];
  recordStep(3, () => ({
    get nums() {
      return nums;
    },
    get target() {
      return target;
    },
    get l() {
      return l;
    },
    get r() {
      return r;
    }
  }));
  while (l < r) {
    recordStep(4, () => ({
      get nums() {
        return nums;
      },
      get target() {
        return target;
      },
      get l() {
        return l;
      },
      get r() {
        return r;
      }
    }));
    const mid = l + r >> 1;
    recordStep(5, () => ({
      get mid() {
        return mid;
      },
      get nums() {
        return nums;
      },
      get target() {
        return target;
      },
      get l() {
        return l;
      },
      get r() {
        return r;
      }
    }));
    if (nums[mid] >= target) {
      recordStep(6, () => ({
        get mid() {
          return mid;
        },
        get nums() {
          return nums;
        },
        get target() {
          return target;
        },
        get l() {
          return l;
        },
        get r() {
          return r;
        }
      }));
      r = mid;
    } else {
      recordStep(8, () => ({
        get mid() {
          return mid;
        },
        get nums() {
          return nums;
        },
        get target() {
          return target;
        },
        get l() {
          return l;
        },
        get r() {
          return r;
        }
      }));
      l = mid + 1;
    }
  }
  recordStep(11, () => ({
    get nums() {
      return nums;
    },
    get target() {
      return target;
    },
    get l() {
      return l;
    },
    get r() {
      return r;
    }
  }));
  return l;
}
return searchInsert;
},
  153(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function findMin(nums) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    }
  }));
  let l = 0,
    r = nums.length - 1;
  recordStep(4, () => ({
    get nums() {
      return nums;
    },
    get l() {
      return l;
    },
    get r() {
      return r;
    }
  }));
  while (l < r) {
    recordStep(5, () => ({
      get nums() {
        return nums;
      },
      get l() {
        return l;
      },
      get r() {
        return r;
      }
    }));
    let mid = l + r >> 1;
    recordStep(6, () => ({
      get mid() {
        return mid;
      },
      get nums() {
        return nums;
      },
      get l() {
        return l;
      },
      get r() {
        return r;
      }
    }));
    if (nums[mid] > nums[nums.length - 1]) {
      recordStep(7, () => ({
        get mid() {
          return mid;
        },
        get nums() {
          return nums;
        },
        get l() {
          return l;
        },
        get r() {
          return r;
        }
      }));
      l = mid + 1;
    } else {
      recordStep(9, () => ({
        get mid() {
          return mid;
        },
        get nums() {
          return nums;
        },
        get l() {
          return l;
        },
        get r() {
          return r;
        }
      }));
      r = mid;
    }
  }
  recordStep(12, () => ({
    get nums() {
      return nums;
    },
    get l() {
      return l;
    },
    get r() {
      return r;
    }
  }));
  return nums[l];
}
return findMin;
},
  162(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function findPeakElement(nums) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    }
  }));
  let [left, right] = [0, nums.length - 1];
  recordStep(3, () => ({
    get nums() {
      return nums;
    },
    get left() {
      return left;
    },
    get right() {
      return right;
    }
  }));
  while (left < right) {
    recordStep(4, () => ({
      get nums() {
        return nums;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      }
    }));
    const mid = left + right >> 1;
    recordStep(5, () => ({
      get mid() {
        return mid;
      },
      get nums() {
        return nums;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      }
    }));
    if (nums[mid] > nums[mid + 1]) {
      recordStep(6, () => ({
        get mid() {
          return mid;
        },
        get nums() {
          return nums;
        },
        get left() {
          return left;
        },
        get right() {
          return right;
        }
      }));
      right = mid;
    } else {
      recordStep(8, () => ({
        get mid() {
          return mid;
        },
        get nums() {
          return nums;
        },
        get left() {
          return left;
        },
        get right() {
          return right;
        }
      }));
      left = mid + 1;
    }
  }
  recordStep(11, () => ({
    get nums() {
      return nums;
    },
    get left() {
      return left;
    },
    get right() {
      return right;
    }
  }));
  return left;
}
return findPeakElement;
},
  704(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function search(nums, target) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    },
    get target() {
      return target;
    }
  }));
  let [l, r] = [0, nums.length - 1];
  recordStep(3, () => ({
    get nums() {
      return nums;
    },
    get target() {
      return target;
    },
    get l() {
      return l;
    },
    get r() {
      return r;
    }
  }));
  while (l < r) {
    recordStep(4, () => ({
      get nums() {
        return nums;
      },
      get target() {
        return target;
      },
      get l() {
        return l;
      },
      get r() {
        return r;
      }
    }));
    const mid = l + r >> 1;
    recordStep(5, () => ({
      get mid() {
        return mid;
      },
      get nums() {
        return nums;
      },
      get target() {
        return target;
      },
      get l() {
        return l;
      },
      get r() {
        return r;
      }
    }));
    if (nums[mid] >= target) {
      recordStep(6, () => ({
        get mid() {
          return mid;
        },
        get nums() {
          return nums;
        },
        get target() {
          return target;
        },
        get l() {
          return l;
        },
        get r() {
          return r;
        }
      }));
      r = mid;
    } else {
      recordStep(8, () => ({
        get mid() {
          return mid;
        },
        get nums() {
          return nums;
        },
        get target() {
          return target;
        },
        get l() {
          return l;
        },
        get r() {
          return r;
        }
      }));
      l = mid + 1;
    }
  }
  recordStep(11, () => ({
    get nums() {
      return nums;
    },
    get target() {
      return target;
    },
    get l() {
      return l;
    },
    get r() {
      return r;
    }
  }));
  return nums[l] === target ? l : -1;
}
return search;
},
  875(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function minEatingSpeed(piles, h) {
  recordStep(2, () => ({
    get piles() {
      return piles;
    },
    get h() {
      return h;
    }
  }));
  let [l, r] = [1, Math.max(...piles)];
  recordStep(3, () => ({
    get piles() {
      return piles;
    },
    get h() {
      return h;
    },
    get l() {
      return l;
    },
    get r() {
      return r;
    }
  }));
  while (l < r) {
    recordStep(4, () => ({
      get piles() {
        return piles;
      },
      get h() {
        return h;
      },
      get l() {
        return l;
      },
      get r() {
        return r;
      }
    }));
    const mid = l + r >> 1;
    recordStep(5, () => ({
      get mid() {
        return mid;
      },
      get piles() {
        return piles;
      },
      get h() {
        return h;
      },
      get l() {
        return l;
      },
      get r() {
        return r;
      }
    }));
    const s = piles.map(x => Math.ceil(x / mid)).reduce((a, b) => a + b);
    recordStep(6, () => ({
      get mid() {
        return mid;
      },
      get s() {
        return s;
      },
      get piles() {
        return piles;
      },
      get h() {
        return h;
      },
      get l() {
        return l;
      },
      get r() {
        return r;
      }
    }));
    if (s <= h) {
      recordStep(7, () => ({
        get mid() {
          return mid;
        },
        get s() {
          return s;
        },
        get piles() {
          return piles;
        },
        get h() {
          return h;
        },
        get l() {
          return l;
        },
        get r() {
          return r;
        }
      }));
      r = mid;
    } else {
      recordStep(9, () => ({
        get mid() {
          return mid;
        },
        get s() {
          return s;
        },
        get piles() {
          return piles;
        },
        get h() {
          return h;
        },
        get l() {
          return l;
        },
        get r() {
          return r;
        }
      }));
      l = mid + 1;
    }
  }
  recordStep(12, () => ({
    get piles() {
      return piles;
    },
    get h() {
      return h;
    },
    get l() {
      return l;
    },
    get r() {
      return r;
    }
  }));
  return l;
}
return minEatingSpeed;
},
  1011(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function shipWithinDays(weights, days) {
  recordStep(2, () => ({
    get weights() {
      return weights;
    },
    get days() {
      return days;
    }
  }));
  let left = 0;
  recordStep(3, () => ({
    get weights() {
      return weights;
    },
    get days() {
      return days;
    },
    get left() {
      return left;
    }
  }));
  let right = 0;
  recordStep(4, () => ({
    get weights() {
      return weights;
    },
    get days() {
      return days;
    },
    get left() {
      return left;
    },
    get right() {
      return right;
    }
  }));
  for (const w of weights) {
    recordStep(5, () => ({
      get w() {
        return w;
      },
      get weights() {
        return weights;
      },
      get days() {
        return days;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      }
    }));
    left = Math.max(left, w);
    recordStep(6, () => ({
      get w() {
        return w;
      },
      get weights() {
        return weights;
      },
      get days() {
        return days;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      }
    }));
    right += w;
  }
  recordStep(8, () => ({
    get weights() {
      return weights;
    },
    get days() {
      return days;
    },
    get left() {
      return left;
    },
    get right() {
      return right;
    }
  }));
  const check = mx => {
    recordStep(9, () => ({
      get mx() {
        return mx;
      },
      get weights() {
        return weights;
      },
      get days() {
        return days;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      },
      get check() {
        return check;
      }
    }));
    let ws = 0;
    recordStep(10, () => ({
      get mx() {
        return mx;
      },
      get ws() {
        return ws;
      },
      get weights() {
        return weights;
      },
      get days() {
        return days;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      },
      get check() {
        return check;
      }
    }));
    let cnt = 1;
    recordStep(11, () => ({
      get mx() {
        return mx;
      },
      get ws() {
        return ws;
      },
      get cnt() {
        return cnt;
      },
      get weights() {
        return weights;
      },
      get days() {
        return days;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      },
      get check() {
        return check;
      }
    }));
    for (const w of weights) {
      recordStep(12, () => ({
        get w() {
          return w;
        },
        get mx() {
          return mx;
        },
        get ws() {
          return ws;
        },
        get cnt() {
          return cnt;
        },
        get weights() {
          return weights;
        },
        get days() {
          return days;
        },
        get left() {
          return left;
        },
        get right() {
          return right;
        },
        get check() {
          return check;
        }
      }));
      ws += w;
      recordStep(13, () => ({
        get w() {
          return w;
        },
        get mx() {
          return mx;
        },
        get ws() {
          return ws;
        },
        get cnt() {
          return cnt;
        },
        get weights() {
          return weights;
        },
        get days() {
          return days;
        },
        get left() {
          return left;
        },
        get right() {
          return right;
        },
        get check() {
          return check;
        }
      }));
      if (ws > mx) {
        recordStep(14, () => ({
          get w() {
            return w;
          },
          get mx() {
            return mx;
          },
          get ws() {
            return ws;
          },
          get cnt() {
            return cnt;
          },
          get weights() {
            return weights;
          },
          get days() {
            return days;
          },
          get left() {
            return left;
          },
          get right() {
            return right;
          },
          get check() {
            return check;
          }
        }));
        ws = w;
        recordStep(15, () => ({
          get w() {
            return w;
          },
          get mx() {
            return mx;
          },
          get ws() {
            return ws;
          },
          get cnt() {
            return cnt;
          },
          get weights() {
            return weights;
          },
          get days() {
            return days;
          },
          get left() {
            return left;
          },
          get right() {
            return right;
          },
          get check() {
            return check;
          }
        }));
        ++cnt;
      }
    }
    recordStep(18, () => ({
      get mx() {
        return mx;
      },
      get ws() {
        return ws;
      },
      get cnt() {
        return cnt;
      },
      get weights() {
        return weights;
      },
      get days() {
        return days;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      },
      get check() {
        return check;
      }
    }));
    return cnt <= days;
  };
  recordStep(20, () => ({
    get weights() {
      return weights;
    },
    get days() {
      return days;
    },
    get left() {
      return left;
    },
    get right() {
      return right;
    },
    get check() {
      return check;
    }
  }));
  while (left < right) {
    recordStep(21, () => ({
      get weights() {
        return weights;
      },
      get days() {
        return days;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      },
      get check() {
        return check;
      }
    }));
    const mid = left + right >> 1;
    recordStep(22, () => ({
      get mid() {
        return mid;
      },
      get weights() {
        return weights;
      },
      get days() {
        return days;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      },
      get check() {
        return check;
      }
    }));
    if (check(mid)) {
      recordStep(23, () => ({
        get mid() {
          return mid;
        },
        get weights() {
          return weights;
        },
        get days() {
          return days;
        },
        get left() {
          return left;
        },
        get right() {
          return right;
        },
        get check() {
          return check;
        }
      }));
      right = mid;
    } else {
      recordStep(25, () => ({
        get mid() {
          return mid;
        },
        get weights() {
          return weights;
        },
        get days() {
          return days;
        },
        get left() {
          return left;
        },
        get right() {
          return right;
        },
        get check() {
          return check;
        }
      }));
      left = mid + 1;
    }
  }
  recordStep(28, () => ({
    get weights() {
      return weights;
    },
    get days() {
      return days;
    },
    get left() {
      return left;
    },
    get right() {
      return right;
    },
    get check() {
      return check;
    }
  }));
  return left;
}
return shipWithinDays;
},
  410(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function splitArray(nums, k) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    }
  }));
  let l = Math.max(...nums);
  recordStep(3, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get l() {
      return l;
    }
  }));
  let r = nums.reduce((a, b) => a + b);
  recordStep(4, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get l() {
      return l;
    },
    get r() {
      return r;
    }
  }));
  const check = mx => {
    recordStep(5, () => ({
      get mx() {
        return mx;
      },
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get l() {
        return l;
      },
      get r() {
        return r;
      },
      get check() {
        return check;
      }
    }));
    let [s, cnt] = [0, 0];
    recordStep(6, () => ({
      get mx() {
        return mx;
      },
      get s() {
        return s;
      },
      get cnt() {
        return cnt;
      },
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get l() {
        return l;
      },
      get r() {
        return r;
      },
      get check() {
        return check;
      }
    }));
    for (const x of nums) {
      recordStep(7, () => ({
        get x() {
          return x;
        },
        get mx() {
          return mx;
        },
        get s() {
          return s;
        },
        get cnt() {
          return cnt;
        },
        get nums() {
          return nums;
        },
        get k() {
          return k;
        },
        get l() {
          return l;
        },
        get r() {
          return r;
        },
        get check() {
          return check;
        }
      }));
      s += x;
      recordStep(8, () => ({
        get x() {
          return x;
        },
        get mx() {
          return mx;
        },
        get s() {
          return s;
        },
        get cnt() {
          return cnt;
        },
        get nums() {
          return nums;
        },
        get k() {
          return k;
        },
        get l() {
          return l;
        },
        get r() {
          return r;
        },
        get check() {
          return check;
        }
      }));
      if (s > mx) {
        recordStep(9, () => ({
          get x() {
            return x;
          },
          get mx() {
            return mx;
          },
          get s() {
            return s;
          },
          get cnt() {
            return cnt;
          },
          get nums() {
            return nums;
          },
          get k() {
            return k;
          },
          get l() {
            return l;
          },
          get r() {
            return r;
          },
          get check() {
            return check;
          }
        }));
        s = x;
        recordStep(10, () => ({
          get x() {
            return x;
          },
          get mx() {
            return mx;
          },
          get s() {
            return s;
          },
          get cnt() {
            return cnt;
          },
          get nums() {
            return nums;
          },
          get k() {
            return k;
          },
          get l() {
            return l;
          },
          get r() {
            return r;
          },
          get check() {
            return check;
          }
        }));
        if (++cnt === k) {
          recordStep(10, () => ({
            get x() {
              return x;
            },
            get mx() {
              return mx;
            },
            get s() {
              return s;
            },
            get cnt() {
              return cnt;
            },
            get nums() {
              return nums;
            },
            get k() {
              return k;
            },
            get l() {
              return l;
            },
            get r() {
              return r;
            },
            get check() {
              return check;
            }
          }));
          return false;
        }
      }
    }
    recordStep(13, () => ({
      get mx() {
        return mx;
      },
      get s() {
        return s;
      },
      get cnt() {
        return cnt;
      },
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get l() {
        return l;
      },
      get r() {
        return r;
      },
      get check() {
        return check;
      }
    }));
    return true;
  };
  recordStep(15, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get l() {
      return l;
    },
    get r() {
      return r;
    },
    get check() {
      return check;
    }
  }));
  while (l < r) {
    recordStep(16, () => ({
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get l() {
        return l;
      },
      get r() {
        return r;
      },
      get check() {
        return check;
      }
    }));
    const mid = l + r >> 1;
    recordStep(17, () => ({
      get mid() {
        return mid;
      },
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get l() {
        return l;
      },
      get r() {
        return r;
      },
      get check() {
        return check;
      }
    }));
    if (check(mid)) {
      recordStep(18, () => ({
        get mid() {
          return mid;
        },
        get nums() {
          return nums;
        },
        get k() {
          return k;
        },
        get l() {
          return l;
        },
        get r() {
          return r;
        },
        get check() {
          return check;
        }
      }));
      r = mid;
    } else {
      recordStep(20, () => ({
        get mid() {
          return mid;
        },
        get nums() {
          return nums;
        },
        get k() {
          return k;
        },
        get l() {
          return l;
        },
        get r() {
          return r;
        },
        get check() {
          return check;
        }
      }));
      l = mid + 1;
    }
  }
  recordStep(23, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get l() {
      return l;
    },
    get r() {
      return r;
    },
    get check() {
      return check;
    }
  }));
  return l;
}
return splitArray;
},
  774(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function minmaxGasDist(stations, k) {
  recordStep(2, () => ({
    get stations() {
      return stations;
    },
    get k() {
      return k;
    }
  }));
  let low = 0,
    high = stations.at(-1) - stations[0];
  recordStep(4, () => ({
    get stations() {
      return stations;
    },
    get k() {
      return k;
    },
    get low() {
      return low;
    },
    get high() {
      return high;
    }
  }));
  for (let pass = 0; pass < 55; pass++) {
    recordStep(5, () => ({
      get pass() {
        return pass;
      },
      get stations() {
        return stations;
      },
      get k() {
        return k;
      },
      get low() {
        return low;
      },
      get high() {
        return high;
      }
    }));
    const gap = (low + high) / 2;
    recordStep(6, () => ({
      get gap() {
        return gap;
      },
      get pass() {
        return pass;
      },
      get stations() {
        return stations;
      },
      get k() {
        return k;
      },
      get low() {
        return low;
      },
      get high() {
        return high;
      }
    }));
    let needed = 0;
    recordStep(7, () => ({
      get gap() {
        return gap;
      },
      get needed() {
        return needed;
      },
      get pass() {
        return pass;
      },
      get stations() {
        return stations;
      },
      get k() {
        return k;
      },
      get low() {
        return low;
      },
      get high() {
        return high;
      }
    }));
    for (let i = 1; i < stations.length; i++) {
      recordStep(8, () => ({
        get i() {
          return i;
        },
        get gap() {
          return gap;
        },
        get needed() {
          return needed;
        },
        get pass() {
          return pass;
        },
        get stations() {
          return stations;
        },
        get k() {
          return k;
        },
        get low() {
          return low;
        },
        get high() {
          return high;
        }
      }));
      needed += Math.ceil((stations[i] - stations[i - 1]) / gap) - 1;
    }
    recordStep(9, () => ({
      get gap() {
        return gap;
      },
      get needed() {
        return needed;
      },
      get pass() {
        return pass;
      },
      get stations() {
        return stations;
      },
      get k() {
        return k;
      },
      get low() {
        return low;
      },
      get high() {
        return high;
      }
    }));
    if (needed > k) {
      recordStep(9, () => ({
        get gap() {
          return gap;
        },
        get needed() {
          return needed;
        },
        get pass() {
          return pass;
        },
        get stations() {
          return stations;
        },
        get k() {
          return k;
        },
        get low() {
          return low;
        },
        get high() {
          return high;
        }
      }));
      low = gap;
    } else {
      recordStep(10, () => ({
        get gap() {
          return gap;
        },
        get needed() {
          return needed;
        },
        get pass() {
          return pass;
        },
        get stations() {
          return stations;
        },
        get k() {
          return k;
        },
        get low() {
          return low;
        },
        get high() {
          return high;
        }
      }));
      high = gap;
    }
  }
  recordStep(12, () => ({
    get stations() {
      return stations;
    },
    get k() {
      return k;
    },
    get low() {
      return low;
    },
    get high() {
      return high;
    }
  }));
  return high;
}
return minmaxGasDist;
},
  1283(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function smallestDivisor(nums, threshold) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    },
    get threshold() {
      return threshold;
    }
  }));
  let l = 1;
  recordStep(3, () => ({
    get nums() {
      return nums;
    },
    get threshold() {
      return threshold;
    },
    get l() {
      return l;
    }
  }));
  let r = Math.max(...nums);
  recordStep(4, () => ({
    get nums() {
      return nums;
    },
    get threshold() {
      return threshold;
    },
    get l() {
      return l;
    },
    get r() {
      return r;
    }
  }));
  while (l < r) {
    recordStep(5, () => ({
      get nums() {
        return nums;
      },
      get threshold() {
        return threshold;
      },
      get l() {
        return l;
      },
      get r() {
        return r;
      }
    }));
    const mid = l + r >> 1;
    recordStep(6, () => ({
      get mid() {
        return mid;
      },
      get nums() {
        return nums;
      },
      get threshold() {
        return threshold;
      },
      get l() {
        return l;
      },
      get r() {
        return r;
      }
    }));
    const s = nums.reduce((acc, x) => acc + Math.ceil(x / mid), 0);
    recordStep(7, () => ({
      get mid() {
        return mid;
      },
      get s() {
        return s;
      },
      get nums() {
        return nums;
      },
      get threshold() {
        return threshold;
      },
      get l() {
        return l;
      },
      get r() {
        return r;
      }
    }));
    if (s <= threshold) {
      recordStep(8, () => ({
        get mid() {
          return mid;
        },
        get s() {
          return s;
        },
        get nums() {
          return nums;
        },
        get threshold() {
          return threshold;
        },
        get l() {
          return l;
        },
        get r() {
          return r;
        }
      }));
      r = mid;
    } else {
      recordStep(10, () => ({
        get mid() {
          return mid;
        },
        get s() {
          return s;
        },
        get nums() {
          return nums;
        },
        get threshold() {
          return threshold;
        },
        get l() {
          return l;
        },
        get r() {
          return r;
        }
      }));
      l = mid + 1;
    }
  }
  recordStep(13, () => ({
    get nums() {
      return nums;
    },
    get threshold() {
      return threshold;
    },
    get l() {
      return l;
    },
    get r() {
      return r;
    }
  }));
  return l;
}
return smallestDivisor;
},
  1482(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function minDays(bloomDay, m, k) {
  recordStep(2, () => ({
    get bloomDay() {
      return bloomDay;
    },
    get m() {
      return m;
    },
    get k() {
      return k;
    }
  }));
  const mx = Math.max(...bloomDay);
  recordStep(3, () => ({
    get bloomDay() {
      return bloomDay;
    },
    get m() {
      return m;
    },
    get k() {
      return k;
    },
    get mx() {
      return mx;
    }
  }));
  let [l, r] = [1, mx + 1];
  recordStep(4, () => ({
    get bloomDay() {
      return bloomDay;
    },
    get m() {
      return m;
    },
    get k() {
      return k;
    },
    get mx() {
      return mx;
    },
    get l() {
      return l;
    },
    get r() {
      return r;
    }
  }));
  const check = days => {
    recordStep(5, () => ({
      get days() {
        return days;
      },
      get bloomDay() {
        return bloomDay;
      },
      get m() {
        return m;
      },
      get k() {
        return k;
      },
      get mx() {
        return mx;
      },
      get l() {
        return l;
      },
      get r() {
        return r;
      },
      get check() {
        return check;
      }
    }));
    let [cnt, cur] = [0, 0];
    recordStep(6, () => ({
      get days() {
        return days;
      },
      get cnt() {
        return cnt;
      },
      get cur() {
        return cur;
      },
      get bloomDay() {
        return bloomDay;
      },
      get m() {
        return m;
      },
      get k() {
        return k;
      },
      get mx() {
        return mx;
      },
      get l() {
        return l;
      },
      get r() {
        return r;
      },
      get check() {
        return check;
      }
    }));
    for (const x of bloomDay) {
      recordStep(7, () => ({
        get x() {
          return x;
        },
        get days() {
          return days;
        },
        get cnt() {
          return cnt;
        },
        get cur() {
          return cur;
        },
        get bloomDay() {
          return bloomDay;
        },
        get m() {
          return m;
        },
        get k() {
          return k;
        },
        get mx() {
          return mx;
        },
        get l() {
          return l;
        },
        get r() {
          return r;
        },
        get check() {
          return check;
        }
      }));
      cur = x <= days ? cur + 1 : 0;
      recordStep(8, () => ({
        get x() {
          return x;
        },
        get days() {
          return days;
        },
        get cnt() {
          return cnt;
        },
        get cur() {
          return cur;
        },
        get bloomDay() {
          return bloomDay;
        },
        get m() {
          return m;
        },
        get k() {
          return k;
        },
        get mx() {
          return mx;
        },
        get l() {
          return l;
        },
        get r() {
          return r;
        },
        get check() {
          return check;
        }
      }));
      if (cur === k) {
        recordStep(9, () => ({
          get x() {
            return x;
          },
          get days() {
            return days;
          },
          get cnt() {
            return cnt;
          },
          get cur() {
            return cur;
          },
          get bloomDay() {
            return bloomDay;
          },
          get m() {
            return m;
          },
          get k() {
            return k;
          },
          get mx() {
            return mx;
          },
          get l() {
            return l;
          },
          get r() {
            return r;
          },
          get check() {
            return check;
          }
        }));
        cnt++;
        recordStep(10, () => ({
          get x() {
            return x;
          },
          get days() {
            return days;
          },
          get cnt() {
            return cnt;
          },
          get cur() {
            return cur;
          },
          get bloomDay() {
            return bloomDay;
          },
          get m() {
            return m;
          },
          get k() {
            return k;
          },
          get mx() {
            return mx;
          },
          get l() {
            return l;
          },
          get r() {
            return r;
          },
          get check() {
            return check;
          }
        }));
        cur = 0;
      }
    }
    recordStep(13, () => ({
      get days() {
        return days;
      },
      get cnt() {
        return cnt;
      },
      get cur() {
        return cur;
      },
      get bloomDay() {
        return bloomDay;
      },
      get m() {
        return m;
      },
      get k() {
        return k;
      },
      get mx() {
        return mx;
      },
      get l() {
        return l;
      },
      get r() {
        return r;
      },
      get check() {
        return check;
      }
    }));
    return cnt >= m;
  };
  recordStep(15, () => ({
    get bloomDay() {
      return bloomDay;
    },
    get m() {
      return m;
    },
    get k() {
      return k;
    },
    get mx() {
      return mx;
    },
    get l() {
      return l;
    },
    get r() {
      return r;
    },
    get check() {
      return check;
    }
  }));
  while (l < r) {
    recordStep(16, () => ({
      get bloomDay() {
        return bloomDay;
      },
      get m() {
        return m;
      },
      get k() {
        return k;
      },
      get mx() {
        return mx;
      },
      get l() {
        return l;
      },
      get r() {
        return r;
      },
      get check() {
        return check;
      }
    }));
    const mid = l + r >> 1;
    recordStep(17, () => ({
      get mid() {
        return mid;
      },
      get bloomDay() {
        return bloomDay;
      },
      get m() {
        return m;
      },
      get k() {
        return k;
      },
      get mx() {
        return mx;
      },
      get l() {
        return l;
      },
      get r() {
        return r;
      },
      get check() {
        return check;
      }
    }));
    if (check(mid)) {
      recordStep(18, () => ({
        get mid() {
          return mid;
        },
        get bloomDay() {
          return bloomDay;
        },
        get m() {
          return m;
        },
        get k() {
          return k;
        },
        get mx() {
          return mx;
        },
        get l() {
          return l;
        },
        get r() {
          return r;
        },
        get check() {
          return check;
        }
      }));
      r = mid;
    } else {
      recordStep(20, () => ({
        get mid() {
          return mid;
        },
        get bloomDay() {
          return bloomDay;
        },
        get m() {
          return m;
        },
        get k() {
          return k;
        },
        get mx() {
          return mx;
        },
        get l() {
          return l;
        },
        get r() {
          return r;
        },
        get check() {
          return check;
        }
      }));
      l = mid + 1;
    }
  }
  recordStep(23, () => ({
    get bloomDay() {
      return bloomDay;
    },
    get m() {
      return m;
    },
    get k() {
      return k;
    },
    get mx() {
      return mx;
    },
    get l() {
      return l;
    },
    get r() {
      return r;
    },
    get check() {
      return check;
    }
  }));
  return l > mx ? -1 : l;
}
return minDays;
},
  1(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function twoSum(nums, target) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    },
    get target() {
      return target;
    }
  }));
  const d = new Map();
  recordStep(3, () => ({
    get nums() {
      return nums;
    },
    get target() {
      return target;
    },
    get d() {
      return d;
    }
  }));
  for (let i = 0; i < nums.length; ++i) {
    recordStep(4, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get target() {
        return target;
      },
      get d() {
        return d;
      }
    }));
    const x = nums[i];
    recordStep(5, () => ({
      get x() {
        return x;
      },
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get target() {
        return target;
      },
      get d() {
        return d;
      }
    }));
    const y = target - x;
    recordStep(6, () => ({
      get x() {
        return x;
      },
      get y() {
        return y;
      },
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get target() {
        return target;
      },
      get d() {
        return d;
      }
    }));
    if (d.has(y)) {
      recordStep(7, () => ({
        get x() {
          return x;
        },
        get y() {
          return y;
        },
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get target() {
          return target;
        },
        get d() {
          return d;
        }
      }));
      return [d.get(y), i];
    }
    recordStep(9, () => ({
      get x() {
        return x;
      },
      get y() {
        return y;
      },
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get target() {
        return target;
      },
      get d() {
        return d;
      }
    }));
    d.set(x, i);
  }
  recordStep(11, () => ({
    get nums() {
      return nums;
    },
    get target() {
      return target;
    },
    get d() {
      return d;
    }
  }));
  return [];
}
return twoSum;
},
  49(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function groupAnagrams(strs) {
  recordStep(2, () => ({
    get strs() {
      return strs;
    }
  }));
  const groups = new Map();
  recordStep(3, () => ({
    get strs() {
      return strs;
    },
    get groups() {
      return groups;
    }
  }));
  for (const word of strs) {
    recordStep(4, () => ({
      get word() {
        return word;
      },
      get strs() {
        return strs;
      },
      get groups() {
        return groups;
      }
    }));
    const counts = Array(26).fill(0);
    recordStep(5, () => ({
      get counts() {
        return counts;
      },
      get word() {
        return word;
      },
      get strs() {
        return strs;
      },
      get groups() {
        return groups;
      }
    }));
    for (const ch of word) {
      recordStep(5, () => ({
        get ch() {
          return ch;
        },
        get counts() {
          return counts;
        },
        get word() {
          return word;
        },
        get strs() {
          return strs;
        },
        get groups() {
          return groups;
        }
      }));
      counts[ch.charCodeAt(0) - 97]++;
    }
    recordStep(6, () => ({
      get counts() {
        return counts;
      },
      get word() {
        return word;
      },
      get strs() {
        return strs;
      },
      get groups() {
        return groups;
      }
    }));
    const key = counts.join(',');
    recordStep(7, () => ({
      get counts() {
        return counts;
      },
      get key() {
        return key;
      },
      get word() {
        return word;
      },
      get strs() {
        return strs;
      },
      get groups() {
        return groups;
      }
    }));
    if (!groups.has(key)) {
      recordStep(7, () => ({
        get counts() {
          return counts;
        },
        get key() {
          return key;
        },
        get word() {
          return word;
        },
        get strs() {
          return strs;
        },
        get groups() {
          return groups;
        }
      }));
      groups.set(key, []);
    }
    recordStep(8, () => ({
      get counts() {
        return counts;
      },
      get key() {
        return key;
      },
      get word() {
        return word;
      },
      get strs() {
        return strs;
      },
      get groups() {
        return groups;
      }
    }));
    groups.get(key).push(word);
  }
  recordStep(10, () => ({
    get strs() {
      return strs;
    },
    get groups() {
      return groups;
    }
  }));
  return [...groups.values()];
}
return groupAnagrams;
},
  128(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function longestConsecutive(nums) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    }
  }));
  const s = new Set(nums);
  recordStep(3, () => ({
    get nums() {
      return nums;
    },
    get s() {
      return s;
    }
  }));
  let ans = 0;
  recordStep(4, () => ({
    get nums() {
      return nums;
    },
    get s() {
      return s;
    },
    get ans() {
      return ans;
    }
  }));
  const d = new Map();
  recordStep(5, () => ({
    get nums() {
      return nums;
    },
    get s() {
      return s;
    },
    get ans() {
      return ans;
    },
    get d() {
      return d;
    }
  }));
  for (const x of nums) {
    recordStep(6, () => ({
      get x() {
        return x;
      },
      get nums() {
        return nums;
      },
      get s() {
        return s;
      },
      get ans() {
        return ans;
      },
      get d() {
        return d;
      }
    }));
    let y = x;
    recordStep(7, () => ({
      get y() {
        return y;
      },
      get x() {
        return x;
      },
      get nums() {
        return nums;
      },
      get s() {
        return s;
      },
      get ans() {
        return ans;
      },
      get d() {
        return d;
      }
    }));
    while (s.has(y)) {
      recordStep(8, () => ({
        get y() {
          return y;
        },
        get x() {
          return x;
        },
        get nums() {
          return nums;
        },
        get s() {
          return s;
        },
        get ans() {
          return ans;
        },
        get d() {
          return d;
        }
      }));
      s.delete(y++);
    }
    recordStep(10, () => ({
      get y() {
        return y;
      },
      get x() {
        return x;
      },
      get nums() {
        return nums;
      },
      get s() {
        return s;
      },
      get ans() {
        return ans;
      },
      get d() {
        return d;
      }
    }));
    d.set(x, (d.get(y) || 0) + (y - x));
    recordStep(11, () => ({
      get y() {
        return y;
      },
      get x() {
        return x;
      },
      get nums() {
        return nums;
      },
      get s() {
        return s;
      },
      get ans() {
        return ans;
      },
      get d() {
        return d;
      }
    }));
    ans = Math.max(ans, d.get(x));
  }
  recordStep(13, () => ({
    get nums() {
      return nums;
    },
    get s() {
      return s;
    },
    get ans() {
      return ans;
    },
    get d() {
      return d;
    }
  }));
  return ans;
}
return longestConsecutive;
},
  217(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function containsDuplicate(nums) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    }
  }));
  const seen = new Set();
  recordStep(3, () => ({
    get nums() {
      return nums;
    },
    get seen() {
      return seen;
    }
  }));
  for (const value of nums) {
    recordStep(4, () => ({
      get value() {
        return value;
      },
      get nums() {
        return nums;
      },
      get seen() {
        return seen;
      }
    }));
    if (seen.has(value)) {
      recordStep(4, () => ({
        get value() {
          return value;
        },
        get nums() {
          return nums;
        },
        get seen() {
          return seen;
        }
      }));
      return true;
    }
    recordStep(5, () => ({
      get value() {
        return value;
      },
      get nums() {
        return nums;
      },
      get seen() {
        return seen;
      }
    }));
    seen.add(value);
  }
  recordStep(7, () => ({
    get nums() {
      return nums;
    },
    get seen() {
      return seen;
    }
  }));
  return false;
}
return containsDuplicate;
},
  242(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function isAnagram(s, t) {
  recordStep(2, () => ({
    get s() {
      return s;
    },
    get t() {
      return t;
    }
  }));
  if (s.length !== t.length) {
    recordStep(3, () => ({
      get s() {
        return s;
      },
      get t() {
        return t;
      }
    }));
    return false;
  }
  recordStep(5, () => ({
    get s() {
      return s;
    },
    get t() {
      return t;
    }
  }));
  const cnt = new Array(26).fill(0);
  recordStep(6, () => ({
    get s() {
      return s;
    },
    get t() {
      return t;
    },
    get cnt() {
      return cnt;
    }
  }));
  for (let i = 0; i < s.length; ++i) {
    recordStep(7, () => ({
      get i() {
        return i;
      },
      get s() {
        return s;
      },
      get t() {
        return t;
      },
      get cnt() {
        return cnt;
      }
    }));
    ++cnt[s.charCodeAt(i) - 'a'.charCodeAt(0)];
    recordStep(8, () => ({
      get i() {
        return i;
      },
      get s() {
        return s;
      },
      get t() {
        return t;
      },
      get cnt() {
        return cnt;
      }
    }));
    --cnt[t.charCodeAt(i) - 'a'.charCodeAt(0)];
  }
  recordStep(10, () => ({
    get s() {
      return s;
    },
    get t() {
      return t;
    },
    get cnt() {
      return cnt;
    }
  }));
  return cnt.every(x => x === 0);
}
return isAnagram;
},
  347(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function topKFrequent(nums, k) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    }
  }));
  const count = new Map(),
    buckets = Array.from({
      length: nums.length + 1
    }, () => []);
  recordStep(4, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get count() {
      return count;
    },
    get buckets() {
      return buckets;
    }
  }));
  for (const value of nums) {
    recordStep(4, () => ({
      get value() {
        return value;
      },
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get count() {
        return count;
      },
      get buckets() {
        return buckets;
      }
    }));
    count.set(value, (count.get(value) || 0) + 1);
  }
  recordStep(5, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get count() {
      return count;
    },
    get buckets() {
      return buckets;
    }
  }));
  for (const [value, frequency] of count) {
    recordStep(5, () => ({
      get value() {
        return value;
      },
      get frequency() {
        return frequency;
      },
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get count() {
        return count;
      },
      get buckets() {
        return buckets;
      }
    }));
    buckets[frequency].push(value);
  }
  recordStep(6, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get count() {
      return count;
    },
    get buckets() {
      return buckets;
    }
  }));
  const answer = [];
  recordStep(7, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get count() {
      return count;
    },
    get buckets() {
      return buckets;
    },
    get answer() {
      return answer;
    }
  }));
  for (let frequency = nums.length; frequency > 0; frequency--) {
    recordStep(8, () => ({
      get frequency() {
        return frequency;
      },
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get count() {
        return count;
      },
      get buckets() {
        return buckets;
      },
      get answer() {
        return answer;
      }
    }));
    for (const value of buckets[frequency]) {
      recordStep(9, () => ({
        get value() {
          return value;
        },
        get frequency() {
          return frequency;
        },
        get nums() {
          return nums;
        },
        get k() {
          return k;
        },
        get count() {
          return count;
        },
        get buckets() {
          return buckets;
        },
        get answer() {
          return answer;
        }
      }));
      answer.push(value);
      recordStep(10, () => ({
        get value() {
          return value;
        },
        get frequency() {
          return frequency;
        },
        get nums() {
          return nums;
        },
        get k() {
          return k;
        },
        get count() {
          return count;
        },
        get buckets() {
          return buckets;
        },
        get answer() {
          return answer;
        }
      }));
      if (answer.length === k) {
        recordStep(10, () => ({
          get value() {
            return value;
          },
          get frequency() {
            return frequency;
          },
          get nums() {
            return nums;
          },
          get k() {
            return k;
          },
          get count() {
            return count;
          },
          get buckets() {
            return buckets;
          },
          get answer() {
            return answer;
          }
        }));
        return answer;
      }
    }
  }
  recordStep(13, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get count() {
      return count;
    },
    get buckets() {
      return buckets;
    },
    get answer() {
      return answer;
    }
  }));
  return answer;
}
return topKFrequent;
},
  303(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
class NumArray {
  s;
  constructor(nums) {
    recordStep(4, () => ({
      get nums() {
        return nums;
      },
      instance: this
    }));
    const n = nums.length;
    recordStep(5, () => ({
      get nums() {
        return nums;
      },
      get n() {
        return n;
      },
      instance: this
    }));
    this.s = Array(n + 1).fill(0);
    recordStep(6, () => ({
      get nums() {
        return nums;
      },
      get n() {
        return n;
      },
      instance: this
    }));
    for (let i = 0; i < n; ++i) {
      recordStep(7, () => ({
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get n() {
          return n;
        },
        instance: this
      }));
      this.s[i + 1] = this.s[i] + nums[i];
    }
  }
  sumRange(left, right) {
    recordStep(11, () => ({
      get left() {
        return left;
      },
      get right() {
        return right;
      },
      instance: this
    }));
    return this.s[right + 1] - this.s[left];
  }
}
return NumArray;
},
  560(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function subarraySum(nums, k) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    }
  }));
  const cnt = new Map();
  recordStep(3, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get cnt() {
      return cnt;
    }
  }));
  cnt.set(0, 1);
  recordStep(4, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get cnt() {
      return cnt;
    }
  }));
  let [ans, s] = [0, 0];
  recordStep(5, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get cnt() {
      return cnt;
    },
    get ans() {
      return ans;
    },
    get s() {
      return s;
    }
  }));
  for (const x of nums) {
    recordStep(6, () => ({
      get x() {
        return x;
      },
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get cnt() {
        return cnt;
      },
      get ans() {
        return ans;
      },
      get s() {
        return s;
      }
    }));
    s += x;
    recordStep(7, () => ({
      get x() {
        return x;
      },
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get cnt() {
        return cnt;
      },
      get ans() {
        return ans;
      },
      get s() {
        return s;
      }
    }));
    ans += cnt.get(s - k) || 0;
    recordStep(8, () => ({
      get x() {
        return x;
      },
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get cnt() {
        return cnt;
      },
      get ans() {
        return ans;
      },
      get s() {
        return s;
      }
    }));
    cnt.set(s, (cnt.get(s) || 0) + 1);
  }
  recordStep(10, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get cnt() {
      return cnt;
    },
    get ans() {
      return ans;
    },
    get s() {
      return s;
    }
  }));
  return ans;
}
return subarraySum;
},
  724(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function pivotIndex(nums) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    }
  }));
  let left = 0,
    right = nums.reduce((a, b) => a + b);
  recordStep(4, () => ({
    get nums() {
      return nums;
    },
    get left() {
      return left;
    },
    get right() {
      return right;
    }
  }));
  for (let i = 0; i < nums.length; ++i) {
    recordStep(5, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      }
    }));
    right -= nums[i];
    recordStep(6, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      }
    }));
    if (left == right) {
      recordStep(7, () => ({
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get left() {
          return left;
        },
        get right() {
          return right;
        }
      }));
      return i;
    }
    recordStep(9, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      }
    }));
    left += nums[i];
  }
  recordStep(11, () => ({
    get nums() {
      return nums;
    },
    get left() {
      return left;
    },
    get right() {
      return right;
    }
  }));
  return -1;
}
return pivotIndex;
},
  930(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function numSubarraysWithSum(nums, goal) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    },
    get goal() {
      return goal;
    }
  }));
  const counts = new Map([[0, 1]]);
  recordStep(3, () => ({
    get nums() {
      return nums;
    },
    get goal() {
      return goal;
    },
    get counts() {
      return counts;
    }
  }));
  let prefix = 0,
    total = 0;
  recordStep(5, () => ({
    get nums() {
      return nums;
    },
    get goal() {
      return goal;
    },
    get counts() {
      return counts;
    },
    get prefix() {
      return prefix;
    },
    get total() {
      return total;
    }
  }));
  for (const value of nums) {
    recordStep(6, () => ({
      get value() {
        return value;
      },
      get nums() {
        return nums;
      },
      get goal() {
        return goal;
      },
      get counts() {
        return counts;
      },
      get prefix() {
        return prefix;
      },
      get total() {
        return total;
      }
    }));
    prefix += value;
    recordStep(7, () => ({
      get value() {
        return value;
      },
      get nums() {
        return nums;
      },
      get goal() {
        return goal;
      },
      get counts() {
        return counts;
      },
      get prefix() {
        return prefix;
      },
      get total() {
        return total;
      }
    }));
    total += counts.get(prefix - goal) || 0;
    recordStep(8, () => ({
      get value() {
        return value;
      },
      get nums() {
        return nums;
      },
      get goal() {
        return goal;
      },
      get counts() {
        return counts;
      },
      get prefix() {
        return prefix;
      },
      get total() {
        return total;
      }
    }));
    counts.set(prefix, 1 + (counts.get(prefix) || 0));
  }
  recordStep(10, () => ({
    get nums() {
      return nums;
    },
    get goal() {
      return goal;
    },
    get counts() {
      return counts;
    },
    get prefix() {
      return prefix;
    },
    get total() {
      return total;
    }
  }));
  return total;
}
return numSubarraysWithSum;
},
  974(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function subarraysDivByK(nums, k) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    }
  }));
  const cnt = {
    0: 1
  };
  recordStep(3, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get cnt() {
      return cnt;
    }
  }));
  let s = 0;
  recordStep(4, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get cnt() {
      return cnt;
    },
    get s() {
      return s;
    }
  }));
  let ans = 0;
  recordStep(5, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get cnt() {
      return cnt;
    },
    get s() {
      return s;
    },
    get ans() {
      return ans;
    }
  }));
  for (const x of nums) {
    recordStep(6, () => ({
      get x() {
        return x;
      },
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get cnt() {
        return cnt;
      },
      get s() {
        return s;
      },
      get ans() {
        return ans;
      }
    }));
    s = ((s + x) % k + k) % k;
    recordStep(7, () => ({
      get x() {
        return x;
      },
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get cnt() {
        return cnt;
      },
      get s() {
        return s;
      },
      get ans() {
        return ans;
      }
    }));
    ans += cnt[s] || 0;
    recordStep(8, () => ({
      get x() {
        return x;
      },
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get cnt() {
        return cnt;
      },
      get s() {
        return s;
      },
      get ans() {
        return ans;
      }
    }));
    cnt[s] = (cnt[s] || 0) + 1;
  }
  recordStep(10, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get cnt() {
      return cnt;
    },
    get s() {
      return s;
    },
    get ans() {
      return ans;
    }
  }));
  return ans;
}
return subarraysDivByK;
},
  523(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function checkSubarraySum(nums, k) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    }
  }));
  const d = {
    0: -1
  };
  recordStep(3, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get d() {
      return d;
    }
  }));
  let s = 0;
  recordStep(4, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get d() {
      return d;
    },
    get s() {
      return s;
    }
  }));
  for (let i = 0; i < nums.length; ++i) {
    recordStep(5, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get d() {
        return d;
      },
      get s() {
        return s;
      }
    }));
    s = (s + nums[i]) % k;
    recordStep(6, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get d() {
        return d;
      },
      get s() {
        return s;
      }
    }));
    if (!d.hasOwnProperty(s)) {
      recordStep(7, () => ({
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get k() {
          return k;
        },
        get d() {
          return d;
        },
        get s() {
          return s;
        }
      }));
      d[s] = i;
    } else if (i - d[s] > 1) {
      recordStep(9, () => ({
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get k() {
          return k;
        },
        get d() {
          return d;
        },
        get s() {
          return s;
        }
      }));
      return true;
    }
  }
  recordStep(12, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get d() {
      return d;
    },
    get s() {
      return s;
    }
  }));
  return false;
}
return checkSubarraySum;
},
  370(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function getModifiedArray(length, updates) {
  recordStep(2, () => ({
    get length() {
      return length;
    },
    get updates() {
      return updates;
    }
  }));
  const d = Array(length).fill(0);
  recordStep(3, () => ({
    get length() {
      return length;
    },
    get updates() {
      return updates;
    },
    get d() {
      return d;
    }
  }));
  for (const [l, r, c] of updates) {
    recordStep(4, () => ({
      get l() {
        return l;
      },
      get r() {
        return r;
      },
      get c() {
        return c;
      },
      get length() {
        return length;
      },
      get updates() {
        return updates;
      },
      get d() {
        return d;
      }
    }));
    d[l] += c;
    recordStep(5, () => ({
      get l() {
        return l;
      },
      get r() {
        return r;
      },
      get c() {
        return c;
      },
      get length() {
        return length;
      },
      get updates() {
        return updates;
      },
      get d() {
        return d;
      }
    }));
    if (r + 1 < length) {
      recordStep(6, () => ({
        get l() {
          return l;
        },
        get r() {
          return r;
        },
        get c() {
          return c;
        },
        get length() {
          return length;
        },
        get updates() {
          return updates;
        },
        get d() {
          return d;
        }
      }));
      d[r + 1] -= c;
    }
  }
  recordStep(9, () => ({
    get length() {
      return length;
    },
    get updates() {
      return updates;
    },
    get d() {
      return d;
    }
  }));
  for (let i = 1; i < length; ++i) {
    recordStep(10, () => ({
      get i() {
        return i;
      },
      get length() {
        return length;
      },
      get updates() {
        return updates;
      },
      get d() {
        return d;
      }
    }));
    d[i] += d[i - 1];
  }
  recordStep(12, () => ({
    get length() {
      return length;
    },
    get updates() {
      return updates;
    },
    get d() {
      return d;
    }
  }));
  return d;
}
return getModifiedArray;
},
  1094(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function carPooling(trips, capacity) {
  recordStep(2, () => ({
    get trips() {
      return trips;
    },
    get capacity() {
      return capacity;
    }
  }));
  const mx = Math.max(...trips.map(([,, t]) => t));
  recordStep(3, () => ({
    get trips() {
      return trips;
    },
    get capacity() {
      return capacity;
    },
    get mx() {
      return mx;
    }
  }));
  const d = Array(mx + 1).fill(0);
  recordStep(4, () => ({
    get trips() {
      return trips;
    },
    get capacity() {
      return capacity;
    },
    get mx() {
      return mx;
    },
    get d() {
      return d;
    }
  }));
  for (const [x, f, t] of trips) {
    recordStep(5, () => ({
      get x() {
        return x;
      },
      get f() {
        return f;
      },
      get t() {
        return t;
      },
      get trips() {
        return trips;
      },
      get capacity() {
        return capacity;
      },
      get mx() {
        return mx;
      },
      get d() {
        return d;
      }
    }));
    d[f] += x;
    recordStep(6, () => ({
      get x() {
        return x;
      },
      get f() {
        return f;
      },
      get t() {
        return t;
      },
      get trips() {
        return trips;
      },
      get capacity() {
        return capacity;
      },
      get mx() {
        return mx;
      },
      get d() {
        return d;
      }
    }));
    d[t] -= x;
  }
  recordStep(8, () => ({
    get trips() {
      return trips;
    },
    get capacity() {
      return capacity;
    },
    get mx() {
      return mx;
    },
    get d() {
      return d;
    }
  }));
  let s = 0;
  recordStep(9, () => ({
    get trips() {
      return trips;
    },
    get capacity() {
      return capacity;
    },
    get mx() {
      return mx;
    },
    get d() {
      return d;
    },
    get s() {
      return s;
    }
  }));
  for (const x of d) {
    recordStep(10, () => ({
      get x() {
        return x;
      },
      get trips() {
        return trips;
      },
      get capacity() {
        return capacity;
      },
      get mx() {
        return mx;
      },
      get d() {
        return d;
      },
      get s() {
        return s;
      }
    }));
    s += x;
    recordStep(11, () => ({
      get x() {
        return x;
      },
      get trips() {
        return trips;
      },
      get capacity() {
        return capacity;
      },
      get mx() {
        return mx;
      },
      get d() {
        return d;
      },
      get s() {
        return s;
      }
    }));
    if (s > capacity) {
      recordStep(12, () => ({
        get x() {
          return x;
        },
        get trips() {
          return trips;
        },
        get capacity() {
          return capacity;
        },
        get mx() {
          return mx;
        },
        get d() {
          return d;
        },
        get s() {
          return s;
        }
      }));
      return false;
    }
  }
  recordStep(15, () => ({
    get trips() {
      return trips;
    },
    get capacity() {
      return capacity;
    },
    get mx() {
      return mx;
    },
    get d() {
      return d;
    },
    get s() {
      return s;
    }
  }));
  return true;
}
return carPooling;
},
  1109(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function corpFlightBookings(bookings, n) {
  recordStep(2, () => ({
    get bookings() {
      return bookings;
    },
    get n() {
      return n;
    }
  }));
  const seats = Array(n).fill(0);
  recordStep(3, () => ({
    get bookings() {
      return bookings;
    },
    get n() {
      return n;
    },
    get seats() {
      return seats;
    }
  }));
  for (const [first, last, count] of bookings) {
    recordStep(4, () => ({
      get first() {
        return first;
      },
      get last() {
        return last;
      },
      get count() {
        return count;
      },
      get bookings() {
        return bookings;
      },
      get n() {
        return n;
      },
      get seats() {
        return seats;
      }
    }));
    seats[first - 1] += count;
    recordStep(5, () => ({
      get first() {
        return first;
      },
      get last() {
        return last;
      },
      get count() {
        return count;
      },
      get bookings() {
        return bookings;
      },
      get n() {
        return n;
      },
      get seats() {
        return seats;
      }
    }));
    if (last < n) {
      recordStep(5, () => ({
        get first() {
          return first;
        },
        get last() {
          return last;
        },
        get count() {
          return count;
        },
        get bookings() {
          return bookings;
        },
        get n() {
          return n;
        },
        get seats() {
          return seats;
        }
      }));
      seats[last] -= count;
    }
  }
  recordStep(7, () => ({
    get bookings() {
      return bookings;
    },
    get n() {
      return n;
    },
    get seats() {
      return seats;
    }
  }));
  for (let i = 1; i < n; i++) {
    recordStep(7, () => ({
      get i() {
        return i;
      },
      get bookings() {
        return bookings;
      },
      get n() {
        return n;
      },
      get seats() {
        return seats;
      }
    }));
    seats[i] += seats[i - 1];
  }
  recordStep(8, () => ({
    get bookings() {
      return bookings;
    },
    get n() {
      return n;
    },
    get seats() {
      return seats;
    }
  }));
  return seats;
}
return corpFlightBookings;
},
  1893(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function isCovered(ranges, left, right) {
  recordStep(2, () => ({
    get ranges() {
      return ranges;
    },
    get left() {
      return left;
    },
    get right() {
      return right;
    }
  }));
  const diff = Array(52).fill(0);
  recordStep(3, () => ({
    get ranges() {
      return ranges;
    },
    get left() {
      return left;
    },
    get right() {
      return right;
    },
    get diff() {
      return diff;
    }
  }));
  for (const [l, r] of ranges) {
    recordStep(4, () => ({
      get l() {
        return l;
      },
      get r() {
        return r;
      },
      get ranges() {
        return ranges;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      },
      get diff() {
        return diff;
      }
    }));
    ++diff[l];
    recordStep(5, () => ({
      get l() {
        return l;
      },
      get r() {
        return r;
      },
      get ranges() {
        return ranges;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      },
      get diff() {
        return diff;
      }
    }));
    --diff[r + 1];
  }
  recordStep(7, () => ({
    get ranges() {
      return ranges;
    },
    get left() {
      return left;
    },
    get right() {
      return right;
    },
    get diff() {
      return diff;
    }
  }));
  let s = 0;
  recordStep(8, () => ({
    get ranges() {
      return ranges;
    },
    get left() {
      return left;
    },
    get right() {
      return right;
    },
    get diff() {
      return diff;
    },
    get s() {
      return s;
    }
  }));
  for (let i = 0; i < diff.length; ++i) {
    recordStep(9, () => ({
      get i() {
        return i;
      },
      get ranges() {
        return ranges;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      },
      get diff() {
        return diff;
      },
      get s() {
        return s;
      }
    }));
    s += diff[i];
    recordStep(10, () => ({
      get i() {
        return i;
      },
      get ranges() {
        return ranges;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      },
      get diff() {
        return diff;
      },
      get s() {
        return s;
      }
    }));
    if (s <= 0 && left <= i && i <= right) {
      recordStep(11, () => ({
        get i() {
          return i;
        },
        get ranges() {
          return ranges;
        },
        get left() {
          return left;
        },
        get right() {
          return right;
        },
        get diff() {
          return diff;
        },
        get s() {
          return s;
        }
      }));
      return false;
    }
  }
  recordStep(14, () => ({
    get ranges() {
      return ranges;
    },
    get left() {
      return left;
    },
    get right() {
      return right;
    },
    get diff() {
      return diff;
    },
    get s() {
      return s;
    }
  }));
  return true;
}
return isCovered;
},
  1943(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function splitPainting(segments) {
  recordStep(2, () => ({
    get segments() {
      return segments;
    }
  }));
  const change = new Map();
  recordStep(3, () => ({
    get segments() {
      return segments;
    },
    get change() {
      return change;
    }
  }));
  for (const [left, right, color] of segments) {
    recordStep(4, () => ({
      get left() {
        return left;
      },
      get right() {
        return right;
      },
      get color() {
        return color;
      },
      get segments() {
        return segments;
      },
      get change() {
        return change;
      }
    }));
    change.set(left, (change.get(left) || 0) + color);
    recordStep(5, () => ({
      get left() {
        return left;
      },
      get right() {
        return right;
      },
      get color() {
        return color;
      },
      get segments() {
        return segments;
      },
      get change() {
        return change;
      }
    }));
    change.set(right, (change.get(right) || 0) - color);
  }
  recordStep(7, () => ({
    get segments() {
      return segments;
    },
    get change() {
      return change;
    }
  }));
  let previous = 0,
    color = 0;
  recordStep(9, () => ({
    get segments() {
      return segments;
    },
    get change() {
      return change;
    },
    get previous() {
      return previous;
    },
    get color() {
      return color;
    }
  }));
  const answer = [];
  recordStep(10, () => ({
    get segments() {
      return segments;
    },
    get change() {
      return change;
    },
    get previous() {
      return previous;
    },
    get color() {
      return color;
    },
    get answer() {
      return answer;
    }
  }));
  for (const x of [...change.keys()].sort((a, b) => a - b)) {
    recordStep(11, () => ({
      get x() {
        return x;
      },
      get segments() {
        return segments;
      },
      get change() {
        return change;
      },
      get previous() {
        return previous;
      },
      get color() {
        return color;
      },
      get answer() {
        return answer;
      }
    }));
    if (color && previous < x) {
      recordStep(11, () => ({
        get x() {
          return x;
        },
        get segments() {
          return segments;
        },
        get change() {
          return change;
        },
        get previous() {
          return previous;
        },
        get color() {
          return color;
        },
        get answer() {
          return answer;
        }
      }));
      answer.push([previous, x, color]);
    }
    recordStep(12, () => ({
      get x() {
        return x;
      },
      get segments() {
        return segments;
      },
      get change() {
        return change;
      },
      get previous() {
        return previous;
      },
      get color() {
        return color;
      },
      get answer() {
        return answer;
      }
    }));
    color += change.get(x);
    recordStep(13, () => ({
      get x() {
        return x;
      },
      get segments() {
        return segments;
      },
      get change() {
        return change;
      },
      get previous() {
        return previous;
      },
      get color() {
        return color;
      },
      get answer() {
        return answer;
      }
    }));
    previous = x;
  }
  recordStep(15, () => ({
    get segments() {
      return segments;
    },
    get change() {
      return change;
    },
    get previous() {
      return previous;
    },
    get color() {
      return color;
    },
    get answer() {
      return answer;
    }
  }));
  return answer;
}
return splitPainting;
},
  2381(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function shiftingLetters(s, shifts) {
  recordStep(2, () => ({
    get s() {
      return s;
    },
    get shifts() {
      return shifts;
    }
  }));
  const n = s.length;
  recordStep(3, () => ({
    get s() {
      return s;
    },
    get shifts() {
      return shifts;
    },
    get n() {
      return n;
    }
  }));
  const d = new Array(n + 1).fill(0);
  recordStep(4, () => ({
    get s() {
      return s;
    },
    get shifts() {
      return shifts;
    },
    get n() {
      return n;
    },
    get d() {
      return d;
    }
  }));
  for (let [i, j, v] of shifts) {
    recordStep(5, () => ({
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get v() {
        return v;
      },
      get s() {
        return s;
      },
      get shifts() {
        return shifts;
      },
      get n() {
        return n;
      },
      get d() {
        return d;
      }
    }));
    if (v === 0) {
      recordStep(6, () => ({
        get i() {
          return i;
        },
        get j() {
          return j;
        },
        get v() {
          return v;
        },
        get s() {
          return s;
        },
        get shifts() {
          return shifts;
        },
        get n() {
          return n;
        },
        get d() {
          return d;
        }
      }));
      v--;
    }
    recordStep(8, () => ({
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get v() {
        return v;
      },
      get s() {
        return s;
      },
      get shifts() {
        return shifts;
      },
      get n() {
        return n;
      },
      get d() {
        return d;
      }
    }));
    d[i] += v;
    recordStep(9, () => ({
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get v() {
        return v;
      },
      get s() {
        return s;
      },
      get shifts() {
        return shifts;
      },
      get n() {
        return n;
      },
      get d() {
        return d;
      }
    }));
    d[j + 1] -= v;
  }
  recordStep(11, () => ({
    get s() {
      return s;
    },
    get shifts() {
      return shifts;
    },
    get n() {
      return n;
    },
    get d() {
      return d;
    }
  }));
  for (let i = 1; i <= n; ++i) {
    recordStep(12, () => ({
      get i() {
        return i;
      },
      get s() {
        return s;
      },
      get shifts() {
        return shifts;
      },
      get n() {
        return n;
      },
      get d() {
        return d;
      }
    }));
    d[i] += d[i - 1];
  }
  recordStep(14, () => ({
    get s() {
      return s;
    },
    get shifts() {
      return shifts;
    },
    get n() {
      return n;
    },
    get d() {
      return d;
    }
  }));
  let ans = '';
  recordStep(15, () => ({
    get s() {
      return s;
    },
    get shifts() {
      return shifts;
    },
    get n() {
      return n;
    },
    get d() {
      return d;
    },
    get ans() {
      return ans;
    }
  }));
  for (let i = 0; i < n; ++i) {
    recordStep(16, () => ({
      get i() {
        return i;
      },
      get s() {
        return s;
      },
      get shifts() {
        return shifts;
      },
      get n() {
        return n;
      },
      get d() {
        return d;
      },
      get ans() {
        return ans;
      }
    }));
    const j = (s.charCodeAt(i) - 'a'.charCodeAt(0) + d[i] % 26 + 26) % 26;
    recordStep(17, () => ({
      get j() {
        return j;
      },
      get i() {
        return i;
      },
      get s() {
        return s;
      },
      get shifts() {
        return shifts;
      },
      get n() {
        return n;
      },
      get d() {
        return d;
      },
      get ans() {
        return ans;
      }
    }));
    ans += String.fromCharCode('a'.charCodeAt(0) + j);
  }
  recordStep(19, () => ({
    get s() {
      return s;
    },
    get shifts() {
      return shifts;
    },
    get n() {
      return n;
    },
    get d() {
      return d;
    },
    get ans() {
      return ans;
    }
  }));
  return ans;
}
return shiftingLetters;
},
  739(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function dailyTemperatures(temperatures) {
  recordStep(2, () => ({
    get temperatures() {
      return temperatures;
    }
  }));
  const n = temperatures.length;
  recordStep(3, () => ({
    get temperatures() {
      return temperatures;
    },
    get n() {
      return n;
    }
  }));
  const ans = Array(n).fill(0);
  recordStep(4, () => ({
    get temperatures() {
      return temperatures;
    },
    get n() {
      return n;
    },
    get ans() {
      return ans;
    }
  }));
  const stk = [];
  recordStep(5, () => ({
    get temperatures() {
      return temperatures;
    },
    get n() {
      return n;
    },
    get ans() {
      return ans;
    },
    get stk() {
      return stk;
    }
  }));
  for (let i = n - 1; ~i; --i) {
    recordStep(6, () => ({
      get i() {
        return i;
      },
      get temperatures() {
        return temperatures;
      },
      get n() {
        return n;
      },
      get ans() {
        return ans;
      },
      get stk() {
        return stk;
      }
    }));
    while (stk.length && temperatures[stk.at(-1)] <= temperatures[i]) {
      recordStep(7, () => ({
        get i() {
          return i;
        },
        get temperatures() {
          return temperatures;
        },
        get n() {
          return n;
        },
        get ans() {
          return ans;
        },
        get stk() {
          return stk;
        }
      }));
      stk.pop();
    }
    recordStep(9, () => ({
      get i() {
        return i;
      },
      get temperatures() {
        return temperatures;
      },
      get n() {
        return n;
      },
      get ans() {
        return ans;
      },
      get stk() {
        return stk;
      }
    }));
    if (stk.length) {
      recordStep(10, () => ({
        get i() {
          return i;
        },
        get temperatures() {
          return temperatures;
        },
        get n() {
          return n;
        },
        get ans() {
          return ans;
        },
        get stk() {
          return stk;
        }
      }));
      ans[i] = stk.at(-1) - i;
    }
    recordStep(12, () => ({
      get i() {
        return i;
      },
      get temperatures() {
        return temperatures;
      },
      get n() {
        return n;
      },
      get ans() {
        return ans;
      },
      get stk() {
        return stk;
      }
    }));
    stk.push(i);
  }
  recordStep(14, () => ({
    get temperatures() {
      return temperatures;
    },
    get n() {
      return n;
    },
    get ans() {
      return ans;
    },
    get stk() {
      return stk;
    }
  }));
  return ans;
}
return dailyTemperatures;
},
  496(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function nextGreaterElement(nums1, nums2) {
  recordStep(2, () => ({
    get nums1() {
      return nums1;
    },
    get nums2() {
      return nums2;
    }
  }));
  const stk = [];
  recordStep(3, () => ({
    get nums1() {
      return nums1;
    },
    get nums2() {
      return nums2;
    },
    get stk() {
      return stk;
    }
  }));
  const d = {};
  recordStep(4, () => ({
    get nums1() {
      return nums1;
    },
    get nums2() {
      return nums2;
    },
    get stk() {
      return stk;
    },
    get d() {
      return d;
    }
  }));
  for (const x of nums2.reverse()) {
    recordStep(5, () => ({
      get x() {
        return x;
      },
      get nums1() {
        return nums1;
      },
      get nums2() {
        return nums2;
      },
      get stk() {
        return stk;
      },
      get d() {
        return d;
      }
    }));
    while (stk.length && stk.at(-1) < x) {
      recordStep(6, () => ({
        get x() {
          return x;
        },
        get nums1() {
          return nums1;
        },
        get nums2() {
          return nums2;
        },
        get stk() {
          return stk;
        },
        get d() {
          return d;
        }
      }));
      stk.pop();
    }
    recordStep(8, () => ({
      get x() {
        return x;
      },
      get nums1() {
        return nums1;
      },
      get nums2() {
        return nums2;
      },
      get stk() {
        return stk;
      },
      get d() {
        return d;
      }
    }));
    d[x] = stk.length ? stk.at(-1) : -1;
    recordStep(9, () => ({
      get x() {
        return x;
      },
      get nums1() {
        return nums1;
      },
      get nums2() {
        return nums2;
      },
      get stk() {
        return stk;
      },
      get d() {
        return d;
      }
    }));
    stk.push(x);
  }
  recordStep(11, () => ({
    get nums1() {
      return nums1;
    },
    get nums2() {
      return nums2;
    },
    get stk() {
      return stk;
    },
    get d() {
      return d;
    }
  }));
  return nums1.map(x => d[x]);
}
return nextGreaterElement;
},
  503(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function nextGreaterElements(nums) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    }
  }));
  const n = nums.length;
  recordStep(3, () => ({
    get nums() {
      return nums;
    },
    get n() {
      return n;
    }
  }));
  const stk = [];
  recordStep(4, () => ({
    get nums() {
      return nums;
    },
    get n() {
      return n;
    },
    get stk() {
      return stk;
    }
  }));
  const ans = Array(n).fill(-1);
  recordStep(5, () => ({
    get nums() {
      return nums;
    },
    get n() {
      return n;
    },
    get stk() {
      return stk;
    },
    get ans() {
      return ans;
    }
  }));
  for (let i = n * 2 - 1; ~i; --i) {
    recordStep(6, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get n() {
        return n;
      },
      get stk() {
        return stk;
      },
      get ans() {
        return ans;
      }
    }));
    const j = i % n;
    recordStep(7, () => ({
      get j() {
        return j;
      },
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get n() {
        return n;
      },
      get stk() {
        return stk;
      },
      get ans() {
        return ans;
      }
    }));
    while (stk.length && stk.at(-1) <= nums[j]) {
      recordStep(8, () => ({
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get n() {
          return n;
        },
        get stk() {
          return stk;
        },
        get ans() {
          return ans;
        }
      }));
      stk.pop();
    }
    recordStep(10, () => ({
      get j() {
        return j;
      },
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get n() {
        return n;
      },
      get stk() {
        return stk;
      },
      get ans() {
        return ans;
      }
    }));
    if (stk.length) {
      recordStep(11, () => ({
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get n() {
          return n;
        },
        get stk() {
          return stk;
        },
        get ans() {
          return ans;
        }
      }));
      ans[j] = stk.at(-1);
    }
    recordStep(13, () => ({
      get j() {
        return j;
      },
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get n() {
        return n;
      },
      get stk() {
        return stk;
      },
      get ans() {
        return ans;
      }
    }));
    stk.push(nums[j]);
  }
  recordStep(15, () => ({
    get nums() {
      return nums;
    },
    get n() {
      return n;
    },
    get stk() {
      return stk;
    },
    get ans() {
      return ans;
    }
  }));
  return ans;
}
return nextGreaterElements;
},
  84(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function largestRectangleArea(heights) {
  recordStep(2, () => ({
    get heights() {
      return heights;
    }
  }));
  const stack = [-1];
  recordStep(3, () => ({
    get heights() {
      return heights;
    },
    get stack() {
      return stack;
    }
  }));
  let best = 0;
  recordStep(4, () => ({
    get heights() {
      return heights;
    },
    get stack() {
      return stack;
    },
    get best() {
      return best;
    }
  }));
  for (let i = 0; i <= heights.length; i++) {
    recordStep(5, () => ({
      get i() {
        return i;
      },
      get heights() {
        return heights;
      },
      get stack() {
        return stack;
      },
      get best() {
        return best;
      }
    }));
    while (stack.length > 1 && (i === heights.length || heights[stack.at(-1)] >= heights[i])) {
      recordStep(9, () => ({
        get i() {
          return i;
        },
        get heights() {
          return heights;
        },
        get stack() {
          return stack;
        },
        get best() {
          return best;
        }
      }));
      const height = heights[stack.pop()];
      recordStep(10, () => ({
        get height() {
          return height;
        },
        get i() {
          return i;
        },
        get heights() {
          return heights;
        },
        get stack() {
          return stack;
        },
        get best() {
          return best;
        }
      }));
      best = Math.max(best, height * (i - stack.at(-1) - 1));
    }
    recordStep(12, () => ({
      get i() {
        return i;
      },
      get heights() {
        return heights;
      },
      get stack() {
        return stack;
      },
      get best() {
        return best;
      }
    }));
    stack.push(i);
  }
  recordStep(14, () => ({
    get heights() {
      return heights;
    },
    get stack() {
      return stack;
    },
    get best() {
      return best;
    }
  }));
  return best;
}
return largestRectangleArea;
},
  85(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function maximalRectangle(matrix) {
  recordStep(2, () => ({
    get matrix() {
      return matrix;
    }
  }));
  const n = matrix[0].length;
  recordStep(3, () => ({
    get matrix() {
      return matrix;
    },
    get n() {
      return n;
    }
  }));
  const heights = new Array(n).fill(0);
  recordStep(4, () => ({
    get matrix() {
      return matrix;
    },
    get n() {
      return n;
    },
    get heights() {
      return heights;
    }
  }));
  let ans = 0;
  recordStep(5, () => ({
    get matrix() {
      return matrix;
    },
    get n() {
      return n;
    },
    get heights() {
      return heights;
    },
    get ans() {
      return ans;
    }
  }));
  for (const row of matrix) {
    recordStep(6, () => ({
      get row() {
        return row;
      },
      get matrix() {
        return matrix;
      },
      get n() {
        return n;
      },
      get heights() {
        return heights;
      },
      get ans() {
        return ans;
      }
    }));
    for (let j = 0; j < n; ++j) {
      recordStep(7, () => ({
        get j() {
          return j;
        },
        get row() {
          return row;
        },
        get matrix() {
          return matrix;
        },
        get n() {
          return n;
        },
        get heights() {
          return heights;
        },
        get ans() {
          return ans;
        }
      }));
      if (row[j] === '1') {
        recordStep(8, () => ({
          get j() {
            return j;
          },
          get row() {
            return row;
          },
          get matrix() {
            return matrix;
          },
          get n() {
            return n;
          },
          get heights() {
            return heights;
          },
          get ans() {
            return ans;
          }
        }));
        heights[j] += 1;
      } else {
        recordStep(10, () => ({
          get j() {
            return j;
          },
          get row() {
            return row;
          },
          get matrix() {
            return matrix;
          },
          get n() {
            return n;
          },
          get heights() {
            return heights;
          },
          get ans() {
            return ans;
          }
        }));
        heights[j] = 0;
      }
    }
    recordStep(13, () => ({
      get row() {
        return row;
      },
      get matrix() {
        return matrix;
      },
      get n() {
        return n;
      },
      get heights() {
        return heights;
      },
      get ans() {
        return ans;
      }
    }));
    ans = Math.max(ans, largestRectangleArea(heights));
  }
  recordStep(15, () => ({
    get matrix() {
      return matrix;
    },
    get n() {
      return n;
    },
    get heights() {
      return heights;
    },
    get ans() {
      return ans;
    }
  }));
  return ans;
}
function largestRectangleArea(heights) {
  recordStep(18, () => ({
    get heights() {
      return heights;
    }
  }));
  let res = 0;
  recordStep(19, () => ({
    get heights() {
      return heights;
    },
    get res() {
      return res;
    }
  }));
  const n = heights.length;
  recordStep(20, () => ({
    get heights() {
      return heights;
    },
    get res() {
      return res;
    },
    get n() {
      return n;
    }
  }));
  const stk = [];
  recordStep(21, () => ({
    get heights() {
      return heights;
    },
    get res() {
      return res;
    },
    get n() {
      return n;
    },
    get stk() {
      return stk;
    }
  }));
  const left = new Array(n);
  recordStep(22, () => ({
    get heights() {
      return heights;
    },
    get res() {
      return res;
    },
    get n() {
      return n;
    },
    get stk() {
      return stk;
    },
    get left() {
      return left;
    }
  }));
  const right = new Array(n).fill(n);
  recordStep(23, () => ({
    get heights() {
      return heights;
    },
    get res() {
      return res;
    },
    get n() {
      return n;
    },
    get stk() {
      return stk;
    },
    get left() {
      return left;
    },
    get right() {
      return right;
    }
  }));
  for (let i = 0; i < n; ++i) {
    recordStep(24, () => ({
      get i() {
        return i;
      },
      get heights() {
        return heights;
      },
      get res() {
        return res;
      },
      get n() {
        return n;
      },
      get stk() {
        return stk;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      }
    }));
    while (stk.length && heights[stk[stk.length - 1]] >= heights[i]) {
      recordStep(25, () => ({
        get i() {
          return i;
        },
        get heights() {
          return heights;
        },
        get res() {
          return res;
        },
        get n() {
          return n;
        },
        get stk() {
          return stk;
        },
        get left() {
          return left;
        },
        get right() {
          return right;
        }
      }));
      right[stk.pop()] = i;
    }
    recordStep(27, () => ({
      get i() {
        return i;
      },
      get heights() {
        return heights;
      },
      get res() {
        return res;
      },
      get n() {
        return n;
      },
      get stk() {
        return stk;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      }
    }));
    left[i] = stk.length === 0 ? -1 : stk[stk.length - 1];
    recordStep(28, () => ({
      get i() {
        return i;
      },
      get heights() {
        return heights;
      },
      get res() {
        return res;
      },
      get n() {
        return n;
      },
      get stk() {
        return stk;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      }
    }));
    stk.push(i);
  }
  recordStep(30, () => ({
    get heights() {
      return heights;
    },
    get res() {
      return res;
    },
    get n() {
      return n;
    },
    get stk() {
      return stk;
    },
    get left() {
      return left;
    },
    get right() {
      return right;
    }
  }));
  for (let i = 0; i < n; ++i) {
    recordStep(31, () => ({
      get i() {
        return i;
      },
      get heights() {
        return heights;
      },
      get res() {
        return res;
      },
      get n() {
        return n;
      },
      get stk() {
        return stk;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      }
    }));
    res = Math.max(res, heights[i] * (right[i] - left[i] - 1));
  }
  recordStep(33, () => ({
    get heights() {
      return heights;
    },
    get res() {
      return res;
    },
    get n() {
      return n;
    },
    get stk() {
      return stk;
    },
    get left() {
      return left;
    },
    get right() {
      return right;
    }
  }));
  return res;
}
return maximalRectangle;
},
  901(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
class StockSpanner {
  stk;
  constructor() {
    recordStep(4, () => ({
      instance: this
    }));
    this.stk = [];
  }
  next(price) {
    recordStep(7, () => ({
      get price() {
        return price;
      },
      instance: this
    }));
    let cnt = 1;
    recordStep(8, () => ({
      get price() {
        return price;
      },
      get cnt() {
        return cnt;
      },
      instance: this
    }));
    while (this.stk.length && this.stk.at(-1)[0] <= price) {
      recordStep(9, () => ({
        get price() {
          return price;
        },
        get cnt() {
          return cnt;
        },
        instance: this
      }));
      cnt += this.stk.pop()[1];
    }
    recordStep(11, () => ({
      get price() {
        return price;
      },
      get cnt() {
        return cnt;
      },
      instance: this
    }));
    this.stk.push([price, cnt]);
    recordStep(12, () => ({
      get price() {
        return price;
      },
      get cnt() {
        return cnt;
      },
      instance: this
    }));
    return cnt;
  }
}
return StockSpanner;
},
  239(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function maxSlidingWindow(nums, k) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    }
  }));
  const ans = [];
  recordStep(3, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get ans() {
      return ans;
    }
  }));
  const q = new Deque();
  recordStep(4, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get ans() {
      return ans;
    },
    get q() {
      return q;
    }
  }));
  for (let i = 0; i < nums.length; ++i) {
    recordStep(5, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get ans() {
        return ans;
      },
      get q() {
        return q;
      }
    }));
    if (!q.isEmpty() && i - q.front() >= k) {
      recordStep(6, () => ({
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get k() {
          return k;
        },
        get ans() {
          return ans;
        },
        get q() {
          return q;
        }
      }));
      q.popFront();
    }
    recordStep(8, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get ans() {
        return ans;
      },
      get q() {
        return q;
      }
    }));
    while (!q.isEmpty() && nums[q.back()] <= nums[i]) {
      recordStep(9, () => ({
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get k() {
          return k;
        },
        get ans() {
          return ans;
        },
        get q() {
          return q;
        }
      }));
      q.popBack();
    }
    recordStep(11, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get ans() {
        return ans;
      },
      get q() {
        return q;
      }
    }));
    q.pushBack(i);
    recordStep(12, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get ans() {
        return ans;
      },
      get q() {
        return q;
      }
    }));
    if (i >= k - 1) {
      recordStep(13, () => ({
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get k() {
          return k;
        },
        get ans() {
          return ans;
        },
        get q() {
          return q;
        }
      }));
      ans.push(nums[q.front()]);
    }
  }
  recordStep(16, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get ans() {
      return ans;
    },
    get q() {
      return q;
    }
  }));
  return ans;
}
return maxSlidingWindow;
},
  862(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function shortestSubarray(nums, k) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    }
  }));
  const prefix = [0],
    deque = [];
  recordStep(4, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get prefix() {
      return prefix;
    },
    get deque() {
      return deque;
    }
  }));
  for (const value of nums) {
    recordStep(4, () => ({
      get value() {
        return value;
      },
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get prefix() {
        return prefix;
      },
      get deque() {
        return deque;
      }
    }));
    prefix.push(prefix.at(-1) + value);
  }
  recordStep(5, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get prefix() {
      return prefix;
    },
    get deque() {
      return deque;
    }
  }));
  let front = 0,
    best = Infinity;
  recordStep(7, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get prefix() {
      return prefix;
    },
    get deque() {
      return deque;
    },
    get front() {
      return front;
    },
    get best() {
      return best;
    }
  }));
  for (let right = 0; right < prefix.length; right++) {
    recordStep(8, () => ({
      get right() {
        return right;
      },
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get prefix() {
        return prefix;
      },
      get deque() {
        return deque;
      },
      get front() {
        return front;
      },
      get best() {
        return best;
      }
    }));
    while (front < deque.length && prefix[right] - prefix[deque[front]] >= k) {
      recordStep(9, () => ({
        get right() {
          return right;
        },
        get nums() {
          return nums;
        },
        get k() {
          return k;
        },
        get prefix() {
          return prefix;
        },
        get deque() {
          return deque;
        },
        get front() {
          return front;
        },
        get best() {
          return best;
        }
      }));
      best = Math.min(best, right - deque[front++]);
    }
    recordStep(10, () => ({
      get right() {
        return right;
      },
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get prefix() {
        return prefix;
      },
      get deque() {
        return deque;
      },
      get front() {
        return front;
      },
      get best() {
        return best;
      }
    }));
    while (front < deque.length && prefix[right] <= prefix[deque.at(-1)]) {
      recordStep(10, () => ({
        get right() {
          return right;
        },
        get nums() {
          return nums;
        },
        get k() {
          return k;
        },
        get prefix() {
          return prefix;
        },
        get deque() {
          return deque;
        },
        get front() {
          return front;
        },
        get best() {
          return best;
        }
      }));
      deque.pop();
    }
    recordStep(11, () => ({
      get right() {
        return right;
      },
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get prefix() {
        return prefix;
      },
      get deque() {
        return deque;
      },
      get front() {
        return front;
      },
      get best() {
        return best;
      }
    }));
    deque.push(right);
  }
  recordStep(13, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get prefix() {
      return prefix;
    },
    get deque() {
      return deque;
    },
    get front() {
      return front;
    },
    get best() {
      return best;
    }
  }));
  return best === Infinity ? -1 : best;
}
return shortestSubarray;
},
  1425(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue } = support;
function constrainedSubsetSum(nums, k) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    }
  }));
  const q = new Deque();
  recordStep(3, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get q() {
      return q;
    }
  }));
  const n = nums.length;
  recordStep(4, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get q() {
      return q;
    },
    get n() {
      return n;
    }
  }));
  q.pushBack(0);
  recordStep(5, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get q() {
      return q;
    },
    get n() {
      return n;
    }
  }));
  let ans = nums[0];
  recordStep(6, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get q() {
      return q;
    },
    get n() {
      return n;
    },
    get ans() {
      return ans;
    }
  }));
  const f = Array(n).fill(0);
  recordStep(7, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get q() {
      return q;
    },
    get n() {
      return n;
    },
    get ans() {
      return ans;
    },
    get f() {
      return f;
    }
  }));
  for (let i = 0; i < n; ++i) {
    recordStep(8, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get q() {
        return q;
      },
      get n() {
        return n;
      },
      get ans() {
        return ans;
      },
      get f() {
        return f;
      }
    }));
    while (i - q.frontValue() > k) {
      recordStep(9, () => ({
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get k() {
          return k;
        },
        get q() {
          return q;
        },
        get n() {
          return n;
        },
        get ans() {
          return ans;
        },
        get f() {
          return f;
        }
      }));
      q.popFront();
    }
    recordStep(11, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get q() {
        return q;
      },
      get n() {
        return n;
      },
      get ans() {
        return ans;
      },
      get f() {
        return f;
      }
    }));
    f[i] = Math.max(0, f[q.frontValue()]) + nums[i];
    recordStep(12, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get q() {
        return q;
      },
      get n() {
        return n;
      },
      get ans() {
        return ans;
      },
      get f() {
        return f;
      }
    }));
    ans = Math.max(ans, f[i]);
    recordStep(13, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get q() {
        return q;
      },
      get n() {
        return n;
      },
      get ans() {
        return ans;
      },
      get f() {
        return f;
      }
    }));
    while (!q.isEmpty() && f[q.backValue()] <= f[i]) {
      recordStep(14, () => ({
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get k() {
          return k;
        },
        get q() {
          return q;
        },
        get n() {
          return n;
        },
        get ans() {
          return ans;
        },
        get f() {
          return f;
        }
      }));
      q.popBack();
    }
    recordStep(16, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get q() {
        return q;
      },
      get n() {
        return n;
      },
      get ans() {
        return ans;
      },
      get f() {
        return f;
      }
    }));
    q.pushBack(i);
  }
  recordStep(18, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get q() {
      return q;
    },
    get n() {
      return n;
    },
    get ans() {
      return ans;
    },
    get f() {
      return f;
    }
  }));
  return ans;
}
class Node {
  value;
  next;
  prev;
  constructor(value) {
    recordStep(25, () => ({
      get value() {
        return value;
      },
      instance: this
    }));
    this.value = value;
    recordStep(26, () => ({
      get value() {
        return value;
      },
      instance: this
    }));
    this.next = null;
    recordStep(27, () => ({
      get value() {
        return value;
      },
      instance: this
    }));
    this.prev = null;
  }
}
class Deque {
  front;
  back;
  size;
  constructor() {
    recordStep(35, () => ({
      instance: this
    }));
    this.front = null;
    recordStep(36, () => ({
      instance: this
    }));
    this.back = null;
    recordStep(37, () => ({
      instance: this
    }));
    this.size = 0;
  }
  pushFront(val) {
    recordStep(40, () => ({
      get val() {
        return val;
      },
      instance: this
    }));
    const newNode = new Node(val);
    recordStep(41, () => ({
      get val() {
        return val;
      },
      get newNode() {
        return newNode;
      },
      instance: this
    }));
    if (this.isEmpty()) {
      recordStep(42, () => ({
        get val() {
          return val;
        },
        get newNode() {
          return newNode;
        },
        instance: this
      }));
      this.front = newNode;
      recordStep(43, () => ({
        get val() {
          return val;
        },
        get newNode() {
          return newNode;
        },
        instance: this
      }));
      this.back = newNode;
    } else {
      recordStep(45, () => ({
        get val() {
          return val;
        },
        get newNode() {
          return newNode;
        },
        instance: this
      }));
      newNode.next = this.front;
      recordStep(46, () => ({
        get val() {
          return val;
        },
        get newNode() {
          return newNode;
        },
        instance: this
      }));
      this.front.prev = newNode;
      recordStep(47, () => ({
        get val() {
          return val;
        },
        get newNode() {
          return newNode;
        },
        instance: this
      }));
      this.front = newNode;
    }
    recordStep(49, () => ({
      get val() {
        return val;
      },
      get newNode() {
        return newNode;
      },
      instance: this
    }));
    this.size++;
  }
  pushBack(val) {
    recordStep(52, () => ({
      get val() {
        return val;
      },
      instance: this
    }));
    const newNode = new Node(val);
    recordStep(53, () => ({
      get val() {
        return val;
      },
      get newNode() {
        return newNode;
      },
      instance: this
    }));
    if (this.isEmpty()) {
      recordStep(54, () => ({
        get val() {
          return val;
        },
        get newNode() {
          return newNode;
        },
        instance: this
      }));
      this.front = newNode;
      recordStep(55, () => ({
        get val() {
          return val;
        },
        get newNode() {
          return newNode;
        },
        instance: this
      }));
      this.back = newNode;
    } else {
      recordStep(57, () => ({
        get val() {
          return val;
        },
        get newNode() {
          return newNode;
        },
        instance: this
      }));
      newNode.prev = this.back;
      recordStep(58, () => ({
        get val() {
          return val;
        },
        get newNode() {
          return newNode;
        },
        instance: this
      }));
      this.back.next = newNode;
      recordStep(59, () => ({
        get val() {
          return val;
        },
        get newNode() {
          return newNode;
        },
        instance: this
      }));
      this.back = newNode;
    }
    recordStep(61, () => ({
      get val() {
        return val;
      },
      get newNode() {
        return newNode;
      },
      instance: this
    }));
    this.size++;
  }
  popFront() {
    recordStep(64, () => ({
      instance: this
    }));
    if (this.isEmpty()) {
      recordStep(65, () => ({
        instance: this
      }));
      return undefined;
    }
    recordStep(67, () => ({
      instance: this
    }));
    const value = this.front.value;
    recordStep(68, () => ({
      get value() {
        return value;
      },
      instance: this
    }));
    this.front = this.front.next;
    recordStep(69, () => ({
      get value() {
        return value;
      },
      instance: this
    }));
    if (this.front !== null) {
      recordStep(70, () => ({
        get value() {
          return value;
        },
        instance: this
      }));
      this.front.prev = null;
    } else {
      recordStep(72, () => ({
        get value() {
          return value;
        },
        instance: this
      }));
      this.back = null;
    }
    recordStep(74, () => ({
      get value() {
        return value;
      },
      instance: this
    }));
    this.size--;
    recordStep(75, () => ({
      get value() {
        return value;
      },
      instance: this
    }));
    return value;
  }
  popBack() {
    recordStep(78, () => ({
      instance: this
    }));
    if (this.isEmpty()) {
      recordStep(79, () => ({
        instance: this
      }));
      return undefined;
    }
    recordStep(81, () => ({
      instance: this
    }));
    const value = this.back.value;
    recordStep(82, () => ({
      get value() {
        return value;
      },
      instance: this
    }));
    this.back = this.back.prev;
    recordStep(83, () => ({
      get value() {
        return value;
      },
      instance: this
    }));
    if (this.back !== null) {
      recordStep(84, () => ({
        get value() {
          return value;
        },
        instance: this
      }));
      this.back.next = null;
    } else {
      recordStep(86, () => ({
        get value() {
          return value;
        },
        instance: this
      }));
      this.front = null;
    }
    recordStep(88, () => ({
      get value() {
        return value;
      },
      instance: this
    }));
    this.size--;
    recordStep(89, () => ({
      get value() {
        return value;
      },
      instance: this
    }));
    return value;
  }
  frontValue() {
    recordStep(92, () => ({
      instance: this
    }));
    return this.front?.value;
  }
  backValue() {
    recordStep(95, () => ({
      instance: this
    }));
    return this.back?.value;
  }
  getSize() {
    recordStep(98, () => ({
      instance: this
    }));
    return this.size;
  }
  isEmpty() {
    recordStep(101, () => ({
      instance: this
    }));
    return this.size === 0;
  }
}
return constrainedSubsetSum;
},
  1438(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function longestSubarray(nums, limit) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    },
    get limit() {
      return limit;
    }
  }));
  const minima = [],
    maxima = [];
  recordStep(4, () => ({
    get nums() {
      return nums;
    },
    get limit() {
      return limit;
    },
    get minima() {
      return minima;
    },
    get maxima() {
      return maxima;
    }
  }));
  let minFront = 0,
    maxFront = 0,
    left = 0,
    best = 0;
  recordStep(8, () => ({
    get nums() {
      return nums;
    },
    get limit() {
      return limit;
    },
    get minima() {
      return minima;
    },
    get maxima() {
      return maxima;
    },
    get minFront() {
      return minFront;
    },
    get maxFront() {
      return maxFront;
    },
    get left() {
      return left;
    },
    get best() {
      return best;
    }
  }));
  for (let right = 0; right < nums.length; right++) {
    recordStep(9, () => ({
      get right() {
        return right;
      },
      get nums() {
        return nums;
      },
      get limit() {
        return limit;
      },
      get minima() {
        return minima;
      },
      get maxima() {
        return maxima;
      },
      get minFront() {
        return minFront;
      },
      get maxFront() {
        return maxFront;
      },
      get left() {
        return left;
      },
      get best() {
        return best;
      }
    }));
    while (minima.length > minFront && nums[minima.at(-1)] >= nums[right]) {
      recordStep(9, () => ({
        get right() {
          return right;
        },
        get nums() {
          return nums;
        },
        get limit() {
          return limit;
        },
        get minima() {
          return minima;
        },
        get maxima() {
          return maxima;
        },
        get minFront() {
          return minFront;
        },
        get maxFront() {
          return maxFront;
        },
        get left() {
          return left;
        },
        get best() {
          return best;
        }
      }));
      minima.pop();
    }
    recordStep(10, () => ({
      get right() {
        return right;
      },
      get nums() {
        return nums;
      },
      get limit() {
        return limit;
      },
      get minima() {
        return minima;
      },
      get maxima() {
        return maxima;
      },
      get minFront() {
        return minFront;
      },
      get maxFront() {
        return maxFront;
      },
      get left() {
        return left;
      },
      get best() {
        return best;
      }
    }));
    while (maxima.length > maxFront && nums[maxima.at(-1)] <= nums[right]) {
      recordStep(10, () => ({
        get right() {
          return right;
        },
        get nums() {
          return nums;
        },
        get limit() {
          return limit;
        },
        get minima() {
          return minima;
        },
        get maxima() {
          return maxima;
        },
        get minFront() {
          return minFront;
        },
        get maxFront() {
          return maxFront;
        },
        get left() {
          return left;
        },
        get best() {
          return best;
        }
      }));
      maxima.pop();
    }
    recordStep(11, () => ({
      get right() {
        return right;
      },
      get nums() {
        return nums;
      },
      get limit() {
        return limit;
      },
      get minima() {
        return minima;
      },
      get maxima() {
        return maxima;
      },
      get minFront() {
        return minFront;
      },
      get maxFront() {
        return maxFront;
      },
      get left() {
        return left;
      },
      get best() {
        return best;
      }
    }));
    minima.push(right);
    recordStep(12, () => ({
      get right() {
        return right;
      },
      get nums() {
        return nums;
      },
      get limit() {
        return limit;
      },
      get minima() {
        return minima;
      },
      get maxima() {
        return maxima;
      },
      get minFront() {
        return minFront;
      },
      get maxFront() {
        return maxFront;
      },
      get left() {
        return left;
      },
      get best() {
        return best;
      }
    }));
    maxima.push(right);
    recordStep(13, () => ({
      get right() {
        return right;
      },
      get nums() {
        return nums;
      },
      get limit() {
        return limit;
      },
      get minima() {
        return minima;
      },
      get maxima() {
        return maxima;
      },
      get minFront() {
        return minFront;
      },
      get maxFront() {
        return maxFront;
      },
      get left() {
        return left;
      },
      get best() {
        return best;
      }
    }));
    while (nums[maxima[maxFront]] - nums[minima[minFront]] > limit) {
      recordStep(14, () => ({
        get right() {
          return right;
        },
        get nums() {
          return nums;
        },
        get limit() {
          return limit;
        },
        get minima() {
          return minima;
        },
        get maxima() {
          return maxima;
        },
        get minFront() {
          return minFront;
        },
        get maxFront() {
          return maxFront;
        },
        get left() {
          return left;
        },
        get best() {
          return best;
        }
      }));
      if (maxima[maxFront] === left) {
        recordStep(14, () => ({
          get right() {
            return right;
          },
          get nums() {
            return nums;
          },
          get limit() {
            return limit;
          },
          get minima() {
            return minima;
          },
          get maxima() {
            return maxima;
          },
          get minFront() {
            return minFront;
          },
          get maxFront() {
            return maxFront;
          },
          get left() {
            return left;
          },
          get best() {
            return best;
          }
        }));
        maxFront++;
      }
      recordStep(15, () => ({
        get right() {
          return right;
        },
        get nums() {
          return nums;
        },
        get limit() {
          return limit;
        },
        get minima() {
          return minima;
        },
        get maxima() {
          return maxima;
        },
        get minFront() {
          return minFront;
        },
        get maxFront() {
          return maxFront;
        },
        get left() {
          return left;
        },
        get best() {
          return best;
        }
      }));
      if (minima[minFront] === left) {
        recordStep(15, () => ({
          get right() {
            return right;
          },
          get nums() {
            return nums;
          },
          get limit() {
            return limit;
          },
          get minima() {
            return minima;
          },
          get maxima() {
            return maxima;
          },
          get minFront() {
            return minFront;
          },
          get maxFront() {
            return maxFront;
          },
          get left() {
            return left;
          },
          get best() {
            return best;
          }
        }));
        minFront++;
      }
      recordStep(16, () => ({
        get right() {
          return right;
        },
        get nums() {
          return nums;
        },
        get limit() {
          return limit;
        },
        get minima() {
          return minima;
        },
        get maxima() {
          return maxima;
        },
        get minFront() {
          return minFront;
        },
        get maxFront() {
          return maxFront;
        },
        get left() {
          return left;
        },
        get best() {
          return best;
        }
      }));
      left++;
    }
    recordStep(18, () => ({
      get right() {
        return right;
      },
      get nums() {
        return nums;
      },
      get limit() {
        return limit;
      },
      get minima() {
        return minima;
      },
      get maxima() {
        return maxima;
      },
      get minFront() {
        return minFront;
      },
      get maxFront() {
        return maxFront;
      },
      get left() {
        return left;
      },
      get best() {
        return best;
      }
    }));
    best = Math.max(best, right - left + 1);
  }
  recordStep(20, () => ({
    get nums() {
      return nums;
    },
    get limit() {
      return limit;
    },
    get minima() {
      return minima;
    },
    get maxima() {
      return maxima;
    },
    get minFront() {
      return minFront;
    },
    get maxFront() {
      return maxFront;
    },
    get left() {
      return left;
    },
    get best() {
      return best;
    }
  }));
  return best;
}
return longestSubarray;
},
  1499(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function findMaxValueOfEquation(points, k) {
  recordStep(2, () => ({
    get points() {
      return points;
    },
    get k() {
      return k;
    }
  }));
  const deque = [];
  recordStep(3, () => ({
    get points() {
      return points;
    },
    get k() {
      return k;
    },
    get deque() {
      return deque;
    }
  }));
  let front = 0,
    best = -Infinity;
  recordStep(5, () => ({
    get points() {
      return points;
    },
    get k() {
      return k;
    },
    get deque() {
      return deque;
    },
    get front() {
      return front;
    },
    get best() {
      return best;
    }
  }));
  for (const [x, y] of points) {
    recordStep(6, () => ({
      get x() {
        return x;
      },
      get y() {
        return y;
      },
      get points() {
        return points;
      },
      get k() {
        return k;
      },
      get deque() {
        return deque;
      },
      get front() {
        return front;
      },
      get best() {
        return best;
      }
    }));
    while (front < deque.length && x - deque[front][0] > k) {
      recordStep(6, () => ({
        get x() {
          return x;
        },
        get y() {
          return y;
        },
        get points() {
          return points;
        },
        get k() {
          return k;
        },
        get deque() {
          return deque;
        },
        get front() {
          return front;
        },
        get best() {
          return best;
        }
      }));
      front++;
    }
    recordStep(7, () => ({
      get x() {
        return x;
      },
      get y() {
        return y;
      },
      get points() {
        return points;
      },
      get k() {
        return k;
      },
      get deque() {
        return deque;
      },
      get front() {
        return front;
      },
      get best() {
        return best;
      }
    }));
    if (front < deque.length) {
      recordStep(7, () => ({
        get x() {
          return x;
        },
        get y() {
          return y;
        },
        get points() {
          return points;
        },
        get k() {
          return k;
        },
        get deque() {
          return deque;
        },
        get front() {
          return front;
        },
        get best() {
          return best;
        }
      }));
      best = Math.max(best, x + y + deque[front][1]);
    }
    recordStep(8, () => ({
      get x() {
        return x;
      },
      get y() {
        return y;
      },
      get points() {
        return points;
      },
      get k() {
        return k;
      },
      get deque() {
        return deque;
      },
      get front() {
        return front;
      },
      get best() {
        return best;
      }
    }));
    while (front < deque.length && deque.at(-1)[1] <= y - x) {
      recordStep(8, () => ({
        get x() {
          return x;
        },
        get y() {
          return y;
        },
        get points() {
          return points;
        },
        get k() {
          return k;
        },
        get deque() {
          return deque;
        },
        get front() {
          return front;
        },
        get best() {
          return best;
        }
      }));
      deque.pop();
    }
    recordStep(9, () => ({
      get x() {
        return x;
      },
      get y() {
        return y;
      },
      get points() {
        return points;
      },
      get k() {
        return k;
      },
      get deque() {
        return deque;
      },
      get front() {
        return front;
      },
      get best() {
        return best;
      }
    }));
    deque.push([x, y - x]);
  }
  recordStep(11, () => ({
    get points() {
      return points;
    },
    get k() {
      return k;
    },
    get deque() {
      return deque;
    },
    get front() {
      return front;
    },
    get best() {
      return best;
    }
  }));
  return best;
}
return findMaxValueOfEquation;
},
  1696(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue } = support;
function maxResult(nums, k) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    }
  }));
  const n = nums.length;
  recordStep(3, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get n() {
      return n;
    }
  }));
  const f = Array(n).fill(0);
  recordStep(4, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get n() {
      return n;
    },
    get f() {
      return f;
    }
  }));
  const q = new Deque();
  recordStep(5, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get n() {
      return n;
    },
    get f() {
      return f;
    },
    get q() {
      return q;
    }
  }));
  q.pushBack(0);
  recordStep(6, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get n() {
      return n;
    },
    get f() {
      return f;
    },
    get q() {
      return q;
    }
  }));
  for (let i = 0; i < n; ++i) {
    recordStep(7, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get n() {
        return n;
      },
      get f() {
        return f;
      },
      get q() {
        return q;
      }
    }));
    if (i - q.frontValue() > k) {
      recordStep(8, () => ({
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get k() {
          return k;
        },
        get n() {
          return n;
        },
        get f() {
          return f;
        },
        get q() {
          return q;
        }
      }));
      q.popFront();
    }
    recordStep(10, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get n() {
        return n;
      },
      get f() {
        return f;
      },
      get q() {
        return q;
      }
    }));
    f[i] = nums[i] + f[q.frontValue()];
    recordStep(11, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get n() {
        return n;
      },
      get f() {
        return f;
      },
      get q() {
        return q;
      }
    }));
    while (!q.isEmpty() && f[i] >= f[q.backValue()]) {
      recordStep(12, () => ({
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get k() {
          return k;
        },
        get n() {
          return n;
        },
        get f() {
          return f;
        },
        get q() {
          return q;
        }
      }));
      q.popBack();
    }
    recordStep(14, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get n() {
        return n;
      },
      get f() {
        return f;
      },
      get q() {
        return q;
      }
    }));
    q.pushBack(i);
  }
  recordStep(16, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get n() {
      return n;
    },
    get f() {
      return f;
    },
    get q() {
      return q;
    }
  }));
  return f[n - 1];
}
class Node {
  value;
  next;
  prev;
  constructor(value) {
    recordStep(23, () => ({
      get value() {
        return value;
      },
      instance: this
    }));
    this.value = value;
    recordStep(24, () => ({
      get value() {
        return value;
      },
      instance: this
    }));
    this.next = null;
    recordStep(25, () => ({
      get value() {
        return value;
      },
      instance: this
    }));
    this.prev = null;
  }
}
class Deque {
  front;
  back;
  size;
  constructor() {
    recordStep(33, () => ({
      instance: this
    }));
    this.front = null;
    recordStep(34, () => ({
      instance: this
    }));
    this.back = null;
    recordStep(35, () => ({
      instance: this
    }));
    this.size = 0;
  }
  pushFront(val) {
    recordStep(38, () => ({
      get val() {
        return val;
      },
      instance: this
    }));
    const newNode = new Node(val);
    recordStep(39, () => ({
      get val() {
        return val;
      },
      get newNode() {
        return newNode;
      },
      instance: this
    }));
    if (this.isEmpty()) {
      recordStep(40, () => ({
        get val() {
          return val;
        },
        get newNode() {
          return newNode;
        },
        instance: this
      }));
      this.front = newNode;
      recordStep(41, () => ({
        get val() {
          return val;
        },
        get newNode() {
          return newNode;
        },
        instance: this
      }));
      this.back = newNode;
    } else {
      recordStep(43, () => ({
        get val() {
          return val;
        },
        get newNode() {
          return newNode;
        },
        instance: this
      }));
      newNode.next = this.front;
      recordStep(44, () => ({
        get val() {
          return val;
        },
        get newNode() {
          return newNode;
        },
        instance: this
      }));
      this.front.prev = newNode;
      recordStep(45, () => ({
        get val() {
          return val;
        },
        get newNode() {
          return newNode;
        },
        instance: this
      }));
      this.front = newNode;
    }
    recordStep(47, () => ({
      get val() {
        return val;
      },
      get newNode() {
        return newNode;
      },
      instance: this
    }));
    this.size++;
  }
  pushBack(val) {
    recordStep(50, () => ({
      get val() {
        return val;
      },
      instance: this
    }));
    const newNode = new Node(val);
    recordStep(51, () => ({
      get val() {
        return val;
      },
      get newNode() {
        return newNode;
      },
      instance: this
    }));
    if (this.isEmpty()) {
      recordStep(52, () => ({
        get val() {
          return val;
        },
        get newNode() {
          return newNode;
        },
        instance: this
      }));
      this.front = newNode;
      recordStep(53, () => ({
        get val() {
          return val;
        },
        get newNode() {
          return newNode;
        },
        instance: this
      }));
      this.back = newNode;
    } else {
      recordStep(55, () => ({
        get val() {
          return val;
        },
        get newNode() {
          return newNode;
        },
        instance: this
      }));
      newNode.prev = this.back;
      recordStep(56, () => ({
        get val() {
          return val;
        },
        get newNode() {
          return newNode;
        },
        instance: this
      }));
      this.back.next = newNode;
      recordStep(57, () => ({
        get val() {
          return val;
        },
        get newNode() {
          return newNode;
        },
        instance: this
      }));
      this.back = newNode;
    }
    recordStep(59, () => ({
      get val() {
        return val;
      },
      get newNode() {
        return newNode;
      },
      instance: this
    }));
    this.size++;
  }
  popFront() {
    recordStep(62, () => ({
      instance: this
    }));
    if (this.isEmpty()) {
      recordStep(63, () => ({
        instance: this
      }));
      return undefined;
    }
    recordStep(65, () => ({
      instance: this
    }));
    const value = this.front.value;
    recordStep(66, () => ({
      get value() {
        return value;
      },
      instance: this
    }));
    this.front = this.front.next;
    recordStep(67, () => ({
      get value() {
        return value;
      },
      instance: this
    }));
    if (this.front !== null) {
      recordStep(68, () => ({
        get value() {
          return value;
        },
        instance: this
      }));
      this.front.prev = null;
    } else {
      recordStep(70, () => ({
        get value() {
          return value;
        },
        instance: this
      }));
      this.back = null;
    }
    recordStep(72, () => ({
      get value() {
        return value;
      },
      instance: this
    }));
    this.size--;
    recordStep(73, () => ({
      get value() {
        return value;
      },
      instance: this
    }));
    return value;
  }
  popBack() {
    recordStep(76, () => ({
      instance: this
    }));
    if (this.isEmpty()) {
      recordStep(77, () => ({
        instance: this
      }));
      return undefined;
    }
    recordStep(79, () => ({
      instance: this
    }));
    const value = this.back.value;
    recordStep(80, () => ({
      get value() {
        return value;
      },
      instance: this
    }));
    this.back = this.back.prev;
    recordStep(81, () => ({
      get value() {
        return value;
      },
      instance: this
    }));
    if (this.back !== null) {
      recordStep(82, () => ({
        get value() {
          return value;
        },
        instance: this
      }));
      this.back.next = null;
    } else {
      recordStep(84, () => ({
        get value() {
          return value;
        },
        instance: this
      }));
      this.front = null;
    }
    recordStep(86, () => ({
      get value() {
        return value;
      },
      instance: this
    }));
    this.size--;
    recordStep(87, () => ({
      get value() {
        return value;
      },
      instance: this
    }));
    return value;
  }
  frontValue() {
    recordStep(90, () => ({
      instance: this
    }));
    return this.front?.value;
  }
  backValue() {
    recordStep(93, () => ({
      instance: this
    }));
    return this.back?.value;
  }
  getSize() {
    recordStep(96, () => ({
      instance: this
    }));
    return this.size;
  }
  isEmpty() {
    recordStep(99, () => ({
      instance: this
    }));
    return this.size === 0;
  }
}
return maxResult;
},
  215(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function findKthLargest(nums, k) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    }
  }));
  const n = nums.length;
  recordStep(3, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get n() {
      return n;
    }
  }));
  k = n - k;
  recordStep(4, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get n() {
      return n;
    }
  }));
  const quickSort = (l, r) => {
    recordStep(5, () => ({
      get l() {
        return l;
      },
      get r() {
        return r;
      },
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get n() {
        return n;
      },
      get quickSort() {
        return quickSort;
      }
    }));
    if (l === r) {
      recordStep(6, () => ({
        get l() {
          return l;
        },
        get r() {
          return r;
        },
        get nums() {
          return nums;
        },
        get k() {
          return k;
        },
        get n() {
          return n;
        },
        get quickSort() {
          return quickSort;
        }
      }));
      return nums[l];
    }
    recordStep(8, () => ({
      get l() {
        return l;
      },
      get r() {
        return r;
      },
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get n() {
        return n;
      },
      get quickSort() {
        return quickSort;
      }
    }));
    let [i, j] = [l - 1, r + 1];
    recordStep(9, () => ({
      get l() {
        return l;
      },
      get r() {
        return r;
      },
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get n() {
        return n;
      },
      get quickSort() {
        return quickSort;
      }
    }));
    const x = nums[l + r >> 1];
    recordStep(10, () => ({
      get l() {
        return l;
      },
      get r() {
        return r;
      },
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get x() {
        return x;
      },
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get n() {
        return n;
      },
      get quickSort() {
        return quickSort;
      }
    }));
    while (i < j) {
      recordStep(11, () => ({
        get l() {
          return l;
        },
        get r() {
          return r;
        },
        get i() {
          return i;
        },
        get j() {
          return j;
        },
        get x() {
          return x;
        },
        get nums() {
          return nums;
        },
        get k() {
          return k;
        },
        get n() {
          return n;
        },
        get quickSort() {
          return quickSort;
        }
      }));
      while (nums[++i] < x) {
        recordStep(11, () => ({
          get l() {
            return l;
          },
          get r() {
            return r;
          },
          get i() {
            return i;
          },
          get j() {
            return j;
          },
          get x() {
            return x;
          },
          get nums() {
            return nums;
          },
          get k() {
            return k;
          },
          get n() {
            return n;
          },
          get quickSort() {
            return quickSort;
          }
        }));
        ;
      }
      recordStep(12, () => ({
        get l() {
          return l;
        },
        get r() {
          return r;
        },
        get i() {
          return i;
        },
        get j() {
          return j;
        },
        get x() {
          return x;
        },
        get nums() {
          return nums;
        },
        get k() {
          return k;
        },
        get n() {
          return n;
        },
        get quickSort() {
          return quickSort;
        }
      }));
      while (nums[--j] > x) {
        recordStep(12, () => ({
          get l() {
            return l;
          },
          get r() {
            return r;
          },
          get i() {
            return i;
          },
          get j() {
            return j;
          },
          get x() {
            return x;
          },
          get nums() {
            return nums;
          },
          get k() {
            return k;
          },
          get n() {
            return n;
          },
          get quickSort() {
            return quickSort;
          }
        }));
        ;
      }
      recordStep(13, () => ({
        get l() {
          return l;
        },
        get r() {
          return r;
        },
        get i() {
          return i;
        },
        get j() {
          return j;
        },
        get x() {
          return x;
        },
        get nums() {
          return nums;
        },
        get k() {
          return k;
        },
        get n() {
          return n;
        },
        get quickSort() {
          return quickSort;
        }
      }));
      if (i < j) {
        recordStep(14, () => ({
          get l() {
            return l;
          },
          get r() {
            return r;
          },
          get i() {
            return i;
          },
          get j() {
            return j;
          },
          get x() {
            return x;
          },
          get nums() {
            return nums;
          },
          get k() {
            return k;
          },
          get n() {
            return n;
          },
          get quickSort() {
            return quickSort;
          }
        }));
        [nums[i], nums[j]] = [nums[j], nums[i]];
      }
    }
    recordStep(17, () => ({
      get l() {
        return l;
      },
      get r() {
        return r;
      },
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get x() {
        return x;
      },
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get n() {
        return n;
      },
      get quickSort() {
        return quickSort;
      }
    }));
    if (j < k) {
      recordStep(18, () => ({
        get l() {
          return l;
        },
        get r() {
          return r;
        },
        get i() {
          return i;
        },
        get j() {
          return j;
        },
        get x() {
          return x;
        },
        get nums() {
          return nums;
        },
        get k() {
          return k;
        },
        get n() {
          return n;
        },
        get quickSort() {
          return quickSort;
        }
      }));
      return quickSort(j + 1, r);
    }
    recordStep(20, () => ({
      get l() {
        return l;
      },
      get r() {
        return r;
      },
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get x() {
        return x;
      },
      get nums() {
        return nums;
      },
      get k() {
        return k;
      },
      get n() {
        return n;
      },
      get quickSort() {
        return quickSort;
      }
    }));
    return quickSort(l, j);
  };
  recordStep(22, () => ({
    get nums() {
      return nums;
    },
    get k() {
      return k;
    },
    get n() {
      return n;
    },
    get quickSort() {
      return quickSort;
    }
  }));
  return quickSort(0, n - 1);
}
return findKthLargest;
},
  692(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function topKFrequent(words, k) {
  recordStep(2, () => ({
    get words() {
      return words;
    },
    get k() {
      return k;
    }
  }));
  const counts = new Map();
  recordStep(3, () => ({
    get words() {
      return words;
    },
    get k() {
      return k;
    },
    get counts() {
      return counts;
    }
  }));
  for (const word of words) {
    recordStep(3, () => ({
      get word() {
        return word;
      },
      get words() {
        return words;
      },
      get k() {
        return k;
      },
      get counts() {
        return counts;
      }
    }));
    counts.set(word, 1 + (counts.get(word) || 0));
  }
  recordStep(4, () => ({
    get words() {
      return words;
    },
    get k() {
      return k;
    },
    get counts() {
      return counts;
    }
  }));
  const queue = new PriorityQueue((a, b) => counts.get(a) - counts.get(b) || b.localeCompare(a));
  recordStep(7, () => ({
    get words() {
      return words;
    },
    get k() {
      return k;
    },
    get counts() {
      return counts;
    },
    get queue() {
      return queue;
    }
  }));
  for (const word of counts.keys()) {
    recordStep(8, () => ({
      get word() {
        return word;
      },
      get words() {
        return words;
      },
      get k() {
        return k;
      },
      get counts() {
        return counts;
      },
      get queue() {
        return queue;
      }
    }));
    queue.enqueue(word);
    recordStep(9, () => ({
      get word() {
        return word;
      },
      get words() {
        return words;
      },
      get k() {
        return k;
      },
      get counts() {
        return counts;
      },
      get queue() {
        return queue;
      }
    }));
    if (queue.size() > k) {
      recordStep(9, () => ({
        get word() {
          return word;
        },
        get words() {
          return words;
        },
        get k() {
          return k;
        },
        get counts() {
          return counts;
        },
        get queue() {
          return queue;
        }
      }));
      queue.dequeue();
    }
  }
  recordStep(11, () => ({
    get words() {
      return words;
    },
    get k() {
      return k;
    },
    get counts() {
      return counts;
    },
    get queue() {
      return queue;
    }
  }));
  const result = [];
  recordStep(12, () => ({
    get words() {
      return words;
    },
    get k() {
      return k;
    },
    get counts() {
      return counts;
    },
    get queue() {
      return queue;
    },
    get result() {
      return result;
    }
  }));
  while (!queue.isEmpty()) {
    recordStep(12, () => ({
      get words() {
        return words;
      },
      get k() {
        return k;
      },
      get counts() {
        return counts;
      },
      get queue() {
        return queue;
      },
      get result() {
        return result;
      }
    }));
    result.push(queue.dequeue());
  }
  recordStep(13, () => ({
    get words() {
      return words;
    },
    get k() {
      return k;
    },
    get counts() {
      return counts;
    },
    get queue() {
      return queue;
    },
    get result() {
      return result;
    }
  }));
  return result.reverse();
}
return topKFrequent;
},
  703(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
class KthLargest {
  #k = 0;
  #minQ = new MinPriorityQueue();
  constructor(k, nums) {
    recordStep(5, () => ({
      get k() {
        return k;
      },
      get nums() {
        return nums;
      },
      instance: this
    }));
    this.#k = k;
    recordStep(6, () => ({
      get k() {
        return k;
      },
      get nums() {
        return nums;
      },
      instance: this
    }));
    for (const x of nums) {
      recordStep(7, () => ({
        get x() {
          return x;
        },
        get k() {
          return k;
        },
        get nums() {
          return nums;
        },
        instance: this
      }));
      this.add(x);
    }
  }
  add(val) {
    recordStep(11, () => ({
      get val() {
        return val;
      },
      instance: this
    }));
    this.#minQ.enqueue(val);
    recordStep(12, () => ({
      get val() {
        return val;
      },
      instance: this
    }));
    if (this.#minQ.size() > this.#k) {
      recordStep(13, () => ({
        get val() {
          return val;
        },
        instance: this
      }));
      this.#minQ.dequeue();
    }
    recordStep(15, () => ({
      get val() {
        return val;
      },
      instance: this
    }));
    return this.#minQ.front();
  }
}
return KthLargest;
},
  973(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function kClosest(points, k) {
  recordStep(2, () => ({
    get points() {
      return points;
    },
    get k() {
      return k;
    }
  }));
  const distance = p => p[0] * p[0] + p[1] * p[1];
  recordStep(3, () => ({
    get points() {
      return points;
    },
    get k() {
      return k;
    },
    get distance() {
      return distance;
    }
  }));
  let low = 0,
    high = points.length - 1;
  recordStep(5, () => ({
    get points() {
      return points;
    },
    get k() {
      return k;
    },
    get distance() {
      return distance;
    },
    get low() {
      return low;
    },
    get high() {
      return high;
    }
  }));
  while (low < high) {
    recordStep(6, () => ({
      get points() {
        return points;
      },
      get k() {
        return k;
      },
      get distance() {
        return distance;
      },
      get low() {
        return low;
      },
      get high() {
        return high;
      }
    }));
    const pivot = distance(points[low + Math.floor(Math.random() * (high - low + 1))]);
    recordStep(7, () => ({
      get pivot() {
        return pivot;
      },
      get points() {
        return points;
      },
      get k() {
        return k;
      },
      get distance() {
        return distance;
      },
      get low() {
        return low;
      },
      get high() {
        return high;
      }
    }));
    let small = low,
      scan = low,
      large = high;
    recordStep(10, () => ({
      get pivot() {
        return pivot;
      },
      get small() {
        return small;
      },
      get scan() {
        return scan;
      },
      get large() {
        return large;
      },
      get points() {
        return points;
      },
      get k() {
        return k;
      },
      get distance() {
        return distance;
      },
      get low() {
        return low;
      },
      get high() {
        return high;
      }
    }));
    while (scan <= large) {
      recordStep(11, () => ({
        get pivot() {
          return pivot;
        },
        get small() {
          return small;
        },
        get scan() {
          return scan;
        },
        get large() {
          return large;
        },
        get points() {
          return points;
        },
        get k() {
          return k;
        },
        get distance() {
          return distance;
        },
        get low() {
          return low;
        },
        get high() {
          return high;
        }
      }));
      const d = distance(points[scan]);
      recordStep(12, () => ({
        get d() {
          return d;
        },
        get pivot() {
          return pivot;
        },
        get small() {
          return small;
        },
        get scan() {
          return scan;
        },
        get large() {
          return large;
        },
        get points() {
          return points;
        },
        get k() {
          return k;
        },
        get distance() {
          return distance;
        },
        get low() {
          return low;
        },
        get high() {
          return high;
        }
      }));
      if (d < pivot) {
        recordStep(13, () => ({
          get d() {
            return d;
          },
          get pivot() {
            return pivot;
          },
          get small() {
            return small;
          },
          get scan() {
            return scan;
          },
          get large() {
            return large;
          },
          get points() {
            return points;
          },
          get k() {
            return k;
          },
          get distance() {
            return distance;
          },
          get low() {
            return low;
          },
          get high() {
            return high;
          }
        }));
        [points[small], points[scan]] = [points[scan], points[small]];
        recordStep(14, () => ({
          get d() {
            return d;
          },
          get pivot() {
            return pivot;
          },
          get small() {
            return small;
          },
          get scan() {
            return scan;
          },
          get large() {
            return large;
          },
          get points() {
            return points;
          },
          get k() {
            return k;
          },
          get distance() {
            return distance;
          },
          get low() {
            return low;
          },
          get high() {
            return high;
          }
        }));
        small++;
        recordStep(15, () => ({
          get d() {
            return d;
          },
          get pivot() {
            return pivot;
          },
          get small() {
            return small;
          },
          get scan() {
            return scan;
          },
          get large() {
            return large;
          },
          get points() {
            return points;
          },
          get k() {
            return k;
          },
          get distance() {
            return distance;
          },
          get low() {
            return low;
          },
          get high() {
            return high;
          }
        }));
        scan++;
      } else if (d > pivot) {
        recordStep(17, () => ({
          get d() {
            return d;
          },
          get pivot() {
            return pivot;
          },
          get small() {
            return small;
          },
          get scan() {
            return scan;
          },
          get large() {
            return large;
          },
          get points() {
            return points;
          },
          get k() {
            return k;
          },
          get distance() {
            return distance;
          },
          get low() {
            return low;
          },
          get high() {
            return high;
          }
        }));
        [points[scan], points[large]] = [points[large], points[scan]];
        recordStep(18, () => ({
          get d() {
            return d;
          },
          get pivot() {
            return pivot;
          },
          get small() {
            return small;
          },
          get scan() {
            return scan;
          },
          get large() {
            return large;
          },
          get points() {
            return points;
          },
          get k() {
            return k;
          },
          get distance() {
            return distance;
          },
          get low() {
            return low;
          },
          get high() {
            return high;
          }
        }));
        large--;
      } else {
        recordStep(19, () => ({
          get d() {
            return d;
          },
          get pivot() {
            return pivot;
          },
          get small() {
            return small;
          },
          get scan() {
            return scan;
          },
          get large() {
            return large;
          },
          get points() {
            return points;
          },
          get k() {
            return k;
          },
          get distance() {
            return distance;
          },
          get low() {
            return low;
          },
          get high() {
            return high;
          }
        }));
        scan++;
      }
    }
    recordStep(21, () => ({
      get pivot() {
        return pivot;
      },
      get small() {
        return small;
      },
      get scan() {
        return scan;
      },
      get large() {
        return large;
      },
      get points() {
        return points;
      },
      get k() {
        return k;
      },
      get distance() {
        return distance;
      },
      get low() {
        return low;
      },
      get high() {
        return high;
      }
    }));
    if (k <= small) {
      recordStep(21, () => ({
        get pivot() {
          return pivot;
        },
        get small() {
          return small;
        },
        get scan() {
          return scan;
        },
        get large() {
          return large;
        },
        get points() {
          return points;
        },
        get k() {
          return k;
        },
        get distance() {
          return distance;
        },
        get low() {
          return low;
        },
        get high() {
          return high;
        }
      }));
      high = small - 1;
    } else if (k > large + 1) {
      recordStep(22, () => ({
        get pivot() {
          return pivot;
        },
        get small() {
          return small;
        },
        get scan() {
          return scan;
        },
        get large() {
          return large;
        },
        get points() {
          return points;
        },
        get k() {
          return k;
        },
        get distance() {
          return distance;
        },
        get low() {
          return low;
        },
        get high() {
          return high;
        }
      }));
      low = large + 1;
    } else {
      recordStep(23, () => ({
        get pivot() {
          return pivot;
        },
        get small() {
          return small;
        },
        get scan() {
          return scan;
        },
        get large() {
          return large;
        },
        get points() {
          return points;
        },
        get k() {
          return k;
        },
        get distance() {
          return distance;
        },
        get low() {
          return low;
        },
        get high() {
          return high;
        }
      }));
      break;
    }
  }
  recordStep(25, () => ({
    get points() {
      return points;
    },
    get k() {
      return k;
    },
    get distance() {
      return distance;
    },
    get low() {
      return low;
    },
    get high() {
      return high;
    }
  }));
  return points.slice(0, k);
}
return kClosest;
},
  1046(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function lastStoneWeight(stones) {
  recordStep(2, () => ({
    get stones() {
      return stones;
    }
  }));
  const pq = new MaxPriorityQueue();
  recordStep(3, () => ({
    get stones() {
      return stones;
    },
    get pq() {
      return pq;
    }
  }));
  for (const x of stones) {
    recordStep(4, () => ({
      get x() {
        return x;
      },
      get stones() {
        return stones;
      },
      get pq() {
        return pq;
      }
    }));
    pq.enqueue(x);
  }
  recordStep(6, () => ({
    get stones() {
      return stones;
    },
    get pq() {
      return pq;
    }
  }));
  while (pq.size() > 1) {
    recordStep(7, () => ({
      get stones() {
        return stones;
      },
      get pq() {
        return pq;
      }
    }));
    const y = pq.dequeue();
    recordStep(8, () => ({
      get y() {
        return y;
      },
      get stones() {
        return stones;
      },
      get pq() {
        return pq;
      }
    }));
    const x = pq.dequeue();
    recordStep(9, () => ({
      get y() {
        return y;
      },
      get x() {
        return x;
      },
      get stones() {
        return stones;
      },
      get pq() {
        return pq;
      }
    }));
    if (x !== y) {
      recordStep(10, () => ({
        get y() {
          return y;
        },
        get x() {
          return x;
        },
        get stones() {
          return stones;
        },
        get pq() {
          return pq;
        }
      }));
      pq.enqueue(y - x);
    }
  }
  recordStep(13, () => ({
    get stones() {
      return stones;
    },
    get pq() {
      return pq;
    }
  }));
  return pq.isEmpty() ? 0 : pq.dequeue();
}
return lastStoneWeight;
},
  56(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function merge(intervals) {
  recordStep(2, () => ({
    get intervals() {
      return intervals;
    }
  }));
  intervals.sort((a, b) => a[0] - b[0]);
  recordStep(3, () => ({
    get intervals() {
      return intervals;
    }
  }));
  const ans = [];
  recordStep(4, () => ({
    get intervals() {
      return intervals;
    },
    get ans() {
      return ans;
    }
  }));
  let [st, ed] = intervals[0];
  recordStep(5, () => ({
    get intervals() {
      return intervals;
    },
    get ans() {
      return ans;
    },
    get st() {
      return st;
    },
    get ed() {
      return ed;
    }
  }));
  for (const [s, e] of intervals.slice(1)) {
    recordStep(6, () => ({
      get s() {
        return s;
      },
      get e() {
        return e;
      },
      get intervals() {
        return intervals;
      },
      get ans() {
        return ans;
      },
      get st() {
        return st;
      },
      get ed() {
        return ed;
      }
    }));
    if (ed < s) {
      recordStep(7, () => ({
        get s() {
          return s;
        },
        get e() {
          return e;
        },
        get intervals() {
          return intervals;
        },
        get ans() {
          return ans;
        },
        get st() {
          return st;
        },
        get ed() {
          return ed;
        }
      }));
      ans.push([st, ed]);
      recordStep(8, () => ({
        get s() {
          return s;
        },
        get e() {
          return e;
        },
        get intervals() {
          return intervals;
        },
        get ans() {
          return ans;
        },
        get st() {
          return st;
        },
        get ed() {
          return ed;
        }
      }));
      [st, ed] = [s, e];
    } else {
      recordStep(10, () => ({
        get s() {
          return s;
        },
        get e() {
          return e;
        },
        get intervals() {
          return intervals;
        },
        get ans() {
          return ans;
        },
        get st() {
          return st;
        },
        get ed() {
          return ed;
        }
      }));
      ed = Math.max(ed, e);
    }
  }
  recordStep(13, () => ({
    get intervals() {
      return intervals;
    },
    get ans() {
      return ans;
    },
    get st() {
      return st;
    },
    get ed() {
      return ed;
    }
  }));
  ans.push([st, ed]);
  recordStep(14, () => ({
    get intervals() {
      return intervals;
    },
    get ans() {
      return ans;
    },
    get st() {
      return st;
    },
    get ed() {
      return ed;
    }
  }));
  return ans;
}
return merge;
},
  57(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function insert(intervals, newInterval) {
  recordStep(2, () => ({
    get intervals() {
      return intervals;
    },
    get newInterval() {
      return newInterval;
    }
  }));
  const result = [];
  recordStep(3, () => ({
    get intervals() {
      return intervals;
    },
    get newInterval() {
      return newInterval;
    },
    get result() {
      return result;
    }
  }));
  let i = 0,
    [start, end] = newInterval;
  recordStep(5, () => ({
    get intervals() {
      return intervals;
    },
    get newInterval() {
      return newInterval;
    },
    get result() {
      return result;
    },
    get i() {
      return i;
    },
    get start() {
      return start;
    },
    get end() {
      return end;
    }
  }));
  while (i < intervals.length && intervals[i][1] < start) {
    recordStep(5, () => ({
      get intervals() {
        return intervals;
      },
      get newInterval() {
        return newInterval;
      },
      get result() {
        return result;
      },
      get i() {
        return i;
      },
      get start() {
        return start;
      },
      get end() {
        return end;
      }
    }));
    result.push(intervals[i++]);
  }
  recordStep(6, () => ({
    get intervals() {
      return intervals;
    },
    get newInterval() {
      return newInterval;
    },
    get result() {
      return result;
    },
    get i() {
      return i;
    },
    get start() {
      return start;
    },
    get end() {
      return end;
    }
  }));
  while (i < intervals.length && intervals[i][0] <= end) {
    recordStep(7, () => ({
      get intervals() {
        return intervals;
      },
      get newInterval() {
        return newInterval;
      },
      get result() {
        return result;
      },
      get i() {
        return i;
      },
      get start() {
        return start;
      },
      get end() {
        return end;
      }
    }));
    start = Math.min(start, intervals[i][0]);
    recordStep(8, () => ({
      get intervals() {
        return intervals;
      },
      get newInterval() {
        return newInterval;
      },
      get result() {
        return result;
      },
      get i() {
        return i;
      },
      get start() {
        return start;
      },
      get end() {
        return end;
      }
    }));
    end = Math.max(end, intervals[i][1]);
    recordStep(9, () => ({
      get intervals() {
        return intervals;
      },
      get newInterval() {
        return newInterval;
      },
      get result() {
        return result;
      },
      get i() {
        return i;
      },
      get start() {
        return start;
      },
      get end() {
        return end;
      }
    }));
    i++;
  }
  recordStep(11, () => ({
    get intervals() {
      return intervals;
    },
    get newInterval() {
      return newInterval;
    },
    get result() {
      return result;
    },
    get i() {
      return i;
    },
    get start() {
      return start;
    },
    get end() {
      return end;
    }
  }));
  result.push([start, end]);
  recordStep(12, () => ({
    get intervals() {
      return intervals;
    },
    get newInterval() {
      return newInterval;
    },
    get result() {
      return result;
    },
    get i() {
      return i;
    },
    get start() {
      return start;
    },
    get end() {
      return end;
    }
  }));
  while (i < intervals.length) {
    recordStep(12, () => ({
      get intervals() {
        return intervals;
      },
      get newInterval() {
        return newInterval;
      },
      get result() {
        return result;
      },
      get i() {
        return i;
      },
      get start() {
        return start;
      },
      get end() {
        return end;
      }
    }));
    result.push(intervals[i++]);
  }
  recordStep(13, () => ({
    get intervals() {
      return intervals;
    },
    get newInterval() {
      return newInterval;
    },
    get result() {
      return result;
    },
    get i() {
      return i;
    },
    get start() {
      return start;
    },
    get end() {
      return end;
    }
  }));
  return result;
}
return insert;
},
  252(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function canAttendMeetings(intervals) {
  recordStep(2, () => ({
    get intervals() {
      return intervals;
    }
  }));
  intervals.sort((a, b) => a[0] - b[0]);
  recordStep(3, () => ({
    get intervals() {
      return intervals;
    }
  }));
  for (let i = 1; i < intervals.length; ++i) {
    recordStep(4, () => ({
      get i() {
        return i;
      },
      get intervals() {
        return intervals;
      }
    }));
    if (intervals[i][0] < intervals[i - 1][1]) {
      recordStep(5, () => ({
        get i() {
          return i;
        },
        get intervals() {
          return intervals;
        }
      }));
      return false;
    }
  }
  recordStep(8, () => ({
    get intervals() {
      return intervals;
    }
  }));
  return true;
}
return canAttendMeetings;
},
  253(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function minMeetingRooms(intervals) {
  recordStep(2, () => ({
    get intervals() {
      return intervals;
    }
  }));
  const starts = intervals.map(pair => pair[0]).sort((a, b) => a - b);
  recordStep(3, () => ({
    get intervals() {
      return intervals;
    },
    get starts() {
      return starts;
    }
  }));
  const ends = intervals.map(pair => pair[1]).sort((a, b) => a - b);
  recordStep(4, () => ({
    get intervals() {
      return intervals;
    },
    get starts() {
      return starts;
    },
    get ends() {
      return ends;
    }
  }));
  let end = 0,
    rooms = 0;
  recordStep(6, () => ({
    get intervals() {
      return intervals;
    },
    get starts() {
      return starts;
    },
    get ends() {
      return ends;
    },
    get end() {
      return end;
    },
    get rooms() {
      return rooms;
    }
  }));
  for (const start of starts) {
    recordStep(7, () => ({
      get start() {
        return start;
      },
      get intervals() {
        return intervals;
      },
      get starts() {
        return starts;
      },
      get ends() {
        return ends;
      },
      get end() {
        return end;
      },
      get rooms() {
        return rooms;
      }
    }));
    if (start >= ends[end]) {
      recordStep(7, () => ({
        get start() {
          return start;
        },
        get intervals() {
          return intervals;
        },
        get starts() {
          return starts;
        },
        get ends() {
          return ends;
        },
        get end() {
          return end;
        },
        get rooms() {
          return rooms;
        }
      }));
      end++;
    } else {
      recordStep(8, () => ({
        get start() {
          return start;
        },
        get intervals() {
          return intervals;
        },
        get starts() {
          return starts;
        },
        get ends() {
          return ends;
        },
        get end() {
          return end;
        },
        get rooms() {
          return rooms;
        }
      }));
      rooms++;
    }
  }
  recordStep(10, () => ({
    get intervals() {
      return intervals;
    },
    get starts() {
      return starts;
    },
    get ends() {
      return ends;
    },
    get end() {
      return end;
    },
    get rooms() {
      return rooms;
    }
  }));
  return rooms;
}
return minMeetingRooms;
},
  435(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function eraseOverlapIntervals(intervals) {
  recordStep(2, () => ({
    get intervals() {
      return intervals;
    }
  }));
  intervals.sort((a, b) => a[1] - b[1]);
  recordStep(3, () => ({
    get intervals() {
      return intervals;
    }
  }));
  let [ans, pre] = [intervals.length, -Infinity];
  recordStep(4, () => ({
    get intervals() {
      return intervals;
    },
    get ans() {
      return ans;
    },
    get pre() {
      return pre;
    }
  }));
  for (const [l, r] of intervals) {
    recordStep(5, () => ({
      get l() {
        return l;
      },
      get r() {
        return r;
      },
      get intervals() {
        return intervals;
      },
      get ans() {
        return ans;
      },
      get pre() {
        return pre;
      }
    }));
    if (pre <= l) {
      recordStep(6, () => ({
        get l() {
          return l;
        },
        get r() {
          return r;
        },
        get intervals() {
          return intervals;
        },
        get ans() {
          return ans;
        },
        get pre() {
          return pre;
        }
      }));
      --ans;
      recordStep(7, () => ({
        get l() {
          return l;
        },
        get r() {
          return r;
        },
        get intervals() {
          return intervals;
        },
        get ans() {
          return ans;
        },
        get pre() {
          return pre;
        }
      }));
      pre = r;
    }
  }
  recordStep(10, () => ({
    get intervals() {
      return intervals;
    },
    get ans() {
      return ans;
    },
    get pre() {
      return pre;
    }
  }));
  return ans;
}
return eraseOverlapIntervals;
},
  452(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function findMinArrowShots(points) {
  recordStep(2, () => ({
    get points() {
      return points;
    }
  }));
  points.sort((a, b) => a[1] - b[1]);
  recordStep(3, () => ({
    get points() {
      return points;
    }
  }));
  let ans = 0;
  recordStep(4, () => ({
    get points() {
      return points;
    },
    get ans() {
      return ans;
    }
  }));
  let last = -Infinity;
  recordStep(5, () => ({
    get points() {
      return points;
    },
    get ans() {
      return ans;
    },
    get last() {
      return last;
    }
  }));
  for (const [a, b] of points) {
    recordStep(6, () => ({
      get a() {
        return a;
      },
      get b() {
        return b;
      },
      get points() {
        return points;
      },
      get ans() {
        return ans;
      },
      get last() {
        return last;
      }
    }));
    if (last < a) {
      recordStep(7, () => ({
        get a() {
          return a;
        },
        get b() {
          return b;
        },
        get points() {
          return points;
        },
        get ans() {
          return ans;
        },
        get last() {
          return last;
        }
      }));
      ans++;
      recordStep(8, () => ({
        get a() {
          return a;
        },
        get b() {
          return b;
        },
        get points() {
          return points;
        },
        get ans() {
          return ans;
        },
        get last() {
          return last;
        }
      }));
      last = b;
    }
  }
  recordStep(11, () => ({
    get points() {
      return points;
    },
    get ans() {
      return ans;
    },
    get last() {
      return last;
    }
  }));
  return ans;
}
return findMinArrowShots;
},
  45(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function jump(nums) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    }
  }));
  let [ans, mx, last] = [0, 0, 0];
  recordStep(3, () => ({
    get nums() {
      return nums;
    },
    get ans() {
      return ans;
    },
    get mx() {
      return mx;
    },
    get last() {
      return last;
    }
  }));
  for (let i = 0; i < nums.length - 1; ++i) {
    recordStep(4, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get ans() {
        return ans;
      },
      get mx() {
        return mx;
      },
      get last() {
        return last;
      }
    }));
    mx = Math.max(mx, i + nums[i]);
    recordStep(5, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get ans() {
        return ans;
      },
      get mx() {
        return mx;
      },
      get last() {
        return last;
      }
    }));
    if (last === i) {
      recordStep(6, () => ({
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get ans() {
          return ans;
        },
        get mx() {
          return mx;
        },
        get last() {
          return last;
        }
      }));
      ++ans;
      recordStep(7, () => ({
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get ans() {
          return ans;
        },
        get mx() {
          return mx;
        },
        get last() {
          return last;
        }
      }));
      last = mx;
    }
  }
  recordStep(10, () => ({
    get nums() {
      return nums;
    },
    get ans() {
      return ans;
    },
    get mx() {
      return mx;
    },
    get last() {
      return last;
    }
  }));
  return ans;
}
return jump;
},
  55(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function canJump(nums) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    }
  }));
  let mx = 0;
  recordStep(3, () => ({
    get nums() {
      return nums;
    },
    get mx() {
      return mx;
    }
  }));
  for (let i = 0; i < nums.length; ++i) {
    recordStep(4, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get mx() {
        return mx;
      }
    }));
    if (mx < i) {
      recordStep(5, () => ({
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get mx() {
          return mx;
        }
      }));
      return false;
    }
    recordStep(7, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get mx() {
        return mx;
      }
    }));
    mx = Math.max(mx, i + nums[i]);
  }
  recordStep(9, () => ({
    get nums() {
      return nums;
    },
    get mx() {
      return mx;
    }
  }));
  return true;
}
return canJump;
},
  406(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function reconstructQueue(people) {
  recordStep(2, () => ({
    get people() {
      return people;
    }
  }));
  people.sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  recordStep(3, () => ({
    get people() {
      return people;
    }
  }));
  const queue = [];
  recordStep(4, () => ({
    get people() {
      return people;
    },
    get queue() {
      return queue;
    }
  }));
  for (const person of people) {
    recordStep(4, () => ({
      get person() {
        return person;
      },
      get people() {
        return people;
      },
      get queue() {
        return queue;
      }
    }));
    queue.splice(person[1], 0, person);
  }
  recordStep(5, () => ({
    get people() {
      return people;
    },
    get queue() {
      return queue;
    }
  }));
  return queue;
}
return reconstructQueue;
},
  621(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function leastInterval(tasks, n) {
  recordStep(2, () => ({
    get tasks() {
      return tasks;
    },
    get n() {
      return n;
    }
  }));
  const counts = new Map();
  recordStep(3, () => ({
    get tasks() {
      return tasks;
    },
    get n() {
      return n;
    },
    get counts() {
      return counts;
    }
  }));
  for (const task of tasks) {
    recordStep(3, () => ({
      get task() {
        return task;
      },
      get tasks() {
        return tasks;
      },
      get n() {
        return n;
      },
      get counts() {
        return counts;
      }
    }));
    counts.set(task, (counts.get(task) || 0) + 1);
  }
  recordStep(4, () => ({
    get tasks() {
      return tasks;
    },
    get n() {
      return n;
    },
    get counts() {
      return counts;
    }
  }));
  const peak = Math.max(...counts.values());
  recordStep(5, () => ({
    get tasks() {
      return tasks;
    },
    get n() {
      return n;
    },
    get counts() {
      return counts;
    },
    get peak() {
      return peak;
    }
  }));
  const tied = [...counts.values()].filter(v => v === peak).length;
  recordStep(6, () => ({
    get tasks() {
      return tasks;
    },
    get n() {
      return n;
    },
    get counts() {
      return counts;
    },
    get peak() {
      return peak;
    },
    get tied() {
      return tied;
    }
  }));
  return Math.max(tasks.length, (peak - 1) * (n + 1) + tied);
}
return leastInterval;
},
  763(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function partitionLabels(s) {
  recordStep(2, () => ({
    get s() {
      return s;
    }
  }));
  const last = Array(26).fill(0);
  recordStep(3, () => ({
    get s() {
      return s;
    },
    get last() {
      return last;
    }
  }));
  const idx = c => c.charCodeAt(0) - 'a'.charCodeAt(0);
  recordStep(4, () => ({
    get s() {
      return s;
    },
    get last() {
      return last;
    },
    get idx() {
      return idx;
    }
  }));
  const n = s.length;
  recordStep(5, () => ({
    get s() {
      return s;
    },
    get last() {
      return last;
    },
    get idx() {
      return idx;
    },
    get n() {
      return n;
    }
  }));
  for (let i = 0; i < n; ++i) {
    recordStep(6, () => ({
      get i() {
        return i;
      },
      get s() {
        return s;
      },
      get last() {
        return last;
      },
      get idx() {
        return idx;
      },
      get n() {
        return n;
      }
    }));
    last[idx(s[i])] = i;
  }
  recordStep(8, () => ({
    get s() {
      return s;
    },
    get last() {
      return last;
    },
    get idx() {
      return idx;
    },
    get n() {
      return n;
    }
  }));
  const ans = [];
  recordStep(9, () => ({
    get s() {
      return s;
    },
    get last() {
      return last;
    },
    get idx() {
      return idx;
    },
    get n() {
      return n;
    },
    get ans() {
      return ans;
    }
  }));
  for (let i = 0, j = 0, mx = 0; i < n; ++i) {
    recordStep(10, () => ({
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get mx() {
        return mx;
      },
      get s() {
        return s;
      },
      get last() {
        return last;
      },
      get idx() {
        return idx;
      },
      get n() {
        return n;
      },
      get ans() {
        return ans;
      }
    }));
    mx = Math.max(mx, last[idx(s[i])]);
    recordStep(11, () => ({
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get mx() {
        return mx;
      },
      get s() {
        return s;
      },
      get last() {
        return last;
      },
      get idx() {
        return idx;
      },
      get n() {
        return n;
      },
      get ans() {
        return ans;
      }
    }));
    if (mx === i) {
      recordStep(12, () => ({
        get i() {
          return i;
        },
        get j() {
          return j;
        },
        get mx() {
          return mx;
        },
        get s() {
          return s;
        },
        get last() {
          return last;
        },
        get idx() {
          return idx;
        },
        get n() {
          return n;
        },
        get ans() {
          return ans;
        }
      }));
      ans.push(i - j + 1);
      recordStep(13, () => ({
        get i() {
          return i;
        },
        get j() {
          return j;
        },
        get mx() {
          return mx;
        },
        get s() {
          return s;
        },
        get last() {
          return last;
        },
        get idx() {
          return idx;
        },
        get n() {
          return n;
        },
        get ans() {
          return ans;
        }
      }));
      j = i + 1;
    }
  }
  recordStep(16, () => ({
    get s() {
      return s;
    },
    get last() {
      return last;
    },
    get idx() {
      return idx;
    },
    get n() {
      return n;
    },
    get ans() {
      return ans;
    }
  }));
  return ans;
}
return partitionLabels;
},
  134(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function canCompleteCircuit(gas, cost) {
  recordStep(2, () => ({
    get gas() {
      return gas;
    },
    get cost() {
      return cost;
    }
  }));
  const n = gas.length;
  recordStep(3, () => ({
    get gas() {
      return gas;
    },
    get cost() {
      return cost;
    },
    get n() {
      return n;
    }
  }));
  let i = n - 1;
  recordStep(4, () => ({
    get gas() {
      return gas;
    },
    get cost() {
      return cost;
    },
    get n() {
      return n;
    },
    get i() {
      return i;
    }
  }));
  let j = n - 1;
  recordStep(5, () => ({
    get gas() {
      return gas;
    },
    get cost() {
      return cost;
    },
    get n() {
      return n;
    },
    get i() {
      return i;
    },
    get j() {
      return j;
    }
  }));
  let s = 0;
  recordStep(6, () => ({
    get gas() {
      return gas;
    },
    get cost() {
      return cost;
    },
    get n() {
      return n;
    },
    get i() {
      return i;
    },
    get j() {
      return j;
    },
    get s() {
      return s;
    }
  }));
  let cnt = 0;
  recordStep(7, () => ({
    get gas() {
      return gas;
    },
    get cost() {
      return cost;
    },
    get n() {
      return n;
    },
    get i() {
      return i;
    },
    get j() {
      return j;
    },
    get s() {
      return s;
    },
    get cnt() {
      return cnt;
    }
  }));
  while (cnt < n) {
    recordStep(8, () => ({
      get gas() {
        return gas;
      },
      get cost() {
        return cost;
      },
      get n() {
        return n;
      },
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get s() {
        return s;
      },
      get cnt() {
        return cnt;
      }
    }));
    s += gas[j] - cost[j];
    recordStep(9, () => ({
      get gas() {
        return gas;
      },
      get cost() {
        return cost;
      },
      get n() {
        return n;
      },
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get s() {
        return s;
      },
      get cnt() {
        return cnt;
      }
    }));
    ++cnt;
    recordStep(10, () => ({
      get gas() {
        return gas;
      },
      get cost() {
        return cost;
      },
      get n() {
        return n;
      },
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get s() {
        return s;
      },
      get cnt() {
        return cnt;
      }
    }));
    j = (j + 1) % n;
    recordStep(11, () => ({
      get gas() {
        return gas;
      },
      get cost() {
        return cost;
      },
      get n() {
        return n;
      },
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get s() {
        return s;
      },
      get cnt() {
        return cnt;
      }
    }));
    while (s < 0 && cnt < n) {
      recordStep(12, () => ({
        get gas() {
          return gas;
        },
        get cost() {
          return cost;
        },
        get n() {
          return n;
        },
        get i() {
          return i;
        },
        get j() {
          return j;
        },
        get s() {
          return s;
        },
        get cnt() {
          return cnt;
        }
      }));
      --i;
      recordStep(13, () => ({
        get gas() {
          return gas;
        },
        get cost() {
          return cost;
        },
        get n() {
          return n;
        },
        get i() {
          return i;
        },
        get j() {
          return j;
        },
        get s() {
          return s;
        },
        get cnt() {
          return cnt;
        }
      }));
      s += gas[i] - cost[i];
      recordStep(14, () => ({
        get gas() {
          return gas;
        },
        get cost() {
          return cost;
        },
        get n() {
          return n;
        },
        get i() {
          return i;
        },
        get j() {
          return j;
        },
        get s() {
          return s;
        },
        get cnt() {
          return cnt;
        }
      }));
      ++cnt;
    }
  }
  recordStep(17, () => ({
    get gas() {
      return gas;
    },
    get cost() {
      return cost;
    },
    get n() {
      return n;
    },
    get i() {
      return i;
    },
    get j() {
      return j;
    },
    get s() {
      return s;
    },
    get cnt() {
      return cnt;
    }
  }));
  return s < 0 ? -1 : i;
}
return canCompleteCircuit;
},
  21(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function mergeTwoLists(list1, list2) {
  recordStep(2, () => ({
    get list1() {
      return list1;
    },
    get list2() {
      return list2;
    }
  }));
  const dummy = new ListNode();
  recordStep(3, () => ({
    get list1() {
      return list1;
    },
    get list2() {
      return list2;
    },
    get dummy() {
      return dummy;
    }
  }));
  let tail = dummy;
  recordStep(4, () => ({
    get list1() {
      return list1;
    },
    get list2() {
      return list2;
    },
    get dummy() {
      return dummy;
    },
    get tail() {
      return tail;
    }
  }));
  while (list1 && list2) {
    recordStep(5, () => ({
      get list1() {
        return list1;
      },
      get list2() {
        return list2;
      },
      get dummy() {
        return dummy;
      },
      get tail() {
        return tail;
      }
    }));
    if (list1.val <= list2.val) {
      recordStep(6, () => ({
        get list1() {
          return list1;
        },
        get list2() {
          return list2;
        },
        get dummy() {
          return dummy;
        },
        get tail() {
          return tail;
        }
      }));
      tail.next = list1;
      recordStep(7, () => ({
        get list1() {
          return list1;
        },
        get list2() {
          return list2;
        },
        get dummy() {
          return dummy;
        },
        get tail() {
          return tail;
        }
      }));
      list1 = list1.next;
    } else {
      recordStep(9, () => ({
        get list1() {
          return list1;
        },
        get list2() {
          return list2;
        },
        get dummy() {
          return dummy;
        },
        get tail() {
          return tail;
        }
      }));
      tail.next = list2;
      recordStep(10, () => ({
        get list1() {
          return list1;
        },
        get list2() {
          return list2;
        },
        get dummy() {
          return dummy;
        },
        get tail() {
          return tail;
        }
      }));
      list2 = list2.next;
    }
    recordStep(12, () => ({
      get list1() {
        return list1;
      },
      get list2() {
        return list2;
      },
      get dummy() {
        return dummy;
      },
      get tail() {
        return tail;
      }
    }));
    tail = tail.next;
  }
  recordStep(14, () => ({
    get list1() {
      return list1;
    },
    get list2() {
      return list2;
    },
    get dummy() {
      return dummy;
    },
    get tail() {
      return tail;
    }
  }));
  tail.next = list1 || list2;
  recordStep(15, () => ({
    get list1() {
      return list1;
    },
    get list2() {
      return list2;
    },
    get dummy() {
      return dummy;
    },
    get tail() {
      return tail;
    }
  }));
  return dummy.next;
}
return mergeTwoLists;
},
  23(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function mergeKLists(lists) {
  recordStep(2, () => ({
    get lists() {
      return lists;
    }
  }));
  const pq = new PriorityQueue((a, b) => a.val - b.val);
  recordStep(3, () => ({
    get lists() {
      return lists;
    },
    get pq() {
      return pq;
    }
  }));
  lists.filter(head => head).forEach(head => pq.enqueue(head));
  recordStep(4, () => ({
    get lists() {
      return lists;
    },
    get pq() {
      return pq;
    }
  }));
  const dummy = new ListNode();
  recordStep(5, () => ({
    get lists() {
      return lists;
    },
    get pq() {
      return pq;
    },
    get dummy() {
      return dummy;
    }
  }));
  let cur = dummy;
  recordStep(6, () => ({
    get lists() {
      return lists;
    },
    get pq() {
      return pq;
    },
    get dummy() {
      return dummy;
    },
    get cur() {
      return cur;
    }
  }));
  while (!pq.isEmpty()) {
    recordStep(7, () => ({
      get lists() {
        return lists;
      },
      get pq() {
        return pq;
      },
      get dummy() {
        return dummy;
      },
      get cur() {
        return cur;
      }
    }));
    const node = pq.dequeue();
    recordStep(8, () => ({
      get node() {
        return node;
      },
      get lists() {
        return lists;
      },
      get pq() {
        return pq;
      },
      get dummy() {
        return dummy;
      },
      get cur() {
        return cur;
      }
    }));
    cur.next = node;
    recordStep(9, () => ({
      get node() {
        return node;
      },
      get lists() {
        return lists;
      },
      get pq() {
        return pq;
      },
      get dummy() {
        return dummy;
      },
      get cur() {
        return cur;
      }
    }));
    cur = cur.next;
    recordStep(10, () => ({
      get node() {
        return node;
      },
      get lists() {
        return lists;
      },
      get pq() {
        return pq;
      },
      get dummy() {
        return dummy;
      },
      get cur() {
        return cur;
      }
    }));
    if (node.next) {
      recordStep(11, () => ({
        get node() {
          return node;
        },
        get lists() {
          return lists;
        },
        get pq() {
          return pq;
        },
        get dummy() {
          return dummy;
        },
        get cur() {
          return cur;
        }
      }));
      pq.enqueue(node.next);
    }
  }
  recordStep(14, () => ({
    get lists() {
      return lists;
    },
    get pq() {
      return pq;
    },
    get dummy() {
      return dummy;
    },
    get cur() {
      return cur;
    }
  }));
  return dummy.next;
}
return mergeKLists;
},
  24(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function swapPairs(head) {
  recordStep(2, () => ({
    get head() {
      return head;
    }
  }));
  const dummy = new ListNode(0, head);
  recordStep(3, () => ({
    get head() {
      return head;
    },
    get dummy() {
      return dummy;
    }
  }));
  let previous = dummy;
  recordStep(4, () => ({
    get head() {
      return head;
    },
    get dummy() {
      return dummy;
    },
    get previous() {
      return previous;
    }
  }));
  while (previous.next?.next) {
    recordStep(5, () => ({
      get head() {
        return head;
      },
      get dummy() {
        return dummy;
      },
      get previous() {
        return previous;
      }
    }));
    const first = previous.next,
      second = first.next;
    recordStep(7, () => ({
      get first() {
        return first;
      },
      get second() {
        return second;
      },
      get head() {
        return head;
      },
      get dummy() {
        return dummy;
      },
      get previous() {
        return previous;
      }
    }));
    first.next = second.next;
    recordStep(8, () => ({
      get first() {
        return first;
      },
      get second() {
        return second;
      },
      get head() {
        return head;
      },
      get dummy() {
        return dummy;
      },
      get previous() {
        return previous;
      }
    }));
    second.next = first;
    recordStep(9, () => ({
      get first() {
        return first;
      },
      get second() {
        return second;
      },
      get head() {
        return head;
      },
      get dummy() {
        return dummy;
      },
      get previous() {
        return previous;
      }
    }));
    previous.next = second;
    recordStep(10, () => ({
      get first() {
        return first;
      },
      get second() {
        return second;
      },
      get head() {
        return head;
      },
      get dummy() {
        return dummy;
      },
      get previous() {
        return previous;
      }
    }));
    previous = first;
  }
  recordStep(12, () => ({
    get head() {
      return head;
    },
    get dummy() {
      return dummy;
    },
    get previous() {
      return previous;
    }
  }));
  return dummy.next;
}
return swapPairs;
},
  25(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function reverseKGroup(head, k) {
  recordStep(2, () => ({
    get head() {
      return head;
    },
    get k() {
      return k;
    }
  }));
  const dummy = new ListNode(0, head);
  recordStep(3, () => ({
    get head() {
      return head;
    },
    get k() {
      return k;
    },
    get dummy() {
      return dummy;
    }
  }));
  let pre = dummy;
  recordStep(4, () => ({
    get head() {
      return head;
    },
    get k() {
      return k;
    },
    get dummy() {
      return dummy;
    },
    get pre() {
      return pre;
    }
  }));
  while (pre !== null) {
    recordStep(5, () => ({
      get head() {
        return head;
      },
      get k() {
        return k;
      },
      get dummy() {
        return dummy;
      },
      get pre() {
        return pre;
      }
    }));
    let cur = pre;
    recordStep(6, () => ({
      get cur() {
        return cur;
      },
      get head() {
        return head;
      },
      get k() {
        return k;
      },
      get dummy() {
        return dummy;
      },
      get pre() {
        return pre;
      }
    }));
    for (let i = 0; i < k; i++) {
      recordStep(7, () => ({
        get i() {
          return i;
        },
        get cur() {
          return cur;
        },
        get head() {
          return head;
        },
        get k() {
          return k;
        },
        get dummy() {
          return dummy;
        },
        get pre() {
          return pre;
        }
      }));
      cur = cur?.next || null;
      recordStep(8, () => ({
        get i() {
          return i;
        },
        get cur() {
          return cur;
        },
        get head() {
          return head;
        },
        get k() {
          return k;
        },
        get dummy() {
          return dummy;
        },
        get pre() {
          return pre;
        }
      }));
      if (cur === null) {
        recordStep(9, () => ({
          get i() {
            return i;
          },
          get cur() {
            return cur;
          },
          get head() {
            return head;
          },
          get k() {
            return k;
          },
          get dummy() {
            return dummy;
          },
          get pre() {
            return pre;
          }
        }));
        return dummy.next;
      }
    }
    recordStep(12, () => ({
      get cur() {
        return cur;
      },
      get head() {
        return head;
      },
      get k() {
        return k;
      },
      get dummy() {
        return dummy;
      },
      get pre() {
        return pre;
      }
    }));
    const node = pre.next;
    recordStep(13, () => ({
      get cur() {
        return cur;
      },
      get node() {
        return node;
      },
      get head() {
        return head;
      },
      get k() {
        return k;
      },
      get dummy() {
        return dummy;
      },
      get pre() {
        return pre;
      }
    }));
    const nxt = cur?.next || null;
    recordStep(14, () => ({
      get cur() {
        return cur;
      },
      get node() {
        return node;
      },
      get nxt() {
        return nxt;
      },
      get head() {
        return head;
      },
      get k() {
        return k;
      },
      get dummy() {
        return dummy;
      },
      get pre() {
        return pre;
      }
    }));
    cur.next = null;
    recordStep(15, () => ({
      get cur() {
        return cur;
      },
      get node() {
        return node;
      },
      get nxt() {
        return nxt;
      },
      get head() {
        return head;
      },
      get k() {
        return k;
      },
      get dummy() {
        return dummy;
      },
      get pre() {
        return pre;
      }
    }));
    pre.next = reverse(node);
    recordStep(16, () => ({
      get cur() {
        return cur;
      },
      get node() {
        return node;
      },
      get nxt() {
        return nxt;
      },
      get head() {
        return head;
      },
      get k() {
        return k;
      },
      get dummy() {
        return dummy;
      },
      get pre() {
        return pre;
      }
    }));
    node.next = nxt;
    recordStep(17, () => ({
      get cur() {
        return cur;
      },
      get node() {
        return node;
      },
      get nxt() {
        return nxt;
      },
      get head() {
        return head;
      },
      get k() {
        return k;
      },
      get dummy() {
        return dummy;
      },
      get pre() {
        return pre;
      }
    }));
    pre = node;
  }
  recordStep(19, () => ({
    get head() {
      return head;
    },
    get k() {
      return k;
    },
    get dummy() {
      return dummy;
    },
    get pre() {
      return pre;
    }
  }));
  return dummy.next;
}
function reverse(head) {
  recordStep(22, () => ({
    get head() {
      return head;
    }
  }));
  let dummy = null;
  recordStep(23, () => ({
    get head() {
      return head;
    },
    get dummy() {
      return dummy;
    }
  }));
  let cur = head;
  recordStep(24, () => ({
    get head() {
      return head;
    },
    get dummy() {
      return dummy;
    },
    get cur() {
      return cur;
    }
  }));
  while (cur !== null) {
    recordStep(25, () => ({
      get head() {
        return head;
      },
      get dummy() {
        return dummy;
      },
      get cur() {
        return cur;
      }
    }));
    const nxt = cur.next;
    recordStep(26, () => ({
      get nxt() {
        return nxt;
      },
      get head() {
        return head;
      },
      get dummy() {
        return dummy;
      },
      get cur() {
        return cur;
      }
    }));
    cur.next = dummy;
    recordStep(27, () => ({
      get nxt() {
        return nxt;
      },
      get head() {
        return head;
      },
      get dummy() {
        return dummy;
      },
      get cur() {
        return cur;
      }
    }));
    dummy = cur;
    recordStep(28, () => ({
      get nxt() {
        return nxt;
      },
      get head() {
        return head;
      },
      get dummy() {
        return dummy;
      },
      get cur() {
        return cur;
      }
    }));
    cur = nxt;
  }
  recordStep(30, () => ({
    get head() {
      return head;
    },
    get dummy() {
      return dummy;
    },
    get cur() {
      return cur;
    }
  }));
  return dummy;
}
return reverseKGroup;
},
  92(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function reverseBetween(head, left, right) {
  recordStep(2, () => ({
    get head() {
      return head;
    },
    get left() {
      return left;
    },
    get right() {
      return right;
    }
  }));
  const n = right - left;
  recordStep(3, () => ({
    get head() {
      return head;
    },
    get left() {
      return left;
    },
    get right() {
      return right;
    },
    get n() {
      return n;
    }
  }));
  if (n === 0) {
    recordStep(4, () => ({
      get head() {
        return head;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      },
      get n() {
        return n;
      }
    }));
    return head;
  }
  recordStep(6, () => ({
    get head() {
      return head;
    },
    get left() {
      return left;
    },
    get right() {
      return right;
    },
    get n() {
      return n;
    }
  }));
  const dummy = new ListNode(0, head);
  recordStep(7, () => ({
    get head() {
      return head;
    },
    get left() {
      return left;
    },
    get right() {
      return right;
    },
    get n() {
      return n;
    },
    get dummy() {
      return dummy;
    }
  }));
  let pre = null;
  recordStep(8, () => ({
    get head() {
      return head;
    },
    get left() {
      return left;
    },
    get right() {
      return right;
    },
    get n() {
      return n;
    },
    get dummy() {
      return dummy;
    },
    get pre() {
      return pre;
    }
  }));
  let cur = dummy;
  recordStep(9, () => ({
    get head() {
      return head;
    },
    get left() {
      return left;
    },
    get right() {
      return right;
    },
    get n() {
      return n;
    },
    get dummy() {
      return dummy;
    },
    get pre() {
      return pre;
    },
    get cur() {
      return cur;
    }
  }));
  for (let i = 0; i < left; i++) {
    recordStep(10, () => ({
      get i() {
        return i;
      },
      get head() {
        return head;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      },
      get n() {
        return n;
      },
      get dummy() {
        return dummy;
      },
      get pre() {
        return pre;
      },
      get cur() {
        return cur;
      }
    }));
    pre = cur;
    recordStep(11, () => ({
      get i() {
        return i;
      },
      get head() {
        return head;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      },
      get n() {
        return n;
      },
      get dummy() {
        return dummy;
      },
      get pre() {
        return pre;
      },
      get cur() {
        return cur;
      }
    }));
    cur = cur.next;
  }
  recordStep(13, () => ({
    get head() {
      return head;
    },
    get left() {
      return left;
    },
    get right() {
      return right;
    },
    get n() {
      return n;
    },
    get dummy() {
      return dummy;
    },
    get pre() {
      return pre;
    },
    get cur() {
      return cur;
    }
  }));
  const h = pre;
  recordStep(14, () => ({
    get head() {
      return head;
    },
    get left() {
      return left;
    },
    get right() {
      return right;
    },
    get n() {
      return n;
    },
    get dummy() {
      return dummy;
    },
    get pre() {
      return pre;
    },
    get cur() {
      return cur;
    },
    get h() {
      return h;
    }
  }));
  pre = null;
  recordStep(15, () => ({
    get head() {
      return head;
    },
    get left() {
      return left;
    },
    get right() {
      return right;
    },
    get n() {
      return n;
    },
    get dummy() {
      return dummy;
    },
    get pre() {
      return pre;
    },
    get cur() {
      return cur;
    },
    get h() {
      return h;
    }
  }));
  for (let i = 0; i <= n; i++) {
    recordStep(16, () => ({
      get i() {
        return i;
      },
      get head() {
        return head;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      },
      get n() {
        return n;
      },
      get dummy() {
        return dummy;
      },
      get pre() {
        return pre;
      },
      get cur() {
        return cur;
      },
      get h() {
        return h;
      }
    }));
    const next = cur.next;
    recordStep(17, () => ({
      get next() {
        return next;
      },
      get i() {
        return i;
      },
      get head() {
        return head;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      },
      get n() {
        return n;
      },
      get dummy() {
        return dummy;
      },
      get pre() {
        return pre;
      },
      get cur() {
        return cur;
      },
      get h() {
        return h;
      }
    }));
    cur.next = pre;
    recordStep(18, () => ({
      get next() {
        return next;
      },
      get i() {
        return i;
      },
      get head() {
        return head;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      },
      get n() {
        return n;
      },
      get dummy() {
        return dummy;
      },
      get pre() {
        return pre;
      },
      get cur() {
        return cur;
      },
      get h() {
        return h;
      }
    }));
    pre = cur;
    recordStep(19, () => ({
      get next() {
        return next;
      },
      get i() {
        return i;
      },
      get head() {
        return head;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      },
      get n() {
        return n;
      },
      get dummy() {
        return dummy;
      },
      get pre() {
        return pre;
      },
      get cur() {
        return cur;
      },
      get h() {
        return h;
      }
    }));
    cur = next;
  }
  recordStep(21, () => ({
    get head() {
      return head;
    },
    get left() {
      return left;
    },
    get right() {
      return right;
    },
    get n() {
      return n;
    },
    get dummy() {
      return dummy;
    },
    get pre() {
      return pre;
    },
    get cur() {
      return cur;
    },
    get h() {
      return h;
    }
  }));
  h.next.next = cur;
  recordStep(22, () => ({
    get head() {
      return head;
    },
    get left() {
      return left;
    },
    get right() {
      return right;
    },
    get n() {
      return n;
    },
    get dummy() {
      return dummy;
    },
    get pre() {
      return pre;
    },
    get cur() {
      return cur;
    },
    get h() {
      return h;
    }
  }));
  h.next = pre;
  recordStep(23, () => ({
    get head() {
      return head;
    },
    get left() {
      return left;
    },
    get right() {
      return right;
    },
    get n() {
      return n;
    },
    get dummy() {
      return dummy;
    },
    get pre() {
      return pre;
    },
    get cur() {
      return cur;
    },
    get h() {
      return h;
    }
  }));
  return dummy.next;
}
return reverseBetween;
},
  138(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function copyRandomList(head) {
  recordStep(2, () => ({
    get head() {
      return head;
    }
  }));
  const d = new Map();
  recordStep(3, () => ({
    get head() {
      return head;
    },
    get d() {
      return d;
    }
  }));
  const dummy = new _Node();
  recordStep(4, () => ({
    get head() {
      return head;
    },
    get d() {
      return d;
    },
    get dummy() {
      return dummy;
    }
  }));
  let tail = dummy;
  recordStep(5, () => ({
    get head() {
      return head;
    },
    get d() {
      return d;
    },
    get dummy() {
      return dummy;
    },
    get tail() {
      return tail;
    }
  }));
  for (let cur = head; cur; cur = cur.next) {
    recordStep(6, () => ({
      get cur() {
        return cur;
      },
      get head() {
        return head;
      },
      get d() {
        return d;
      },
      get dummy() {
        return dummy;
      },
      get tail() {
        return tail;
      }
    }));
    const node = new _Node(cur.val);
    recordStep(7, () => ({
      get node() {
        return node;
      },
      get cur() {
        return cur;
      },
      get head() {
        return head;
      },
      get d() {
        return d;
      },
      get dummy() {
        return dummy;
      },
      get tail() {
        return tail;
      }
    }));
    tail.next = node;
    recordStep(8, () => ({
      get node() {
        return node;
      },
      get cur() {
        return cur;
      },
      get head() {
        return head;
      },
      get d() {
        return d;
      },
      get dummy() {
        return dummy;
      },
      get tail() {
        return tail;
      }
    }));
    tail = node;
    recordStep(9, () => ({
      get node() {
        return node;
      },
      get cur() {
        return cur;
      },
      get head() {
        return head;
      },
      get d() {
        return d;
      },
      get dummy() {
        return dummy;
      },
      get tail() {
        return tail;
      }
    }));
    d.set(cur, node);
  }
  recordStep(11, () => ({
    get head() {
      return head;
    },
    get d() {
      return d;
    },
    get dummy() {
      return dummy;
    },
    get tail() {
      return tail;
    }
  }));
  for (let cur = head; cur; cur = cur.next) {
    recordStep(12, () => ({
      get cur() {
        return cur;
      },
      get head() {
        return head;
      },
      get d() {
        return d;
      },
      get dummy() {
        return dummy;
      },
      get tail() {
        return tail;
      }
    }));
    d.get(cur).random = cur.random ? d.get(cur.random) : null;
  }
  recordStep(14, () => ({
    get head() {
      return head;
    },
    get d() {
      return d;
    },
    get dummy() {
      return dummy;
    },
    get tail() {
      return tail;
    }
  }));
  return dummy.next;
}
return copyRandomList;
},
  104(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function maxDepth(root) {
  recordStep(2, () => ({
    get root() {
      return root;
    }
  }));
  if (root === null) {
    recordStep(3, () => ({
      get root() {
        return root;
      }
    }));
    return 0;
  }
  recordStep(5, () => ({
    get root() {
      return root;
    }
  }));
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}
return maxDepth;
},
  112(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function hasPathSum(root, targetSum) {
  recordStep(2, () => ({
    get root() {
      return root;
    },
    get targetSum() {
      return targetSum;
    }
  }));
  if (root === null) {
    recordStep(3, () => ({
      get root() {
        return root;
      },
      get targetSum() {
        return targetSum;
      }
    }));
    return false;
  }
  recordStep(5, () => ({
    get root() {
      return root;
    },
    get targetSum() {
      return targetSum;
    }
  }));
  const {
    val,
    left,
    right
  } = root;
  recordStep(6, () => ({
    get root() {
      return root;
    },
    get targetSum() {
      return targetSum;
    },
    get val() {
      return val;
    },
    get left() {
      return left;
    },
    get right() {
      return right;
    }
  }));
  if (left === null && right === null) {
    recordStep(7, () => ({
      get root() {
        return root;
      },
      get targetSum() {
        return targetSum;
      },
      get val() {
        return val;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      }
    }));
    return targetSum - val === 0;
  }
  recordStep(9, () => ({
    get root() {
      return root;
    },
    get targetSum() {
      return targetSum;
    },
    get val() {
      return val;
    },
    get left() {
      return left;
    },
    get right() {
      return right;
    }
  }));
  return hasPathSum(left, targetSum - val) || hasPathSum(right, targetSum - val);
}
return hasPathSum;
},
  113(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function pathSum(root, targetSum) {
  recordStep(2, () => ({
    get root() {
      return root;
    },
    get targetSum() {
      return targetSum;
    }
  }));
  const paths = [],
    path = [];
  function search(node, remaining) {
    recordStep(5, () => ({
      get node() {
        return node;
      },
      get remaining() {
        return remaining;
      },
      get root() {
        return root;
      },
      get targetSum() {
        return targetSum;
      },
      get paths() {
        return paths;
      },
      get path() {
        return path;
      }
    }));
    if (!node) {
      recordStep(5, () => ({
        get node() {
          return node;
        },
        get remaining() {
          return remaining;
        },
        get root() {
          return root;
        },
        get targetSum() {
          return targetSum;
        },
        get paths() {
          return paths;
        },
        get path() {
          return path;
        }
      }));
      return;
    }
    recordStep(6, () => ({
      get node() {
        return node;
      },
      get remaining() {
        return remaining;
      },
      get root() {
        return root;
      },
      get targetSum() {
        return targetSum;
      },
      get paths() {
        return paths;
      },
      get path() {
        return path;
      }
    }));
    path.push(node.val);
    recordStep(7, () => ({
      get node() {
        return node;
      },
      get remaining() {
        return remaining;
      },
      get root() {
        return root;
      },
      get targetSum() {
        return targetSum;
      },
      get paths() {
        return paths;
      },
      get path() {
        return path;
      }
    }));
    remaining -= node.val;
    recordStep(8, () => ({
      get node() {
        return node;
      },
      get remaining() {
        return remaining;
      },
      get root() {
        return root;
      },
      get targetSum() {
        return targetSum;
      },
      get paths() {
        return paths;
      },
      get path() {
        return path;
      }
    }));
    if (!node.left && !node.right && remaining === 0) {
      recordStep(8, () => ({
        get node() {
          return node;
        },
        get remaining() {
          return remaining;
        },
        get root() {
          return root;
        },
        get targetSum() {
          return targetSum;
        },
        get paths() {
          return paths;
        },
        get path() {
          return path;
        }
      }));
      paths.push(path.slice());
    }
    recordStep(9, () => ({
      get node() {
        return node;
      },
      get remaining() {
        return remaining;
      },
      get root() {
        return root;
      },
      get targetSum() {
        return targetSum;
      },
      get paths() {
        return paths;
      },
      get path() {
        return path;
      }
    }));
    search(node.left, remaining);
    recordStep(10, () => ({
      get node() {
        return node;
      },
      get remaining() {
        return remaining;
      },
      get root() {
        return root;
      },
      get targetSum() {
        return targetSum;
      },
      get paths() {
        return paths;
      },
      get path() {
        return path;
      }
    }));
    search(node.right, remaining);
    recordStep(11, () => ({
      get node() {
        return node;
      },
      get remaining() {
        return remaining;
      },
      get root() {
        return root;
      },
      get targetSum() {
        return targetSum;
      },
      get paths() {
        return paths;
      },
      get path() {
        return path;
      }
    }));
    path.pop();
  }
  recordStep(13, () => ({
    get root() {
      return root;
    },
    get targetSum() {
      return targetSum;
    },
    get paths() {
      return paths;
    },
    get path() {
      return path;
    }
  }));
  search(root, targetSum);
  recordStep(14, () => ({
    get root() {
      return root;
    },
    get targetSum() {
      return targetSum;
    },
    get paths() {
      return paths;
    },
    get path() {
      return path;
    }
  }));
  return paths;
}
return pathSum;
},
  543(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function diameterOfBinaryTree(root) {
  recordStep(2, () => ({
    get root() {
      return root;
    }
  }));
  let ans = 0;
  recordStep(3, () => ({
    get root() {
      return root;
    },
    get ans() {
      return ans;
    }
  }));
  const dfs = root => {
    recordStep(4, () => ({
      get root() {
        return root;
      },
      get ans() {
        return ans;
      },
      get dfs() {
        return dfs;
      }
    }));
    if (!root) {
      recordStep(5, () => ({
        get root() {
          return root;
        },
        get ans() {
          return ans;
        },
        get dfs() {
          return dfs;
        }
      }));
      return 0;
    }
    recordStep(7, () => ({
      get root() {
        return root;
      },
      get ans() {
        return ans;
      },
      get dfs() {
        return dfs;
      }
    }));
    const [l, r] = [dfs(root.left), dfs(root.right)];
    recordStep(8, () => ({
      get root() {
        return root;
      },
      get l() {
        return l;
      },
      get r() {
        return r;
      },
      get ans() {
        return ans;
      },
      get dfs() {
        return dfs;
      }
    }));
    ans = Math.max(ans, l + r);
    recordStep(9, () => ({
      get root() {
        return root;
      },
      get l() {
        return l;
      },
      get r() {
        return r;
      },
      get ans() {
        return ans;
      },
      get dfs() {
        return dfs;
      }
    }));
    return 1 + Math.max(l, r);
  };
  recordStep(11, () => ({
    get root() {
      return root;
    },
    get ans() {
      return ans;
    },
    get dfs() {
      return dfs;
    }
  }));
  dfs(root);
  recordStep(12, () => ({
    get root() {
      return root;
    },
    get ans() {
      return ans;
    },
    get dfs() {
      return dfs;
    }
  }));
  return ans;
}
return diameterOfBinaryTree;
},
  124(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function maxPathSum(root) {
  recordStep(2, () => ({
    get root() {
      return root;
    }
  }));
  let ans = -1001;
  recordStep(3, () => ({
    get root() {
      return root;
    },
    get ans() {
      return ans;
    }
  }));
  const dfs = root => {
    recordStep(4, () => ({
      get root() {
        return root;
      },
      get ans() {
        return ans;
      },
      get dfs() {
        return dfs;
      }
    }));
    if (!root) {
      recordStep(5, () => ({
        get root() {
          return root;
        },
        get ans() {
          return ans;
        },
        get dfs() {
          return dfs;
        }
      }));
      return 0;
    }
    recordStep(7, () => ({
      get root() {
        return root;
      },
      get ans() {
        return ans;
      },
      get dfs() {
        return dfs;
      }
    }));
    const left = Math.max(0, dfs(root.left));
    recordStep(8, () => ({
      get root() {
        return root;
      },
      get left() {
        return left;
      },
      get ans() {
        return ans;
      },
      get dfs() {
        return dfs;
      }
    }));
    const right = Math.max(0, dfs(root.right));
    recordStep(9, () => ({
      get root() {
        return root;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      },
      get ans() {
        return ans;
      },
      get dfs() {
        return dfs;
      }
    }));
    ans = Math.max(ans, left + right + root.val);
    recordStep(10, () => ({
      get root() {
        return root;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      },
      get ans() {
        return ans;
      },
      get dfs() {
        return dfs;
      }
    }));
    return Math.max(left, right) + root.val;
  };
  recordStep(12, () => ({
    get root() {
      return root;
    },
    get ans() {
      return ans;
    },
    get dfs() {
      return dfs;
    }
  }));
  dfs(root);
  recordStep(13, () => ({
    get root() {
      return root;
    },
    get ans() {
      return ans;
    },
    get dfs() {
      return dfs;
    }
  }));
  return ans;
}
return maxPathSum;
},
  226(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function invertTree(root) {
  recordStep(2, () => ({
    get root() {
      return root;
    }
  }));
  if (!root) {
    recordStep(3, () => ({
      get root() {
        return root;
      }
    }));
    return root;
  }
  recordStep(5, () => ({
    get root() {
      return root;
    }
  }));
  const l = invertTree(root.left);
  recordStep(6, () => ({
    get root() {
      return root;
    },
    get l() {
      return l;
    }
  }));
  const r = invertTree(root.right);
  recordStep(7, () => ({
    get root() {
      return root;
    },
    get l() {
      return l;
    },
    get r() {
      return r;
    }
  }));
  root.left = r;
  recordStep(8, () => ({
    get root() {
      return root;
    },
    get l() {
      return l;
    },
    get r() {
      return r;
    }
  }));
  root.right = l;
  recordStep(9, () => ({
    get root() {
      return root;
    },
    get l() {
      return l;
    },
    get r() {
      return r;
    }
  }));
  return root;
}
return invertTree;
},
  102(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function levelOrder(root) {
  recordStep(2, () => ({
    get root() {
      return root;
    }
  }));
  const ans = [];
  recordStep(3, () => ({
    get root() {
      return root;
    },
    get ans() {
      return ans;
    }
  }));
  if (!root) {
    recordStep(4, () => ({
      get root() {
        return root;
      },
      get ans() {
        return ans;
      }
    }));
    return ans;
  }
  recordStep(6, () => ({
    get root() {
      return root;
    },
    get ans() {
      return ans;
    }
  }));
  const q = [root];
  recordStep(7, () => ({
    get root() {
      return root;
    },
    get ans() {
      return ans;
    },
    get q() {
      return q;
    }
  }));
  while (q.length) {
    recordStep(8, () => ({
      get root() {
        return root;
      },
      get ans() {
        return ans;
      },
      get q() {
        return q;
      }
    }));
    const t = [];
    recordStep(9, () => ({
      get t() {
        return t;
      },
      get root() {
        return root;
      },
      get ans() {
        return ans;
      },
      get q() {
        return q;
      }
    }));
    const qq = [];
    recordStep(10, () => ({
      get t() {
        return t;
      },
      get qq() {
        return qq;
      },
      get root() {
        return root;
      },
      get ans() {
        return ans;
      },
      get q() {
        return q;
      }
    }));
    for (const {
      val,
      left,
      right
    } of q) {
      recordStep(11, () => ({
        get val() {
          return val;
        },
        get left() {
          return left;
        },
        get right() {
          return right;
        },
        get t() {
          return t;
        },
        get qq() {
          return qq;
        },
        get root() {
          return root;
        },
        get ans() {
          return ans;
        },
        get q() {
          return q;
        }
      }));
      t.push(val);
      recordStep(12, () => ({
        get val() {
          return val;
        },
        get left() {
          return left;
        },
        get right() {
          return right;
        },
        get t() {
          return t;
        },
        get qq() {
          return qq;
        },
        get root() {
          return root;
        },
        get ans() {
          return ans;
        },
        get q() {
          return q;
        }
      }));
      left && qq.push(left);
      recordStep(13, () => ({
        get val() {
          return val;
        },
        get left() {
          return left;
        },
        get right() {
          return right;
        },
        get t() {
          return t;
        },
        get qq() {
          return qq;
        },
        get root() {
          return root;
        },
        get ans() {
          return ans;
        },
        get q() {
          return q;
        }
      }));
      right && qq.push(right);
    }
    recordStep(15, () => ({
      get t() {
        return t;
      },
      get qq() {
        return qq;
      },
      get root() {
        return root;
      },
      get ans() {
        return ans;
      },
      get q() {
        return q;
      }
    }));
    ans.push(t);
    recordStep(16, () => ({
      get t() {
        return t;
      },
      get qq() {
        return qq;
      },
      get root() {
        return root;
      },
      get ans() {
        return ans;
      },
      get q() {
        return q;
      }
    }));
    q.splice(0, q.length, ...qq);
  }
  recordStep(18, () => ({
    get root() {
      return root;
    },
    get ans() {
      return ans;
    },
    get q() {
      return q;
    }
  }));
  return ans;
}
return levelOrder;
},
  103(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function zigzagLevelOrder(root) {
  recordStep(2, () => ({
    get root() {
      return root;
    }
  }));
  const ans = [];
  recordStep(3, () => ({
    get root() {
      return root;
    },
    get ans() {
      return ans;
    }
  }));
  if (!root) {
    recordStep(4, () => ({
      get root() {
        return root;
      },
      get ans() {
        return ans;
      }
    }));
    return ans;
  }
  recordStep(6, () => ({
    get root() {
      return root;
    },
    get ans() {
      return ans;
    }
  }));
  const q = [root];
  recordStep(7, () => ({
    get root() {
      return root;
    },
    get ans() {
      return ans;
    },
    get q() {
      return q;
    }
  }));
  let left = 1;
  recordStep(8, () => ({
    get root() {
      return root;
    },
    get ans() {
      return ans;
    },
    get q() {
      return q;
    },
    get left() {
      return left;
    }
  }));
  while (q.length) {
    recordStep(9, () => ({
      get root() {
        return root;
      },
      get ans() {
        return ans;
      },
      get q() {
        return q;
      },
      get left() {
        return left;
      }
    }));
    const t = [];
    recordStep(10, () => ({
      get t() {
        return t;
      },
      get root() {
        return root;
      },
      get ans() {
        return ans;
      },
      get q() {
        return q;
      },
      get left() {
        return left;
      }
    }));
    const qq = [];
    recordStep(11, () => ({
      get t() {
        return t;
      },
      get qq() {
        return qq;
      },
      get root() {
        return root;
      },
      get ans() {
        return ans;
      },
      get q() {
        return q;
      }
    }));
    for (const {
      val,
      left,
      right
    } of q) {
      recordStep(12, () => ({
        get val() {
          return val;
        },
        get left() {
          return left;
        },
        get right() {
          return right;
        },
        get t() {
          return t;
        },
        get qq() {
          return qq;
        },
        get root() {
          return root;
        },
        get ans() {
          return ans;
        },
        get q() {
          return q;
        }
      }));
      t.push(val);
      recordStep(13, () => ({
        get val() {
          return val;
        },
        get left() {
          return left;
        },
        get right() {
          return right;
        },
        get t() {
          return t;
        },
        get qq() {
          return qq;
        },
        get root() {
          return root;
        },
        get ans() {
          return ans;
        },
        get q() {
          return q;
        }
      }));
      left && qq.push(left);
      recordStep(14, () => ({
        get val() {
          return val;
        },
        get left() {
          return left;
        },
        get right() {
          return right;
        },
        get t() {
          return t;
        },
        get qq() {
          return qq;
        },
        get root() {
          return root;
        },
        get ans() {
          return ans;
        },
        get q() {
          return q;
        }
      }));
      right && qq.push(right);
    }
    recordStep(16, () => ({
      get t() {
        return t;
      },
      get qq() {
        return qq;
      },
      get root() {
        return root;
      },
      get ans() {
        return ans;
      },
      get q() {
        return q;
      },
      get left() {
        return left;
      }
    }));
    ans.push(left ? t : t.reverse());
    recordStep(17, () => ({
      get t() {
        return t;
      },
      get qq() {
        return qq;
      },
      get root() {
        return root;
      },
      get ans() {
        return ans;
      },
      get q() {
        return q;
      },
      get left() {
        return left;
      }
    }));
    q.splice(0, q.length, ...qq);
    recordStep(18, () => ({
      get t() {
        return t;
      },
      get qq() {
        return qq;
      },
      get root() {
        return root;
      },
      get ans() {
        return ans;
      },
      get q() {
        return q;
      },
      get left() {
        return left;
      }
    }));
    left ^= 1;
  }
  recordStep(20, () => ({
    get root() {
      return root;
    },
    get ans() {
      return ans;
    },
    get q() {
      return q;
    },
    get left() {
      return left;
    }
  }));
  return ans;
}
return zigzagLevelOrder;
},
  199(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function rightSideView(root) {
  recordStep(2, () => ({
    get root() {
      return root;
    }
  }));
  const ans = [];
  recordStep(3, () => ({
    get root() {
      return root;
    },
    get ans() {
      return ans;
    }
  }));
  if (!root) {
    recordStep(4, () => ({
      get root() {
        return root;
      },
      get ans() {
        return ans;
      }
    }));
    return ans;
  }
  recordStep(6, () => ({
    get root() {
      return root;
    },
    get ans() {
      return ans;
    }
  }));
  const q = [root];
  recordStep(7, () => ({
    get root() {
      return root;
    },
    get ans() {
      return ans;
    },
    get q() {
      return q;
    }
  }));
  while (q.length > 0) {
    recordStep(8, () => ({
      get root() {
        return root;
      },
      get ans() {
        return ans;
      },
      get q() {
        return q;
      }
    }));
    ans.push(q[0].val);
    recordStep(9, () => ({
      get root() {
        return root;
      },
      get ans() {
        return ans;
      },
      get q() {
        return q;
      }
    }));
    const nq = [];
    recordStep(10, () => ({
      get nq() {
        return nq;
      },
      get root() {
        return root;
      },
      get ans() {
        return ans;
      },
      get q() {
        return q;
      }
    }));
    for (const {
      left,
      right
    } of q) {
      recordStep(11, () => ({
        get left() {
          return left;
        },
        get right() {
          return right;
        },
        get nq() {
          return nq;
        },
        get root() {
          return root;
        },
        get ans() {
          return ans;
        },
        get q() {
          return q;
        }
      }));
      if (right) {
        recordStep(12, () => ({
          get left() {
            return left;
          },
          get right() {
            return right;
          },
          get nq() {
            return nq;
          },
          get root() {
            return root;
          },
          get ans() {
            return ans;
          },
          get q() {
            return q;
          }
        }));
        nq.push(right);
      }
      recordStep(14, () => ({
        get left() {
          return left;
        },
        get right() {
          return right;
        },
        get nq() {
          return nq;
        },
        get root() {
          return root;
        },
        get ans() {
          return ans;
        },
        get q() {
          return q;
        }
      }));
      if (left) {
        recordStep(15, () => ({
          get left() {
            return left;
          },
          get right() {
            return right;
          },
          get nq() {
            return nq;
          },
          get root() {
            return root;
          },
          get ans() {
            return ans;
          },
          get q() {
            return q;
          }
        }));
        nq.push(left);
      }
    }
    recordStep(18, () => ({
      get nq() {
        return nq;
      },
      get root() {
        return root;
      },
      get ans() {
        return ans;
      },
      get q() {
        return q;
      }
    }));
    q.length = 0;
    recordStep(19, () => ({
      get nq() {
        return nq;
      },
      get root() {
        return root;
      },
      get ans() {
        return ans;
      },
      get q() {
        return q;
      }
    }));
    q.push(...nq);
  }
  recordStep(21, () => ({
    get root() {
      return root;
    },
    get ans() {
      return ans;
    },
    get q() {
      return q;
    }
  }));
  return ans;
}
return rightSideView;
},
  515(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function largestValues(root) {
  recordStep(2, () => ({
    get root() {
      return root;
    }
  }));
  const ans = [];
  recordStep(3, () => ({
    get root() {
      return root;
    },
    get ans() {
      return ans;
    }
  }));
  if (!root) {
    recordStep(4, () => ({
      get root() {
        return root;
      },
      get ans() {
        return ans;
      }
    }));
    return ans;
  }
  recordStep(6, () => ({
    get root() {
      return root;
    },
    get ans() {
      return ans;
    }
  }));
  const q = [root];
  recordStep(7, () => ({
    get root() {
      return root;
    },
    get ans() {
      return ans;
    },
    get q() {
      return q;
    }
  }));
  while (q.length) {
    recordStep(8, () => ({
      get root() {
        return root;
      },
      get ans() {
        return ans;
      },
      get q() {
        return q;
      }
    }));
    const nq = [];
    recordStep(9, () => ({
      get nq() {
        return nq;
      },
      get root() {
        return root;
      },
      get ans() {
        return ans;
      },
      get q() {
        return q;
      }
    }));
    let x = -Infinity;
    recordStep(10, () => ({
      get nq() {
        return nq;
      },
      get x() {
        return x;
      },
      get root() {
        return root;
      },
      get ans() {
        return ans;
      },
      get q() {
        return q;
      }
    }));
    for (const {
      val,
      left,
      right
    } of q) {
      recordStep(11, () => ({
        get val() {
          return val;
        },
        get left() {
          return left;
        },
        get right() {
          return right;
        },
        get nq() {
          return nq;
        },
        get x() {
          return x;
        },
        get root() {
          return root;
        },
        get ans() {
          return ans;
        },
        get q() {
          return q;
        }
      }));
      x = Math.max(x, val);
      recordStep(12, () => ({
        get val() {
          return val;
        },
        get left() {
          return left;
        },
        get right() {
          return right;
        },
        get nq() {
          return nq;
        },
        get x() {
          return x;
        },
        get root() {
          return root;
        },
        get ans() {
          return ans;
        },
        get q() {
          return q;
        }
      }));
      if (left) {
        recordStep(13, () => ({
          get val() {
            return val;
          },
          get left() {
            return left;
          },
          get right() {
            return right;
          },
          get nq() {
            return nq;
          },
          get x() {
            return x;
          },
          get root() {
            return root;
          },
          get ans() {
            return ans;
          },
          get q() {
            return q;
          }
        }));
        nq.push(left);
      }
      recordStep(15, () => ({
        get val() {
          return val;
        },
        get left() {
          return left;
        },
        get right() {
          return right;
        },
        get nq() {
          return nq;
        },
        get x() {
          return x;
        },
        get root() {
          return root;
        },
        get ans() {
          return ans;
        },
        get q() {
          return q;
        }
      }));
      if (right) {
        recordStep(16, () => ({
          get val() {
            return val;
          },
          get left() {
            return left;
          },
          get right() {
            return right;
          },
          get nq() {
            return nq;
          },
          get x() {
            return x;
          },
          get root() {
            return root;
          },
          get ans() {
            return ans;
          },
          get q() {
            return q;
          }
        }));
        nq.push(right);
      }
    }
    recordStep(19, () => ({
      get nq() {
        return nq;
      },
      get x() {
        return x;
      },
      get root() {
        return root;
      },
      get ans() {
        return ans;
      },
      get q() {
        return q;
      }
    }));
    ans.push(x);
    recordStep(20, () => ({
      get nq() {
        return nq;
      },
      get x() {
        return x;
      },
      get root() {
        return root;
      },
      get ans() {
        return ans;
      },
      get q() {
        return q;
      }
    }));
    q.length = 0;
    recordStep(21, () => ({
      get nq() {
        return nq;
      },
      get x() {
        return x;
      },
      get root() {
        return root;
      },
      get ans() {
        return ans;
      },
      get q() {
        return q;
      }
    }));
    q.push(...nq);
  }
  recordStep(23, () => ({
    get root() {
      return root;
    },
    get ans() {
      return ans;
    },
    get q() {
      return q;
    }
  }));
  return ans;
}
return largestValues;
},
  637(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function averageOfLevels(root) {
  recordStep(2, () => ({
    get root() {
      return root;
    }
  }));
  const averages = [];
  recordStep(3, () => ({
    get root() {
      return root;
    },
    get averages() {
      return averages;
    }
  }));
  let level = root ? [root] : [];
  recordStep(4, () => ({
    get root() {
      return root;
    },
    get averages() {
      return averages;
    },
    get level() {
      return level;
    }
  }));
  while (level.length) {
    recordStep(5, () => ({
      get root() {
        return root;
      },
      get averages() {
        return averages;
      },
      get level() {
        return level;
      }
    }));
    const next = [];
    recordStep(6, () => ({
      get next() {
        return next;
      },
      get root() {
        return root;
      },
      get averages() {
        return averages;
      },
      get level() {
        return level;
      }
    }));
    let sum = 0;
    recordStep(7, () => ({
      get next() {
        return next;
      },
      get sum() {
        return sum;
      },
      get root() {
        return root;
      },
      get averages() {
        return averages;
      },
      get level() {
        return level;
      }
    }));
    for (const node of level) {
      recordStep(8, () => ({
        get node() {
          return node;
        },
        get next() {
          return next;
        },
        get sum() {
          return sum;
        },
        get root() {
          return root;
        },
        get averages() {
          return averages;
        },
        get level() {
          return level;
        }
      }));
      sum += node.val;
      recordStep(9, () => ({
        get node() {
          return node;
        },
        get next() {
          return next;
        },
        get sum() {
          return sum;
        },
        get root() {
          return root;
        },
        get averages() {
          return averages;
        },
        get level() {
          return level;
        }
      }));
      if (node.left) {
        recordStep(9, () => ({
          get node() {
            return node;
          },
          get next() {
            return next;
          },
          get sum() {
            return sum;
          },
          get root() {
            return root;
          },
          get averages() {
            return averages;
          },
          get level() {
            return level;
          }
        }));
        next.push(node.left);
      }
      recordStep(10, () => ({
        get node() {
          return node;
        },
        get next() {
          return next;
        },
        get sum() {
          return sum;
        },
        get root() {
          return root;
        },
        get averages() {
          return averages;
        },
        get level() {
          return level;
        }
      }));
      if (node.right) {
        recordStep(10, () => ({
          get node() {
            return node;
          },
          get next() {
            return next;
          },
          get sum() {
            return sum;
          },
          get root() {
            return root;
          },
          get averages() {
            return averages;
          },
          get level() {
            return level;
          }
        }));
        next.push(node.right);
      }
    }
    recordStep(12, () => ({
      get next() {
        return next;
      },
      get sum() {
        return sum;
      },
      get root() {
        return root;
      },
      get averages() {
        return averages;
      },
      get level() {
        return level;
      }
    }));
    averages.push(sum / level.length);
    recordStep(13, () => ({
      get next() {
        return next;
      },
      get sum() {
        return sum;
      },
      get root() {
        return root;
      },
      get averages() {
        return averages;
      },
      get level() {
        return level;
      }
    }));
    level = next;
  }
  recordStep(15, () => ({
    get root() {
      return root;
    },
    get averages() {
      return averages;
    },
    get level() {
      return level;
    }
  }));
  return averages;
}
return averageOfLevels;
},
  116(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function connect(root) {
  recordStep(2, () => ({
    get root() {
      return root;
    }
  }));
  let level = root;
  recordStep(3, () => ({
    get root() {
      return root;
    },
    get level() {
      return level;
    }
  }));
  while (level?.left) {
    recordStep(4, () => ({
      get root() {
        return root;
      },
      get level() {
        return level;
      }
    }));
    for (let node = level; node; node = node.next) {
      recordStep(5, () => ({
        get node() {
          return node;
        },
        get root() {
          return root;
        },
        get level() {
          return level;
        }
      }));
      node.left.next = node.right;
      recordStep(6, () => ({
        get node() {
          return node;
        },
        get root() {
          return root;
        },
        get level() {
          return level;
        }
      }));
      if (node.next) {
        recordStep(6, () => ({
          get node() {
            return node;
          },
          get root() {
            return root;
          },
          get level() {
            return level;
          }
        }));
        node.right.next = node.next.left;
      }
    }
    recordStep(8, () => ({
      get root() {
        return root;
      },
      get level() {
        return level;
      }
    }));
    level = level.left;
  }
  recordStep(10, () => ({
    get root() {
      return root;
    },
    get level() {
      return level;
    }
  }));
  return root;
}
return connect;
},
  98(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function isValidBST(root) {
  recordStep(2, () => ({
    get root() {
      return root;
    }
  }));
  let prev = null;
  recordStep(3, () => ({
    get root() {
      return root;
    },
    get prev() {
      return prev;
    }
  }));
  const dfs = root => {
    recordStep(4, () => ({
      get root() {
        return root;
      },
      get prev() {
        return prev;
      },
      get dfs() {
        return dfs;
      }
    }));
    if (!root) {
      recordStep(5, () => ({
        get root() {
          return root;
        },
        get prev() {
          return prev;
        },
        get dfs() {
          return dfs;
        }
      }));
      return true;
    }
    recordStep(7, () => ({
      get root() {
        return root;
      },
      get prev() {
        return prev;
      },
      get dfs() {
        return dfs;
      }
    }));
    if (!dfs(root.left)) {
      recordStep(8, () => ({
        get root() {
          return root;
        },
        get prev() {
          return prev;
        },
        get dfs() {
          return dfs;
        }
      }));
      return false;
    }
    recordStep(10, () => ({
      get root() {
        return root;
      },
      get prev() {
        return prev;
      },
      get dfs() {
        return dfs;
      }
    }));
    if (prev && prev.val >= root.val) {
      recordStep(11, () => ({
        get root() {
          return root;
        },
        get prev() {
          return prev;
        },
        get dfs() {
          return dfs;
        }
      }));
      return false;
    }
    recordStep(13, () => ({
      get root() {
        return root;
      },
      get prev() {
        return prev;
      },
      get dfs() {
        return dfs;
      }
    }));
    prev = root;
    recordStep(14, () => ({
      get root() {
        return root;
      },
      get prev() {
        return prev;
      },
      get dfs() {
        return dfs;
      }
    }));
    return dfs(root.right);
  };
  recordStep(16, () => ({
    get root() {
      return root;
    },
    get prev() {
      return prev;
    },
    get dfs() {
      return dfs;
    }
  }));
  return dfs(root);
}
return isValidBST;
},
  99(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function recoverTree(root) {
  recordStep(2, () => ({
    get root() {
      return root;
    }
  }));
  let first = null,
    second = null,
    previous = null;
  function visit(node) {
    recordStep(6, () => ({
      get node() {
        return node;
      },
      get root() {
        return root;
      },
      get first() {
        return first;
      },
      get second() {
        return second;
      },
      get previous() {
        return previous;
      }
    }));
    if (!node) {
      recordStep(6, () => ({
        get node() {
          return node;
        },
        get root() {
          return root;
        },
        get first() {
          return first;
        },
        get second() {
          return second;
        },
        get previous() {
          return previous;
        }
      }));
      return;
    }
    recordStep(7, () => ({
      get node() {
        return node;
      },
      get root() {
        return root;
      },
      get first() {
        return first;
      },
      get second() {
        return second;
      },
      get previous() {
        return previous;
      }
    }));
    visit(node.left);
    recordStep(8, () => ({
      get node() {
        return node;
      },
      get root() {
        return root;
      },
      get first() {
        return first;
      },
      get second() {
        return second;
      },
      get previous() {
        return previous;
      }
    }));
    if (previous && previous.val > node.val) {
      recordStep(9, () => ({
        get node() {
          return node;
        },
        get root() {
          return root;
        },
        get first() {
          return first;
        },
        get second() {
          return second;
        },
        get previous() {
          return previous;
        }
      }));
      if (!first) {
        recordStep(9, () => ({
          get node() {
            return node;
          },
          get root() {
            return root;
          },
          get first() {
            return first;
          },
          get second() {
            return second;
          },
          get previous() {
            return previous;
          }
        }));
        first = previous;
      }
      recordStep(10, () => ({
        get node() {
          return node;
        },
        get root() {
          return root;
        },
        get first() {
          return first;
        },
        get second() {
          return second;
        },
        get previous() {
          return previous;
        }
      }));
      second = node;
    }
    recordStep(12, () => ({
      get node() {
        return node;
      },
      get root() {
        return root;
      },
      get first() {
        return first;
      },
      get second() {
        return second;
      },
      get previous() {
        return previous;
      }
    }));
    previous = node;
    recordStep(13, () => ({
      get node() {
        return node;
      },
      get root() {
        return root;
      },
      get first() {
        return first;
      },
      get second() {
        return second;
      },
      get previous() {
        return previous;
      }
    }));
    visit(node.right);
  }
  recordStep(15, () => ({
    get root() {
      return root;
    },
    get first() {
      return first;
    },
    get second() {
      return second;
    },
    get previous() {
      return previous;
    }
  }));
  visit(root);
  recordStep(16, () => ({
    get root() {
      return root;
    },
    get first() {
      return first;
    },
    get second() {
      return second;
    },
    get previous() {
      return previous;
    }
  }));
  if (first && second) {
    recordStep(16, () => ({
      get root() {
        return root;
      },
      get first() {
        return first;
      },
      get second() {
        return second;
      },
      get previous() {
        return previous;
      }
    }));
    [first.val, second.val] = [second.val, first.val];
  }
}
return recoverTree;
},
  230(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function kthSmallest(root, k) {
  recordStep(2, () => ({
    get root() {
      return root;
    },
    get k() {
      return k;
    }
  }));
  const stack = [];
  recordStep(3, () => ({
    get root() {
      return root;
    },
    get k() {
      return k;
    },
    get stack() {
      return stack;
    }
  }));
  let node = root;
  recordStep(4, () => ({
    get root() {
      return root;
    },
    get k() {
      return k;
    },
    get stack() {
      return stack;
    },
    get node() {
      return node;
    }
  }));
  while (node || stack.length) {
    recordStep(5, () => ({
      get root() {
        return root;
      },
      get k() {
        return k;
      },
      get stack() {
        return stack;
      },
      get node() {
        return node;
      }
    }));
    while (node) {
      recordStep(6, () => ({
        get root() {
          return root;
        },
        get k() {
          return k;
        },
        get stack() {
          return stack;
        },
        get node() {
          return node;
        }
      }));
      stack.push(node);
      recordStep(7, () => ({
        get root() {
          return root;
        },
        get k() {
          return k;
        },
        get stack() {
          return stack;
        },
        get node() {
          return node;
        }
      }));
      node = node.left;
    }
    recordStep(9, () => ({
      get root() {
        return root;
      },
      get k() {
        return k;
      },
      get stack() {
        return stack;
      },
      get node() {
        return node;
      }
    }));
    node = stack.pop();
    recordStep(10, () => ({
      get root() {
        return root;
      },
      get k() {
        return k;
      },
      get stack() {
        return stack;
      },
      get node() {
        return node;
      }
    }));
    if (--k === 0) {
      recordStep(10, () => ({
        get root() {
          return root;
        },
        get k() {
          return k;
        },
        get stack() {
          return stack;
        },
        get node() {
          return node;
        }
      }));
      return node.val;
    }
    recordStep(11, () => ({
      get root() {
        return root;
      },
      get k() {
        return k;
      },
      get stack() {
        return stack;
      },
      get node() {
        return node;
      }
    }));
    node = node.right;
  }
}
return kthSmallest;
},
  235(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function lowestCommonAncestor(root, p, q) {
  recordStep(2, () => ({
    get root() {
      return root;
    },
    get p() {
      return p;
    },
    get q() {
      return q;
    }
  }));
  while (root) {
    recordStep(3, () => ({
      get root() {
        return root;
      },
      get p() {
        return p;
      },
      get q() {
        return q;
      }
    }));
    if (root.val > p.val && root.val > q.val) {
      recordStep(4, () => ({
        get root() {
          return root;
        },
        get p() {
          return p;
        },
        get q() {
          return q;
        }
      }));
      root = root.left;
    } else if (root.val < p.val && root.val < q.val) {
      recordStep(6, () => ({
        get root() {
          return root;
        },
        get p() {
          return p;
        },
        get q() {
          return q;
        }
      }));
      root = root.right;
    } else {
      recordStep(8, () => ({
        get root() {
          return root;
        },
        get p() {
          return p;
        },
        get q() {
          return q;
        }
      }));
      return root;
    }
  }
}
return lowestCommonAncestor;
},
  450(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function deleteNode(root, key) {
  recordStep(2, () => ({
    get root() {
      return root;
    },
    get key() {
      return key;
    }
  }));
  if (root == null) {
    recordStep(3, () => ({
      get root() {
        return root;
      },
      get key() {
        return key;
      }
    }));
    return root;
  }
  recordStep(5, () => ({
    get root() {
      return root;
    },
    get key() {
      return key;
    }
  }));
  const {
    val,
    left,
    right
  } = root;
  recordStep(6, () => ({
    get root() {
      return root;
    },
    get key() {
      return key;
    },
    get val() {
      return val;
    },
    get left() {
      return left;
    },
    get right() {
      return right;
    }
  }));
  if (val > key) {
    recordStep(7, () => ({
      get root() {
        return root;
      },
      get key() {
        return key;
      },
      get val() {
        return val;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      }
    }));
    root.left = deleteNode(left, key);
  } else if (val < key) {
    recordStep(9, () => ({
      get root() {
        return root;
      },
      get key() {
        return key;
      },
      get val() {
        return val;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      }
    }));
    root.right = deleteNode(right, key);
  } else {
    recordStep(11, () => ({
      get root() {
        return root;
      },
      get key() {
        return key;
      },
      get val() {
        return val;
      },
      get left() {
        return left;
      },
      get right() {
        return right;
      }
    }));
    if (left == null && right == null) {
      recordStep(12, () => ({
        get root() {
          return root;
        },
        get key() {
          return key;
        },
        get val() {
          return val;
        },
        get left() {
          return left;
        },
        get right() {
          return right;
        }
      }));
      root = null;
    } else if (left == null || right == null) {
      recordStep(14, () => ({
        get root() {
          return root;
        },
        get key() {
          return key;
        },
        get val() {
          return val;
        },
        get left() {
          return left;
        },
        get right() {
          return right;
        }
      }));
      root = left || right;
    } else {
      recordStep(16, () => ({
        get root() {
          return root;
        },
        get key() {
          return key;
        },
        get val() {
          return val;
        },
        get left() {
          return left;
        },
        get right() {
          return right;
        }
      }));
      if (right.left == null) {
        recordStep(17, () => ({
          get root() {
            return root;
          },
          get key() {
            return key;
          },
          get val() {
            return val;
          },
          get left() {
            return left;
          },
          get right() {
            return right;
          }
        }));
        right.left = left;
        recordStep(18, () => ({
          get root() {
            return root;
          },
          get key() {
            return key;
          },
          get val() {
            return val;
          },
          get left() {
            return left;
          },
          get right() {
            return right;
          }
        }));
        root = right;
      } else {
        recordStep(20, () => ({
          get root() {
            return root;
          },
          get key() {
            return key;
          },
          get val() {
            return val;
          },
          get left() {
            return left;
          },
          get right() {
            return right;
          }
        }));
        let minPreNode = right;
        recordStep(21, () => ({
          get minPreNode() {
            return minPreNode;
          },
          get root() {
            return root;
          },
          get key() {
            return key;
          },
          get val() {
            return val;
          },
          get left() {
            return left;
          },
          get right() {
            return right;
          }
        }));
        while (minPreNode.left.left != null) {
          recordStep(22, () => ({
            get minPreNode() {
              return minPreNode;
            },
            get root() {
              return root;
            },
            get key() {
              return key;
            },
            get val() {
              return val;
            },
            get left() {
              return left;
            },
            get right() {
              return right;
            }
          }));
          minPreNode = minPreNode.left;
        }
        recordStep(24, () => ({
          get minPreNode() {
            return minPreNode;
          },
          get root() {
            return root;
          },
          get key() {
            return key;
          },
          get val() {
            return val;
          },
          get left() {
            return left;
          },
          get right() {
            return right;
          }
        }));
        const minVal = minPreNode.left.val;
        recordStep(25, () => ({
          get minPreNode() {
            return minPreNode;
          },
          get minVal() {
            return minVal;
          },
          get root() {
            return root;
          },
          get key() {
            return key;
          },
          get val() {
            return val;
          },
          get left() {
            return left;
          },
          get right() {
            return right;
          }
        }));
        root.val = minVal;
        recordStep(26, () => ({
          get minPreNode() {
            return minPreNode;
          },
          get minVal() {
            return minVal;
          },
          get root() {
            return root;
          },
          get key() {
            return key;
          },
          get val() {
            return val;
          },
          get left() {
            return left;
          },
          get right() {
            return right;
          }
        }));
        minPreNode.left = deleteNode(minPreNode.left, minVal);
      }
    }
  }
  recordStep(30, () => ({
    get root() {
      return root;
    },
    get key() {
      return key;
    },
    get val() {
      return val;
    },
    get left() {
      return left;
    },
    get right() {
      return right;
    }
  }));
  return root;
}
return deleteNode;
},
  700(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function searchBST(root, val) {
  recordStep(2, () => ({
    get root() {
      return root;
    },
    get val() {
      return val;
    }
  }));
  if (root === null || root.val === val) {
    recordStep(3, () => ({
      get root() {
        return root;
      },
      get val() {
        return val;
      }
    }));
    return root;
  }
  recordStep(5, () => ({
    get root() {
      return root;
    },
    get val() {
      return val;
    }
  }));
  return root.val > val ? searchBST(root.left, val) : searchBST(root.right, val);
}
return searchBST;
},
  46(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function permute(nums) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    }
  }));
  const n = nums.length;
  recordStep(3, () => ({
    get nums() {
      return nums;
    },
    get n() {
      return n;
    }
  }));
  const ans = [];
  recordStep(4, () => ({
    get nums() {
      return nums;
    },
    get n() {
      return n;
    },
    get ans() {
      return ans;
    }
  }));
  const vis = Array(n).fill(false);
  recordStep(5, () => ({
    get nums() {
      return nums;
    },
    get n() {
      return n;
    },
    get ans() {
      return ans;
    },
    get vis() {
      return vis;
    }
  }));
  const t = Array(n).fill(0);
  recordStep(6, () => ({
    get nums() {
      return nums;
    },
    get n() {
      return n;
    },
    get ans() {
      return ans;
    },
    get vis() {
      return vis;
    },
    get t() {
      return t;
    }
  }));
  const dfs = i => {
    recordStep(7, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get n() {
        return n;
      },
      get ans() {
        return ans;
      },
      get vis() {
        return vis;
      },
      get t() {
        return t;
      },
      get dfs() {
        return dfs;
      }
    }));
    if (i >= n) {
      recordStep(8, () => ({
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get n() {
          return n;
        },
        get ans() {
          return ans;
        },
        get vis() {
          return vis;
        },
        get t() {
          return t;
        },
        get dfs() {
          return dfs;
        }
      }));
      ans.push(t.slice());
      recordStep(9, () => ({
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get n() {
          return n;
        },
        get ans() {
          return ans;
        },
        get vis() {
          return vis;
        },
        get t() {
          return t;
        },
        get dfs() {
          return dfs;
        }
      }));
      return;
    }
    recordStep(11, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get n() {
        return n;
      },
      get ans() {
        return ans;
      },
      get vis() {
        return vis;
      },
      get t() {
        return t;
      },
      get dfs() {
        return dfs;
      }
    }));
    for (let j = 0; j < n; ++j) {
      recordStep(12, () => ({
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get n() {
          return n;
        },
        get ans() {
          return ans;
        },
        get vis() {
          return vis;
        },
        get t() {
          return t;
        },
        get dfs() {
          return dfs;
        }
      }));
      if (!vis[j]) {
        recordStep(13, () => ({
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get nums() {
            return nums;
          },
          get n() {
            return n;
          },
          get ans() {
            return ans;
          },
          get vis() {
            return vis;
          },
          get t() {
            return t;
          },
          get dfs() {
            return dfs;
          }
        }));
        vis[j] = true;
        recordStep(14, () => ({
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get nums() {
            return nums;
          },
          get n() {
            return n;
          },
          get ans() {
            return ans;
          },
          get vis() {
            return vis;
          },
          get t() {
            return t;
          },
          get dfs() {
            return dfs;
          }
        }));
        t[i] = nums[j];
        recordStep(15, () => ({
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get nums() {
            return nums;
          },
          get n() {
            return n;
          },
          get ans() {
            return ans;
          },
          get vis() {
            return vis;
          },
          get t() {
            return t;
          },
          get dfs() {
            return dfs;
          }
        }));
        dfs(i + 1);
        recordStep(16, () => ({
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get nums() {
            return nums;
          },
          get n() {
            return n;
          },
          get ans() {
            return ans;
          },
          get vis() {
            return vis;
          },
          get t() {
            return t;
          },
          get dfs() {
            return dfs;
          }
        }));
        vis[j] = false;
      }
    }
  };
  recordStep(20, () => ({
    get nums() {
      return nums;
    },
    get n() {
      return n;
    },
    get ans() {
      return ans;
    },
    get vis() {
      return vis;
    },
    get t() {
      return t;
    },
    get dfs() {
      return dfs;
    }
  }));
  dfs(0);
  recordStep(21, () => ({
    get nums() {
      return nums;
    },
    get n() {
      return n;
    },
    get ans() {
      return ans;
    },
    get vis() {
      return vis;
    },
    get t() {
      return t;
    },
    get dfs() {
      return dfs;
    }
  }));
  return ans;
}
return permute;
},
  47(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function permuteUnique(nums) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    }
  }));
  nums.sort((a, b) => a - b);
  recordStep(3, () => ({
    get nums() {
      return nums;
    }
  }));
  const n = nums.length;
  recordStep(4, () => ({
    get nums() {
      return nums;
    },
    get n() {
      return n;
    }
  }));
  const ans = [];
  recordStep(5, () => ({
    get nums() {
      return nums;
    },
    get n() {
      return n;
    },
    get ans() {
      return ans;
    }
  }));
  const t = Array(n);
  recordStep(6, () => ({
    get nums() {
      return nums;
    },
    get n() {
      return n;
    },
    get ans() {
      return ans;
    },
    get t() {
      return t;
    }
  }));
  const vis = Array(n).fill(false);
  recordStep(7, () => ({
    get nums() {
      return nums;
    },
    get n() {
      return n;
    },
    get ans() {
      return ans;
    },
    get t() {
      return t;
    },
    get vis() {
      return vis;
    }
  }));
  const dfs = i => {
    recordStep(8, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get n() {
        return n;
      },
      get ans() {
        return ans;
      },
      get t() {
        return t;
      },
      get vis() {
        return vis;
      },
      get dfs() {
        return dfs;
      }
    }));
    if (i === n) {
      recordStep(9, () => ({
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get n() {
          return n;
        },
        get ans() {
          return ans;
        },
        get t() {
          return t;
        },
        get vis() {
          return vis;
        },
        get dfs() {
          return dfs;
        }
      }));
      ans.push(t.slice());
      recordStep(10, () => ({
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get n() {
          return n;
        },
        get ans() {
          return ans;
        },
        get t() {
          return t;
        },
        get vis() {
          return vis;
        },
        get dfs() {
          return dfs;
        }
      }));
      return;
    }
    recordStep(12, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get n() {
        return n;
      },
      get ans() {
        return ans;
      },
      get t() {
        return t;
      },
      get vis() {
        return vis;
      },
      get dfs() {
        return dfs;
      }
    }));
    for (let j = 0; j < n; ++j) {
      recordStep(13, () => ({
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get n() {
          return n;
        },
        get ans() {
          return ans;
        },
        get t() {
          return t;
        },
        get vis() {
          return vis;
        },
        get dfs() {
          return dfs;
        }
      }));
      if (vis[j] || j > 0 && nums[j] === nums[j - 1] && !vis[j - 1]) {
        recordStep(14, () => ({
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get nums() {
            return nums;
          },
          get n() {
            return n;
          },
          get ans() {
            return ans;
          },
          get t() {
            return t;
          },
          get vis() {
            return vis;
          },
          get dfs() {
            return dfs;
          }
        }));
        continue;
      }
      recordStep(16, () => ({
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get n() {
          return n;
        },
        get ans() {
          return ans;
        },
        get t() {
          return t;
        },
        get vis() {
          return vis;
        },
        get dfs() {
          return dfs;
        }
      }));
      t[i] = nums[j];
      recordStep(17, () => ({
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get n() {
          return n;
        },
        get ans() {
          return ans;
        },
        get t() {
          return t;
        },
        get vis() {
          return vis;
        },
        get dfs() {
          return dfs;
        }
      }));
      vis[j] = true;
      recordStep(18, () => ({
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get n() {
          return n;
        },
        get ans() {
          return ans;
        },
        get t() {
          return t;
        },
        get vis() {
          return vis;
        },
        get dfs() {
          return dfs;
        }
      }));
      dfs(i + 1);
      recordStep(19, () => ({
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get n() {
          return n;
        },
        get ans() {
          return ans;
        },
        get t() {
          return t;
        },
        get vis() {
          return vis;
        },
        get dfs() {
          return dfs;
        }
      }));
      vis[j] = false;
    }
  };
  recordStep(22, () => ({
    get nums() {
      return nums;
    },
    get n() {
      return n;
    },
    get ans() {
      return ans;
    },
    get t() {
      return t;
    },
    get vis() {
      return vis;
    },
    get dfs() {
      return dfs;
    }
  }));
  dfs(0);
  recordStep(23, () => ({
    get nums() {
      return nums;
    },
    get n() {
      return n;
    },
    get ans() {
      return ans;
    },
    get t() {
      return t;
    },
    get vis() {
      return vis;
    },
    get dfs() {
      return dfs;
    }
  }));
  return ans;
}
return permuteUnique;
},
  77(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function combine(n, k) {
  recordStep(2, () => ({
    get n() {
      return n;
    },
    get k() {
      return k;
    }
  }));
  const ans = [];
  recordStep(3, () => ({
    get n() {
      return n;
    },
    get k() {
      return k;
    },
    get ans() {
      return ans;
    }
  }));
  const t = [];
  recordStep(4, () => ({
    get n() {
      return n;
    },
    get k() {
      return k;
    },
    get ans() {
      return ans;
    },
    get t() {
      return t;
    }
  }));
  const dfs = i => {
    recordStep(5, () => ({
      get i() {
        return i;
      },
      get n() {
        return n;
      },
      get k() {
        return k;
      },
      get ans() {
        return ans;
      },
      get t() {
        return t;
      },
      get dfs() {
        return dfs;
      }
    }));
    if (t.length === k) {
      recordStep(6, () => ({
        get i() {
          return i;
        },
        get n() {
          return n;
        },
        get k() {
          return k;
        },
        get ans() {
          return ans;
        },
        get t() {
          return t;
        },
        get dfs() {
          return dfs;
        }
      }));
      ans.push(t.slice());
      recordStep(7, () => ({
        get i() {
          return i;
        },
        get n() {
          return n;
        },
        get k() {
          return k;
        },
        get ans() {
          return ans;
        },
        get t() {
          return t;
        },
        get dfs() {
          return dfs;
        }
      }));
      return;
    }
    recordStep(9, () => ({
      get i() {
        return i;
      },
      get n() {
        return n;
      },
      get k() {
        return k;
      },
      get ans() {
        return ans;
      },
      get t() {
        return t;
      },
      get dfs() {
        return dfs;
      }
    }));
    if (i > n) {
      recordStep(10, () => ({
        get i() {
          return i;
        },
        get n() {
          return n;
        },
        get k() {
          return k;
        },
        get ans() {
          return ans;
        },
        get t() {
          return t;
        },
        get dfs() {
          return dfs;
        }
      }));
      return;
    }
    recordStep(12, () => ({
      get i() {
        return i;
      },
      get n() {
        return n;
      },
      get k() {
        return k;
      },
      get ans() {
        return ans;
      },
      get t() {
        return t;
      },
      get dfs() {
        return dfs;
      }
    }));
    t.push(i);
    recordStep(13, () => ({
      get i() {
        return i;
      },
      get n() {
        return n;
      },
      get k() {
        return k;
      },
      get ans() {
        return ans;
      },
      get t() {
        return t;
      },
      get dfs() {
        return dfs;
      }
    }));
    dfs(i + 1);
    recordStep(14, () => ({
      get i() {
        return i;
      },
      get n() {
        return n;
      },
      get k() {
        return k;
      },
      get ans() {
        return ans;
      },
      get t() {
        return t;
      },
      get dfs() {
        return dfs;
      }
    }));
    t.pop();
    recordStep(15, () => ({
      get i() {
        return i;
      },
      get n() {
        return n;
      },
      get k() {
        return k;
      },
      get ans() {
        return ans;
      },
      get t() {
        return t;
      },
      get dfs() {
        return dfs;
      }
    }));
    dfs(i + 1);
  };
  recordStep(17, () => ({
    get n() {
      return n;
    },
    get k() {
      return k;
    },
    get ans() {
      return ans;
    },
    get t() {
      return t;
    },
    get dfs() {
      return dfs;
    }
  }));
  dfs(1);
  recordStep(18, () => ({
    get n() {
      return n;
    },
    get k() {
      return k;
    },
    get ans() {
      return ans;
    },
    get t() {
      return t;
    },
    get dfs() {
      return dfs;
    }
  }));
  return ans;
}
return combine;
},
  78(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function subsets(nums) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    }
  }));
  const ans = [];
  recordStep(3, () => ({
    get nums() {
      return nums;
    },
    get ans() {
      return ans;
    }
  }));
  const t = [];
  recordStep(4, () => ({
    get nums() {
      return nums;
    },
    get ans() {
      return ans;
    },
    get t() {
      return t;
    }
  }));
  const dfs = i => {
    recordStep(5, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get ans() {
        return ans;
      },
      get t() {
        return t;
      },
      get dfs() {
        return dfs;
      }
    }));
    if (i === nums.length) {
      recordStep(6, () => ({
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get ans() {
          return ans;
        },
        get t() {
          return t;
        },
        get dfs() {
          return dfs;
        }
      }));
      ans.push(t.slice());
      recordStep(7, () => ({
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get ans() {
          return ans;
        },
        get t() {
          return t;
        },
        get dfs() {
          return dfs;
        }
      }));
      return;
    }
    recordStep(9, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get ans() {
        return ans;
      },
      get t() {
        return t;
      },
      get dfs() {
        return dfs;
      }
    }));
    dfs(i + 1);
    recordStep(10, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get ans() {
        return ans;
      },
      get t() {
        return t;
      },
      get dfs() {
        return dfs;
      }
    }));
    t.push(nums[i]);
    recordStep(11, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get ans() {
        return ans;
      },
      get t() {
        return t;
      },
      get dfs() {
        return dfs;
      }
    }));
    dfs(i + 1);
    recordStep(12, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get ans() {
        return ans;
      },
      get t() {
        return t;
      },
      get dfs() {
        return dfs;
      }
    }));
    t.pop();
  };
  recordStep(14, () => ({
    get nums() {
      return nums;
    },
    get ans() {
      return ans;
    },
    get t() {
      return t;
    },
    get dfs() {
      return dfs;
    }
  }));
  dfs(0);
  recordStep(15, () => ({
    get nums() {
      return nums;
    },
    get ans() {
      return ans;
    },
    get t() {
      return t;
    },
    get dfs() {
      return dfs;
    }
  }));
  return ans;
}
return subsets;
},
  90(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function subsetsWithDup(nums) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    }
  }));
  nums.sort((a, b) => a - b);
  recordStep(3, () => ({
    get nums() {
      return nums;
    }
  }));
  const n = nums.length;
  recordStep(4, () => ({
    get nums() {
      return nums;
    },
    get n() {
      return n;
    }
  }));
  const t = [];
  recordStep(5, () => ({
    get nums() {
      return nums;
    },
    get n() {
      return n;
    },
    get t() {
      return t;
    }
  }));
  const ans = [];
  recordStep(6, () => ({
    get nums() {
      return nums;
    },
    get n() {
      return n;
    },
    get t() {
      return t;
    },
    get ans() {
      return ans;
    }
  }));
  const dfs = i => {
    recordStep(7, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get n() {
        return n;
      },
      get t() {
        return t;
      },
      get ans() {
        return ans;
      },
      get dfs() {
        return dfs;
      }
    }));
    if (i >= n) {
      recordStep(8, () => ({
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get n() {
          return n;
        },
        get t() {
          return t;
        },
        get ans() {
          return ans;
        },
        get dfs() {
          return dfs;
        }
      }));
      ans.push([...t]);
      recordStep(9, () => ({
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get n() {
          return n;
        },
        get t() {
          return t;
        },
        get ans() {
          return ans;
        },
        get dfs() {
          return dfs;
        }
      }));
      return;
    }
    recordStep(11, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get n() {
        return n;
      },
      get t() {
        return t;
      },
      get ans() {
        return ans;
      },
      get dfs() {
        return dfs;
      }
    }));
    t.push(nums[i]);
    recordStep(12, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get n() {
        return n;
      },
      get t() {
        return t;
      },
      get ans() {
        return ans;
      },
      get dfs() {
        return dfs;
      }
    }));
    dfs(i + 1);
    recordStep(13, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get n() {
        return n;
      },
      get t() {
        return t;
      },
      get ans() {
        return ans;
      },
      get dfs() {
        return dfs;
      }
    }));
    t.pop();
    recordStep(14, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get n() {
        return n;
      },
      get t() {
        return t;
      },
      get ans() {
        return ans;
      },
      get dfs() {
        return dfs;
      }
    }));
    while (i + 1 < n && nums[i] === nums[i + 1]) {
      recordStep(15, () => ({
        get i() {
          return i;
        },
        get nums() {
          return nums;
        },
        get n() {
          return n;
        },
        get t() {
          return t;
        },
        get ans() {
          return ans;
        },
        get dfs() {
          return dfs;
        }
      }));
      i++;
    }
    recordStep(17, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get n() {
        return n;
      },
      get t() {
        return t;
      },
      get ans() {
        return ans;
      },
      get dfs() {
        return dfs;
      }
    }));
    dfs(i + 1);
  };
  recordStep(19, () => ({
    get nums() {
      return nums;
    },
    get n() {
      return n;
    },
    get t() {
      return t;
    },
    get ans() {
      return ans;
    },
    get dfs() {
      return dfs;
    }
  }));
  dfs(0);
  recordStep(20, () => ({
    get nums() {
      return nums;
    },
    get n() {
      return n;
    },
    get t() {
      return t;
    },
    get ans() {
      return ans;
    },
    get dfs() {
      return dfs;
    }
  }));
  return ans;
}
return subsetsWithDup;
},
  39(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function combinationSum(candidates, target) {
  recordStep(2, () => ({
    get candidates() {
      return candidates;
    },
    get target() {
      return target;
    }
  }));
  candidates.sort((a, b) => a - b);
  recordStep(3, () => ({
    get candidates() {
      return candidates;
    },
    get target() {
      return target;
    }
  }));
  const ans = [];
  recordStep(4, () => ({
    get candidates() {
      return candidates;
    },
    get target() {
      return target;
    },
    get ans() {
      return ans;
    }
  }));
  const t = [];
  recordStep(5, () => ({
    get candidates() {
      return candidates;
    },
    get target() {
      return target;
    },
    get ans() {
      return ans;
    },
    get t() {
      return t;
    }
  }));
  const dfs = (i, s) => {
    recordStep(6, () => ({
      get i() {
        return i;
      },
      get s() {
        return s;
      },
      get candidates() {
        return candidates;
      },
      get target() {
        return target;
      },
      get ans() {
        return ans;
      },
      get t() {
        return t;
      },
      get dfs() {
        return dfs;
      }
    }));
    if (s === 0) {
      recordStep(7, () => ({
        get i() {
          return i;
        },
        get s() {
          return s;
        },
        get candidates() {
          return candidates;
        },
        get target() {
          return target;
        },
        get ans() {
          return ans;
        },
        get t() {
          return t;
        },
        get dfs() {
          return dfs;
        }
      }));
      ans.push(t.slice());
      recordStep(8, () => ({
        get i() {
          return i;
        },
        get s() {
          return s;
        },
        get candidates() {
          return candidates;
        },
        get target() {
          return target;
        },
        get ans() {
          return ans;
        },
        get t() {
          return t;
        },
        get dfs() {
          return dfs;
        }
      }));
      return;
    }
    recordStep(10, () => ({
      get i() {
        return i;
      },
      get s() {
        return s;
      },
      get candidates() {
        return candidates;
      },
      get target() {
        return target;
      },
      get ans() {
        return ans;
      },
      get t() {
        return t;
      },
      get dfs() {
        return dfs;
      }
    }));
    if (s < candidates[i]) {
      recordStep(11, () => ({
        get i() {
          return i;
        },
        get s() {
          return s;
        },
        get candidates() {
          return candidates;
        },
        get target() {
          return target;
        },
        get ans() {
          return ans;
        },
        get t() {
          return t;
        },
        get dfs() {
          return dfs;
        }
      }));
      return;
    }
    recordStep(13, () => ({
      get i() {
        return i;
      },
      get s() {
        return s;
      },
      get candidates() {
        return candidates;
      },
      get target() {
        return target;
      },
      get ans() {
        return ans;
      },
      get t() {
        return t;
      },
      get dfs() {
        return dfs;
      }
    }));
    for (let j = i; j < candidates.length; ++j) {
      recordStep(14, () => ({
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get s() {
          return s;
        },
        get candidates() {
          return candidates;
        },
        get target() {
          return target;
        },
        get ans() {
          return ans;
        },
        get t() {
          return t;
        },
        get dfs() {
          return dfs;
        }
      }));
      t.push(candidates[j]);
      recordStep(15, () => ({
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get s() {
          return s;
        },
        get candidates() {
          return candidates;
        },
        get target() {
          return target;
        },
        get ans() {
          return ans;
        },
        get t() {
          return t;
        },
        get dfs() {
          return dfs;
        }
      }));
      dfs(j, s - candidates[j]);
      recordStep(16, () => ({
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get s() {
          return s;
        },
        get candidates() {
          return candidates;
        },
        get target() {
          return target;
        },
        get ans() {
          return ans;
        },
        get t() {
          return t;
        },
        get dfs() {
          return dfs;
        }
      }));
      t.pop();
    }
  };
  recordStep(19, () => ({
    get candidates() {
      return candidates;
    },
    get target() {
      return target;
    },
    get ans() {
      return ans;
    },
    get t() {
      return t;
    },
    get dfs() {
      return dfs;
    }
  }));
  dfs(0, target);
  recordStep(20, () => ({
    get candidates() {
      return candidates;
    },
    get target() {
      return target;
    },
    get ans() {
      return ans;
    },
    get t() {
      return t;
    },
    get dfs() {
      return dfs;
    }
  }));
  return ans;
}
return combinationSum;
},
  40(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function combinationSum2(candidates, target) {
  recordStep(2, () => ({
    get candidates() {
      return candidates;
    },
    get target() {
      return target;
    }
  }));
  candidates.sort((a, b) => a - b);
  recordStep(3, () => ({
    get candidates() {
      return candidates;
    },
    get target() {
      return target;
    }
  }));
  const ans = [];
  recordStep(4, () => ({
    get candidates() {
      return candidates;
    },
    get target() {
      return target;
    },
    get ans() {
      return ans;
    }
  }));
  const t = [];
  recordStep(5, () => ({
    get candidates() {
      return candidates;
    },
    get target() {
      return target;
    },
    get ans() {
      return ans;
    },
    get t() {
      return t;
    }
  }));
  const dfs = (i, s) => {
    recordStep(6, () => ({
      get i() {
        return i;
      },
      get s() {
        return s;
      },
      get candidates() {
        return candidates;
      },
      get target() {
        return target;
      },
      get ans() {
        return ans;
      },
      get t() {
        return t;
      },
      get dfs() {
        return dfs;
      }
    }));
    if (s === 0) {
      recordStep(7, () => ({
        get i() {
          return i;
        },
        get s() {
          return s;
        },
        get candidates() {
          return candidates;
        },
        get target() {
          return target;
        },
        get ans() {
          return ans;
        },
        get t() {
          return t;
        },
        get dfs() {
          return dfs;
        }
      }));
      ans.push(t.slice());
      recordStep(8, () => ({
        get i() {
          return i;
        },
        get s() {
          return s;
        },
        get candidates() {
          return candidates;
        },
        get target() {
          return target;
        },
        get ans() {
          return ans;
        },
        get t() {
          return t;
        },
        get dfs() {
          return dfs;
        }
      }));
      return;
    }
    recordStep(10, () => ({
      get i() {
        return i;
      },
      get s() {
        return s;
      },
      get candidates() {
        return candidates;
      },
      get target() {
        return target;
      },
      get ans() {
        return ans;
      },
      get t() {
        return t;
      },
      get dfs() {
        return dfs;
      }
    }));
    if (i >= candidates.length || s < candidates[i]) {
      recordStep(11, () => ({
        get i() {
          return i;
        },
        get s() {
          return s;
        },
        get candidates() {
          return candidates;
        },
        get target() {
          return target;
        },
        get ans() {
          return ans;
        },
        get t() {
          return t;
        },
        get dfs() {
          return dfs;
        }
      }));
      return;
    }
    recordStep(13, () => ({
      get i() {
        return i;
      },
      get s() {
        return s;
      },
      get candidates() {
        return candidates;
      },
      get target() {
        return target;
      },
      get ans() {
        return ans;
      },
      get t() {
        return t;
      },
      get dfs() {
        return dfs;
      }
    }));
    for (let j = i; j < candidates.length; j++) {
      recordStep(14, () => ({
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get s() {
          return s;
        },
        get candidates() {
          return candidates;
        },
        get target() {
          return target;
        },
        get ans() {
          return ans;
        },
        get t() {
          return t;
        },
        get dfs() {
          return dfs;
        }
      }));
      if (j > i && candidates[j] === candidates[j - 1]) {
        recordStep(15, () => ({
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get s() {
            return s;
          },
          get candidates() {
            return candidates;
          },
          get target() {
            return target;
          },
          get ans() {
            return ans;
          },
          get t() {
            return t;
          },
          get dfs() {
            return dfs;
          }
        }));
        continue;
      }
      recordStep(17, () => ({
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get s() {
          return s;
        },
        get candidates() {
          return candidates;
        },
        get target() {
          return target;
        },
        get ans() {
          return ans;
        },
        get t() {
          return t;
        },
        get dfs() {
          return dfs;
        }
      }));
      t.push(candidates[j]);
      recordStep(18, () => ({
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get s() {
          return s;
        },
        get candidates() {
          return candidates;
        },
        get target() {
          return target;
        },
        get ans() {
          return ans;
        },
        get t() {
          return t;
        },
        get dfs() {
          return dfs;
        }
      }));
      dfs(j + 1, s - candidates[j]);
      recordStep(19, () => ({
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get s() {
          return s;
        },
        get candidates() {
          return candidates;
        },
        get target() {
          return target;
        },
        get ans() {
          return ans;
        },
        get t() {
          return t;
        },
        get dfs() {
          return dfs;
        }
      }));
      t.pop();
    }
  };
  recordStep(22, () => ({
    get candidates() {
      return candidates;
    },
    get target() {
      return target;
    },
    get ans() {
      return ans;
    },
    get t() {
      return t;
    },
    get dfs() {
      return dfs;
    }
  }));
  dfs(0, target);
  recordStep(23, () => ({
    get candidates() {
      return candidates;
    },
    get target() {
      return target;
    },
    get ans() {
      return ans;
    },
    get t() {
      return t;
    },
    get dfs() {
      return dfs;
    }
  }));
  return ans;
}
return combinationSum2;
},
  17(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function letterCombinations(digits) {
  recordStep(2, () => ({
    get digits() {
      return digits;
    }
  }));
  if (digits.length === 0) {
    recordStep(3, () => ({
      get digits() {
        return digits;
      }
    }));
    return [];
  }
  recordStep(5, () => ({
    get digits() {
      return digits;
    }
  }));
  const ans = [''];
  recordStep(6, () => ({
    get digits() {
      return digits;
    },
    get ans() {
      return ans;
    }
  }));
  const d = ['abc', 'def', 'ghi', 'jkl', 'mno', 'pqrs', 'tuv', 'wxyz'];
  recordStep(7, () => ({
    get digits() {
      return digits;
    },
    get ans() {
      return ans;
    },
    get d() {
      return d;
    }
  }));
  for (const i of digits) {
    recordStep(8, () => ({
      get i() {
        return i;
      },
      get digits() {
        return digits;
      },
      get ans() {
        return ans;
      },
      get d() {
        return d;
      }
    }));
    const s = d[+i - 2];
    recordStep(9, () => ({
      get s() {
        return s;
      },
      get i() {
        return i;
      },
      get digits() {
        return digits;
      },
      get ans() {
        return ans;
      },
      get d() {
        return d;
      }
    }));
    const t = [];
    recordStep(10, () => ({
      get s() {
        return s;
      },
      get t() {
        return t;
      },
      get i() {
        return i;
      },
      get digits() {
        return digits;
      },
      get ans() {
        return ans;
      },
      get d() {
        return d;
      }
    }));
    for (const a of ans) {
      recordStep(11, () => ({
        get a() {
          return a;
        },
        get s() {
          return s;
        },
        get t() {
          return t;
        },
        get i() {
          return i;
        },
        get digits() {
          return digits;
        },
        get ans() {
          return ans;
        },
        get d() {
          return d;
        }
      }));
      for (const b of s) {
        recordStep(12, () => ({
          get b() {
            return b;
          },
          get a() {
            return a;
          },
          get s() {
            return s;
          },
          get t() {
            return t;
          },
          get i() {
            return i;
          },
          get digits() {
            return digits;
          },
          get ans() {
            return ans;
          },
          get d() {
            return d;
          }
        }));
        t.push(a + b);
      }
    }
    recordStep(15, () => ({
      get s() {
        return s;
      },
      get t() {
        return t;
      },
      get i() {
        return i;
      },
      get digits() {
        return digits;
      },
      get ans() {
        return ans;
      },
      get d() {
        return d;
      }
    }));
    ans.splice(0, ans.length, ...t);
  }
  recordStep(17, () => ({
    get digits() {
      return digits;
    },
    get ans() {
      return ans;
    },
    get d() {
      return d;
    }
  }));
  return ans;
}
return letterCombinations;
},
  79(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function exist(board, word) {
  recordStep(2, () => ({
    get board() {
      return board;
    },
    get word() {
      return word;
    }
  }));
  const [m, n] = [board.length, board[0].length];
  recordStep(3, () => ({
    get board() {
      return board;
    },
    get word() {
      return word;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    }
  }));
  const dirs = [-1, 0, 1, 0, -1];
  recordStep(4, () => ({
    get board() {
      return board;
    },
    get word() {
      return word;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get dirs() {
      return dirs;
    }
  }));
  const dfs = (i, j, k) => {
    recordStep(5, () => ({
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get k() {
        return k;
      },
      get board() {
        return board;
      },
      get word() {
        return word;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get dirs() {
        return dirs;
      },
      get dfs() {
        return dfs;
      }
    }));
    if (k === word.length - 1) {
      recordStep(6, () => ({
        get i() {
          return i;
        },
        get j() {
          return j;
        },
        get k() {
          return k;
        },
        get board() {
          return board;
        },
        get word() {
          return word;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get dirs() {
          return dirs;
        },
        get dfs() {
          return dfs;
        }
      }));
      return board[i][j] === word[k];
    }
    recordStep(8, () => ({
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get k() {
        return k;
      },
      get board() {
        return board;
      },
      get word() {
        return word;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get dirs() {
        return dirs;
      },
      get dfs() {
        return dfs;
      }
    }));
    if (board[i][j] !== word[k]) {
      recordStep(9, () => ({
        get i() {
          return i;
        },
        get j() {
          return j;
        },
        get k() {
          return k;
        },
        get board() {
          return board;
        },
        get word() {
          return word;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get dirs() {
          return dirs;
        },
        get dfs() {
          return dfs;
        }
      }));
      return false;
    }
    recordStep(11, () => ({
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get k() {
        return k;
      },
      get board() {
        return board;
      },
      get word() {
        return word;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get dirs() {
        return dirs;
      },
      get dfs() {
        return dfs;
      }
    }));
    const c = board[i][j];
    recordStep(12, () => ({
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get k() {
        return k;
      },
      get c() {
        return c;
      },
      get board() {
        return board;
      },
      get word() {
        return word;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get dirs() {
        return dirs;
      },
      get dfs() {
        return dfs;
      }
    }));
    board[i][j] = '0';
    recordStep(13, () => ({
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get k() {
        return k;
      },
      get c() {
        return c;
      },
      get board() {
        return board;
      },
      get word() {
        return word;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get dirs() {
        return dirs;
      },
      get dfs() {
        return dfs;
      }
    }));
    for (let u = 0; u < 4; ++u) {
      recordStep(14, () => ({
        get u() {
          return u;
        },
        get i() {
          return i;
        },
        get j() {
          return j;
        },
        get k() {
          return k;
        },
        get c() {
          return c;
        },
        get board() {
          return board;
        },
        get word() {
          return word;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get dirs() {
          return dirs;
        },
        get dfs() {
          return dfs;
        }
      }));
      const [x, y] = [i + dirs[u], j + dirs[u + 1]];
      recordStep(15, () => ({
        get x() {
          return x;
        },
        get y() {
          return y;
        },
        get u() {
          return u;
        },
        get i() {
          return i;
        },
        get j() {
          return j;
        },
        get k() {
          return k;
        },
        get c() {
          return c;
        },
        get board() {
          return board;
        },
        get word() {
          return word;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get dirs() {
          return dirs;
        },
        get dfs() {
          return dfs;
        }
      }));
      const ok = x >= 0 && x < m && y >= 0 && y < n;
      recordStep(16, () => ({
        get x() {
          return x;
        },
        get y() {
          return y;
        },
        get ok() {
          return ok;
        },
        get u() {
          return u;
        },
        get i() {
          return i;
        },
        get j() {
          return j;
        },
        get k() {
          return k;
        },
        get c() {
          return c;
        },
        get board() {
          return board;
        },
        get word() {
          return word;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get dirs() {
          return dirs;
        },
        get dfs() {
          return dfs;
        }
      }));
      if (ok && board[x][y] !== '0' && dfs(x, y, k + 1)) {
        recordStep(17, () => ({
          get x() {
            return x;
          },
          get y() {
            return y;
          },
          get ok() {
            return ok;
          },
          get u() {
            return u;
          },
          get i() {
            return i;
          },
          get j() {
            return j;
          },
          get k() {
            return k;
          },
          get c() {
            return c;
          },
          get board() {
            return board;
          },
          get word() {
            return word;
          },
          get m() {
            return m;
          },
          get n() {
            return n;
          },
          get dirs() {
            return dirs;
          },
          get dfs() {
            return dfs;
          }
        }));
        return true;
      }
    }
    recordStep(20, () => ({
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get k() {
        return k;
      },
      get c() {
        return c;
      },
      get board() {
        return board;
      },
      get word() {
        return word;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get dirs() {
        return dirs;
      },
      get dfs() {
        return dfs;
      }
    }));
    board[i][j] = c;
    recordStep(21, () => ({
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get k() {
        return k;
      },
      get c() {
        return c;
      },
      get board() {
        return board;
      },
      get word() {
        return word;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get dirs() {
        return dirs;
      },
      get dfs() {
        return dfs;
      }
    }));
    return false;
  };
  recordStep(23, () => ({
    get board() {
      return board;
    },
    get word() {
      return word;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get dirs() {
      return dirs;
    },
    get dfs() {
      return dfs;
    }
  }));
  for (let i = 0; i < m; ++i) {
    recordStep(24, () => ({
      get i() {
        return i;
      },
      get board() {
        return board;
      },
      get word() {
        return word;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get dirs() {
        return dirs;
      },
      get dfs() {
        return dfs;
      }
    }));
    for (let j = 0; j < n; ++j) {
      recordStep(25, () => ({
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get board() {
          return board;
        },
        get word() {
          return word;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get dirs() {
          return dirs;
        },
        get dfs() {
          return dfs;
        }
      }));
      if (dfs(i, j, 0)) {
        recordStep(26, () => ({
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get board() {
            return board;
          },
          get word() {
            return word;
          },
          get m() {
            return m;
          },
          get n() {
            return n;
          },
          get dirs() {
            return dirs;
          },
          get dfs() {
            return dfs;
          }
        }));
        return true;
      }
    }
  }
  recordStep(30, () => ({
    get board() {
      return board;
    },
    get word() {
      return word;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get dirs() {
      return dirs;
    },
    get dfs() {
      return dfs;
    }
  }));
  return false;
}
return exist;
},
  131(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function partition(s) {
  recordStep(2, () => ({
    get s() {
      return s;
    }
  }));
  const n = s.length;
  recordStep(3, () => ({
    get s() {
      return s;
    },
    get n() {
      return n;
    }
  }));
  const f = Array.from({
    length: n
  }, () => Array(n).fill(true));
  recordStep(4, () => ({
    get s() {
      return s;
    },
    get n() {
      return n;
    },
    get f() {
      return f;
    }
  }));
  for (let i = n - 1; i >= 0; --i) {
    recordStep(5, () => ({
      get i() {
        return i;
      },
      get s() {
        return s;
      },
      get n() {
        return n;
      },
      get f() {
        return f;
      }
    }));
    for (let j = i + 1; j < n; ++j) {
      recordStep(6, () => ({
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get s() {
          return s;
        },
        get n() {
          return n;
        },
        get f() {
          return f;
        }
      }));
      f[i][j] = s[i] === s[j] && f[i + 1][j - 1];
    }
  }
  recordStep(9, () => ({
    get s() {
      return s;
    },
    get n() {
      return n;
    },
    get f() {
      return f;
    }
  }));
  const ans = [];
  recordStep(10, () => ({
    get s() {
      return s;
    },
    get n() {
      return n;
    },
    get f() {
      return f;
    },
    get ans() {
      return ans;
    }
  }));
  const t = [];
  recordStep(11, () => ({
    get s() {
      return s;
    },
    get n() {
      return n;
    },
    get f() {
      return f;
    },
    get ans() {
      return ans;
    },
    get t() {
      return t;
    }
  }));
  const dfs = i => {
    recordStep(12, () => ({
      get i() {
        return i;
      },
      get s() {
        return s;
      },
      get n() {
        return n;
      },
      get f() {
        return f;
      },
      get ans() {
        return ans;
      },
      get t() {
        return t;
      },
      get dfs() {
        return dfs;
      }
    }));
    if (i === n) {
      recordStep(13, () => ({
        get i() {
          return i;
        },
        get s() {
          return s;
        },
        get n() {
          return n;
        },
        get f() {
          return f;
        },
        get ans() {
          return ans;
        },
        get t() {
          return t;
        },
        get dfs() {
          return dfs;
        }
      }));
      ans.push(t.slice());
      recordStep(14, () => ({
        get i() {
          return i;
        },
        get s() {
          return s;
        },
        get n() {
          return n;
        },
        get f() {
          return f;
        },
        get ans() {
          return ans;
        },
        get t() {
          return t;
        },
        get dfs() {
          return dfs;
        }
      }));
      return;
    }
    recordStep(16, () => ({
      get i() {
        return i;
      },
      get s() {
        return s;
      },
      get n() {
        return n;
      },
      get f() {
        return f;
      },
      get ans() {
        return ans;
      },
      get t() {
        return t;
      },
      get dfs() {
        return dfs;
      }
    }));
    for (let j = i; j < n; ++j) {
      recordStep(17, () => ({
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get s() {
          return s;
        },
        get n() {
          return n;
        },
        get f() {
          return f;
        },
        get ans() {
          return ans;
        },
        get t() {
          return t;
        },
        get dfs() {
          return dfs;
        }
      }));
      if (f[i][j]) {
        recordStep(18, () => ({
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get s() {
            return s;
          },
          get n() {
            return n;
          },
          get f() {
            return f;
          },
          get ans() {
            return ans;
          },
          get t() {
            return t;
          },
          get dfs() {
            return dfs;
          }
        }));
        t.push(s.slice(i, j + 1));
        recordStep(19, () => ({
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get s() {
            return s;
          },
          get n() {
            return n;
          },
          get f() {
            return f;
          },
          get ans() {
            return ans;
          },
          get t() {
            return t;
          },
          get dfs() {
            return dfs;
          }
        }));
        dfs(j + 1);
        recordStep(20, () => ({
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get s() {
            return s;
          },
          get n() {
            return n;
          },
          get f() {
            return f;
          },
          get ans() {
            return ans;
          },
          get t() {
            return t;
          },
          get dfs() {
            return dfs;
          }
        }));
        t.pop();
      }
    }
  };
  recordStep(24, () => ({
    get s() {
      return s;
    },
    get n() {
      return n;
    },
    get f() {
      return f;
    },
    get ans() {
      return ans;
    },
    get t() {
      return t;
    },
    get dfs() {
      return dfs;
    }
  }));
  dfs(0);
  recordStep(25, () => ({
    get s() {
      return s;
    },
    get n() {
      return n;
    },
    get f() {
      return f;
    },
    get ans() {
      return ans;
    },
    get t() {
      return t;
    },
    get dfs() {
      return dfs;
    }
  }));
  return ans;
}
return partition;
},
  51(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function solveNQueens(n) {
  recordStep(2, () => ({
    get n() {
      return n;
    }
  }));
  const col = Array(n).fill(0);
  recordStep(3, () => ({
    get n() {
      return n;
    },
    get col() {
      return col;
    }
  }));
  const dg = Array(n << 1).fill(0);
  recordStep(4, () => ({
    get n() {
      return n;
    },
    get col() {
      return col;
    },
    get dg() {
      return dg;
    }
  }));
  const udg = Array(n << 1).fill(0);
  recordStep(5, () => ({
    get n() {
      return n;
    },
    get col() {
      return col;
    },
    get dg() {
      return dg;
    },
    get udg() {
      return udg;
    }
  }));
  const ans = [];
  recordStep(6, () => ({
    get n() {
      return n;
    },
    get col() {
      return col;
    },
    get dg() {
      return dg;
    },
    get udg() {
      return udg;
    },
    get ans() {
      return ans;
    }
  }));
  const t = Array.from({
    length: n
  }, () => Array(n).fill('.'));
  recordStep(7, () => ({
    get n() {
      return n;
    },
    get col() {
      return col;
    },
    get dg() {
      return dg;
    },
    get udg() {
      return udg;
    },
    get ans() {
      return ans;
    },
    get t() {
      return t;
    }
  }));
  const dfs = i => {
    recordStep(8, () => ({
      get i() {
        return i;
      },
      get n() {
        return n;
      },
      get col() {
        return col;
      },
      get dg() {
        return dg;
      },
      get udg() {
        return udg;
      },
      get ans() {
        return ans;
      },
      get t() {
        return t;
      },
      get dfs() {
        return dfs;
      }
    }));
    if (i === n) {
      recordStep(9, () => ({
        get i() {
          return i;
        },
        get n() {
          return n;
        },
        get col() {
          return col;
        },
        get dg() {
          return dg;
        },
        get udg() {
          return udg;
        },
        get ans() {
          return ans;
        },
        get t() {
          return t;
        },
        get dfs() {
          return dfs;
        }
      }));
      ans.push(t.map(x => x.join('')));
      recordStep(10, () => ({
        get i() {
          return i;
        },
        get n() {
          return n;
        },
        get col() {
          return col;
        },
        get dg() {
          return dg;
        },
        get udg() {
          return udg;
        },
        get ans() {
          return ans;
        },
        get t() {
          return t;
        },
        get dfs() {
          return dfs;
        }
      }));
      return;
    }
    recordStep(12, () => ({
      get i() {
        return i;
      },
      get n() {
        return n;
      },
      get col() {
        return col;
      },
      get dg() {
        return dg;
      },
      get udg() {
        return udg;
      },
      get ans() {
        return ans;
      },
      get t() {
        return t;
      },
      get dfs() {
        return dfs;
      }
    }));
    for (let j = 0; j < n; ++j) {
      recordStep(13, () => ({
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get n() {
          return n;
        },
        get col() {
          return col;
        },
        get dg() {
          return dg;
        },
        get udg() {
          return udg;
        },
        get ans() {
          return ans;
        },
        get t() {
          return t;
        },
        get dfs() {
          return dfs;
        }
      }));
      if (col[j] + dg[i + j] + udg[n - i + j] === 0) {
        recordStep(14, () => ({
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get n() {
            return n;
          },
          get col() {
            return col;
          },
          get dg() {
            return dg;
          },
          get udg() {
            return udg;
          },
          get ans() {
            return ans;
          },
          get t() {
            return t;
          },
          get dfs() {
            return dfs;
          }
        }));
        t[i][j] = 'Q';
        recordStep(15, () => ({
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get n() {
            return n;
          },
          get col() {
            return col;
          },
          get dg() {
            return dg;
          },
          get udg() {
            return udg;
          },
          get ans() {
            return ans;
          },
          get t() {
            return t;
          },
          get dfs() {
            return dfs;
          }
        }));
        col[j] = dg[i + j] = udg[n - i + j] = 1;
        recordStep(16, () => ({
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get n() {
            return n;
          },
          get col() {
            return col;
          },
          get dg() {
            return dg;
          },
          get udg() {
            return udg;
          },
          get ans() {
            return ans;
          },
          get t() {
            return t;
          },
          get dfs() {
            return dfs;
          }
        }));
        dfs(i + 1);
        recordStep(17, () => ({
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get n() {
            return n;
          },
          get col() {
            return col;
          },
          get dg() {
            return dg;
          },
          get udg() {
            return udg;
          },
          get ans() {
            return ans;
          },
          get t() {
            return t;
          },
          get dfs() {
            return dfs;
          }
        }));
        col[j] = dg[i + j] = udg[n - i + j] = 0;
        recordStep(18, () => ({
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get n() {
            return n;
          },
          get col() {
            return col;
          },
          get dg() {
            return dg;
          },
          get udg() {
            return udg;
          },
          get ans() {
            return ans;
          },
          get t() {
            return t;
          },
          get dfs() {
            return dfs;
          }
        }));
        t[i][j] = '.';
      }
    }
  };
  recordStep(22, () => ({
    get n() {
      return n;
    },
    get col() {
      return col;
    },
    get dg() {
      return dg;
    },
    get udg() {
      return udg;
    },
    get ans() {
      return ans;
    },
    get t() {
      return t;
    },
    get dfs() {
      return dfs;
    }
  }));
  dfs(0);
  recordStep(23, () => ({
    get n() {
      return n;
    },
    get col() {
      return col;
    },
    get dg() {
      return dg;
    },
    get udg() {
      return udg;
    },
    get ans() {
      return ans;
    },
    get t() {
      return t;
    },
    get dfs() {
      return dfs;
    }
  }));
  return ans;
}
return solveNQueens;
},
  52(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function totalNQueens(n) {
  recordStep(2, () => ({
    get n() {
      return n;
    }
  }));
  const cols = Array(10).fill(false);
  recordStep(3, () => ({
    get n() {
      return n;
    },
    get cols() {
      return cols;
    }
  }));
  const dg = Array(20).fill(false);
  recordStep(4, () => ({
    get n() {
      return n;
    },
    get cols() {
      return cols;
    },
    get dg() {
      return dg;
    }
  }));
  const udg = Array(20).fill(false);
  recordStep(5, () => ({
    get n() {
      return n;
    },
    get cols() {
      return cols;
    },
    get dg() {
      return dg;
    },
    get udg() {
      return udg;
    }
  }));
  let ans = 0;
  recordStep(6, () => ({
    get n() {
      return n;
    },
    get cols() {
      return cols;
    },
    get dg() {
      return dg;
    },
    get udg() {
      return udg;
    },
    get ans() {
      return ans;
    }
  }));
  const dfs = i => {
    recordStep(7, () => ({
      get i() {
        return i;
      },
      get n() {
        return n;
      },
      get cols() {
        return cols;
      },
      get dg() {
        return dg;
      },
      get udg() {
        return udg;
      },
      get ans() {
        return ans;
      },
      get dfs() {
        return dfs;
      }
    }));
    if (i === n) {
      recordStep(8, () => ({
        get i() {
          return i;
        },
        get n() {
          return n;
        },
        get cols() {
          return cols;
        },
        get dg() {
          return dg;
        },
        get udg() {
          return udg;
        },
        get ans() {
          return ans;
        },
        get dfs() {
          return dfs;
        }
      }));
      ++ans;
      recordStep(9, () => ({
        get i() {
          return i;
        },
        get n() {
          return n;
        },
        get cols() {
          return cols;
        },
        get dg() {
          return dg;
        },
        get udg() {
          return udg;
        },
        get ans() {
          return ans;
        },
        get dfs() {
          return dfs;
        }
      }));
      return;
    }
    recordStep(11, () => ({
      get i() {
        return i;
      },
      get n() {
        return n;
      },
      get cols() {
        return cols;
      },
      get dg() {
        return dg;
      },
      get udg() {
        return udg;
      },
      get ans() {
        return ans;
      },
      get dfs() {
        return dfs;
      }
    }));
    for (let j = 0; j < n; ++j) {
      recordStep(12, () => ({
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get n() {
          return n;
        },
        get cols() {
          return cols;
        },
        get dg() {
          return dg;
        },
        get udg() {
          return udg;
        },
        get ans() {
          return ans;
        },
        get dfs() {
          return dfs;
        }
      }));
      let [a, b] = [i + j, i - j + n];
      recordStep(13, () => ({
        get a() {
          return a;
        },
        get b() {
          return b;
        },
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get n() {
          return n;
        },
        get cols() {
          return cols;
        },
        get dg() {
          return dg;
        },
        get udg() {
          return udg;
        },
        get ans() {
          return ans;
        },
        get dfs() {
          return dfs;
        }
      }));
      if (cols[j] || dg[a] || udg[b]) {
        recordStep(14, () => ({
          get a() {
            return a;
          },
          get b() {
            return b;
          },
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get n() {
            return n;
          },
          get cols() {
            return cols;
          },
          get dg() {
            return dg;
          },
          get udg() {
            return udg;
          },
          get ans() {
            return ans;
          },
          get dfs() {
            return dfs;
          }
        }));
        continue;
      }
      recordStep(16, () => ({
        get a() {
          return a;
        },
        get b() {
          return b;
        },
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get n() {
          return n;
        },
        get cols() {
          return cols;
        },
        get dg() {
          return dg;
        },
        get udg() {
          return udg;
        },
        get ans() {
          return ans;
        },
        get dfs() {
          return dfs;
        }
      }));
      cols[j] = dg[a] = udg[b] = true;
      recordStep(17, () => ({
        get a() {
          return a;
        },
        get b() {
          return b;
        },
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get n() {
          return n;
        },
        get cols() {
          return cols;
        },
        get dg() {
          return dg;
        },
        get udg() {
          return udg;
        },
        get ans() {
          return ans;
        },
        get dfs() {
          return dfs;
        }
      }));
      dfs(i + 1);
      recordStep(18, () => ({
        get a() {
          return a;
        },
        get b() {
          return b;
        },
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get n() {
          return n;
        },
        get cols() {
          return cols;
        },
        get dg() {
          return dg;
        },
        get udg() {
          return udg;
        },
        get ans() {
          return ans;
        },
        get dfs() {
          return dfs;
        }
      }));
      cols[j] = dg[a] = udg[b] = false;
    }
  };
  recordStep(21, () => ({
    get n() {
      return n;
    },
    get cols() {
      return cols;
    },
    get dg() {
      return dg;
    },
    get udg() {
      return udg;
    },
    get ans() {
      return ans;
    },
    get dfs() {
      return dfs;
    }
  }));
  dfs(0);
  recordStep(22, () => ({
    get n() {
      return n;
    },
    get cols() {
      return cols;
    },
    get dg() {
      return dg;
    },
    get udg() {
      return udg;
    },
    get ans() {
      return ans;
    },
    get dfs() {
      return dfs;
    }
  }));
  return ans;
}
return totalNQueens;
},
  200(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function numIslands(grid) {
  recordStep(2, () => ({
    get grid() {
      return grid;
    }
  }));
  const m = grid.length;
  recordStep(3, () => ({
    get grid() {
      return grid;
    },
    get m() {
      return m;
    }
  }));
  const n = grid[0].length;
  recordStep(4, () => ({
    get grid() {
      return grid;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    }
  }));
  let ans = 0;
  recordStep(5, () => ({
    get grid() {
      return grid;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get ans() {
      return ans;
    }
  }));
  const dirs = [-1, 0, 1, 0, -1];
  recordStep(6, () => ({
    get grid() {
      return grid;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get ans() {
      return ans;
    },
    get dirs() {
      return dirs;
    }
  }));
  const dfs = (i, j) => {
    recordStep(7, () => ({
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get grid() {
        return grid;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get ans() {
        return ans;
      },
      get dirs() {
        return dirs;
      },
      get dfs() {
        return dfs;
      }
    }));
    grid[i][j] = '0';
    recordStep(8, () => ({
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get grid() {
        return grid;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get ans() {
        return ans;
      },
      get dirs() {
        return dirs;
      },
      get dfs() {
        return dfs;
      }
    }));
    for (let k = 0; k < 4; ++k) {
      recordStep(9, () => ({
        get k() {
          return k;
        },
        get i() {
          return i;
        },
        get j() {
          return j;
        },
        get grid() {
          return grid;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get ans() {
          return ans;
        },
        get dirs() {
          return dirs;
        },
        get dfs() {
          return dfs;
        }
      }));
      const x = i + dirs[k];
      recordStep(10, () => ({
        get x() {
          return x;
        },
        get k() {
          return k;
        },
        get i() {
          return i;
        },
        get j() {
          return j;
        },
        get grid() {
          return grid;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get ans() {
          return ans;
        },
        get dirs() {
          return dirs;
        },
        get dfs() {
          return dfs;
        }
      }));
      const y = j + dirs[k + 1];
      recordStep(11, () => ({
        get x() {
          return x;
        },
        get y() {
          return y;
        },
        get k() {
          return k;
        },
        get i() {
          return i;
        },
        get j() {
          return j;
        },
        get grid() {
          return grid;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get ans() {
          return ans;
        },
        get dirs() {
          return dirs;
        },
        get dfs() {
          return dfs;
        }
      }));
      if (grid[x]?.[y] === '1') {
        recordStep(12, () => ({
          get x() {
            return x;
          },
          get y() {
            return y;
          },
          get k() {
            return k;
          },
          get i() {
            return i;
          },
          get j() {
            return j;
          },
          get grid() {
            return grid;
          },
          get m() {
            return m;
          },
          get n() {
            return n;
          },
          get ans() {
            return ans;
          },
          get dirs() {
            return dirs;
          },
          get dfs() {
            return dfs;
          }
        }));
        dfs(x, y);
      }
    }
  };
  recordStep(16, () => ({
    get grid() {
      return grid;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get ans() {
      return ans;
    },
    get dirs() {
      return dirs;
    },
    get dfs() {
      return dfs;
    }
  }));
  for (let i = 0; i < m; ++i) {
    recordStep(17, () => ({
      get i() {
        return i;
      },
      get grid() {
        return grid;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get ans() {
        return ans;
      },
      get dirs() {
        return dirs;
      },
      get dfs() {
        return dfs;
      }
    }));
    for (let j = 0; j < n; ++j) {
      recordStep(18, () => ({
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get grid() {
          return grid;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get ans() {
          return ans;
        },
        get dirs() {
          return dirs;
        },
        get dfs() {
          return dfs;
        }
      }));
      if (grid[i][j] === '1') {
        recordStep(19, () => ({
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get grid() {
            return grid;
          },
          get m() {
            return m;
          },
          get n() {
            return n;
          },
          get ans() {
            return ans;
          },
          get dirs() {
            return dirs;
          },
          get dfs() {
            return dfs;
          }
        }));
        dfs(i, j);
        recordStep(20, () => ({
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get grid() {
            return grid;
          },
          get m() {
            return m;
          },
          get n() {
            return n;
          },
          get ans() {
            return ans;
          },
          get dirs() {
            return dirs;
          },
          get dfs() {
            return dfs;
          }
        }));
        ans++;
      }
    }
  }
  recordStep(24, () => ({
    get grid() {
      return grid;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get ans() {
      return ans;
    },
    get dirs() {
      return dirs;
    },
    get dfs() {
      return dfs;
    }
  }));
  return ans;
}
return numIslands;
},
  695(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function maxAreaOfIsland(grid) {
  recordStep(2, () => ({
    get grid() {
      return grid;
    }
  }));
  const m = grid.length;
  recordStep(3, () => ({
    get grid() {
      return grid;
    },
    get m() {
      return m;
    }
  }));
  const n = grid[0].length;
  recordStep(4, () => ({
    get grid() {
      return grid;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    }
  }));
  const dirs = [-1, 0, 1, 0, -1];
  recordStep(5, () => ({
    get grid() {
      return grid;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get dirs() {
      return dirs;
    }
  }));
  const dfs = (i, j) => {
    recordStep(6, () => ({
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get grid() {
        return grid;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get dirs() {
        return dirs;
      },
      get dfs() {
        return dfs;
      }
    }));
    if (grid[i][j] === 0) {
      recordStep(7, () => ({
        get i() {
          return i;
        },
        get j() {
          return j;
        },
        get grid() {
          return grid;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get dirs() {
          return dirs;
        },
        get dfs() {
          return dfs;
        }
      }));
      return 0;
    }
    recordStep(9, () => ({
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get grid() {
        return grid;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get dirs() {
        return dirs;
      },
      get dfs() {
        return dfs;
      }
    }));
    let ans = 1;
    recordStep(10, () => ({
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get ans() {
        return ans;
      },
      get grid() {
        return grid;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get dirs() {
        return dirs;
      },
      get dfs() {
        return dfs;
      }
    }));
    grid[i][j] = 0;
    recordStep(11, () => ({
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get ans() {
        return ans;
      },
      get grid() {
        return grid;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get dirs() {
        return dirs;
      },
      get dfs() {
        return dfs;
      }
    }));
    for (let k = 0; k < 4; ++k) {
      recordStep(12, () => ({
        get k() {
          return k;
        },
        get i() {
          return i;
        },
        get j() {
          return j;
        },
        get ans() {
          return ans;
        },
        get grid() {
          return grid;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get dirs() {
          return dirs;
        },
        get dfs() {
          return dfs;
        }
      }));
      const [x, y] = [i + dirs[k], j + dirs[k + 1]];
      recordStep(13, () => ({
        get x() {
          return x;
        },
        get y() {
          return y;
        },
        get k() {
          return k;
        },
        get i() {
          return i;
        },
        get j() {
          return j;
        },
        get ans() {
          return ans;
        },
        get grid() {
          return grid;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get dirs() {
          return dirs;
        },
        get dfs() {
          return dfs;
        }
      }));
      if (x >= 0 && x < m && y >= 0 && y < n) {
        recordStep(14, () => ({
          get x() {
            return x;
          },
          get y() {
            return y;
          },
          get k() {
            return k;
          },
          get i() {
            return i;
          },
          get j() {
            return j;
          },
          get ans() {
            return ans;
          },
          get grid() {
            return grid;
          },
          get m() {
            return m;
          },
          get n() {
            return n;
          },
          get dirs() {
            return dirs;
          },
          get dfs() {
            return dfs;
          }
        }));
        ans += dfs(x, y);
      }
    }
    recordStep(17, () => ({
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get ans() {
        return ans;
      },
      get grid() {
        return grid;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get dirs() {
        return dirs;
      },
      get dfs() {
        return dfs;
      }
    }));
    return ans;
  };
  recordStep(19, () => ({
    get grid() {
      return grid;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get dirs() {
      return dirs;
    },
    get dfs() {
      return dfs;
    }
  }));
  let ans = 0;
  recordStep(20, () => ({
    get grid() {
      return grid;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get dirs() {
      return dirs;
    },
    get dfs() {
      return dfs;
    },
    get ans() {
      return ans;
    }
  }));
  for (let i = 0; i < m; ++i) {
    recordStep(21, () => ({
      get i() {
        return i;
      },
      get grid() {
        return grid;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get dirs() {
        return dirs;
      },
      get dfs() {
        return dfs;
      },
      get ans() {
        return ans;
      }
    }));
    for (let j = 0; j < n; ++j) {
      recordStep(22, () => ({
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get grid() {
          return grid;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get dirs() {
          return dirs;
        },
        get dfs() {
          return dfs;
        },
        get ans() {
          return ans;
        }
      }));
      ans = Math.max(ans, dfs(i, j));
    }
  }
  recordStep(25, () => ({
    get grid() {
      return grid;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get dirs() {
      return dirs;
    },
    get dfs() {
      return dfs;
    },
    get ans() {
      return ans;
    }
  }));
  return ans;
}
return maxAreaOfIsland;
},
  733(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function floodFill(image, sr, sc, color) {
  recordStep(2, () => ({
    get image() {
      return image;
    },
    get sr() {
      return sr;
    },
    get sc() {
      return sc;
    },
    get color() {
      return color;
    }
  }));
  const [m, n] = [image.length, image[0].length];
  recordStep(3, () => ({
    get image() {
      return image;
    },
    get sr() {
      return sr;
    },
    get sc() {
      return sc;
    },
    get color() {
      return color;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    }
  }));
  const oc = image[sr][sc];
  recordStep(4, () => ({
    get image() {
      return image;
    },
    get sr() {
      return sr;
    },
    get sc() {
      return sc;
    },
    get color() {
      return color;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get oc() {
      return oc;
    }
  }));
  if (oc === color) {
    recordStep(5, () => ({
      get image() {
        return image;
      },
      get sr() {
        return sr;
      },
      get sc() {
        return sc;
      },
      get color() {
        return color;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get oc() {
        return oc;
      }
    }));
    return image;
  }
  recordStep(7, () => ({
    get image() {
      return image;
    },
    get sr() {
      return sr;
    },
    get sc() {
      return sc;
    },
    get color() {
      return color;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get oc() {
      return oc;
    }
  }));
  const dirs = [-1, 0, 1, 0, -1];
  recordStep(8, () => ({
    get image() {
      return image;
    },
    get sr() {
      return sr;
    },
    get sc() {
      return sc;
    },
    get color() {
      return color;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get oc() {
      return oc;
    },
    get dirs() {
      return dirs;
    }
  }));
  const dfs = (i, j) => {
    recordStep(9, () => ({
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get image() {
        return image;
      },
      get sr() {
        return sr;
      },
      get sc() {
        return sc;
      },
      get color() {
        return color;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get oc() {
        return oc;
      },
      get dirs() {
        return dirs;
      },
      get dfs() {
        return dfs;
      }
    }));
    image[i][j] = color;
    recordStep(10, () => ({
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get image() {
        return image;
      },
      get sr() {
        return sr;
      },
      get sc() {
        return sc;
      },
      get color() {
        return color;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get oc() {
        return oc;
      },
      get dirs() {
        return dirs;
      },
      get dfs() {
        return dfs;
      }
    }));
    for (let k = 0; k < 4; k++) {
      recordStep(11, () => ({
        get k() {
          return k;
        },
        get i() {
          return i;
        },
        get j() {
          return j;
        },
        get image() {
          return image;
        },
        get sr() {
          return sr;
        },
        get sc() {
          return sc;
        },
        get color() {
          return color;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get oc() {
          return oc;
        },
        get dirs() {
          return dirs;
        },
        get dfs() {
          return dfs;
        }
      }));
      const [x, y] = [i + dirs[k], j + dirs[k + 1]];
      recordStep(12, () => ({
        get x() {
          return x;
        },
        get y() {
          return y;
        },
        get k() {
          return k;
        },
        get i() {
          return i;
        },
        get j() {
          return j;
        },
        get image() {
          return image;
        },
        get sr() {
          return sr;
        },
        get sc() {
          return sc;
        },
        get color() {
          return color;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get oc() {
          return oc;
        },
        get dirs() {
          return dirs;
        },
        get dfs() {
          return dfs;
        }
      }));
      if (x >= 0 && x < m && y >= 0 && y < n && image[x][y] === oc) {
        recordStep(13, () => ({
          get x() {
            return x;
          },
          get y() {
            return y;
          },
          get k() {
            return k;
          },
          get i() {
            return i;
          },
          get j() {
            return j;
          },
          get image() {
            return image;
          },
          get sr() {
            return sr;
          },
          get sc() {
            return sc;
          },
          get color() {
            return color;
          },
          get m() {
            return m;
          },
          get n() {
            return n;
          },
          get oc() {
            return oc;
          },
          get dirs() {
            return dirs;
          },
          get dfs() {
            return dfs;
          }
        }));
        dfs(x, y);
      }
    }
  };
  recordStep(17, () => ({
    get image() {
      return image;
    },
    get sr() {
      return sr;
    },
    get sc() {
      return sc;
    },
    get color() {
      return color;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get oc() {
      return oc;
    },
    get dirs() {
      return dirs;
    },
    get dfs() {
      return dfs;
    }
  }));
  dfs(sr, sc);
  recordStep(18, () => ({
    get image() {
      return image;
    },
    get sr() {
      return sr;
    },
    get sc() {
      return sc;
    },
    get color() {
      return color;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get oc() {
      return oc;
    },
    get dirs() {
      return dirs;
    },
    get dfs() {
      return dfs;
    }
  }));
  return image;
}
return floodFill;
},
  994(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function orangesRotting(grid) {
  recordStep(2, () => ({
    get grid() {
      return grid;
    }
  }));
  const m = grid.length;
  recordStep(3, () => ({
    get grid() {
      return grid;
    },
    get m() {
      return m;
    }
  }));
  const n = grid[0].length;
  recordStep(4, () => ({
    get grid() {
      return grid;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    }
  }));
  const q = [];
  recordStep(5, () => ({
    get grid() {
      return grid;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get q() {
      return q;
    }
  }));
  let cnt = 0;
  recordStep(6, () => ({
    get grid() {
      return grid;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get q() {
      return q;
    },
    get cnt() {
      return cnt;
    }
  }));
  for (let i = 0; i < m; ++i) {
    recordStep(7, () => ({
      get i() {
        return i;
      },
      get grid() {
        return grid;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get q() {
        return q;
      },
      get cnt() {
        return cnt;
      }
    }));
    for (let j = 0; j < n; ++j) {
      recordStep(8, () => ({
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get grid() {
          return grid;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get q() {
          return q;
        },
        get cnt() {
          return cnt;
        }
      }));
      if (grid[i][j] === 1) {
        recordStep(9, () => ({
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get grid() {
            return grid;
          },
          get m() {
            return m;
          },
          get n() {
            return n;
          },
          get q() {
            return q;
          },
          get cnt() {
            return cnt;
          }
        }));
        cnt++;
      } else if (grid[i][j] === 2) {
        recordStep(11, () => ({
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get grid() {
            return grid;
          },
          get m() {
            return m;
          },
          get n() {
            return n;
          },
          get q() {
            return q;
          },
          get cnt() {
            return cnt;
          }
        }));
        q.push([i, j]);
      }
    }
  }
  recordStep(15, () => ({
    get grid() {
      return grid;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get q() {
      return q;
    },
    get cnt() {
      return cnt;
    }
  }));
  const dirs = [-1, 0, 1, 0, -1];
  recordStep(16, () => ({
    get grid() {
      return grid;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get q() {
      return q;
    },
    get cnt() {
      return cnt;
    },
    get dirs() {
      return dirs;
    }
  }));
  for (let ans = 1; q.length && cnt; ++ans) {
    recordStep(17, () => ({
      get ans() {
        return ans;
      },
      get grid() {
        return grid;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get q() {
        return q;
      },
      get cnt() {
        return cnt;
      },
      get dirs() {
        return dirs;
      }
    }));
    const t = [];
    recordStep(18, () => ({
      get t() {
        return t;
      },
      get ans() {
        return ans;
      },
      get grid() {
        return grid;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get q() {
        return q;
      },
      get cnt() {
        return cnt;
      },
      get dirs() {
        return dirs;
      }
    }));
    for (const [i, j] of q) {
      recordStep(19, () => ({
        get i() {
          return i;
        },
        get j() {
          return j;
        },
        get t() {
          return t;
        },
        get ans() {
          return ans;
        },
        get grid() {
          return grid;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get q() {
          return q;
        },
        get cnt() {
          return cnt;
        },
        get dirs() {
          return dirs;
        }
      }));
      for (let d = 0; d < 4; ++d) {
        recordStep(20, () => ({
          get d() {
            return d;
          },
          get i() {
            return i;
          },
          get j() {
            return j;
          },
          get t() {
            return t;
          },
          get ans() {
            return ans;
          },
          get grid() {
            return grid;
          },
          get m() {
            return m;
          },
          get n() {
            return n;
          },
          get q() {
            return q;
          },
          get cnt() {
            return cnt;
          },
          get dirs() {
            return dirs;
          }
        }));
        const [x, y] = [i + dirs[d], j + dirs[d + 1]];
        recordStep(21, () => ({
          get x() {
            return x;
          },
          get y() {
            return y;
          },
          get d() {
            return d;
          },
          get i() {
            return i;
          },
          get j() {
            return j;
          },
          get t() {
            return t;
          },
          get ans() {
            return ans;
          },
          get grid() {
            return grid;
          },
          get m() {
            return m;
          },
          get n() {
            return n;
          },
          get q() {
            return q;
          },
          get cnt() {
            return cnt;
          },
          get dirs() {
            return dirs;
          }
        }));
        if (x >= 0 && x < m && y >= 0 && y < n && grid[x][y] === 1) {
          recordStep(22, () => ({
            get x() {
              return x;
            },
            get y() {
              return y;
            },
            get d() {
              return d;
            },
            get i() {
              return i;
            },
            get j() {
              return j;
            },
            get t() {
              return t;
            },
            get ans() {
              return ans;
            },
            get grid() {
              return grid;
            },
            get m() {
              return m;
            },
            get n() {
              return n;
            },
            get q() {
              return q;
            },
            get cnt() {
              return cnt;
            },
            get dirs() {
              return dirs;
            }
          }));
          grid[x][y] = 2;
          recordStep(23, () => ({
            get x() {
              return x;
            },
            get y() {
              return y;
            },
            get d() {
              return d;
            },
            get i() {
              return i;
            },
            get j() {
              return j;
            },
            get t() {
              return t;
            },
            get ans() {
              return ans;
            },
            get grid() {
              return grid;
            },
            get m() {
              return m;
            },
            get n() {
              return n;
            },
            get q() {
              return q;
            },
            get cnt() {
              return cnt;
            },
            get dirs() {
              return dirs;
            }
          }));
          t.push([x, y]);
          recordStep(24, () => ({
            get x() {
              return x;
            },
            get y() {
              return y;
            },
            get d() {
              return d;
            },
            get i() {
              return i;
            },
            get j() {
              return j;
            },
            get t() {
              return t;
            },
            get ans() {
              return ans;
            },
            get grid() {
              return grid;
            },
            get m() {
              return m;
            },
            get n() {
              return n;
            },
            get q() {
              return q;
            },
            get cnt() {
              return cnt;
            },
            get dirs() {
              return dirs;
            }
          }));
          if (--cnt === 0) {
            recordStep(25, () => ({
              get x() {
                return x;
              },
              get y() {
                return y;
              },
              get d() {
                return d;
              },
              get i() {
                return i;
              },
              get j() {
                return j;
              },
              get t() {
                return t;
              },
              get ans() {
                return ans;
              },
              get grid() {
                return grid;
              },
              get m() {
                return m;
              },
              get n() {
                return n;
              },
              get q() {
                return q;
              },
              get cnt() {
                return cnt;
              },
              get dirs() {
                return dirs;
              }
            }));
            return ans;
          }
        }
      }
    }
    recordStep(30, () => ({
      get t() {
        return t;
      },
      get ans() {
        return ans;
      },
      get grid() {
        return grid;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get q() {
        return q;
      },
      get cnt() {
        return cnt;
      },
      get dirs() {
        return dirs;
      }
    }));
    q.splice(0, q.length, ...t);
  }
  recordStep(32, () => ({
    get grid() {
      return grid;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get q() {
      return q;
    },
    get cnt() {
      return cnt;
    },
    get dirs() {
      return dirs;
    }
  }));
  return cnt > 0 ? -1 : 0;
}
return orangesRotting;
},
  1091(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function shortestPathBinaryMatrix(grid) {
  recordStep(2, () => ({
    get grid() {
      return grid;
    }
  }));
  if (grid[0][0]) {
    recordStep(3, () => ({
      get grid() {
        return grid;
      }
    }));
    return -1;
  }
  recordStep(5, () => ({
    get grid() {
      return grid;
    }
  }));
  const max = grid.length - 1;
  recordStep(6, () => ({
    get grid() {
      return grid;
    },
    get max() {
      return max;
    }
  }));
  grid[0][0] = 1;
  recordStep(7, () => ({
    get grid() {
      return grid;
    },
    get max() {
      return max;
    }
  }));
  let q = [[0, 0]];
  recordStep(8, () => ({
    get grid() {
      return grid;
    },
    get max() {
      return max;
    },
    get q() {
      return q;
    }
  }));
  for (let ans = 1; q.length > 0; ++ans) {
    recordStep(9, () => ({
      get ans() {
        return ans;
      },
      get grid() {
        return grid;
      },
      get max() {
        return max;
      },
      get q() {
        return q;
      }
    }));
    const nq = [];
    recordStep(10, () => ({
      get nq() {
        return nq;
      },
      get ans() {
        return ans;
      },
      get grid() {
        return grid;
      },
      get max() {
        return max;
      },
      get q() {
        return q;
      }
    }));
    for (const [i, j] of q) {
      recordStep(11, () => ({
        get i() {
          return i;
        },
        get j() {
          return j;
        },
        get nq() {
          return nq;
        },
        get ans() {
          return ans;
        },
        get grid() {
          return grid;
        },
        get max() {
          return max;
        },
        get q() {
          return q;
        }
      }));
      if (i === max && j === max) {
        recordStep(12, () => ({
          get i() {
            return i;
          },
          get j() {
            return j;
          },
          get nq() {
            return nq;
          },
          get ans() {
            return ans;
          },
          get grid() {
            return grid;
          },
          get max() {
            return max;
          },
          get q() {
            return q;
          }
        }));
        return ans;
      }
      recordStep(14, () => ({
        get i() {
          return i;
        },
        get j() {
          return j;
        },
        get nq() {
          return nq;
        },
        get ans() {
          return ans;
        },
        get grid() {
          return grid;
        },
        get max() {
          return max;
        },
        get q() {
          return q;
        }
      }));
      for (let x = i - 1; x <= i + 1; ++x) {
        recordStep(15, () => ({
          get x() {
            return x;
          },
          get i() {
            return i;
          },
          get j() {
            return j;
          },
          get nq() {
            return nq;
          },
          get ans() {
            return ans;
          },
          get grid() {
            return grid;
          },
          get max() {
            return max;
          },
          get q() {
            return q;
          }
        }));
        for (let y = j - 1; y <= j + 1; ++y) {
          recordStep(16, () => ({
            get y() {
              return y;
            },
            get x() {
              return x;
            },
            get i() {
              return i;
            },
            get j() {
              return j;
            },
            get nq() {
              return nq;
            },
            get ans() {
              return ans;
            },
            get grid() {
              return grid;
            },
            get max() {
              return max;
            },
            get q() {
              return q;
            }
          }));
          if (grid[x]?.[y] === 0) {
            recordStep(17, () => ({
              get y() {
                return y;
              },
              get x() {
                return x;
              },
              get i() {
                return i;
              },
              get j() {
                return j;
              },
              get nq() {
                return nq;
              },
              get ans() {
                return ans;
              },
              get grid() {
                return grid;
              },
              get max() {
                return max;
              },
              get q() {
                return q;
              }
            }));
            grid[x][y] = 1;
            recordStep(18, () => ({
              get y() {
                return y;
              },
              get x() {
                return x;
              },
              get i() {
                return i;
              },
              get j() {
                return j;
              },
              get nq() {
                return nq;
              },
              get ans() {
                return ans;
              },
              get grid() {
                return grid;
              },
              get max() {
                return max;
              },
              get q() {
                return q;
              }
            }));
            nq.push([x, y]);
          }
        }
      }
    }
    recordStep(23, () => ({
      get nq() {
        return nq;
      },
      get ans() {
        return ans;
      },
      get grid() {
        return grid;
      },
      get max() {
        return max;
      },
      get q() {
        return q;
      }
    }));
    q = nq;
  }
  recordStep(25, () => ({
    get grid() {
      return grid;
    },
    get max() {
      return max;
    },
    get q() {
      return q;
    }
  }));
  return -1;
}
return shortestPathBinaryMatrix;
},
  1254(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function closedIsland(grid) {
  recordStep(2, () => ({
    get grid() {
      return grid;
    }
  }));
  const m = grid.length;
  recordStep(3, () => ({
    get grid() {
      return grid;
    },
    get m() {
      return m;
    }
  }));
  const n = grid[0].length;
  recordStep(4, () => ({
    get grid() {
      return grid;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    }
  }));
  const dirs = [-1, 0, 1, 0, -1];
  recordStep(5, () => ({
    get grid() {
      return grid;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get dirs() {
      return dirs;
    }
  }));
  const dfs = (i, j) => {
    recordStep(6, () => ({
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get grid() {
        return grid;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get dirs() {
        return dirs;
      },
      get dfs() {
        return dfs;
      }
    }));
    let res = i > 0 && j > 0 && i < m - 1 && j < n - 1 ? 1 : 0;
    recordStep(7, () => ({
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get res() {
        return res;
      },
      get grid() {
        return grid;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get dirs() {
        return dirs;
      },
      get dfs() {
        return dfs;
      }
    }));
    grid[i][j] = 1;
    recordStep(8, () => ({
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get res() {
        return res;
      },
      get grid() {
        return grid;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get dirs() {
        return dirs;
      },
      get dfs() {
        return dfs;
      }
    }));
    for (let k = 0; k < 4; ++k) {
      recordStep(9, () => ({
        get k() {
          return k;
        },
        get i() {
          return i;
        },
        get j() {
          return j;
        },
        get res() {
          return res;
        },
        get grid() {
          return grid;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get dirs() {
          return dirs;
        },
        get dfs() {
          return dfs;
        }
      }));
      const [x, y] = [i + dirs[k], j + dirs[k + 1]];
      recordStep(10, () => ({
        get x() {
          return x;
        },
        get y() {
          return y;
        },
        get k() {
          return k;
        },
        get i() {
          return i;
        },
        get j() {
          return j;
        },
        get res() {
          return res;
        },
        get grid() {
          return grid;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get dirs() {
          return dirs;
        },
        get dfs() {
          return dfs;
        }
      }));
      if (x >= 0 && y >= 0 && x < m && y < n && grid[x][y] === 0) {
        recordStep(11, () => ({
          get x() {
            return x;
          },
          get y() {
            return y;
          },
          get k() {
            return k;
          },
          get i() {
            return i;
          },
          get j() {
            return j;
          },
          get res() {
            return res;
          },
          get grid() {
            return grid;
          },
          get m() {
            return m;
          },
          get n() {
            return n;
          },
          get dirs() {
            return dirs;
          },
          get dfs() {
            return dfs;
          }
        }));
        res &= dfs(x, y);
      }
    }
    recordStep(14, () => ({
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get res() {
        return res;
      },
      get grid() {
        return grid;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get dirs() {
        return dirs;
      },
      get dfs() {
        return dfs;
      }
    }));
    return res;
  };
  recordStep(16, () => ({
    get grid() {
      return grid;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get dirs() {
      return dirs;
    },
    get dfs() {
      return dfs;
    }
  }));
  let ans = 0;
  recordStep(17, () => ({
    get grid() {
      return grid;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get dirs() {
      return dirs;
    },
    get dfs() {
      return dfs;
    },
    get ans() {
      return ans;
    }
  }));
  for (let i = 0; i < m; ++i) {
    recordStep(18, () => ({
      get i() {
        return i;
      },
      get grid() {
        return grid;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get dirs() {
        return dirs;
      },
      get dfs() {
        return dfs;
      },
      get ans() {
        return ans;
      }
    }));
    for (let j = 0; j < n; j++) {
      recordStep(19, () => ({
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get grid() {
          return grid;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get dirs() {
          return dirs;
        },
        get dfs() {
          return dfs;
        },
        get ans() {
          return ans;
        }
      }));
      if (grid[i][j] === 0) {
        recordStep(20, () => ({
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get grid() {
            return grid;
          },
          get m() {
            return m;
          },
          get n() {
            return n;
          },
          get dirs() {
            return dirs;
          },
          get dfs() {
            return dfs;
          },
          get ans() {
            return ans;
          }
        }));
        ans += dfs(i, j);
      }
    }
  }
  recordStep(24, () => ({
    get grid() {
      return grid;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get dirs() {
      return dirs;
    },
    get dfs() {
      return dfs;
    },
    get ans() {
      return ans;
    }
  }));
  return ans;
}
return closedIsland;
},
  207(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function canFinish(numCourses, prerequisites) {
  recordStep(2, () => ({
    get numCourses() {
      return numCourses;
    },
    get prerequisites() {
      return prerequisites;
    }
  }));
  const g = Array.from({
    length: numCourses
  }, () => []);
  recordStep(3, () => ({
    get numCourses() {
      return numCourses;
    },
    get prerequisites() {
      return prerequisites;
    },
    get g() {
      return g;
    }
  }));
  const indeg = Array(numCourses).fill(0);
  recordStep(4, () => ({
    get numCourses() {
      return numCourses;
    },
    get prerequisites() {
      return prerequisites;
    },
    get g() {
      return g;
    },
    get indeg() {
      return indeg;
    }
  }));
  for (const [a, b] of prerequisites) {
    recordStep(5, () => ({
      get a() {
        return a;
      },
      get b() {
        return b;
      },
      get numCourses() {
        return numCourses;
      },
      get prerequisites() {
        return prerequisites;
      },
      get g() {
        return g;
      },
      get indeg() {
        return indeg;
      }
    }));
    g[b].push(a);
    recordStep(6, () => ({
      get a() {
        return a;
      },
      get b() {
        return b;
      },
      get numCourses() {
        return numCourses;
      },
      get prerequisites() {
        return prerequisites;
      },
      get g() {
        return g;
      },
      get indeg() {
        return indeg;
      }
    }));
    indeg[a]++;
  }
  recordStep(8, () => ({
    get numCourses() {
      return numCourses;
    },
    get prerequisites() {
      return prerequisites;
    },
    get g() {
      return g;
    },
    get indeg() {
      return indeg;
    }
  }));
  const q = [];
  recordStep(9, () => ({
    get numCourses() {
      return numCourses;
    },
    get prerequisites() {
      return prerequisites;
    },
    get g() {
      return g;
    },
    get indeg() {
      return indeg;
    },
    get q() {
      return q;
    }
  }));
  for (let i = 0; i < numCourses; ++i) {
    recordStep(10, () => ({
      get i() {
        return i;
      },
      get numCourses() {
        return numCourses;
      },
      get prerequisites() {
        return prerequisites;
      },
      get g() {
        return g;
      },
      get indeg() {
        return indeg;
      },
      get q() {
        return q;
      }
    }));
    if (indeg[i] === 0) {
      recordStep(11, () => ({
        get i() {
          return i;
        },
        get numCourses() {
          return numCourses;
        },
        get prerequisites() {
          return prerequisites;
        },
        get g() {
          return g;
        },
        get indeg() {
          return indeg;
        },
        get q() {
          return q;
        }
      }));
      q.push(i);
    }
  }
  recordStep(14, () => ({
    get numCourses() {
      return numCourses;
    },
    get prerequisites() {
      return prerequisites;
    },
    get g() {
      return g;
    },
    get indeg() {
      return indeg;
    },
    get q() {
      return q;
    }
  }));
  for (const i of q) {
    recordStep(15, () => ({
      get i() {
        return i;
      },
      get numCourses() {
        return numCourses;
      },
      get prerequisites() {
        return prerequisites;
      },
      get g() {
        return g;
      },
      get indeg() {
        return indeg;
      },
      get q() {
        return q;
      }
    }));
    --numCourses;
    recordStep(16, () => ({
      get i() {
        return i;
      },
      get numCourses() {
        return numCourses;
      },
      get prerequisites() {
        return prerequisites;
      },
      get g() {
        return g;
      },
      get indeg() {
        return indeg;
      },
      get q() {
        return q;
      }
    }));
    for (const j of g[i]) {
      recordStep(17, () => ({
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get numCourses() {
          return numCourses;
        },
        get prerequisites() {
          return prerequisites;
        },
        get g() {
          return g;
        },
        get indeg() {
          return indeg;
        },
        get q() {
          return q;
        }
      }));
      if (--indeg[j] === 0) {
        recordStep(18, () => ({
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get numCourses() {
            return numCourses;
          },
          get prerequisites() {
            return prerequisites;
          },
          get g() {
            return g;
          },
          get indeg() {
            return indeg;
          },
          get q() {
            return q;
          }
        }));
        q.push(j);
      }
    }
  }
  recordStep(22, () => ({
    get numCourses() {
      return numCourses;
    },
    get prerequisites() {
      return prerequisites;
    },
    get g() {
      return g;
    },
    get indeg() {
      return indeg;
    },
    get q() {
      return q;
    }
  }));
  return numCourses === 0;
}
return canFinish;
},
  210(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function findOrder(numCourses, prerequisites) {
  recordStep(2, () => ({
    get numCourses() {
      return numCourses;
    },
    get prerequisites() {
      return prerequisites;
    }
  }));
  const g = Array.from({
    length: numCourses
  }, () => []);
  recordStep(3, () => ({
    get numCourses() {
      return numCourses;
    },
    get prerequisites() {
      return prerequisites;
    },
    get g() {
      return g;
    }
  }));
  const indeg = new Array(numCourses).fill(0);
  recordStep(4, () => ({
    get numCourses() {
      return numCourses;
    },
    get prerequisites() {
      return prerequisites;
    },
    get g() {
      return g;
    },
    get indeg() {
      return indeg;
    }
  }));
  for (const [a, b] of prerequisites) {
    recordStep(5, () => ({
      get a() {
        return a;
      },
      get b() {
        return b;
      },
      get numCourses() {
        return numCourses;
      },
      get prerequisites() {
        return prerequisites;
      },
      get g() {
        return g;
      },
      get indeg() {
        return indeg;
      }
    }));
    g[b].push(a);
    recordStep(6, () => ({
      get a() {
        return a;
      },
      get b() {
        return b;
      },
      get numCourses() {
        return numCourses;
      },
      get prerequisites() {
        return prerequisites;
      },
      get g() {
        return g;
      },
      get indeg() {
        return indeg;
      }
    }));
    indeg[a]++;
  }
  recordStep(8, () => ({
    get numCourses() {
      return numCourses;
    },
    get prerequisites() {
      return prerequisites;
    },
    get g() {
      return g;
    },
    get indeg() {
      return indeg;
    }
  }));
  const q = [];
  recordStep(9, () => ({
    get numCourses() {
      return numCourses;
    },
    get prerequisites() {
      return prerequisites;
    },
    get g() {
      return g;
    },
    get indeg() {
      return indeg;
    },
    get q() {
      return q;
    }
  }));
  for (let i = 0; i < numCourses; ++i) {
    recordStep(10, () => ({
      get i() {
        return i;
      },
      get numCourses() {
        return numCourses;
      },
      get prerequisites() {
        return prerequisites;
      },
      get g() {
        return g;
      },
      get indeg() {
        return indeg;
      },
      get q() {
        return q;
      }
    }));
    if (indeg[i] === 0) {
      recordStep(11, () => ({
        get i() {
          return i;
        },
        get numCourses() {
          return numCourses;
        },
        get prerequisites() {
          return prerequisites;
        },
        get g() {
          return g;
        },
        get indeg() {
          return indeg;
        },
        get q() {
          return q;
        }
      }));
      q.push(i);
    }
  }
  recordStep(14, () => ({
    get numCourses() {
      return numCourses;
    },
    get prerequisites() {
      return prerequisites;
    },
    get g() {
      return g;
    },
    get indeg() {
      return indeg;
    },
    get q() {
      return q;
    }
  }));
  const ans = [];
  recordStep(15, () => ({
    get numCourses() {
      return numCourses;
    },
    get prerequisites() {
      return prerequisites;
    },
    get g() {
      return g;
    },
    get indeg() {
      return indeg;
    },
    get q() {
      return q;
    },
    get ans() {
      return ans;
    }
  }));
  while (q.length) {
    recordStep(16, () => ({
      get numCourses() {
        return numCourses;
      },
      get prerequisites() {
        return prerequisites;
      },
      get g() {
        return g;
      },
      get indeg() {
        return indeg;
      },
      get q() {
        return q;
      },
      get ans() {
        return ans;
      }
    }));
    const i = q.shift();
    recordStep(17, () => ({
      get i() {
        return i;
      },
      get numCourses() {
        return numCourses;
      },
      get prerequisites() {
        return prerequisites;
      },
      get g() {
        return g;
      },
      get indeg() {
        return indeg;
      },
      get q() {
        return q;
      },
      get ans() {
        return ans;
      }
    }));
    ans.push(i);
    recordStep(18, () => ({
      get i() {
        return i;
      },
      get numCourses() {
        return numCourses;
      },
      get prerequisites() {
        return prerequisites;
      },
      get g() {
        return g;
      },
      get indeg() {
        return indeg;
      },
      get q() {
        return q;
      },
      get ans() {
        return ans;
      }
    }));
    for (const j of g[i]) {
      recordStep(19, () => ({
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get numCourses() {
          return numCourses;
        },
        get prerequisites() {
          return prerequisites;
        },
        get g() {
          return g;
        },
        get indeg() {
          return indeg;
        },
        get q() {
          return q;
        },
        get ans() {
          return ans;
        }
      }));
      if (--indeg[j] === 0) {
        recordStep(20, () => ({
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get numCourses() {
            return numCourses;
          },
          get prerequisites() {
            return prerequisites;
          },
          get g() {
            return g;
          },
          get indeg() {
            return indeg;
          },
          get q() {
            return q;
          },
          get ans() {
            return ans;
          }
        }));
        q.push(j);
      }
    }
  }
  recordStep(24, () => ({
    get numCourses() {
      return numCourses;
    },
    get prerequisites() {
      return prerequisites;
    },
    get g() {
      return g;
    },
    get indeg() {
      return indeg;
    },
    get q() {
      return q;
    },
    get ans() {
      return ans;
    }
  }));
  return ans.length === numCourses ? ans : [];
}
return findOrder;
},
  802(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function eventualSafeNodes(graph) {
  recordStep(2, () => ({
    get graph() {
      return graph;
    }
  }));
  const reverse = graph.map(() => []),
    degree = graph.map(row => row.length);
  recordStep(4, () => ({
    get graph() {
      return graph;
    },
    get reverse() {
      return reverse;
    },
    get degree() {
      return degree;
    }
  }));
  const queue = [],
    safe = Array(graph.length).fill(false);
  recordStep(6, () => ({
    get graph() {
      return graph;
    },
    get reverse() {
      return reverse;
    },
    get degree() {
      return degree;
    },
    get queue() {
      return queue;
    },
    get safe() {
      return safe;
    }
  }));
  for (let u = 0; u < graph.length; u++) {
    recordStep(7, () => ({
      get u() {
        return u;
      },
      get graph() {
        return graph;
      },
      get reverse() {
        return reverse;
      },
      get degree() {
        return degree;
      },
      get queue() {
        return queue;
      },
      get safe() {
        return safe;
      }
    }));
    for (const v of graph[u]) {
      recordStep(7, () => ({
        get v() {
          return v;
        },
        get u() {
          return u;
        },
        get graph() {
          return graph;
        },
        get reverse() {
          return reverse;
        },
        get degree() {
          return degree;
        },
        get queue() {
          return queue;
        },
        get safe() {
          return safe;
        }
      }));
      reverse[v].push(u);
    }
    recordStep(8, () => ({
      get u() {
        return u;
      },
      get graph() {
        return graph;
      },
      get reverse() {
        return reverse;
      },
      get degree() {
        return degree;
      },
      get queue() {
        return queue;
      },
      get safe() {
        return safe;
      }
    }));
    if (!degree[u]) {
      recordStep(8, () => ({
        get u() {
          return u;
        },
        get graph() {
          return graph;
        },
        get reverse() {
          return reverse;
        },
        get degree() {
          return degree;
        },
        get queue() {
          return queue;
        },
        get safe() {
          return safe;
        }
      }));
      queue.push(u);
    }
  }
  recordStep(10, () => ({
    get graph() {
      return graph;
    },
    get reverse() {
      return reverse;
    },
    get degree() {
      return degree;
    },
    get queue() {
      return queue;
    },
    get safe() {
      return safe;
    }
  }));
  for (let i = 0; i < queue.length; i++) {
    recordStep(11, () => ({
      get i() {
        return i;
      },
      get graph() {
        return graph;
      },
      get reverse() {
        return reverse;
      },
      get degree() {
        return degree;
      },
      get queue() {
        return queue;
      },
      get safe() {
        return safe;
      }
    }));
    const u = queue[i];
    recordStep(12, () => ({
      get u() {
        return u;
      },
      get i() {
        return i;
      },
      get graph() {
        return graph;
      },
      get reverse() {
        return reverse;
      },
      get degree() {
        return degree;
      },
      get queue() {
        return queue;
      },
      get safe() {
        return safe;
      }
    }));
    safe[u] = true;
    recordStep(13, () => ({
      get u() {
        return u;
      },
      get i() {
        return i;
      },
      get graph() {
        return graph;
      },
      get reverse() {
        return reverse;
      },
      get degree() {
        return degree;
      },
      get queue() {
        return queue;
      },
      get safe() {
        return safe;
      }
    }));
    for (const v of reverse[u]) {
      recordStep(13, () => ({
        get v() {
          return v;
        },
        get u() {
          return u;
        },
        get i() {
          return i;
        },
        get graph() {
          return graph;
        },
        get reverse() {
          return reverse;
        },
        get degree() {
          return degree;
        },
        get queue() {
          return queue;
        },
        get safe() {
          return safe;
        }
      }));
      if (--degree[v] === 0) {
        recordStep(13, () => ({
          get v() {
            return v;
          },
          get u() {
            return u;
          },
          get i() {
            return i;
          },
          get graph() {
            return graph;
          },
          get reverse() {
            return reverse;
          },
          get degree() {
            return degree;
          },
          get queue() {
            return queue;
          },
          get safe() {
            return safe;
          }
        }));
        queue.push(v);
      }
    }
  }
  recordStep(15, () => ({
    get graph() {
      return graph;
    },
    get reverse() {
      return reverse;
    },
    get degree() {
      return degree;
    },
    get queue() {
      return queue;
    },
    get safe() {
      return safe;
    }
  }));
  return graph.map((_, i) => i).filter(i => safe[i]);
}
return eventualSafeNodes;
},
  1462(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function checkIfPrerequisite(numCourses, prerequisites, queries) {
  recordStep(2, () => ({
    get numCourses() {
      return numCourses;
    },
    get prerequisites() {
      return prerequisites;
    },
    get queries() {
      return queries;
    }
  }));
  const graph = Array.from({
      length: numCourses
    }, () => []),
    degree = Array(numCourses).fill(0);
  recordStep(4, () => ({
    get numCourses() {
      return numCourses;
    },
    get prerequisites() {
      return prerequisites;
    },
    get queries() {
      return queries;
    },
    get graph() {
      return graph;
    },
    get degree() {
      return degree;
    }
  }));
  const ancestors = Array(numCourses).fill(0n);
  recordStep(5, () => ({
    get numCourses() {
      return numCourses;
    },
    get prerequisites() {
      return prerequisites;
    },
    get queries() {
      return queries;
    },
    get graph() {
      return graph;
    },
    get degree() {
      return degree;
    },
    get ancestors() {
      return ancestors;
    }
  }));
  for (const [u, v] of prerequisites) {
    recordStep(6, () => ({
      get u() {
        return u;
      },
      get v() {
        return v;
      },
      get numCourses() {
        return numCourses;
      },
      get prerequisites() {
        return prerequisites;
      },
      get queries() {
        return queries;
      },
      get graph() {
        return graph;
      },
      get degree() {
        return degree;
      },
      get ancestors() {
        return ancestors;
      }
    }));
    graph[u].push(v);
    recordStep(7, () => ({
      get u() {
        return u;
      },
      get v() {
        return v;
      },
      get numCourses() {
        return numCourses;
      },
      get prerequisites() {
        return prerequisites;
      },
      get queries() {
        return queries;
      },
      get graph() {
        return graph;
      },
      get degree() {
        return degree;
      },
      get ancestors() {
        return ancestors;
      }
    }));
    degree[v]++;
  }
  recordStep(9, () => ({
    get numCourses() {
      return numCourses;
    },
    get prerequisites() {
      return prerequisites;
    },
    get queries() {
      return queries;
    },
    get graph() {
      return graph;
    },
    get degree() {
      return degree;
    },
    get ancestors() {
      return ancestors;
    }
  }));
  const queue = [];
  recordStep(10, () => ({
    get numCourses() {
      return numCourses;
    },
    get prerequisites() {
      return prerequisites;
    },
    get queries() {
      return queries;
    },
    get graph() {
      return graph;
    },
    get degree() {
      return degree;
    },
    get ancestors() {
      return ancestors;
    },
    get queue() {
      return queue;
    }
  }));
  for (let i = 0; i < numCourses; i++) {
    recordStep(10, () => ({
      get i() {
        return i;
      },
      get numCourses() {
        return numCourses;
      },
      get prerequisites() {
        return prerequisites;
      },
      get queries() {
        return queries;
      },
      get graph() {
        return graph;
      },
      get degree() {
        return degree;
      },
      get ancestors() {
        return ancestors;
      },
      get queue() {
        return queue;
      }
    }));
    if (!degree[i]) {
      recordStep(10, () => ({
        get i() {
          return i;
        },
        get numCourses() {
          return numCourses;
        },
        get prerequisites() {
          return prerequisites;
        },
        get queries() {
          return queries;
        },
        get graph() {
          return graph;
        },
        get degree() {
          return degree;
        },
        get ancestors() {
          return ancestors;
        },
        get queue() {
          return queue;
        }
      }));
      queue.push(i);
    }
  }
  recordStep(11, () => ({
    get numCourses() {
      return numCourses;
    },
    get prerequisites() {
      return prerequisites;
    },
    get queries() {
      return queries;
    },
    get graph() {
      return graph;
    },
    get degree() {
      return degree;
    },
    get ancestors() {
      return ancestors;
    },
    get queue() {
      return queue;
    }
  }));
  for (let i = 0; i < queue.length; i++) {
    recordStep(12, () => ({
      get i() {
        return i;
      },
      get numCourses() {
        return numCourses;
      },
      get prerequisites() {
        return prerequisites;
      },
      get queries() {
        return queries;
      },
      get graph() {
        return graph;
      },
      get degree() {
        return degree;
      },
      get ancestors() {
        return ancestors;
      },
      get queue() {
        return queue;
      }
    }));
    const u = queue[i];
    recordStep(13, () => ({
      get u() {
        return u;
      },
      get i() {
        return i;
      },
      get numCourses() {
        return numCourses;
      },
      get prerequisites() {
        return prerequisites;
      },
      get queries() {
        return queries;
      },
      get graph() {
        return graph;
      },
      get degree() {
        return degree;
      },
      get ancestors() {
        return ancestors;
      },
      get queue() {
        return queue;
      }
    }));
    for (const v of graph[u]) {
      recordStep(14, () => ({
        get v() {
          return v;
        },
        get u() {
          return u;
        },
        get i() {
          return i;
        },
        get numCourses() {
          return numCourses;
        },
        get prerequisites() {
          return prerequisites;
        },
        get queries() {
          return queries;
        },
        get graph() {
          return graph;
        },
        get degree() {
          return degree;
        },
        get ancestors() {
          return ancestors;
        },
        get queue() {
          return queue;
        }
      }));
      ancestors[v] |= ancestors[u] | 1n << BigInt(u);
      recordStep(15, () => ({
        get v() {
          return v;
        },
        get u() {
          return u;
        },
        get i() {
          return i;
        },
        get numCourses() {
          return numCourses;
        },
        get prerequisites() {
          return prerequisites;
        },
        get queries() {
          return queries;
        },
        get graph() {
          return graph;
        },
        get degree() {
          return degree;
        },
        get ancestors() {
          return ancestors;
        },
        get queue() {
          return queue;
        }
      }));
      if (--degree[v] === 0) {
        recordStep(15, () => ({
          get v() {
            return v;
          },
          get u() {
            return u;
          },
          get i() {
            return i;
          },
          get numCourses() {
            return numCourses;
          },
          get prerequisites() {
            return prerequisites;
          },
          get queries() {
            return queries;
          },
          get graph() {
            return graph;
          },
          get degree() {
            return degree;
          },
          get ancestors() {
            return ancestors;
          },
          get queue() {
            return queue;
          }
        }));
        queue.push(v);
      }
    }
  }
  recordStep(18, () => ({
    get numCourses() {
      return numCourses;
    },
    get prerequisites() {
      return prerequisites;
    },
    get queries() {
      return queries;
    },
    get graph() {
      return graph;
    },
    get degree() {
      return degree;
    },
    get ancestors() {
      return ancestors;
    },
    get queue() {
      return queue;
    }
  }));
  return queries.map(([u, v]) => (ancestors[v] & 1n << BigInt(u)) !== 0n);
}
return checkIfPrerequisite;
},
  1203(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function sortItems(n, m, group, beforeItems) {
  recordStep(2, () => ({
    get n() {
      return n;
    },
    get m() {
      return m;
    },
    get group() {
      return group;
    },
    get beforeItems() {
      return beforeItems;
    }
  }));
  let idx = m;
  recordStep(3, () => ({
    get n() {
      return n;
    },
    get m() {
      return m;
    },
    get group() {
      return group;
    },
    get beforeItems() {
      return beforeItems;
    },
    get idx() {
      return idx;
    }
  }));
  const groupItems = new Array(n + m).fill(0).map(() => []);
  recordStep(4, () => ({
    get n() {
      return n;
    },
    get m() {
      return m;
    },
    get group() {
      return group;
    },
    get beforeItems() {
      return beforeItems;
    },
    get idx() {
      return idx;
    },
    get groupItems() {
      return groupItems;
    }
  }));
  const itemDegree = new Array(n).fill(0);
  recordStep(5, () => ({
    get n() {
      return n;
    },
    get m() {
      return m;
    },
    get group() {
      return group;
    },
    get beforeItems() {
      return beforeItems;
    },
    get idx() {
      return idx;
    },
    get groupItems() {
      return groupItems;
    },
    get itemDegree() {
      return itemDegree;
    }
  }));
  const gorupDegree = new Array(n + m).fill(0);
  recordStep(6, () => ({
    get n() {
      return n;
    },
    get m() {
      return m;
    },
    get group() {
      return group;
    },
    get beforeItems() {
      return beforeItems;
    },
    get idx() {
      return idx;
    },
    get groupItems() {
      return groupItems;
    },
    get itemDegree() {
      return itemDegree;
    },
    get gorupDegree() {
      return gorupDegree;
    }
  }));
  const itemGraph = new Array(n).fill(0).map(() => []);
  recordStep(7, () => ({
    get n() {
      return n;
    },
    get m() {
      return m;
    },
    get group() {
      return group;
    },
    get beforeItems() {
      return beforeItems;
    },
    get idx() {
      return idx;
    },
    get groupItems() {
      return groupItems;
    },
    get itemDegree() {
      return itemDegree;
    },
    get gorupDegree() {
      return gorupDegree;
    },
    get itemGraph() {
      return itemGraph;
    }
  }));
  const groupGraph = new Array(n + m).fill(0).map(() => []);
  recordStep(8, () => ({
    get n() {
      return n;
    },
    get m() {
      return m;
    },
    get group() {
      return group;
    },
    get beforeItems() {
      return beforeItems;
    },
    get idx() {
      return idx;
    },
    get groupItems() {
      return groupItems;
    },
    get itemDegree() {
      return itemDegree;
    },
    get gorupDegree() {
      return gorupDegree;
    },
    get itemGraph() {
      return itemGraph;
    },
    get groupGraph() {
      return groupGraph;
    }
  }));
  for (let i = 0; i < n; ++i) {
    recordStep(9, () => ({
      get i() {
        return i;
      },
      get n() {
        return n;
      },
      get m() {
        return m;
      },
      get group() {
        return group;
      },
      get beforeItems() {
        return beforeItems;
      },
      get idx() {
        return idx;
      },
      get groupItems() {
        return groupItems;
      },
      get itemDegree() {
        return itemDegree;
      },
      get gorupDegree() {
        return gorupDegree;
      },
      get itemGraph() {
        return itemGraph;
      },
      get groupGraph() {
        return groupGraph;
      }
    }));
    if (group[i] === -1) {
      recordStep(10, () => ({
        get i() {
          return i;
        },
        get n() {
          return n;
        },
        get m() {
          return m;
        },
        get group() {
          return group;
        },
        get beforeItems() {
          return beforeItems;
        },
        get idx() {
          return idx;
        },
        get groupItems() {
          return groupItems;
        },
        get itemDegree() {
          return itemDegree;
        },
        get gorupDegree() {
          return gorupDegree;
        },
        get itemGraph() {
          return itemGraph;
        },
        get groupGraph() {
          return groupGraph;
        }
      }));
      group[i] = idx++;
    }
    recordStep(12, () => ({
      get i() {
        return i;
      },
      get n() {
        return n;
      },
      get m() {
        return m;
      },
      get group() {
        return group;
      },
      get beforeItems() {
        return beforeItems;
      },
      get idx() {
        return idx;
      },
      get groupItems() {
        return groupItems;
      },
      get itemDegree() {
        return itemDegree;
      },
      get gorupDegree() {
        return gorupDegree;
      },
      get itemGraph() {
        return itemGraph;
      },
      get groupGraph() {
        return groupGraph;
      }
    }));
    groupItems[group[i]].push(i);
  }
  recordStep(14, () => ({
    get n() {
      return n;
    },
    get m() {
      return m;
    },
    get group() {
      return group;
    },
    get beforeItems() {
      return beforeItems;
    },
    get idx() {
      return idx;
    },
    get groupItems() {
      return groupItems;
    },
    get itemDegree() {
      return itemDegree;
    },
    get gorupDegree() {
      return gorupDegree;
    },
    get itemGraph() {
      return itemGraph;
    },
    get groupGraph() {
      return groupGraph;
    }
  }));
  for (let i = 0; i < n; ++i) {
    recordStep(15, () => ({
      get i() {
        return i;
      },
      get n() {
        return n;
      },
      get m() {
        return m;
      },
      get group() {
        return group;
      },
      get beforeItems() {
        return beforeItems;
      },
      get idx() {
        return idx;
      },
      get groupItems() {
        return groupItems;
      },
      get itemDegree() {
        return itemDegree;
      },
      get gorupDegree() {
        return gorupDegree;
      },
      get itemGraph() {
        return itemGraph;
      },
      get groupGraph() {
        return groupGraph;
      }
    }));
    for (const j of beforeItems[i]) {
      recordStep(16, () => ({
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get n() {
          return n;
        },
        get m() {
          return m;
        },
        get group() {
          return group;
        },
        get beforeItems() {
          return beforeItems;
        },
        get idx() {
          return idx;
        },
        get groupItems() {
          return groupItems;
        },
        get itemDegree() {
          return itemDegree;
        },
        get gorupDegree() {
          return gorupDegree;
        },
        get itemGraph() {
          return itemGraph;
        },
        get groupGraph() {
          return groupGraph;
        }
      }));
      if (group[i] === group[j]) {
        recordStep(17, () => ({
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get n() {
            return n;
          },
          get m() {
            return m;
          },
          get group() {
            return group;
          },
          get beforeItems() {
            return beforeItems;
          },
          get idx() {
            return idx;
          },
          get groupItems() {
            return groupItems;
          },
          get itemDegree() {
            return itemDegree;
          },
          get gorupDegree() {
            return gorupDegree;
          },
          get itemGraph() {
            return itemGraph;
          },
          get groupGraph() {
            return groupGraph;
          }
        }));
        ++itemDegree[i];
        recordStep(18, () => ({
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get n() {
            return n;
          },
          get m() {
            return m;
          },
          get group() {
            return group;
          },
          get beforeItems() {
            return beforeItems;
          },
          get idx() {
            return idx;
          },
          get groupItems() {
            return groupItems;
          },
          get itemDegree() {
            return itemDegree;
          },
          get gorupDegree() {
            return gorupDegree;
          },
          get itemGraph() {
            return itemGraph;
          },
          get groupGraph() {
            return groupGraph;
          }
        }));
        itemGraph[j].push(i);
      } else {
        recordStep(20, () => ({
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get n() {
            return n;
          },
          get m() {
            return m;
          },
          get group() {
            return group;
          },
          get beforeItems() {
            return beforeItems;
          },
          get idx() {
            return idx;
          },
          get groupItems() {
            return groupItems;
          },
          get itemDegree() {
            return itemDegree;
          },
          get gorupDegree() {
            return gorupDegree;
          },
          get itemGraph() {
            return itemGraph;
          },
          get groupGraph() {
            return groupGraph;
          }
        }));
        ++gorupDegree[group[i]];
        recordStep(21, () => ({
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get n() {
            return n;
          },
          get m() {
            return m;
          },
          get group() {
            return group;
          },
          get beforeItems() {
            return beforeItems;
          },
          get idx() {
            return idx;
          },
          get groupItems() {
            return groupItems;
          },
          get itemDegree() {
            return itemDegree;
          },
          get gorupDegree() {
            return gorupDegree;
          },
          get itemGraph() {
            return itemGraph;
          },
          get groupGraph() {
            return groupGraph;
          }
        }));
        groupGraph[group[j]].push(group[i]);
      }
    }
  }
  recordStep(25, () => ({
    get n() {
      return n;
    },
    get m() {
      return m;
    },
    get group() {
      return group;
    },
    get beforeItems() {
      return beforeItems;
    },
    get idx() {
      return idx;
    },
    get groupItems() {
      return groupItems;
    },
    get itemDegree() {
      return itemDegree;
    },
    get gorupDegree() {
      return gorupDegree;
    },
    get itemGraph() {
      return itemGraph;
    },
    get groupGraph() {
      return groupGraph;
    }
  }));
  let items = new Array(n + m).fill(0).map((_, i) => i);
  recordStep(26, () => ({
    get n() {
      return n;
    },
    get m() {
      return m;
    },
    get group() {
      return group;
    },
    get beforeItems() {
      return beforeItems;
    },
    get idx() {
      return idx;
    },
    get groupItems() {
      return groupItems;
    },
    get itemDegree() {
      return itemDegree;
    },
    get gorupDegree() {
      return gorupDegree;
    },
    get itemGraph() {
      return itemGraph;
    },
    get groupGraph() {
      return groupGraph;
    },
    get items() {
      return items;
    }
  }));
  const topoSort = (graph, degree, items) => {
    recordStep(27, () => ({
      get graph() {
        return graph;
      },
      get degree() {
        return degree;
      },
      get items() {
        return items;
      },
      get n() {
        return n;
      },
      get m() {
        return m;
      },
      get group() {
        return group;
      },
      get beforeItems() {
        return beforeItems;
      },
      get idx() {
        return idx;
      },
      get groupItems() {
        return groupItems;
      },
      get itemDegree() {
        return itemDegree;
      },
      get gorupDegree() {
        return gorupDegree;
      },
      get itemGraph() {
        return itemGraph;
      },
      get groupGraph() {
        return groupGraph;
      },
      get topoSort() {
        return topoSort;
      }
    }));
    const q = [];
    recordStep(28, () => ({
      get graph() {
        return graph;
      },
      get degree() {
        return degree;
      },
      get items() {
        return items;
      },
      get q() {
        return q;
      },
      get n() {
        return n;
      },
      get m() {
        return m;
      },
      get group() {
        return group;
      },
      get beforeItems() {
        return beforeItems;
      },
      get idx() {
        return idx;
      },
      get groupItems() {
        return groupItems;
      },
      get itemDegree() {
        return itemDegree;
      },
      get gorupDegree() {
        return gorupDegree;
      },
      get itemGraph() {
        return itemGraph;
      },
      get groupGraph() {
        return groupGraph;
      },
      get topoSort() {
        return topoSort;
      }
    }));
    for (const i of items) {
      recordStep(29, () => ({
        get i() {
          return i;
        },
        get graph() {
          return graph;
        },
        get degree() {
          return degree;
        },
        get items() {
          return items;
        },
        get q() {
          return q;
        },
        get n() {
          return n;
        },
        get m() {
          return m;
        },
        get group() {
          return group;
        },
        get beforeItems() {
          return beforeItems;
        },
        get idx() {
          return idx;
        },
        get groupItems() {
          return groupItems;
        },
        get itemDegree() {
          return itemDegree;
        },
        get gorupDegree() {
          return gorupDegree;
        },
        get itemGraph() {
          return itemGraph;
        },
        get groupGraph() {
          return groupGraph;
        },
        get topoSort() {
          return topoSort;
        }
      }));
      if (degree[i] === 0) {
        recordStep(30, () => ({
          get i() {
            return i;
          },
          get graph() {
            return graph;
          },
          get degree() {
            return degree;
          },
          get items() {
            return items;
          },
          get q() {
            return q;
          },
          get n() {
            return n;
          },
          get m() {
            return m;
          },
          get group() {
            return group;
          },
          get beforeItems() {
            return beforeItems;
          },
          get idx() {
            return idx;
          },
          get groupItems() {
            return groupItems;
          },
          get itemDegree() {
            return itemDegree;
          },
          get gorupDegree() {
            return gorupDegree;
          },
          get itemGraph() {
            return itemGraph;
          },
          get groupGraph() {
            return groupGraph;
          },
          get topoSort() {
            return topoSort;
          }
        }));
        q.push(i);
      }
    }
    recordStep(33, () => ({
      get graph() {
        return graph;
      },
      get degree() {
        return degree;
      },
      get items() {
        return items;
      },
      get q() {
        return q;
      },
      get n() {
        return n;
      },
      get m() {
        return m;
      },
      get group() {
        return group;
      },
      get beforeItems() {
        return beforeItems;
      },
      get idx() {
        return idx;
      },
      get groupItems() {
        return groupItems;
      },
      get itemDegree() {
        return itemDegree;
      },
      get gorupDegree() {
        return gorupDegree;
      },
      get itemGraph() {
        return itemGraph;
      },
      get groupGraph() {
        return groupGraph;
      },
      get topoSort() {
        return topoSort;
      }
    }));
    const ans = [];
    recordStep(34, () => ({
      get graph() {
        return graph;
      },
      get degree() {
        return degree;
      },
      get items() {
        return items;
      },
      get q() {
        return q;
      },
      get ans() {
        return ans;
      },
      get n() {
        return n;
      },
      get m() {
        return m;
      },
      get group() {
        return group;
      },
      get beforeItems() {
        return beforeItems;
      },
      get idx() {
        return idx;
      },
      get groupItems() {
        return groupItems;
      },
      get itemDegree() {
        return itemDegree;
      },
      get gorupDegree() {
        return gorupDegree;
      },
      get itemGraph() {
        return itemGraph;
      },
      get groupGraph() {
        return groupGraph;
      },
      get topoSort() {
        return topoSort;
      }
    }));
    while (q.length) {
      recordStep(35, () => ({
        get graph() {
          return graph;
        },
        get degree() {
          return degree;
        },
        get items() {
          return items;
        },
        get q() {
          return q;
        },
        get ans() {
          return ans;
        },
        get n() {
          return n;
        },
        get m() {
          return m;
        },
        get group() {
          return group;
        },
        get beforeItems() {
          return beforeItems;
        },
        get idx() {
          return idx;
        },
        get groupItems() {
          return groupItems;
        },
        get itemDegree() {
          return itemDegree;
        },
        get gorupDegree() {
          return gorupDegree;
        },
        get itemGraph() {
          return itemGraph;
        },
        get groupGraph() {
          return groupGraph;
        },
        get topoSort() {
          return topoSort;
        }
      }));
      const i = q.pop();
      recordStep(36, () => ({
        get i() {
          return i;
        },
        get graph() {
          return graph;
        },
        get degree() {
          return degree;
        },
        get items() {
          return items;
        },
        get q() {
          return q;
        },
        get ans() {
          return ans;
        },
        get n() {
          return n;
        },
        get m() {
          return m;
        },
        get group() {
          return group;
        },
        get beforeItems() {
          return beforeItems;
        },
        get idx() {
          return idx;
        },
        get groupItems() {
          return groupItems;
        },
        get itemDegree() {
          return itemDegree;
        },
        get gorupDegree() {
          return gorupDegree;
        },
        get itemGraph() {
          return itemGraph;
        },
        get groupGraph() {
          return groupGraph;
        },
        get topoSort() {
          return topoSort;
        }
      }));
      ans.push(i);
      recordStep(37, () => ({
        get i() {
          return i;
        },
        get graph() {
          return graph;
        },
        get degree() {
          return degree;
        },
        get items() {
          return items;
        },
        get q() {
          return q;
        },
        get ans() {
          return ans;
        },
        get n() {
          return n;
        },
        get m() {
          return m;
        },
        get group() {
          return group;
        },
        get beforeItems() {
          return beforeItems;
        },
        get idx() {
          return idx;
        },
        get groupItems() {
          return groupItems;
        },
        get itemDegree() {
          return itemDegree;
        },
        get gorupDegree() {
          return gorupDegree;
        },
        get itemGraph() {
          return itemGraph;
        },
        get groupGraph() {
          return groupGraph;
        },
        get topoSort() {
          return topoSort;
        }
      }));
      for (const j of graph[i]) {
        recordStep(38, () => ({
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get graph() {
            return graph;
          },
          get degree() {
            return degree;
          },
          get items() {
            return items;
          },
          get q() {
            return q;
          },
          get ans() {
            return ans;
          },
          get n() {
            return n;
          },
          get m() {
            return m;
          },
          get group() {
            return group;
          },
          get beforeItems() {
            return beforeItems;
          },
          get idx() {
            return idx;
          },
          get groupItems() {
            return groupItems;
          },
          get itemDegree() {
            return itemDegree;
          },
          get gorupDegree() {
            return gorupDegree;
          },
          get itemGraph() {
            return itemGraph;
          },
          get groupGraph() {
            return groupGraph;
          },
          get topoSort() {
            return topoSort;
          }
        }));
        if (--degree[j] === 0) {
          recordStep(39, () => ({
            get j() {
              return j;
            },
            get i() {
              return i;
            },
            get graph() {
              return graph;
            },
            get degree() {
              return degree;
            },
            get items() {
              return items;
            },
            get q() {
              return q;
            },
            get ans() {
              return ans;
            },
            get n() {
              return n;
            },
            get m() {
              return m;
            },
            get group() {
              return group;
            },
            get beforeItems() {
              return beforeItems;
            },
            get idx() {
              return idx;
            },
            get groupItems() {
              return groupItems;
            },
            get itemDegree() {
              return itemDegree;
            },
            get gorupDegree() {
              return gorupDegree;
            },
            get itemGraph() {
              return itemGraph;
            },
            get groupGraph() {
              return groupGraph;
            },
            get topoSort() {
              return topoSort;
            }
          }));
          q.push(j);
        }
      }
    }
    recordStep(43, () => ({
      get graph() {
        return graph;
      },
      get degree() {
        return degree;
      },
      get items() {
        return items;
      },
      get q() {
        return q;
      },
      get ans() {
        return ans;
      },
      get n() {
        return n;
      },
      get m() {
        return m;
      },
      get group() {
        return group;
      },
      get beforeItems() {
        return beforeItems;
      },
      get idx() {
        return idx;
      },
      get groupItems() {
        return groupItems;
      },
      get itemDegree() {
        return itemDegree;
      },
      get gorupDegree() {
        return gorupDegree;
      },
      get itemGraph() {
        return itemGraph;
      },
      get groupGraph() {
        return groupGraph;
      },
      get topoSort() {
        return topoSort;
      }
    }));
    return ans.length === items.length ? ans : [];
  };
  recordStep(45, () => ({
    get n() {
      return n;
    },
    get m() {
      return m;
    },
    get group() {
      return group;
    },
    get beforeItems() {
      return beforeItems;
    },
    get idx() {
      return idx;
    },
    get groupItems() {
      return groupItems;
    },
    get itemDegree() {
      return itemDegree;
    },
    get gorupDegree() {
      return gorupDegree;
    },
    get itemGraph() {
      return itemGraph;
    },
    get groupGraph() {
      return groupGraph;
    },
    get items() {
      return items;
    },
    get topoSort() {
      return topoSort;
    }
  }));
  const groupOrder = topoSort(groupGraph, gorupDegree, items);
  recordStep(46, () => ({
    get n() {
      return n;
    },
    get m() {
      return m;
    },
    get group() {
      return group;
    },
    get beforeItems() {
      return beforeItems;
    },
    get idx() {
      return idx;
    },
    get groupItems() {
      return groupItems;
    },
    get itemDegree() {
      return itemDegree;
    },
    get gorupDegree() {
      return gorupDegree;
    },
    get itemGraph() {
      return itemGraph;
    },
    get groupGraph() {
      return groupGraph;
    },
    get items() {
      return items;
    },
    get topoSort() {
      return topoSort;
    },
    get groupOrder() {
      return groupOrder;
    }
  }));
  if (groupOrder.length === 0) {
    recordStep(47, () => ({
      get n() {
        return n;
      },
      get m() {
        return m;
      },
      get group() {
        return group;
      },
      get beforeItems() {
        return beforeItems;
      },
      get idx() {
        return idx;
      },
      get groupItems() {
        return groupItems;
      },
      get itemDegree() {
        return itemDegree;
      },
      get gorupDegree() {
        return gorupDegree;
      },
      get itemGraph() {
        return itemGraph;
      },
      get groupGraph() {
        return groupGraph;
      },
      get items() {
        return items;
      },
      get topoSort() {
        return topoSort;
      },
      get groupOrder() {
        return groupOrder;
      }
    }));
    return [];
  }
  recordStep(49, () => ({
    get n() {
      return n;
    },
    get m() {
      return m;
    },
    get group() {
      return group;
    },
    get beforeItems() {
      return beforeItems;
    },
    get idx() {
      return idx;
    },
    get groupItems() {
      return groupItems;
    },
    get itemDegree() {
      return itemDegree;
    },
    get gorupDegree() {
      return gorupDegree;
    },
    get itemGraph() {
      return itemGraph;
    },
    get groupGraph() {
      return groupGraph;
    },
    get items() {
      return items;
    },
    get topoSort() {
      return topoSort;
    },
    get groupOrder() {
      return groupOrder;
    }
  }));
  const ans = [];
  recordStep(50, () => ({
    get n() {
      return n;
    },
    get m() {
      return m;
    },
    get group() {
      return group;
    },
    get beforeItems() {
      return beforeItems;
    },
    get idx() {
      return idx;
    },
    get groupItems() {
      return groupItems;
    },
    get itemDegree() {
      return itemDegree;
    },
    get gorupDegree() {
      return gorupDegree;
    },
    get itemGraph() {
      return itemGraph;
    },
    get groupGraph() {
      return groupGraph;
    },
    get items() {
      return items;
    },
    get topoSort() {
      return topoSort;
    },
    get groupOrder() {
      return groupOrder;
    },
    get ans() {
      return ans;
    }
  }));
  for (const gi of groupOrder) {
    recordStep(51, () => ({
      get gi() {
        return gi;
      },
      get n() {
        return n;
      },
      get m() {
        return m;
      },
      get group() {
        return group;
      },
      get beforeItems() {
        return beforeItems;
      },
      get idx() {
        return idx;
      },
      get groupItems() {
        return groupItems;
      },
      get itemDegree() {
        return itemDegree;
      },
      get gorupDegree() {
        return gorupDegree;
      },
      get itemGraph() {
        return itemGraph;
      },
      get groupGraph() {
        return groupGraph;
      },
      get items() {
        return items;
      },
      get topoSort() {
        return topoSort;
      },
      get groupOrder() {
        return groupOrder;
      },
      get ans() {
        return ans;
      }
    }));
    items = groupItems[gi];
    recordStep(52, () => ({
      get gi() {
        return gi;
      },
      get n() {
        return n;
      },
      get m() {
        return m;
      },
      get group() {
        return group;
      },
      get beforeItems() {
        return beforeItems;
      },
      get idx() {
        return idx;
      },
      get groupItems() {
        return groupItems;
      },
      get itemDegree() {
        return itemDegree;
      },
      get gorupDegree() {
        return gorupDegree;
      },
      get itemGraph() {
        return itemGraph;
      },
      get groupGraph() {
        return groupGraph;
      },
      get items() {
        return items;
      },
      get topoSort() {
        return topoSort;
      },
      get groupOrder() {
        return groupOrder;
      },
      get ans() {
        return ans;
      }
    }));
    const itemOrder = topoSort(itemGraph, itemDegree, items);
    recordStep(53, () => ({
      get itemOrder() {
        return itemOrder;
      },
      get gi() {
        return gi;
      },
      get n() {
        return n;
      },
      get m() {
        return m;
      },
      get group() {
        return group;
      },
      get beforeItems() {
        return beforeItems;
      },
      get idx() {
        return idx;
      },
      get groupItems() {
        return groupItems;
      },
      get itemDegree() {
        return itemDegree;
      },
      get gorupDegree() {
        return gorupDegree;
      },
      get itemGraph() {
        return itemGraph;
      },
      get groupGraph() {
        return groupGraph;
      },
      get items() {
        return items;
      },
      get topoSort() {
        return topoSort;
      },
      get groupOrder() {
        return groupOrder;
      },
      get ans() {
        return ans;
      }
    }));
    if (itemOrder.length !== items.length) {
      recordStep(54, () => ({
        get itemOrder() {
          return itemOrder;
        },
        get gi() {
          return gi;
        },
        get n() {
          return n;
        },
        get m() {
          return m;
        },
        get group() {
          return group;
        },
        get beforeItems() {
          return beforeItems;
        },
        get idx() {
          return idx;
        },
        get groupItems() {
          return groupItems;
        },
        get itemDegree() {
          return itemDegree;
        },
        get gorupDegree() {
          return gorupDegree;
        },
        get itemGraph() {
          return itemGraph;
        },
        get groupGraph() {
          return groupGraph;
        },
        get items() {
          return items;
        },
        get topoSort() {
          return topoSort;
        },
        get groupOrder() {
          return groupOrder;
        },
        get ans() {
          return ans;
        }
      }));
      return [];
    }
    recordStep(56, () => ({
      get itemOrder() {
        return itemOrder;
      },
      get gi() {
        return gi;
      },
      get n() {
        return n;
      },
      get m() {
        return m;
      },
      get group() {
        return group;
      },
      get beforeItems() {
        return beforeItems;
      },
      get idx() {
        return idx;
      },
      get groupItems() {
        return groupItems;
      },
      get itemDegree() {
        return itemDegree;
      },
      get gorupDegree() {
        return gorupDegree;
      },
      get itemGraph() {
        return itemGraph;
      },
      get groupGraph() {
        return groupGraph;
      },
      get items() {
        return items;
      },
      get topoSort() {
        return topoSort;
      },
      get groupOrder() {
        return groupOrder;
      },
      get ans() {
        return ans;
      }
    }));
    ans.push(...itemOrder);
  }
  recordStep(58, () => ({
    get n() {
      return n;
    },
    get m() {
      return m;
    },
    get group() {
      return group;
    },
    get beforeItems() {
      return beforeItems;
    },
    get idx() {
      return idx;
    },
    get groupItems() {
      return groupItems;
    },
    get itemDegree() {
      return itemDegree;
    },
    get gorupDegree() {
      return gorupDegree;
    },
    get itemGraph() {
      return itemGraph;
    },
    get groupGraph() {
      return groupGraph;
    },
    get items() {
      return items;
    },
    get topoSort() {
      return topoSort;
    },
    get groupOrder() {
      return groupOrder;
    },
    get ans() {
      return ans;
    }
  }));
  return ans;
}
return sortItems;
},
  2115(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function findAllRecipes(recipes, ingredients, supplies) {
  recordStep(2, () => ({
    get recipes() {
      return recipes;
    },
    get ingredients() {
      return ingredients;
    },
    get supplies() {
      return supplies;
    }
  }));
  const waiting = new Map(),
    needed = ingredients.map(row => row.length);
  recordStep(4, () => ({
    get recipes() {
      return recipes;
    },
    get ingredients() {
      return ingredients;
    },
    get supplies() {
      return supplies;
    },
    get waiting() {
      return waiting;
    },
    get needed() {
      return needed;
    }
  }));
  const queue = supplies.slice(),
    result = [];
  recordStep(6, () => ({
    get recipes() {
      return recipes;
    },
    get ingredients() {
      return ingredients;
    },
    get supplies() {
      return supplies;
    },
    get waiting() {
      return waiting;
    },
    get needed() {
      return needed;
    },
    get queue() {
      return queue;
    },
    get result() {
      return result;
    }
  }));
  for (let i = 0; i < recipes.length; i++) {
    recordStep(7, () => ({
      get i() {
        return i;
      },
      get recipes() {
        return recipes;
      },
      get ingredients() {
        return ingredients;
      },
      get supplies() {
        return supplies;
      },
      get waiting() {
        return waiting;
      },
      get needed() {
        return needed;
      },
      get queue() {
        return queue;
      },
      get result() {
        return result;
      }
    }));
    for (const part of ingredients[i]) {
      recordStep(8, () => ({
        get part() {
          return part;
        },
        get i() {
          return i;
        },
        get recipes() {
          return recipes;
        },
        get ingredients() {
          return ingredients;
        },
        get supplies() {
          return supplies;
        },
        get waiting() {
          return waiting;
        },
        get needed() {
          return needed;
        },
        get queue() {
          return queue;
        },
        get result() {
          return result;
        }
      }));
      if (!waiting.has(part)) {
        recordStep(8, () => ({
          get part() {
            return part;
          },
          get i() {
            return i;
          },
          get recipes() {
            return recipes;
          },
          get ingredients() {
            return ingredients;
          },
          get supplies() {
            return supplies;
          },
          get waiting() {
            return waiting;
          },
          get needed() {
            return needed;
          },
          get queue() {
            return queue;
          },
          get result() {
            return result;
          }
        }));
        waiting.set(part, []);
      }
      recordStep(9, () => ({
        get part() {
          return part;
        },
        get i() {
          return i;
        },
        get recipes() {
          return recipes;
        },
        get ingredients() {
          return ingredients;
        },
        get supplies() {
          return supplies;
        },
        get waiting() {
          return waiting;
        },
        get needed() {
          return needed;
        },
        get queue() {
          return queue;
        },
        get result() {
          return result;
        }
      }));
      waiting.get(part).push(i);
    }
  }
  recordStep(12, () => ({
    get recipes() {
      return recipes;
    },
    get ingredients() {
      return ingredients;
    },
    get supplies() {
      return supplies;
    },
    get waiting() {
      return waiting;
    },
    get needed() {
      return needed;
    },
    get queue() {
      return queue;
    },
    get result() {
      return result;
    }
  }));
  for (let i = 0; i < queue.length; i++) {
    recordStep(13, () => ({
      get i() {
        return i;
      },
      get recipes() {
        return recipes;
      },
      get ingredients() {
        return ingredients;
      },
      get supplies() {
        return supplies;
      },
      get waiting() {
        return waiting;
      },
      get needed() {
        return needed;
      },
      get queue() {
        return queue;
      },
      get result() {
        return result;
      }
    }));
    for (const recipe of waiting.get(queue[i]) || []) {
      recordStep(14, () => ({
        get recipe() {
          return recipe;
        },
        get i() {
          return i;
        },
        get recipes() {
          return recipes;
        },
        get ingredients() {
          return ingredients;
        },
        get supplies() {
          return supplies;
        },
        get waiting() {
          return waiting;
        },
        get needed() {
          return needed;
        },
        get queue() {
          return queue;
        },
        get result() {
          return result;
        }
      }));
      if (--needed[recipe] === 0) {
        recordStep(15, () => ({
          get recipe() {
            return recipe;
          },
          get i() {
            return i;
          },
          get recipes() {
            return recipes;
          },
          get ingredients() {
            return ingredients;
          },
          get supplies() {
            return supplies;
          },
          get waiting() {
            return waiting;
          },
          get needed() {
            return needed;
          },
          get queue() {
            return queue;
          },
          get result() {
            return result;
          }
        }));
        queue.push(recipes[recipe]);
        recordStep(16, () => ({
          get recipe() {
            return recipe;
          },
          get i() {
            return i;
          },
          get recipes() {
            return recipes;
          },
          get ingredients() {
            return ingredients;
          },
          get supplies() {
            return supplies;
          },
          get waiting() {
            return waiting;
          },
          get needed() {
            return needed;
          },
          get queue() {
            return queue;
          },
          get result() {
            return result;
          }
        }));
        result.push(recipes[recipe]);
      }
    }
  }
  recordStep(20, () => ({
    get recipes() {
      return recipes;
    },
    get ingredients() {
      return ingredients;
    },
    get supplies() {
      return supplies;
    },
    get waiting() {
      return waiting;
    },
    get needed() {
      return needed;
    },
    get queue() {
      return queue;
    },
    get result() {
      return result;
    }
  }));
  return result;
}
return findAllRecipes;
},
  547(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function findCircleNum(isConnected) {
  recordStep(2, () => ({
    get isConnected() {
      return isConnected;
    }
  }));
  const n = isConnected.length,
    parent = Array.from({
      length: n
    }, (_, i) => i);
  recordStep(4, () => ({
    get isConnected() {
      return isConnected;
    },
    get n() {
      return n;
    },
    get parent() {
      return parent;
    }
  }));
  const size = Array(n).fill(1);
  function root(i) {
    recordStep(6, () => ({
      get i() {
        return i;
      },
      get isConnected() {
        return isConnected;
      },
      get n() {
        return n;
      },
      get parent() {
        return parent;
      },
      get size() {
        return size;
      }
    }));
    while (parent[i] !== i) {
      recordStep(7, () => ({
        get i() {
          return i;
        },
        get isConnected() {
          return isConnected;
        },
        get n() {
          return n;
        },
        get parent() {
          return parent;
        },
        get size() {
          return size;
        }
      }));
      parent[i] = parent[parent[i]];
      recordStep(8, () => ({
        get i() {
          return i;
        },
        get isConnected() {
          return isConnected;
        },
        get n() {
          return n;
        },
        get parent() {
          return parent;
        },
        get size() {
          return size;
        }
      }));
      i = parent[i];
    }
    recordStep(10, () => ({
      get i() {
        return i;
      },
      get isConnected() {
        return isConnected;
      },
      get n() {
        return n;
      },
      get parent() {
        return parent;
      },
      get size() {
        return size;
      }
    }));
    return i;
  }
  recordStep(12, () => ({
    get isConnected() {
      return isConnected;
    },
    get n() {
      return n;
    },
    get parent() {
      return parent;
    },
    get size() {
      return size;
    }
  }));
  let provinces = n;
  recordStep(13, () => ({
    get isConnected() {
      return isConnected;
    },
    get n() {
      return n;
    },
    get parent() {
      return parent;
    },
    get size() {
      return size;
    },
    get provinces() {
      return provinces;
    }
  }));
  for (let i = 0; i < n; i++) {
    recordStep(14, () => ({
      get i() {
        return i;
      },
      get isConnected() {
        return isConnected;
      },
      get n() {
        return n;
      },
      get parent() {
        return parent;
      },
      get size() {
        return size;
      },
      get provinces() {
        return provinces;
      }
    }));
    for (let j = i + 1; j < n; j++) {
      recordStep(15, () => ({
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get isConnected() {
          return isConnected;
        },
        get n() {
          return n;
        },
        get parent() {
          return parent;
        },
        get size() {
          return size;
        },
        get provinces() {
          return provinces;
        }
      }));
      if (!isConnected[i][j]) {
        recordStep(15, () => ({
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get isConnected() {
            return isConnected;
          },
          get n() {
            return n;
          },
          get parent() {
            return parent;
          },
          get size() {
            return size;
          },
          get provinces() {
            return provinces;
          }
        }));
        continue;
      }
      recordStep(16, () => ({
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get isConnected() {
          return isConnected;
        },
        get n() {
          return n;
        },
        get parent() {
          return parent;
        },
        get size() {
          return size;
        },
        get provinces() {
          return provinces;
        }
      }));
      let a = root(i),
        b = root(j);
      recordStep(18, () => ({
        get a() {
          return a;
        },
        get b() {
          return b;
        },
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get isConnected() {
          return isConnected;
        },
        get n() {
          return n;
        },
        get parent() {
          return parent;
        },
        get size() {
          return size;
        },
        get provinces() {
          return provinces;
        }
      }));
      if (a !== b) {
        recordStep(19, () => ({
          get a() {
            return a;
          },
          get b() {
            return b;
          },
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get isConnected() {
            return isConnected;
          },
          get n() {
            return n;
          },
          get parent() {
            return parent;
          },
          get size() {
            return size;
          },
          get provinces() {
            return provinces;
          }
        }));
        if (size[a] < size[b]) {
          recordStep(19, () => ({
            get a() {
              return a;
            },
            get b() {
              return b;
            },
            get j() {
              return j;
            },
            get i() {
              return i;
            },
            get isConnected() {
              return isConnected;
            },
            get n() {
              return n;
            },
            get parent() {
              return parent;
            },
            get size() {
              return size;
            },
            get provinces() {
              return provinces;
            }
          }));
          [a, b] = [b, a];
        }
        recordStep(20, () => ({
          get a() {
            return a;
          },
          get b() {
            return b;
          },
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get isConnected() {
            return isConnected;
          },
          get n() {
            return n;
          },
          get parent() {
            return parent;
          },
          get size() {
            return size;
          },
          get provinces() {
            return provinces;
          }
        }));
        parent[b] = a;
        recordStep(21, () => ({
          get a() {
            return a;
          },
          get b() {
            return b;
          },
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get isConnected() {
            return isConnected;
          },
          get n() {
            return n;
          },
          get parent() {
            return parent;
          },
          get size() {
            return size;
          },
          get provinces() {
            return provinces;
          }
        }));
        size[a] += size[b];
        recordStep(22, () => ({
          get a() {
            return a;
          },
          get b() {
            return b;
          },
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get isConnected() {
            return isConnected;
          },
          get n() {
            return n;
          },
          get parent() {
            return parent;
          },
          get size() {
            return size;
          },
          get provinces() {
            return provinces;
          }
        }));
        provinces--;
      }
    }
  }
  recordStep(26, () => ({
    get isConnected() {
      return isConnected;
    },
    get n() {
      return n;
    },
    get parent() {
      return parent;
    },
    get size() {
      return size;
    },
    get provinces() {
      return provinces;
    }
  }));
  return provinces;
}
return findCircleNum;
},
  684(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function findRedundantConnection(edges) {
  recordStep(2, () => ({
    get edges() {
      return edges;
    }
  }));
  const n = edges.length;
  recordStep(3, () => ({
    get edges() {
      return edges;
    },
    get n() {
      return n;
    }
  }));
  const p = Array.from({
    length: n
  }, (_, i) => i);
  recordStep(4, () => ({
    get edges() {
      return edges;
    },
    get n() {
      return n;
    },
    get p() {
      return p;
    }
  }));
  const find = x => {
    recordStep(5, () => ({
      get x() {
        return x;
      },
      get edges() {
        return edges;
      },
      get n() {
        return n;
      },
      get p() {
        return p;
      },
      get find() {
        return find;
      }
    }));
    if (p[x] !== x) {
      recordStep(6, () => ({
        get x() {
          return x;
        },
        get edges() {
          return edges;
        },
        get n() {
          return n;
        },
        get p() {
          return p;
        },
        get find() {
          return find;
        }
      }));
      p[x] = find(p[x]);
    }
    recordStep(8, () => ({
      get x() {
        return x;
      },
      get edges() {
        return edges;
      },
      get n() {
        return n;
      },
      get p() {
        return p;
      },
      get find() {
        return find;
      }
    }));
    return p[x];
  };
  recordStep(10, () => ({
    get edges() {
      return edges;
    },
    get n() {
      return n;
    },
    get p() {
      return p;
    },
    get find() {
      return find;
    }
  }));
  for (let i = 0;; ++i) {
    recordStep(11, () => ({
      get i() {
        return i;
      },
      get edges() {
        return edges;
      },
      get n() {
        return n;
      },
      get p() {
        return p;
      },
      get find() {
        return find;
      }
    }));
    const pa = find(edges[i][0] - 1);
    recordStep(12, () => ({
      get pa() {
        return pa;
      },
      get i() {
        return i;
      },
      get edges() {
        return edges;
      },
      get n() {
        return n;
      },
      get p() {
        return p;
      },
      get find() {
        return find;
      }
    }));
    const pb = find(edges[i][1] - 1);
    recordStep(13, () => ({
      get pa() {
        return pa;
      },
      get pb() {
        return pb;
      },
      get i() {
        return i;
      },
      get edges() {
        return edges;
      },
      get n() {
        return n;
      },
      get p() {
        return p;
      },
      get find() {
        return find;
      }
    }));
    if (pa === pb) {
      recordStep(14, () => ({
        get pa() {
          return pa;
        },
        get pb() {
          return pb;
        },
        get i() {
          return i;
        },
        get edges() {
          return edges;
        },
        get n() {
          return n;
        },
        get p() {
          return p;
        },
        get find() {
          return find;
        }
      }));
      return edges[i];
    }
    recordStep(16, () => ({
      get pa() {
        return pa;
      },
      get pb() {
        return pb;
      },
      get i() {
        return i;
      },
      get edges() {
        return edges;
      },
      get n() {
        return n;
      },
      get p() {
        return p;
      },
      get find() {
        return find;
      }
    }));
    p[pa] = pb;
  }
}
return findRedundantConnection;
},
  1319(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function makeConnected(n, connections) {
  recordStep(2, () => ({
    get n() {
      return n;
    },
    get connections() {
      return connections;
    }
  }));
  const p = Array.from({
    length: n
  }, (_, i) => i);
  recordStep(3, () => ({
    get n() {
      return n;
    },
    get connections() {
      return connections;
    },
    get p() {
      return p;
    }
  }));
  const find = x => {
    recordStep(4, () => ({
      get x() {
        return x;
      },
      get n() {
        return n;
      },
      get connections() {
        return connections;
      },
      get p() {
        return p;
      },
      get find() {
        return find;
      }
    }));
    if (p[x] !== x) {
      recordStep(5, () => ({
        get x() {
          return x;
        },
        get n() {
          return n;
        },
        get connections() {
          return connections;
        },
        get p() {
          return p;
        },
        get find() {
          return find;
        }
      }));
      p[x] = find(p[x]);
    }
    recordStep(7, () => ({
      get x() {
        return x;
      },
      get n() {
        return n;
      },
      get connections() {
        return connections;
      },
      get p() {
        return p;
      },
      get find() {
        return find;
      }
    }));
    return p[x];
  };
  recordStep(9, () => ({
    get n() {
      return n;
    },
    get connections() {
      return connections;
    },
    get p() {
      return p;
    },
    get find() {
      return find;
    }
  }));
  let cnt = 0;
  recordStep(10, () => ({
    get n() {
      return n;
    },
    get connections() {
      return connections;
    },
    get p() {
      return p;
    },
    get find() {
      return find;
    },
    get cnt() {
      return cnt;
    }
  }));
  for (const [a, b] of connections) {
    recordStep(11, () => ({
      get a() {
        return a;
      },
      get b() {
        return b;
      },
      get n() {
        return n;
      },
      get connections() {
        return connections;
      },
      get p() {
        return p;
      },
      get find() {
        return find;
      },
      get cnt() {
        return cnt;
      }
    }));
    const [pa, pb] = [find(a), find(b)];
    recordStep(12, () => ({
      get pa() {
        return pa;
      },
      get pb() {
        return pb;
      },
      get a() {
        return a;
      },
      get b() {
        return b;
      },
      get n() {
        return n;
      },
      get connections() {
        return connections;
      },
      get p() {
        return p;
      },
      get find() {
        return find;
      },
      get cnt() {
        return cnt;
      }
    }));
    if (pa === pb) {
      recordStep(13, () => ({
        get pa() {
          return pa;
        },
        get pb() {
          return pb;
        },
        get a() {
          return a;
        },
        get b() {
          return b;
        },
        get n() {
          return n;
        },
        get connections() {
          return connections;
        },
        get p() {
          return p;
        },
        get find() {
          return find;
        },
        get cnt() {
          return cnt;
        }
      }));
      ++cnt;
    } else {
      recordStep(15, () => ({
        get pa() {
          return pa;
        },
        get pb() {
          return pb;
        },
        get a() {
          return a;
        },
        get b() {
          return b;
        },
        get n() {
          return n;
        },
        get connections() {
          return connections;
        },
        get p() {
          return p;
        },
        get find() {
          return find;
        },
        get cnt() {
          return cnt;
        }
      }));
      p[pa] = pb;
      recordStep(16, () => ({
        get pa() {
          return pa;
        },
        get pb() {
          return pb;
        },
        get a() {
          return a;
        },
        get b() {
          return b;
        },
        get n() {
          return n;
        },
        get connections() {
          return connections;
        },
        get p() {
          return p;
        },
        get find() {
          return find;
        },
        get cnt() {
          return cnt;
        }
      }));
      --n;
    }
  }
  recordStep(19, () => ({
    get n() {
      return n;
    },
    get connections() {
      return connections;
    },
    get p() {
      return p;
    },
    get find() {
      return find;
    },
    get cnt() {
      return cnt;
    }
  }));
  return cnt >= n - 1 ? n - 1 : -1;
}
return makeConnected;
},
  1579(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function maxNumEdgesToRemove(n, edges) {
  function forest() {
    recordStep(3, () => ({
      get n() {
        return n;
      },
      get edges() {
        return edges;
      }
    }));
    const parent = Array.from({
      length: n + 1
    }, (_, i) => i);
    function find(x) {
      recordStep(5, () => ({
        get x() {
          return x;
        },
        get parent() {
          return parent;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        }
      }));
      while (x !== parent[x]) {
        recordStep(6, () => ({
          get x() {
            return x;
          },
          get parent() {
            return parent;
          },
          get n() {
            return n;
          },
          get edges() {
            return edges;
          }
        }));
        parent[x] = parent[parent[x]];
        recordStep(7, () => ({
          get x() {
            return x;
          },
          get parent() {
            return parent;
          },
          get n() {
            return n;
          },
          get edges() {
            return edges;
          }
        }));
        x = parent[x];
      }
      recordStep(9, () => ({
        get x() {
          return x;
        },
        get parent() {
          return parent;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        }
      }));
      return x;
    }
    recordStep(11, () => ({
      get parent() {
        return parent;
      },
      get n() {
        return n;
      },
      get edges() {
        return edges;
      }
    }));
    return (a, b) => {
      recordStep(12, () => ({
        get a() {
          return a;
        },
        get b() {
          return b;
        },
        get parent() {
          return parent;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        }
      }));
      a = find(a);
      recordStep(13, () => ({
        get a() {
          return a;
        },
        get b() {
          return b;
        },
        get parent() {
          return parent;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        }
      }));
      b = find(b);
      recordStep(14, () => ({
        get a() {
          return a;
        },
        get b() {
          return b;
        },
        get parent() {
          return parent;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        }
      }));
      if (a === b) {
        recordStep(14, () => ({
          get a() {
            return a;
          },
          get b() {
            return b;
          },
          get parent() {
            return parent;
          },
          get n() {
            return n;
          },
          get edges() {
            return edges;
          }
        }));
        return false;
      }
      recordStep(15, () => ({
        get a() {
          return a;
        },
        get b() {
          return b;
        },
        get parent() {
          return parent;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        }
      }));
      parent[a] = b;
      recordStep(16, () => ({
        get a() {
          return a;
        },
        get b() {
          return b;
        },
        get parent() {
          return parent;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        }
      }));
      return true;
    };
  }
  recordStep(19, () => ({
    get n() {
      return n;
    },
    get edges() {
      return edges;
    }
  }));
  const alice = forest(),
    bob = forest();
  recordStep(21, () => ({
    get n() {
      return n;
    },
    get edges() {
      return edges;
    },
    get alice() {
      return alice;
    },
    get bob() {
      return bob;
    }
  }));
  let a = 1,
    b = 1,
    used = 0;
  recordStep(24, () => ({
    get n() {
      return n;
    },
    get edges() {
      return edges;
    },
    get alice() {
      return alice;
    },
    get bob() {
      return bob;
    },
    get a() {
      return a;
    },
    get b() {
      return b;
    },
    get used() {
      return used;
    }
  }));
  for (const [type, u, v] of edges) {
    recordStep(25, () => ({
      get type() {
        return type;
      },
      get u() {
        return u;
      },
      get v() {
        return v;
      },
      get n() {
        return n;
      },
      get edges() {
        return edges;
      },
      get alice() {
        return alice;
      },
      get bob() {
        return bob;
      },
      get a() {
        return a;
      },
      get b() {
        return b;
      },
      get used() {
        return used;
      }
    }));
    if (type === 3 && alice(u, v)) {
      recordStep(26, () => ({
        get type() {
          return type;
        },
        get u() {
          return u;
        },
        get v() {
          return v;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        },
        get alice() {
          return alice;
        },
        get bob() {
          return bob;
        },
        get a() {
          return a;
        },
        get b() {
          return b;
        },
        get used() {
          return used;
        }
      }));
      bob(u, v);
      recordStep(27, () => ({
        get type() {
          return type;
        },
        get u() {
          return u;
        },
        get v() {
          return v;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        },
        get alice() {
          return alice;
        },
        get bob() {
          return bob;
        },
        get a() {
          return a;
        },
        get b() {
          return b;
        },
        get used() {
          return used;
        }
      }));
      a++;
      recordStep(28, () => ({
        get type() {
          return type;
        },
        get u() {
          return u;
        },
        get v() {
          return v;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        },
        get alice() {
          return alice;
        },
        get bob() {
          return bob;
        },
        get a() {
          return a;
        },
        get b() {
          return b;
        },
        get used() {
          return used;
        }
      }));
      b++;
      recordStep(29, () => ({
        get type() {
          return type;
        },
        get u() {
          return u;
        },
        get v() {
          return v;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        },
        get alice() {
          return alice;
        },
        get bob() {
          return bob;
        },
        get a() {
          return a;
        },
        get b() {
          return b;
        },
        get used() {
          return used;
        }
      }));
      used++;
    }
  }
  recordStep(32, () => ({
    get n() {
      return n;
    },
    get edges() {
      return edges;
    },
    get alice() {
      return alice;
    },
    get bob() {
      return bob;
    },
    get a() {
      return a;
    },
    get b() {
      return b;
    },
    get used() {
      return used;
    }
  }));
  for (const [type, u, v] of edges) {
    recordStep(33, () => ({
      get type() {
        return type;
      },
      get u() {
        return u;
      },
      get v() {
        return v;
      },
      get n() {
        return n;
      },
      get edges() {
        return edges;
      },
      get alice() {
        return alice;
      },
      get bob() {
        return bob;
      },
      get a() {
        return a;
      },
      get b() {
        return b;
      },
      get used() {
        return used;
      }
    }));
    if (type === 1 && alice(u, v)) {
      recordStep(34, () => ({
        get type() {
          return type;
        },
        get u() {
          return u;
        },
        get v() {
          return v;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        },
        get alice() {
          return alice;
        },
        get bob() {
          return bob;
        },
        get a() {
          return a;
        },
        get b() {
          return b;
        },
        get used() {
          return used;
        }
      }));
      a++;
      recordStep(35, () => ({
        get type() {
          return type;
        },
        get u() {
          return u;
        },
        get v() {
          return v;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        },
        get alice() {
          return alice;
        },
        get bob() {
          return bob;
        },
        get a() {
          return a;
        },
        get b() {
          return b;
        },
        get used() {
          return used;
        }
      }));
      used++;
    }
    recordStep(37, () => ({
      get type() {
        return type;
      },
      get u() {
        return u;
      },
      get v() {
        return v;
      },
      get n() {
        return n;
      },
      get edges() {
        return edges;
      },
      get alice() {
        return alice;
      },
      get bob() {
        return bob;
      },
      get a() {
        return a;
      },
      get b() {
        return b;
      },
      get used() {
        return used;
      }
    }));
    if (type === 2 && bob(u, v)) {
      recordStep(38, () => ({
        get type() {
          return type;
        },
        get u() {
          return u;
        },
        get v() {
          return v;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        },
        get alice() {
          return alice;
        },
        get bob() {
          return bob;
        },
        get a() {
          return a;
        },
        get b() {
          return b;
        },
        get used() {
          return used;
        }
      }));
      b++;
      recordStep(39, () => ({
        get type() {
          return type;
        },
        get u() {
          return u;
        },
        get v() {
          return v;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        },
        get alice() {
          return alice;
        },
        get bob() {
          return bob;
        },
        get a() {
          return a;
        },
        get b() {
          return b;
        },
        get used() {
          return used;
        }
      }));
      used++;
    }
  }
  recordStep(42, () => ({
    get n() {
      return n;
    },
    get edges() {
      return edges;
    },
    get alice() {
      return alice;
    },
    get bob() {
      return bob;
    },
    get a() {
      return a;
    },
    get b() {
      return b;
    },
    get used() {
      return used;
    }
  }));
  return a === n && b === n ? edges.length - used : -1;
}
return maxNumEdgesToRemove;
},
  990(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
class UnionFind {
  parent;
  constructor() {
    recordStep(4, () => ({
      instance: this
    }));
    this.parent = Array.from({
      length: 26
    }).map((_, i) => i);
  }
  find(index) {
    recordStep(7, () => ({
      get index() {
        return index;
      },
      instance: this
    }));
    if (this.parent[index] === index) {
      recordStep(8, () => ({
        get index() {
          return index;
        },
        instance: this
      }));
      return index;
    }
    recordStep(10, () => ({
      get index() {
        return index;
      },
      instance: this
    }));
    this.parent[index] = this.find(this.parent[index]);
    recordStep(11, () => ({
      get index() {
        return index;
      },
      instance: this
    }));
    return this.parent[index];
  }
  union(index1, index2) {
    recordStep(14, () => ({
      get index1() {
        return index1;
      },
      get index2() {
        return index2;
      },
      instance: this
    }));
    this.parent[this.find(index1)] = this.find(index2);
  }
}
function equationsPossible(equations) {
  recordStep(18, () => ({
    get equations() {
      return equations;
    }
  }));
  const uf = new UnionFind();
  recordStep(19, () => ({
    get equations() {
      return equations;
    },
    get uf() {
      return uf;
    }
  }));
  for (const [a, s, _, b] of equations) {
    recordStep(20, () => ({
      get a() {
        return a;
      },
      get s() {
        return s;
      },
      get _() {
        return _;
      },
      get b() {
        return b;
      },
      get equations() {
        return equations;
      },
      get uf() {
        return uf;
      }
    }));
    if (s === '=') {
      recordStep(21, () => ({
        get a() {
          return a;
        },
        get s() {
          return s;
        },
        get _() {
          return _;
        },
        get b() {
          return b;
        },
        get equations() {
          return equations;
        },
        get uf() {
          return uf;
        }
      }));
      const index1 = a.charCodeAt(0) - 'a'.charCodeAt(0);
      recordStep(22, () => ({
        get index1() {
          return index1;
        },
        get a() {
          return a;
        },
        get s() {
          return s;
        },
        get _() {
          return _;
        },
        get b() {
          return b;
        },
        get equations() {
          return equations;
        },
        get uf() {
          return uf;
        }
      }));
      const index2 = b.charCodeAt(0) - 'a'.charCodeAt(0);
      recordStep(23, () => ({
        get index1() {
          return index1;
        },
        get index2() {
          return index2;
        },
        get a() {
          return a;
        },
        get s() {
          return s;
        },
        get _() {
          return _;
        },
        get b() {
          return b;
        },
        get equations() {
          return equations;
        },
        get uf() {
          return uf;
        }
      }));
      uf.union(index1, index2);
    }
  }
  recordStep(26, () => ({
    get equations() {
      return equations;
    },
    get uf() {
      return uf;
    }
  }));
  for (const [a, s, _, b] of equations) {
    recordStep(27, () => ({
      get a() {
        return a;
      },
      get s() {
        return s;
      },
      get _() {
        return _;
      },
      get b() {
        return b;
      },
      get equations() {
        return equations;
      },
      get uf() {
        return uf;
      }
    }));
    if (s === '!') {
      recordStep(28, () => ({
        get a() {
          return a;
        },
        get s() {
          return s;
        },
        get _() {
          return _;
        },
        get b() {
          return b;
        },
        get equations() {
          return equations;
        },
        get uf() {
          return uf;
        }
      }));
      const index1 = a.charCodeAt(0) - 'a'.charCodeAt(0);
      recordStep(29, () => ({
        get index1() {
          return index1;
        },
        get a() {
          return a;
        },
        get s() {
          return s;
        },
        get _() {
          return _;
        },
        get b() {
          return b;
        },
        get equations() {
          return equations;
        },
        get uf() {
          return uf;
        }
      }));
      const index2 = b.charCodeAt(0) - 'a'.charCodeAt(0);
      recordStep(30, () => ({
        get index1() {
          return index1;
        },
        get index2() {
          return index2;
        },
        get a() {
          return a;
        },
        get s() {
          return s;
        },
        get _() {
          return _;
        },
        get b() {
          return b;
        },
        get equations() {
          return equations;
        },
        get uf() {
          return uf;
        }
      }));
      if (uf.find(index1) === uf.find(index2)) {
        recordStep(31, () => ({
          get index1() {
            return index1;
          },
          get index2() {
            return index2;
          },
          get a() {
            return a;
          },
          get s() {
            return s;
          },
          get _() {
            return _;
          },
          get b() {
            return b;
          },
          get equations() {
            return equations;
          },
          get uf() {
            return uf;
          }
        }));
        return false;
      }
    }
  }
  recordStep(35, () => ({
    get equations() {
      return equations;
    },
    get uf() {
      return uf;
    }
  }));
  return true;
}
return equationsPossible;
},
  1202(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function smallestStringWithSwaps(s, pairs) {
  recordStep(2, () => ({
    get s() {
      return s;
    },
    get pairs() {
      return pairs;
    }
  }));
  const n = s.length;
  recordStep(3, () => ({
    get s() {
      return s;
    },
    get pairs() {
      return pairs;
    },
    get n() {
      return n;
    }
  }));
  const p = new Array(n).fill(0).map((_, i) => i);
  recordStep(4, () => ({
    get s() {
      return s;
    },
    get pairs() {
      return pairs;
    },
    get n() {
      return n;
    },
    get p() {
      return p;
    }
  }));
  const find = x => {
    recordStep(5, () => ({
      get x() {
        return x;
      },
      get s() {
        return s;
      },
      get pairs() {
        return pairs;
      },
      get n() {
        return n;
      },
      get p() {
        return p;
      },
      get find() {
        return find;
      }
    }));
    if (p[x] !== x) {
      recordStep(6, () => ({
        get x() {
          return x;
        },
        get s() {
          return s;
        },
        get pairs() {
          return pairs;
        },
        get n() {
          return n;
        },
        get p() {
          return p;
        },
        get find() {
          return find;
        }
      }));
      p[x] = find(p[x]);
    }
    recordStep(8, () => ({
      get x() {
        return x;
      },
      get s() {
        return s;
      },
      get pairs() {
        return pairs;
      },
      get n() {
        return n;
      },
      get p() {
        return p;
      },
      get find() {
        return find;
      }
    }));
    return p[x];
  };
  recordStep(10, () => ({
    get s() {
      return s;
    },
    get pairs() {
      return pairs;
    },
    get n() {
      return n;
    },
    get p() {
      return p;
    },
    get find() {
      return find;
    }
  }));
  const d = new Array(n).fill(0).map(() => []);
  recordStep(11, () => ({
    get s() {
      return s;
    },
    get pairs() {
      return pairs;
    },
    get n() {
      return n;
    },
    get p() {
      return p;
    },
    get find() {
      return find;
    },
    get d() {
      return d;
    }
  }));
  for (const [a, b] of pairs) {
    recordStep(12, () => ({
      get a() {
        return a;
      },
      get b() {
        return b;
      },
      get s() {
        return s;
      },
      get pairs() {
        return pairs;
      },
      get n() {
        return n;
      },
      get p() {
        return p;
      },
      get find() {
        return find;
      },
      get d() {
        return d;
      }
    }));
    p[find(a)] = find(b);
  }
  recordStep(14, () => ({
    get s() {
      return s;
    },
    get pairs() {
      return pairs;
    },
    get n() {
      return n;
    },
    get p() {
      return p;
    },
    get find() {
      return find;
    },
    get d() {
      return d;
    }
  }));
  for (let i = 0; i < n; ++i) {
    recordStep(15, () => ({
      get i() {
        return i;
      },
      get s() {
        return s;
      },
      get pairs() {
        return pairs;
      },
      get n() {
        return n;
      },
      get p() {
        return p;
      },
      get find() {
        return find;
      },
      get d() {
        return d;
      }
    }));
    d[find(i)].push(s[i]);
  }
  recordStep(17, () => ({
    get s() {
      return s;
    },
    get pairs() {
      return pairs;
    },
    get n() {
      return n;
    },
    get p() {
      return p;
    },
    get find() {
      return find;
    },
    get d() {
      return d;
    }
  }));
  for (const e of d) {
    recordStep(18, () => ({
      get e() {
        return e;
      },
      get s() {
        return s;
      },
      get pairs() {
        return pairs;
      },
      get n() {
        return n;
      },
      get p() {
        return p;
      },
      get find() {
        return find;
      },
      get d() {
        return d;
      }
    }));
    e.sort((a, b) => b.charCodeAt(0) - a.charCodeAt(0));
  }
  recordStep(20, () => ({
    get s() {
      return s;
    },
    get pairs() {
      return pairs;
    },
    get n() {
      return n;
    },
    get p() {
      return p;
    },
    get find() {
      return find;
    },
    get d() {
      return d;
    }
  }));
  const ans = [];
  recordStep(21, () => ({
    get s() {
      return s;
    },
    get pairs() {
      return pairs;
    },
    get n() {
      return n;
    },
    get p() {
      return p;
    },
    get find() {
      return find;
    },
    get d() {
      return d;
    },
    get ans() {
      return ans;
    }
  }));
  for (let i = 0; i < n; ++i) {
    recordStep(22, () => ({
      get i() {
        return i;
      },
      get s() {
        return s;
      },
      get pairs() {
        return pairs;
      },
      get n() {
        return n;
      },
      get p() {
        return p;
      },
      get find() {
        return find;
      },
      get d() {
        return d;
      },
      get ans() {
        return ans;
      }
    }));
    ans.push(d[find(i)].pop());
  }
  recordStep(24, () => ({
    get s() {
      return s;
    },
    get pairs() {
      return pairs;
    },
    get n() {
      return n;
    },
    get p() {
      return p;
    },
    get find() {
      return find;
    },
    get d() {
      return d;
    },
    get ans() {
      return ans;
    }
  }));
  return ans.join('');
}
return smallestStringWithSwaps;
},
  743(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function networkDelayTime(times, n, k) {
  recordStep(2, () => ({
    get times() {
      return times;
    },
    get n() {
      return n;
    },
    get k() {
      return k;
    }
  }));
  const graph = Array.from({
    length: n + 1
  }, () => []);
  recordStep(3, () => ({
    get times() {
      return times;
    },
    get n() {
      return n;
    },
    get k() {
      return k;
    },
    get graph() {
      return graph;
    }
  }));
  for (const [u, v, w] of times) {
    recordStep(3, () => ({
      get u() {
        return u;
      },
      get v() {
        return v;
      },
      get w() {
        return w;
      },
      get times() {
        return times;
      },
      get n() {
        return n;
      },
      get k() {
        return k;
      },
      get graph() {
        return graph;
      }
    }));
    graph[u].push([v, w]);
  }
  recordStep(4, () => ({
    get times() {
      return times;
    },
    get n() {
      return n;
    },
    get k() {
      return k;
    },
    get graph() {
      return graph;
    }
  }));
  const distance = Array(n + 1).fill(Infinity);
  recordStep(5, () => ({
    get times() {
      return times;
    },
    get n() {
      return n;
    },
    get k() {
      return k;
    },
    get graph() {
      return graph;
    },
    get distance() {
      return distance;
    }
  }));
  const queue = new PriorityQueue((a, b) => a[0] - b[0]);
  recordStep(6, () => ({
    get times() {
      return times;
    },
    get n() {
      return n;
    },
    get k() {
      return k;
    },
    get graph() {
      return graph;
    },
    get distance() {
      return distance;
    },
    get queue() {
      return queue;
    }
  }));
  distance[k] = 0;
  recordStep(7, () => ({
    get times() {
      return times;
    },
    get n() {
      return n;
    },
    get k() {
      return k;
    },
    get graph() {
      return graph;
    },
    get distance() {
      return distance;
    },
    get queue() {
      return queue;
    }
  }));
  queue.enqueue([0, k]);
  recordStep(8, () => ({
    get times() {
      return times;
    },
    get n() {
      return n;
    },
    get k() {
      return k;
    },
    get graph() {
      return graph;
    },
    get distance() {
      return distance;
    },
    get queue() {
      return queue;
    }
  }));
  while (!queue.isEmpty()) {
    recordStep(9, () => ({
      get times() {
        return times;
      },
      get n() {
        return n;
      },
      get k() {
        return k;
      },
      get graph() {
        return graph;
      },
      get distance() {
        return distance;
      },
      get queue() {
        return queue;
      }
    }));
    const [d, u] = queue.dequeue();
    recordStep(10, () => ({
      get d() {
        return d;
      },
      get u() {
        return u;
      },
      get times() {
        return times;
      },
      get n() {
        return n;
      },
      get k() {
        return k;
      },
      get graph() {
        return graph;
      },
      get distance() {
        return distance;
      },
      get queue() {
        return queue;
      }
    }));
    if (d !== distance[u]) {
      recordStep(10, () => ({
        get d() {
          return d;
        },
        get u() {
          return u;
        },
        get times() {
          return times;
        },
        get n() {
          return n;
        },
        get k() {
          return k;
        },
        get graph() {
          return graph;
        },
        get distance() {
          return distance;
        },
        get queue() {
          return queue;
        }
      }));
      continue;
    }
    recordStep(11, () => ({
      get d() {
        return d;
      },
      get u() {
        return u;
      },
      get times() {
        return times;
      },
      get n() {
        return n;
      },
      get k() {
        return k;
      },
      get graph() {
        return graph;
      },
      get distance() {
        return distance;
      },
      get queue() {
        return queue;
      }
    }));
    for (const [v, w] of graph[u]) {
      recordStep(12, () => ({
        get v() {
          return v;
        },
        get w() {
          return w;
        },
        get d() {
          return d;
        },
        get u() {
          return u;
        },
        get times() {
          return times;
        },
        get n() {
          return n;
        },
        get k() {
          return k;
        },
        get graph() {
          return graph;
        },
        get distance() {
          return distance;
        },
        get queue() {
          return queue;
        }
      }));
      if (d + w < distance[v]) {
        recordStep(13, () => ({
          get v() {
            return v;
          },
          get w() {
            return w;
          },
          get d() {
            return d;
          },
          get u() {
            return u;
          },
          get times() {
            return times;
          },
          get n() {
            return n;
          },
          get k() {
            return k;
          },
          get graph() {
            return graph;
          },
          get distance() {
            return distance;
          },
          get queue() {
            return queue;
          }
        }));
        distance[v] = d + w;
        recordStep(14, () => ({
          get v() {
            return v;
          },
          get w() {
            return w;
          },
          get d() {
            return d;
          },
          get u() {
            return u;
          },
          get times() {
            return times;
          },
          get n() {
            return n;
          },
          get k() {
            return k;
          },
          get graph() {
            return graph;
          },
          get distance() {
            return distance;
          },
          get queue() {
            return queue;
          }
        }));
        queue.enqueue([distance[v], v]);
      }
    }
  }
  recordStep(18, () => ({
    get times() {
      return times;
    },
    get n() {
      return n;
    },
    get k() {
      return k;
    },
    get graph() {
      return graph;
    },
    get distance() {
      return distance;
    },
    get queue() {
      return queue;
    }
  }));
  const latest = Math.max(...distance.slice(1));
  recordStep(19, () => ({
    get times() {
      return times;
    },
    get n() {
      return n;
    },
    get k() {
      return k;
    },
    get graph() {
      return graph;
    },
    get distance() {
      return distance;
    },
    get queue() {
      return queue;
    },
    get latest() {
      return latest;
    }
  }));
  return latest === Infinity ? -1 : latest;
}
return networkDelayTime;
},
  787(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function findCheapestPrice(n, flights, src, dst, k) {
  recordStep(2, () => ({
    get n() {
      return n;
    },
    get flights() {
      return flights;
    },
    get src() {
      return src;
    },
    get dst() {
      return dst;
    },
    get k() {
      return k;
    }
  }));
  let cost = Array(n).fill(Infinity);
  recordStep(3, () => ({
    get n() {
      return n;
    },
    get flights() {
      return flights;
    },
    get src() {
      return src;
    },
    get dst() {
      return dst;
    },
    get k() {
      return k;
    },
    get cost() {
      return cost;
    }
  }));
  cost[src] = 0;
  recordStep(4, () => ({
    get n() {
      return n;
    },
    get flights() {
      return flights;
    },
    get src() {
      return src;
    },
    get dst() {
      return dst;
    },
    get k() {
      return k;
    },
    get cost() {
      return cost;
    }
  }));
  for (let pass = 0; pass <= k; pass++) {
    recordStep(5, () => ({
      get pass() {
        return pass;
      },
      get n() {
        return n;
      },
      get flights() {
        return flights;
      },
      get src() {
        return src;
      },
      get dst() {
        return dst;
      },
      get k() {
        return k;
      },
      get cost() {
        return cost;
      }
    }));
    const next = cost.slice();
    recordStep(6, () => ({
      get next() {
        return next;
      },
      get pass() {
        return pass;
      },
      get n() {
        return n;
      },
      get flights() {
        return flights;
      },
      get src() {
        return src;
      },
      get dst() {
        return dst;
      },
      get k() {
        return k;
      },
      get cost() {
        return cost;
      }
    }));
    for (const [from, to, price] of flights) {
      recordStep(7, () => ({
        get from() {
          return from;
        },
        get to() {
          return to;
        },
        get price() {
          return price;
        },
        get next() {
          return next;
        },
        get pass() {
          return pass;
        },
        get n() {
          return n;
        },
        get flights() {
          return flights;
        },
        get src() {
          return src;
        },
        get dst() {
          return dst;
        },
        get k() {
          return k;
        },
        get cost() {
          return cost;
        }
      }));
      next[to] = Math.min(next[to], cost[from] + price);
    }
    recordStep(8, () => ({
      get next() {
        return next;
      },
      get pass() {
        return pass;
      },
      get n() {
        return n;
      },
      get flights() {
        return flights;
      },
      get src() {
        return src;
      },
      get dst() {
        return dst;
      },
      get k() {
        return k;
      },
      get cost() {
        return cost;
      }
    }));
    cost = next;
  }
  recordStep(10, () => ({
    get n() {
      return n;
    },
    get flights() {
      return flights;
    },
    get src() {
      return src;
    },
    get dst() {
      return dst;
    },
    get k() {
      return k;
    },
    get cost() {
      return cost;
    }
  }));
  return cost[dst] === Infinity ? -1 : cost[dst];
}
return findCheapestPrice;
},
  1514(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function maxProbability(n, edges, succProb, start_node, end_node) {
  recordStep(2, () => ({
    get n() {
      return n;
    },
    get edges() {
      return edges;
    },
    get succProb() {
      return succProb;
    },
    get start_node() {
      return start_node;
    },
    get end_node() {
      return end_node;
    }
  }));
  const pq = new PriorityQueue((a, b) => b[0] - a[0]);
  recordStep(3, () => ({
    get n() {
      return n;
    },
    get edges() {
      return edges;
    },
    get succProb() {
      return succProb;
    },
    get start_node() {
      return start_node;
    },
    get end_node() {
      return end_node;
    },
    get pq() {
      return pq;
    }
  }));
  const g = Array.from({
    length: n
  }, () => []);
  recordStep(4, () => ({
    get n() {
      return n;
    },
    get edges() {
      return edges;
    },
    get succProb() {
      return succProb;
    },
    get start_node() {
      return start_node;
    },
    get end_node() {
      return end_node;
    },
    get pq() {
      return pq;
    },
    get g() {
      return g;
    }
  }));
  for (let i = 0; i < edges.length; ++i) {
    recordStep(5, () => ({
      get i() {
        return i;
      },
      get n() {
        return n;
      },
      get edges() {
        return edges;
      },
      get succProb() {
        return succProb;
      },
      get start_node() {
        return start_node;
      },
      get end_node() {
        return end_node;
      },
      get pq() {
        return pq;
      },
      get g() {
        return g;
      }
    }));
    const [a, b] = edges[i];
    recordStep(6, () => ({
      get a() {
        return a;
      },
      get b() {
        return b;
      },
      get i() {
        return i;
      },
      get n() {
        return n;
      },
      get edges() {
        return edges;
      },
      get succProb() {
        return succProb;
      },
      get start_node() {
        return start_node;
      },
      get end_node() {
        return end_node;
      },
      get pq() {
        return pq;
      },
      get g() {
        return g;
      }
    }));
    g[a].push([b, succProb[i]]);
    recordStep(7, () => ({
      get a() {
        return a;
      },
      get b() {
        return b;
      },
      get i() {
        return i;
      },
      get n() {
        return n;
      },
      get edges() {
        return edges;
      },
      get succProb() {
        return succProb;
      },
      get start_node() {
        return start_node;
      },
      get end_node() {
        return end_node;
      },
      get pq() {
        return pq;
      },
      get g() {
        return g;
      }
    }));
    g[b].push([a, succProb[i]]);
  }
  recordStep(9, () => ({
    get n() {
      return n;
    },
    get edges() {
      return edges;
    },
    get succProb() {
      return succProb;
    },
    get start_node() {
      return start_node;
    },
    get end_node() {
      return end_node;
    },
    get pq() {
      return pq;
    },
    get g() {
      return g;
    }
  }));
  const dist = Array.from({
    length: n
  }, () => 0);
  recordStep(10, () => ({
    get n() {
      return n;
    },
    get edges() {
      return edges;
    },
    get succProb() {
      return succProb;
    },
    get start_node() {
      return start_node;
    },
    get end_node() {
      return end_node;
    },
    get pq() {
      return pq;
    },
    get g() {
      return g;
    },
    get dist() {
      return dist;
    }
  }));
  dist[start_node] = 1;
  recordStep(11, () => ({
    get n() {
      return n;
    },
    get edges() {
      return edges;
    },
    get succProb() {
      return succProb;
    },
    get start_node() {
      return start_node;
    },
    get end_node() {
      return end_node;
    },
    get pq() {
      return pq;
    },
    get g() {
      return g;
    },
    get dist() {
      return dist;
    }
  }));
  pq.enqueue([1, start_node]);
  recordStep(12, () => ({
    get n() {
      return n;
    },
    get edges() {
      return edges;
    },
    get succProb() {
      return succProb;
    },
    get start_node() {
      return start_node;
    },
    get end_node() {
      return end_node;
    },
    get pq() {
      return pq;
    },
    get g() {
      return g;
    },
    get dist() {
      return dist;
    }
  }));
  while (!pq.isEmpty()) {
    recordStep(13, () => ({
      get n() {
        return n;
      },
      get edges() {
        return edges;
      },
      get succProb() {
        return succProb;
      },
      get start_node() {
        return start_node;
      },
      get end_node() {
        return end_node;
      },
      get pq() {
        return pq;
      },
      get g() {
        return g;
      },
      get dist() {
        return dist;
      }
    }));
    const [w, a] = pq.dequeue();
    recordStep(14, () => ({
      get w() {
        return w;
      },
      get a() {
        return a;
      },
      get n() {
        return n;
      },
      get edges() {
        return edges;
      },
      get succProb() {
        return succProb;
      },
      get start_node() {
        return start_node;
      },
      get end_node() {
        return end_node;
      },
      get pq() {
        return pq;
      },
      get g() {
        return g;
      },
      get dist() {
        return dist;
      }
    }));
    if (dist[a] > w) {
      recordStep(15, () => ({
        get w() {
          return w;
        },
        get a() {
          return a;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        },
        get succProb() {
          return succProb;
        },
        get start_node() {
          return start_node;
        },
        get end_node() {
          return end_node;
        },
        get pq() {
          return pq;
        },
        get g() {
          return g;
        },
        get dist() {
          return dist;
        }
      }));
      continue;
    }
    recordStep(17, () => ({
      get w() {
        return w;
      },
      get a() {
        return a;
      },
      get n() {
        return n;
      },
      get edges() {
        return edges;
      },
      get succProb() {
        return succProb;
      },
      get start_node() {
        return start_node;
      },
      get end_node() {
        return end_node;
      },
      get pq() {
        return pq;
      },
      get g() {
        return g;
      },
      get dist() {
        return dist;
      }
    }));
    for (const [b, p] of g[a]) {
      recordStep(18, () => ({
        get b() {
          return b;
        },
        get p() {
          return p;
        },
        get w() {
          return w;
        },
        get a() {
          return a;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        },
        get succProb() {
          return succProb;
        },
        get start_node() {
          return start_node;
        },
        get end_node() {
          return end_node;
        },
        get pq() {
          return pq;
        },
        get g() {
          return g;
        },
        get dist() {
          return dist;
        }
      }));
      const nw = w * p;
      recordStep(19, () => ({
        get nw() {
          return nw;
        },
        get b() {
          return b;
        },
        get p() {
          return p;
        },
        get w() {
          return w;
        },
        get a() {
          return a;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        },
        get succProb() {
          return succProb;
        },
        get start_node() {
          return start_node;
        },
        get end_node() {
          return end_node;
        },
        get pq() {
          return pq;
        },
        get g() {
          return g;
        },
        get dist() {
          return dist;
        }
      }));
      if (nw > dist[b]) {
        recordStep(20, () => ({
          get nw() {
            return nw;
          },
          get b() {
            return b;
          },
          get p() {
            return p;
          },
          get w() {
            return w;
          },
          get a() {
            return a;
          },
          get n() {
            return n;
          },
          get edges() {
            return edges;
          },
          get succProb() {
            return succProb;
          },
          get start_node() {
            return start_node;
          },
          get end_node() {
            return end_node;
          },
          get pq() {
            return pq;
          },
          get g() {
            return g;
          },
          get dist() {
            return dist;
          }
        }));
        dist[b] = nw;
        recordStep(21, () => ({
          get nw() {
            return nw;
          },
          get b() {
            return b;
          },
          get p() {
            return p;
          },
          get w() {
            return w;
          },
          get a() {
            return a;
          },
          get n() {
            return n;
          },
          get edges() {
            return edges;
          },
          get succProb() {
            return succProb;
          },
          get start_node() {
            return start_node;
          },
          get end_node() {
            return end_node;
          },
          get pq() {
            return pq;
          },
          get g() {
            return g;
          },
          get dist() {
            return dist;
          }
        }));
        pq.enqueue([nw, b]);
      }
    }
  }
  recordStep(25, () => ({
    get n() {
      return n;
    },
    get edges() {
      return edges;
    },
    get succProb() {
      return succProb;
    },
    get start_node() {
      return start_node;
    },
    get end_node() {
      return end_node;
    },
    get pq() {
      return pq;
    },
    get g() {
      return g;
    },
    get dist() {
      return dist;
    }
  }));
  return dist[end_node];
}
return maxProbability;
},
  1631(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
class UnionFind {
  p;
  size;
  constructor(n) {
    recordStep(5, () => ({
      get n() {
        return n;
      },
      instance: this
    }));
    this.p = Array.from({
      length: n
    }, (_, i) => i);
    recordStep(6, () => ({
      get n() {
        return n;
      },
      instance: this
    }));
    this.size = Array(n).fill(1);
  }
  find(x) {
    recordStep(9, () => ({
      get x() {
        return x;
      },
      instance: this
    }));
    if (this.p[x] !== x) {
      recordStep(10, () => ({
        get x() {
          return x;
        },
        instance: this
      }));
      this.p[x] = this.find(this.p[x]);
    }
    recordStep(12, () => ({
      get x() {
        return x;
      },
      instance: this
    }));
    return this.p[x];
  }
  union(a, b) {
    recordStep(15, () => ({
      get a() {
        return a;
      },
      get b() {
        return b;
      },
      instance: this
    }));
    const pa = this.find(a);
    recordStep(16, () => ({
      get a() {
        return a;
      },
      get b() {
        return b;
      },
      get pa() {
        return pa;
      },
      instance: this
    }));
    const pb = this.find(b);
    recordStep(17, () => ({
      get a() {
        return a;
      },
      get b() {
        return b;
      },
      get pa() {
        return pa;
      },
      get pb() {
        return pb;
      },
      instance: this
    }));
    if (pa === pb) {
      recordStep(18, () => ({
        get a() {
          return a;
        },
        get b() {
          return b;
        },
        get pa() {
          return pa;
        },
        get pb() {
          return pb;
        },
        instance: this
      }));
      return false;
    }
    recordStep(20, () => ({
      get a() {
        return a;
      },
      get b() {
        return b;
      },
      get pa() {
        return pa;
      },
      get pb() {
        return pb;
      },
      instance: this
    }));
    if (this.size[pa] > this.size[pb]) {
      recordStep(21, () => ({
        get a() {
          return a;
        },
        get b() {
          return b;
        },
        get pa() {
          return pa;
        },
        get pb() {
          return pb;
        },
        instance: this
      }));
      this.p[pb] = pa;
      recordStep(22, () => ({
        get a() {
          return a;
        },
        get b() {
          return b;
        },
        get pa() {
          return pa;
        },
        get pb() {
          return pb;
        },
        instance: this
      }));
      this.size[pa] += this.size[pb];
    } else {
      recordStep(24, () => ({
        get a() {
          return a;
        },
        get b() {
          return b;
        },
        get pa() {
          return pa;
        },
        get pb() {
          return pb;
        },
        instance: this
      }));
      this.p[pa] = pb;
      recordStep(25, () => ({
        get a() {
          return a;
        },
        get b() {
          return b;
        },
        get pa() {
          return pa;
        },
        get pb() {
          return pb;
        },
        instance: this
      }));
      this.size[pb] += this.size[pa];
    }
    recordStep(27, () => ({
      get a() {
        return a;
      },
      get b() {
        return b;
      },
      get pa() {
        return pa;
      },
      get pb() {
        return pb;
      },
      instance: this
    }));
    return true;
  }
  connected(a, b) {
    recordStep(30, () => ({
      get a() {
        return a;
      },
      get b() {
        return b;
      },
      instance: this
    }));
    return this.find(a) === this.find(b);
  }
}
function minimumEffortPath(heights) {
  recordStep(34, () => ({
    get heights() {
      return heights;
    }
  }));
  const m = heights.length;
  recordStep(35, () => ({
    get heights() {
      return heights;
    },
    get m() {
      return m;
    }
  }));
  const n = heights[0].length;
  recordStep(36, () => ({
    get heights() {
      return heights;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    }
  }));
  const uf = new UnionFind(m * n);
  recordStep(37, () => ({
    get heights() {
      return heights;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get uf() {
      return uf;
    }
  }));
  const edges = [];
  recordStep(38, () => ({
    get heights() {
      return heights;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get uf() {
      return uf;
    },
    get edges() {
      return edges;
    }
  }));
  const dirs = [1, 0, 1];
  recordStep(39, () => ({
    get heights() {
      return heights;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get uf() {
      return uf;
    },
    get edges() {
      return edges;
    },
    get dirs() {
      return dirs;
    }
  }));
  for (let i = 0; i < m; ++i) {
    recordStep(40, () => ({
      get i() {
        return i;
      },
      get heights() {
        return heights;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get uf() {
        return uf;
      },
      get edges() {
        return edges;
      },
      get dirs() {
        return dirs;
      }
    }));
    for (let j = 0; j < n; ++j) {
      recordStep(41, () => ({
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get heights() {
          return heights;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get uf() {
          return uf;
        },
        get edges() {
          return edges;
        },
        get dirs() {
          return dirs;
        }
      }));
      for (let k = 0; k < 2; ++k) {
        recordStep(42, () => ({
          get k() {
            return k;
          },
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get heights() {
            return heights;
          },
          get m() {
            return m;
          },
          get n() {
            return n;
          },
          get uf() {
            return uf;
          },
          get edges() {
            return edges;
          },
          get dirs() {
            return dirs;
          }
        }));
        const x = i + dirs[k];
        recordStep(43, () => ({
          get x() {
            return x;
          },
          get k() {
            return k;
          },
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get heights() {
            return heights;
          },
          get m() {
            return m;
          },
          get n() {
            return n;
          },
          get uf() {
            return uf;
          },
          get edges() {
            return edges;
          },
          get dirs() {
            return dirs;
          }
        }));
        const y = j + dirs[k + 1];
        recordStep(44, () => ({
          get x() {
            return x;
          },
          get y() {
            return y;
          },
          get k() {
            return k;
          },
          get j() {
            return j;
          },
          get i() {
            return i;
          },
          get heights() {
            return heights;
          },
          get m() {
            return m;
          },
          get n() {
            return n;
          },
          get uf() {
            return uf;
          },
          get edges() {
            return edges;
          },
          get dirs() {
            return dirs;
          }
        }));
        if (x >= 0 && x < m && y >= 0 && y < n) {
          recordStep(45, () => ({
            get x() {
              return x;
            },
            get y() {
              return y;
            },
            get k() {
              return k;
            },
            get j() {
              return j;
            },
            get i() {
              return i;
            },
            get heights() {
              return heights;
            },
            get m() {
              return m;
            },
            get n() {
              return n;
            },
            get uf() {
              return uf;
            },
            get edges() {
              return edges;
            },
            get dirs() {
              return dirs;
            }
          }));
          const d = Math.abs(heights[i][j] - heights[x][y]);
          recordStep(46, () => ({
            get d() {
              return d;
            },
            get x() {
              return x;
            },
            get y() {
              return y;
            },
            get k() {
              return k;
            },
            get j() {
              return j;
            },
            get i() {
              return i;
            },
            get heights() {
              return heights;
            },
            get m() {
              return m;
            },
            get n() {
              return n;
            },
            get uf() {
              return uf;
            },
            get edges() {
              return edges;
            },
            get dirs() {
              return dirs;
            }
          }));
          edges.push([d, i * n + j, x * n + y]);
        }
      }
    }
  }
  recordStep(51, () => ({
    get heights() {
      return heights;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get uf() {
      return uf;
    },
    get edges() {
      return edges;
    },
    get dirs() {
      return dirs;
    }
  }));
  edges.sort((a, b) => a[0] - b[0]);
  recordStep(52, () => ({
    get heights() {
      return heights;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get uf() {
      return uf;
    },
    get edges() {
      return edges;
    },
    get dirs() {
      return dirs;
    }
  }));
  for (const [h, a, b] of edges) {
    recordStep(53, () => ({
      get h() {
        return h;
      },
      get a() {
        return a;
      },
      get b() {
        return b;
      },
      get heights() {
        return heights;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get uf() {
        return uf;
      },
      get edges() {
        return edges;
      },
      get dirs() {
        return dirs;
      }
    }));
    uf.union(a, b);
    recordStep(54, () => ({
      get h() {
        return h;
      },
      get a() {
        return a;
      },
      get b() {
        return b;
      },
      get heights() {
        return heights;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get uf() {
        return uf;
      },
      get edges() {
        return edges;
      },
      get dirs() {
        return dirs;
      }
    }));
    if (uf.connected(0, m * n - 1)) {
      recordStep(55, () => ({
        get h() {
          return h;
        },
        get a() {
          return a;
        },
        get b() {
          return b;
        },
        get heights() {
          return heights;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get uf() {
          return uf;
        },
        get edges() {
          return edges;
        },
        get dirs() {
          return dirs;
        }
      }));
      return h;
    }
  }
  recordStep(58, () => ({
    get heights() {
      return heights;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get uf() {
      return uf;
    },
    get edges() {
      return edges;
    },
    get dirs() {
      return dirs;
    }
  }));
  return 0;
}
return minimumEffortPath;
},
  1334(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function findTheCity(n, edges, distanceThreshold) {
  recordStep(2, () => ({
    get n() {
      return n;
    },
    get edges() {
      return edges;
    },
    get distanceThreshold() {
      return distanceThreshold;
    }
  }));
  const g = Array.from({
    length: n
  }, () => Array(n).fill(Infinity));
  recordStep(3, () => ({
    get n() {
      return n;
    },
    get edges() {
      return edges;
    },
    get distanceThreshold() {
      return distanceThreshold;
    },
    get g() {
      return g;
    }
  }));
  const dist = Array(n).fill(Infinity);
  recordStep(4, () => ({
    get n() {
      return n;
    },
    get edges() {
      return edges;
    },
    get distanceThreshold() {
      return distanceThreshold;
    },
    get g() {
      return g;
    },
    get dist() {
      return dist;
    }
  }));
  const vis = Array(n).fill(false);
  recordStep(5, () => ({
    get n() {
      return n;
    },
    get edges() {
      return edges;
    },
    get distanceThreshold() {
      return distanceThreshold;
    },
    get g() {
      return g;
    },
    get dist() {
      return dist;
    },
    get vis() {
      return vis;
    }
  }));
  for (const [f, t, w] of edges) {
    recordStep(6, () => ({
      get f() {
        return f;
      },
      get t() {
        return t;
      },
      get w() {
        return w;
      },
      get n() {
        return n;
      },
      get edges() {
        return edges;
      },
      get distanceThreshold() {
        return distanceThreshold;
      },
      get g() {
        return g;
      },
      get dist() {
        return dist;
      },
      get vis() {
        return vis;
      }
    }));
    g[f][t] = g[t][f] = w;
  }
  recordStep(8, () => ({
    get n() {
      return n;
    },
    get edges() {
      return edges;
    },
    get distanceThreshold() {
      return distanceThreshold;
    },
    get g() {
      return g;
    },
    get dist() {
      return dist;
    },
    get vis() {
      return vis;
    }
  }));
  const dijkstra = u => {
    recordStep(9, () => ({
      get u() {
        return u;
      },
      get n() {
        return n;
      },
      get edges() {
        return edges;
      },
      get distanceThreshold() {
        return distanceThreshold;
      },
      get g() {
        return g;
      },
      get dist() {
        return dist;
      },
      get vis() {
        return vis;
      },
      get dijkstra() {
        return dijkstra;
      }
    }));
    dist.fill(Infinity);
    recordStep(10, () => ({
      get u() {
        return u;
      },
      get n() {
        return n;
      },
      get edges() {
        return edges;
      },
      get distanceThreshold() {
        return distanceThreshold;
      },
      get g() {
        return g;
      },
      get dist() {
        return dist;
      },
      get vis() {
        return vis;
      },
      get dijkstra() {
        return dijkstra;
      }
    }));
    vis.fill(false);
    recordStep(11, () => ({
      get u() {
        return u;
      },
      get n() {
        return n;
      },
      get edges() {
        return edges;
      },
      get distanceThreshold() {
        return distanceThreshold;
      },
      get g() {
        return g;
      },
      get dist() {
        return dist;
      },
      get vis() {
        return vis;
      },
      get dijkstra() {
        return dijkstra;
      }
    }));
    dist[u] = 0;
    recordStep(12, () => ({
      get u() {
        return u;
      },
      get n() {
        return n;
      },
      get edges() {
        return edges;
      },
      get distanceThreshold() {
        return distanceThreshold;
      },
      get g() {
        return g;
      },
      get dist() {
        return dist;
      },
      get vis() {
        return vis;
      },
      get dijkstra() {
        return dijkstra;
      }
    }));
    for (let i = 0; i < n; ++i) {
      recordStep(13, () => ({
        get i() {
          return i;
        },
        get u() {
          return u;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        },
        get distanceThreshold() {
          return distanceThreshold;
        },
        get g() {
          return g;
        },
        get dist() {
          return dist;
        },
        get vis() {
          return vis;
        },
        get dijkstra() {
          return dijkstra;
        }
      }));
      let k = -1;
      recordStep(14, () => ({
        get k() {
          return k;
        },
        get i() {
          return i;
        },
        get u() {
          return u;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        },
        get distanceThreshold() {
          return distanceThreshold;
        },
        get g() {
          return g;
        },
        get dist() {
          return dist;
        },
        get vis() {
          return vis;
        },
        get dijkstra() {
          return dijkstra;
        }
      }));
      for (let j = 0; j < n; ++j) {
        recordStep(15, () => ({
          get j() {
            return j;
          },
          get k() {
            return k;
          },
          get i() {
            return i;
          },
          get u() {
            return u;
          },
          get n() {
            return n;
          },
          get edges() {
            return edges;
          },
          get distanceThreshold() {
            return distanceThreshold;
          },
          get g() {
            return g;
          },
          get dist() {
            return dist;
          },
          get vis() {
            return vis;
          },
          get dijkstra() {
            return dijkstra;
          }
        }));
        if (!vis[j] && (k === -1 || dist[j] < dist[k])) {
          recordStep(16, () => ({
            get j() {
              return j;
            },
            get k() {
              return k;
            },
            get i() {
              return i;
            },
            get u() {
              return u;
            },
            get n() {
              return n;
            },
            get edges() {
              return edges;
            },
            get distanceThreshold() {
              return distanceThreshold;
            },
            get g() {
              return g;
            },
            get dist() {
              return dist;
            },
            get vis() {
              return vis;
            },
            get dijkstra() {
              return dijkstra;
            }
          }));
          k = j;
        }
      }
      recordStep(19, () => ({
        get k() {
          return k;
        },
        get i() {
          return i;
        },
        get u() {
          return u;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        },
        get distanceThreshold() {
          return distanceThreshold;
        },
        get g() {
          return g;
        },
        get dist() {
          return dist;
        },
        get vis() {
          return vis;
        },
        get dijkstra() {
          return dijkstra;
        }
      }));
      vis[k] = true;
      recordStep(20, () => ({
        get k() {
          return k;
        },
        get i() {
          return i;
        },
        get u() {
          return u;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        },
        get distanceThreshold() {
          return distanceThreshold;
        },
        get g() {
          return g;
        },
        get dist() {
          return dist;
        },
        get vis() {
          return vis;
        },
        get dijkstra() {
          return dijkstra;
        }
      }));
      for (let j = 0; j < n; ++j) {
        recordStep(21, () => ({
          get j() {
            return j;
          },
          get k() {
            return k;
          },
          get i() {
            return i;
          },
          get u() {
            return u;
          },
          get n() {
            return n;
          },
          get edges() {
            return edges;
          },
          get distanceThreshold() {
            return distanceThreshold;
          },
          get g() {
            return g;
          },
          get dist() {
            return dist;
          },
          get vis() {
            return vis;
          },
          get dijkstra() {
            return dijkstra;
          }
        }));
        dist[j] = Math.min(dist[j], dist[k] + g[k][j]);
      }
    }
    recordStep(24, () => ({
      get u() {
        return u;
      },
      get n() {
        return n;
      },
      get edges() {
        return edges;
      },
      get distanceThreshold() {
        return distanceThreshold;
      },
      get g() {
        return g;
      },
      get dist() {
        return dist;
      },
      get vis() {
        return vis;
      },
      get dijkstra() {
        return dijkstra;
      }
    }));
    return dist.filter(d => d <= distanceThreshold).length;
  };
  recordStep(26, () => ({
    get n() {
      return n;
    },
    get edges() {
      return edges;
    },
    get distanceThreshold() {
      return distanceThreshold;
    },
    get g() {
      return g;
    },
    get dist() {
      return dist;
    },
    get vis() {
      return vis;
    },
    get dijkstra() {
      return dijkstra;
    }
  }));
  let ans = n;
  recordStep(27, () => ({
    get n() {
      return n;
    },
    get edges() {
      return edges;
    },
    get distanceThreshold() {
      return distanceThreshold;
    },
    get g() {
      return g;
    },
    get dist() {
      return dist;
    },
    get vis() {
      return vis;
    },
    get dijkstra() {
      return dijkstra;
    },
    get ans() {
      return ans;
    }
  }));
  let cnt = Infinity;
  recordStep(28, () => ({
    get n() {
      return n;
    },
    get edges() {
      return edges;
    },
    get distanceThreshold() {
      return distanceThreshold;
    },
    get g() {
      return g;
    },
    get dist() {
      return dist;
    },
    get vis() {
      return vis;
    },
    get dijkstra() {
      return dijkstra;
    },
    get ans() {
      return ans;
    },
    get cnt() {
      return cnt;
    }
  }));
  for (let i = n - 1; i >= 0; --i) {
    recordStep(29, () => ({
      get i() {
        return i;
      },
      get n() {
        return n;
      },
      get edges() {
        return edges;
      },
      get distanceThreshold() {
        return distanceThreshold;
      },
      get g() {
        return g;
      },
      get dist() {
        return dist;
      },
      get vis() {
        return vis;
      },
      get dijkstra() {
        return dijkstra;
      },
      get ans() {
        return ans;
      },
      get cnt() {
        return cnt;
      }
    }));
    const t = dijkstra(i);
    recordStep(30, () => ({
      get t() {
        return t;
      },
      get i() {
        return i;
      },
      get n() {
        return n;
      },
      get edges() {
        return edges;
      },
      get distanceThreshold() {
        return distanceThreshold;
      },
      get g() {
        return g;
      },
      get dist() {
        return dist;
      },
      get vis() {
        return vis;
      },
      get dijkstra() {
        return dijkstra;
      },
      get ans() {
        return ans;
      },
      get cnt() {
        return cnt;
      }
    }));
    if (t < cnt) {
      recordStep(31, () => ({
        get t() {
          return t;
        },
        get i() {
          return i;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        },
        get distanceThreshold() {
          return distanceThreshold;
        },
        get g() {
          return g;
        },
        get dist() {
          return dist;
        },
        get vis() {
          return vis;
        },
        get dijkstra() {
          return dijkstra;
        },
        get ans() {
          return ans;
        },
        get cnt() {
          return cnt;
        }
      }));
      cnt = t;
      recordStep(32, () => ({
        get t() {
          return t;
        },
        get i() {
          return i;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        },
        get distanceThreshold() {
          return distanceThreshold;
        },
        get g() {
          return g;
        },
        get dist() {
          return dist;
        },
        get vis() {
          return vis;
        },
        get dijkstra() {
          return dijkstra;
        },
        get ans() {
          return ans;
        },
        get cnt() {
          return cnt;
        }
      }));
      ans = i;
    }
  }
  recordStep(35, () => ({
    get n() {
      return n;
    },
    get edges() {
      return edges;
    },
    get distanceThreshold() {
      return distanceThreshold;
    },
    get g() {
      return g;
    },
    get dist() {
      return dist;
    },
    get vis() {
      return vis;
    },
    get dijkstra() {
      return dijkstra;
    },
    get ans() {
      return ans;
    },
    get cnt() {
      return cnt;
    }
  }));
  return ans;
}
return findTheCity;
},
  1976(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function countPaths(n, roads) {
  recordStep(2, () => ({
    get n() {
      return n;
    },
    get roads() {
      return roads;
    }
  }));
  const graph = Array.from({
    length: n
  }, () => []);
  recordStep(3, () => ({
    get n() {
      return n;
    },
    get roads() {
      return roads;
    },
    get graph() {
      return graph;
    }
  }));
  for (const [u, v, w] of roads) {
    recordStep(4, () => ({
      get u() {
        return u;
      },
      get v() {
        return v;
      },
      get w() {
        return w;
      },
      get n() {
        return n;
      },
      get roads() {
        return roads;
      },
      get graph() {
        return graph;
      }
    }));
    graph[u].push([v, w]);
    recordStep(5, () => ({
      get u() {
        return u;
      },
      get v() {
        return v;
      },
      get w() {
        return w;
      },
      get n() {
        return n;
      },
      get roads() {
        return roads;
      },
      get graph() {
        return graph;
      }
    }));
    graph[v].push([u, w]);
  }
  recordStep(7, () => ({
    get n() {
      return n;
    },
    get roads() {
      return roads;
    },
    get graph() {
      return graph;
    }
  }));
  const distance = Array(n).fill(Infinity),
    ways = Array(n).fill(0);
  recordStep(9, () => ({
    get n() {
      return n;
    },
    get roads() {
      return roads;
    },
    get graph() {
      return graph;
    },
    get distance() {
      return distance;
    },
    get ways() {
      return ways;
    }
  }));
  const queue = new PriorityQueue((a, b) => a[0] - b[0]);
  recordStep(10, () => ({
    get n() {
      return n;
    },
    get roads() {
      return roads;
    },
    get graph() {
      return graph;
    },
    get distance() {
      return distance;
    },
    get ways() {
      return ways;
    },
    get queue() {
      return queue;
    }
  }));
  queue.enqueue([0, 0]);
  recordStep(11, () => ({
    get n() {
      return n;
    },
    get roads() {
      return roads;
    },
    get graph() {
      return graph;
    },
    get distance() {
      return distance;
    },
    get ways() {
      return ways;
    },
    get queue() {
      return queue;
    }
  }));
  distance[0] = 0;
  recordStep(12, () => ({
    get n() {
      return n;
    },
    get roads() {
      return roads;
    },
    get graph() {
      return graph;
    },
    get distance() {
      return distance;
    },
    get ways() {
      return ways;
    },
    get queue() {
      return queue;
    }
  }));
  ways[0] = 1;
  recordStep(13, () => ({
    get n() {
      return n;
    },
    get roads() {
      return roads;
    },
    get graph() {
      return graph;
    },
    get distance() {
      return distance;
    },
    get ways() {
      return ways;
    },
    get queue() {
      return queue;
    }
  }));
  while (!queue.isEmpty()) {
    recordStep(14, () => ({
      get n() {
        return n;
      },
      get roads() {
        return roads;
      },
      get graph() {
        return graph;
      },
      get distance() {
        return distance;
      },
      get ways() {
        return ways;
      },
      get queue() {
        return queue;
      }
    }));
    const [d, u] = queue.dequeue();
    recordStep(15, () => ({
      get d() {
        return d;
      },
      get u() {
        return u;
      },
      get n() {
        return n;
      },
      get roads() {
        return roads;
      },
      get graph() {
        return graph;
      },
      get distance() {
        return distance;
      },
      get ways() {
        return ways;
      },
      get queue() {
        return queue;
      }
    }));
    if (d !== distance[u]) {
      recordStep(15, () => ({
        get d() {
          return d;
        },
        get u() {
          return u;
        },
        get n() {
          return n;
        },
        get roads() {
          return roads;
        },
        get graph() {
          return graph;
        },
        get distance() {
          return distance;
        },
        get ways() {
          return ways;
        },
        get queue() {
          return queue;
        }
      }));
      continue;
    }
    recordStep(16, () => ({
      get d() {
        return d;
      },
      get u() {
        return u;
      },
      get n() {
        return n;
      },
      get roads() {
        return roads;
      },
      get graph() {
        return graph;
      },
      get distance() {
        return distance;
      },
      get ways() {
        return ways;
      },
      get queue() {
        return queue;
      }
    }));
    for (const [v, w] of graph[u]) {
      recordStep(17, () => ({
        get v() {
          return v;
        },
        get w() {
          return w;
        },
        get d() {
          return d;
        },
        get u() {
          return u;
        },
        get n() {
          return n;
        },
        get roads() {
          return roads;
        },
        get graph() {
          return graph;
        },
        get distance() {
          return distance;
        },
        get ways() {
          return ways;
        },
        get queue() {
          return queue;
        }
      }));
      const candidate = d + w;
      recordStep(18, () => ({
        get candidate() {
          return candidate;
        },
        get v() {
          return v;
        },
        get w() {
          return w;
        },
        get d() {
          return d;
        },
        get u() {
          return u;
        },
        get n() {
          return n;
        },
        get roads() {
          return roads;
        },
        get graph() {
          return graph;
        },
        get distance() {
          return distance;
        },
        get ways() {
          return ways;
        },
        get queue() {
          return queue;
        }
      }));
      if (candidate < distance[v]) {
        recordStep(19, () => ({
          get candidate() {
            return candidate;
          },
          get v() {
            return v;
          },
          get w() {
            return w;
          },
          get d() {
            return d;
          },
          get u() {
            return u;
          },
          get n() {
            return n;
          },
          get roads() {
            return roads;
          },
          get graph() {
            return graph;
          },
          get distance() {
            return distance;
          },
          get ways() {
            return ways;
          },
          get queue() {
            return queue;
          }
        }));
        distance[v] = candidate;
        recordStep(20, () => ({
          get candidate() {
            return candidate;
          },
          get v() {
            return v;
          },
          get w() {
            return w;
          },
          get d() {
            return d;
          },
          get u() {
            return u;
          },
          get n() {
            return n;
          },
          get roads() {
            return roads;
          },
          get graph() {
            return graph;
          },
          get distance() {
            return distance;
          },
          get ways() {
            return ways;
          },
          get queue() {
            return queue;
          }
        }));
        ways[v] = ways[u];
        recordStep(21, () => ({
          get candidate() {
            return candidate;
          },
          get v() {
            return v;
          },
          get w() {
            return w;
          },
          get d() {
            return d;
          },
          get u() {
            return u;
          },
          get n() {
            return n;
          },
          get roads() {
            return roads;
          },
          get graph() {
            return graph;
          },
          get distance() {
            return distance;
          },
          get ways() {
            return ways;
          },
          get queue() {
            return queue;
          }
        }));
        queue.enqueue([candidate, v]);
      } else if (candidate === distance[v]) {
        recordStep(22, () => ({
          get candidate() {
            return candidate;
          },
          get v() {
            return v;
          },
          get w() {
            return w;
          },
          get d() {
            return d;
          },
          get u() {
            return u;
          },
          get n() {
            return n;
          },
          get roads() {
            return roads;
          },
          get graph() {
            return graph;
          },
          get distance() {
            return distance;
          },
          get ways() {
            return ways;
          },
          get queue() {
            return queue;
          }
        }));
        ways[v] = (ways[v] + ways[u]) % 1000000007;
      }
    }
  }
  recordStep(25, () => ({
    get n() {
      return n;
    },
    get roads() {
      return roads;
    },
    get graph() {
      return graph;
    },
    get distance() {
      return distance;
    },
    get ways() {
      return ways;
    },
    get queue() {
      return queue;
    }
  }));
  return ways[n - 1];
}
return countPaths;
},
  1584(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function minCostConnectPoints(points) {
  recordStep(2, () => ({
    get points() {
      return points;
    }
  }));
  const distance = points.map(() => Infinity),
    used = points.map(() => false);
  recordStep(4, () => ({
    get points() {
      return points;
    },
    get distance() {
      return distance;
    },
    get used() {
      return used;
    }
  }));
  distance[0] = 0;
  recordStep(5, () => ({
    get points() {
      return points;
    },
    get distance() {
      return distance;
    },
    get used() {
      return used;
    }
  }));
  let cost = 0;
  recordStep(6, () => ({
    get points() {
      return points;
    },
    get distance() {
      return distance;
    },
    get used() {
      return used;
    },
    get cost() {
      return cost;
    }
  }));
  for (let step = 0; step < points.length; step++) {
    recordStep(7, () => ({
      get step() {
        return step;
      },
      get points() {
        return points;
      },
      get distance() {
        return distance;
      },
      get used() {
        return used;
      },
      get cost() {
        return cost;
      }
    }));
    let closest = -1;
    recordStep(8, () => ({
      get closest() {
        return closest;
      },
      get step() {
        return step;
      },
      get points() {
        return points;
      },
      get distance() {
        return distance;
      },
      get used() {
        return used;
      },
      get cost() {
        return cost;
      }
    }));
    for (let i = 0; i < points.length; i++) {
      recordStep(9, () => ({
        get i() {
          return i;
        },
        get closest() {
          return closest;
        },
        get step() {
          return step;
        },
        get points() {
          return points;
        },
        get distance() {
          return distance;
        },
        get used() {
          return used;
        },
        get cost() {
          return cost;
        }
      }));
      if (!used[i] && (closest === -1 || distance[i] < distance[closest])) {
        recordStep(9, () => ({
          get i() {
            return i;
          },
          get closest() {
            return closest;
          },
          get step() {
            return step;
          },
          get points() {
            return points;
          },
          get distance() {
            return distance;
          },
          get used() {
            return used;
          },
          get cost() {
            return cost;
          }
        }));
        closest = i;
      }
    }
    recordStep(10, () => ({
      get closest() {
        return closest;
      },
      get step() {
        return step;
      },
      get points() {
        return points;
      },
      get distance() {
        return distance;
      },
      get used() {
        return used;
      },
      get cost() {
        return cost;
      }
    }));
    used[closest] = true;
    recordStep(11, () => ({
      get closest() {
        return closest;
      },
      get step() {
        return step;
      },
      get points() {
        return points;
      },
      get distance() {
        return distance;
      },
      get used() {
        return used;
      },
      get cost() {
        return cost;
      }
    }));
    cost += distance[closest];
    recordStep(12, () => ({
      get closest() {
        return closest;
      },
      get step() {
        return step;
      },
      get points() {
        return points;
      },
      get distance() {
        return distance;
      },
      get used() {
        return used;
      },
      get cost() {
        return cost;
      }
    }));
    const [x, y] = points[closest];
    recordStep(13, () => ({
      get closest() {
        return closest;
      },
      get x() {
        return x;
      },
      get y() {
        return y;
      },
      get step() {
        return step;
      },
      get points() {
        return points;
      },
      get distance() {
        return distance;
      },
      get used() {
        return used;
      },
      get cost() {
        return cost;
      }
    }));
    for (let i = 0; i < points.length; i++) {
      recordStep(14, () => ({
        get i() {
          return i;
        },
        get closest() {
          return closest;
        },
        get x() {
          return x;
        },
        get y() {
          return y;
        },
        get step() {
          return step;
        },
        get points() {
          return points;
        },
        get distance() {
          return distance;
        },
        get used() {
          return used;
        },
        get cost() {
          return cost;
        }
      }));
      if (!used[i]) {
        recordStep(15, () => ({
          get i() {
            return i;
          },
          get closest() {
            return closest;
          },
          get x() {
            return x;
          },
          get y() {
            return y;
          },
          get step() {
            return step;
          },
          get points() {
            return points;
          },
          get distance() {
            return distance;
          },
          get used() {
            return used;
          },
          get cost() {
            return cost;
          }
        }));
        distance[i] = Math.min(distance[i], Math.abs(x - points[i][0]) + Math.abs(y - points[i][1]));
      }
    }
  }
  recordStep(21, () => ({
    get points() {
      return points;
    },
    get distance() {
      return distance;
    },
    get used() {
      return used;
    },
    get cost() {
      return cost;
    }
  }));
  return cost;
}
return minCostConnectPoints;
},
  1135(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function minimumCost(n, connections) {
  recordStep(2, () => ({
    get n() {
      return n;
    },
    get connections() {
      return connections;
    }
  }));
  const p = Array.from({
    length: n
  }, (_, i) => i);
  recordStep(3, () => ({
    get n() {
      return n;
    },
    get connections() {
      return connections;
    },
    get p() {
      return p;
    }
  }));
  const find = x => {
    recordStep(4, () => ({
      get x() {
        return x;
      },
      get n() {
        return n;
      },
      get connections() {
        return connections;
      },
      get p() {
        return p;
      },
      get find() {
        return find;
      }
    }));
    if (p[x] !== x) {
      recordStep(5, () => ({
        get x() {
          return x;
        },
        get n() {
          return n;
        },
        get connections() {
          return connections;
        },
        get p() {
          return p;
        },
        get find() {
          return find;
        }
      }));
      p[x] = find(p[x]);
    }
    recordStep(7, () => ({
      get x() {
        return x;
      },
      get n() {
        return n;
      },
      get connections() {
        return connections;
      },
      get p() {
        return p;
      },
      get find() {
        return find;
      }
    }));
    return p[x];
  };
  recordStep(9, () => ({
    get n() {
      return n;
    },
    get connections() {
      return connections;
    },
    get p() {
      return p;
    },
    get find() {
      return find;
    }
  }));
  connections.sort((a, b) => a[2] - b[2]);
  recordStep(10, () => ({
    get n() {
      return n;
    },
    get connections() {
      return connections;
    },
    get p() {
      return p;
    },
    get find() {
      return find;
    }
  }));
  let ans = 0;
  recordStep(11, () => ({
    get n() {
      return n;
    },
    get connections() {
      return connections;
    },
    get p() {
      return p;
    },
    get find() {
      return find;
    },
    get ans() {
      return ans;
    }
  }));
  for (const [x, y, cost] of connections) {
    recordStep(12, () => ({
      get x() {
        return x;
      },
      get y() {
        return y;
      },
      get cost() {
        return cost;
      },
      get n() {
        return n;
      },
      get connections() {
        return connections;
      },
      get p() {
        return p;
      },
      get find() {
        return find;
      },
      get ans() {
        return ans;
      }
    }));
    if (find(x - 1) === find(y - 1)) {
      recordStep(13, () => ({
        get x() {
          return x;
        },
        get y() {
          return y;
        },
        get cost() {
          return cost;
        },
        get n() {
          return n;
        },
        get connections() {
          return connections;
        },
        get p() {
          return p;
        },
        get find() {
          return find;
        },
        get ans() {
          return ans;
        }
      }));
      continue;
    }
    recordStep(15, () => ({
      get x() {
        return x;
      },
      get y() {
        return y;
      },
      get cost() {
        return cost;
      },
      get n() {
        return n;
      },
      get connections() {
        return connections;
      },
      get p() {
        return p;
      },
      get find() {
        return find;
      },
      get ans() {
        return ans;
      }
    }));
    p[find(x - 1)] = find(y - 1);
    recordStep(16, () => ({
      get x() {
        return x;
      },
      get y() {
        return y;
      },
      get cost() {
        return cost;
      },
      get n() {
        return n;
      },
      get connections() {
        return connections;
      },
      get p() {
        return p;
      },
      get find() {
        return find;
      },
      get ans() {
        return ans;
      }
    }));
    ans += cost;
    recordStep(17, () => ({
      get x() {
        return x;
      },
      get y() {
        return y;
      },
      get cost() {
        return cost;
      },
      get n() {
        return n;
      },
      get connections() {
        return connections;
      },
      get p() {
        return p;
      },
      get find() {
        return find;
      },
      get ans() {
        return ans;
      }
    }));
    if (--n === 1) {
      recordStep(18, () => ({
        get x() {
          return x;
        },
        get y() {
          return y;
        },
        get cost() {
          return cost;
        },
        get n() {
          return n;
        },
        get connections() {
          return connections;
        },
        get p() {
          return p;
        },
        get find() {
          return find;
        },
        get ans() {
          return ans;
        }
      }));
      return ans;
    }
  }
  recordStep(21, () => ({
    get n() {
      return n;
    },
    get connections() {
      return connections;
    },
    get p() {
      return p;
    },
    get find() {
      return find;
    },
    get ans() {
      return ans;
    }
  }));
  return -1;
}
return minimumCost;
},
  1168(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function minCostToSupplyWater(n, wells, pipes) {
  recordStep(2, () => ({
    get n() {
      return n;
    },
    get wells() {
      return wells;
    },
    get pipes() {
      return pipes;
    }
  }));
  for (let i = 0; i < n; ++i) {
    recordStep(3, () => ({
      get i() {
        return i;
      },
      get n() {
        return n;
      },
      get wells() {
        return wells;
      },
      get pipes() {
        return pipes;
      }
    }));
    pipes.push([0, i + 1, wells[i]]);
  }
  recordStep(5, () => ({
    get n() {
      return n;
    },
    get wells() {
      return wells;
    },
    get pipes() {
      return pipes;
    }
  }));
  pipes.sort((a, b) => a[2] - b[2]);
  recordStep(6, () => ({
    get n() {
      return n;
    },
    get wells() {
      return wells;
    },
    get pipes() {
      return pipes;
    }
  }));
  const p = Array(n + 1).fill(0).map((_, i) => i);
  recordStep(9, () => ({
    get n() {
      return n;
    },
    get wells() {
      return wells;
    },
    get pipes() {
      return pipes;
    },
    get p() {
      return p;
    }
  }));
  const find = x => {
    recordStep(10, () => ({
      get x() {
        return x;
      },
      get n() {
        return n;
      },
      get wells() {
        return wells;
      },
      get pipes() {
        return pipes;
      },
      get p() {
        return p;
      },
      get find() {
        return find;
      }
    }));
    if (p[x] !== x) {
      recordStep(11, () => ({
        get x() {
          return x;
        },
        get n() {
          return n;
        },
        get wells() {
          return wells;
        },
        get pipes() {
          return pipes;
        },
        get p() {
          return p;
        },
        get find() {
          return find;
        }
      }));
      p[x] = find(p[x]);
    }
    recordStep(13, () => ({
      get x() {
        return x;
      },
      get n() {
        return n;
      },
      get wells() {
        return wells;
      },
      get pipes() {
        return pipes;
      },
      get p() {
        return p;
      },
      get find() {
        return find;
      }
    }));
    return p[x];
  };
  recordStep(15, () => ({
    get n() {
      return n;
    },
    get wells() {
      return wells;
    },
    get pipes() {
      return pipes;
    },
    get p() {
      return p;
    },
    get find() {
      return find;
    }
  }));
  let ans = 0;
  recordStep(16, () => ({
    get n() {
      return n;
    },
    get wells() {
      return wells;
    },
    get pipes() {
      return pipes;
    },
    get p() {
      return p;
    },
    get find() {
      return find;
    },
    get ans() {
      return ans;
    }
  }));
  for (const [a, b, c] of pipes) {
    recordStep(17, () => ({
      get a() {
        return a;
      },
      get b() {
        return b;
      },
      get c() {
        return c;
      },
      get n() {
        return n;
      },
      get wells() {
        return wells;
      },
      get pipes() {
        return pipes;
      },
      get p() {
        return p;
      },
      get find() {
        return find;
      },
      get ans() {
        return ans;
      }
    }));
    const pa = find(a);
    recordStep(18, () => ({
      get pa() {
        return pa;
      },
      get a() {
        return a;
      },
      get b() {
        return b;
      },
      get c() {
        return c;
      },
      get n() {
        return n;
      },
      get wells() {
        return wells;
      },
      get pipes() {
        return pipes;
      },
      get p() {
        return p;
      },
      get find() {
        return find;
      },
      get ans() {
        return ans;
      }
    }));
    const pb = find(b);
    recordStep(19, () => ({
      get pa() {
        return pa;
      },
      get pb() {
        return pb;
      },
      get a() {
        return a;
      },
      get b() {
        return b;
      },
      get c() {
        return c;
      },
      get n() {
        return n;
      },
      get wells() {
        return wells;
      },
      get pipes() {
        return pipes;
      },
      get p() {
        return p;
      },
      get find() {
        return find;
      },
      get ans() {
        return ans;
      }
    }));
    if (pa === pb) {
      recordStep(20, () => ({
        get pa() {
          return pa;
        },
        get pb() {
          return pb;
        },
        get a() {
          return a;
        },
        get b() {
          return b;
        },
        get c() {
          return c;
        },
        get n() {
          return n;
        },
        get wells() {
          return wells;
        },
        get pipes() {
          return pipes;
        },
        get p() {
          return p;
        },
        get find() {
          return find;
        },
        get ans() {
          return ans;
        }
      }));
      continue;
    }
    recordStep(22, () => ({
      get pa() {
        return pa;
      },
      get pb() {
        return pb;
      },
      get a() {
        return a;
      },
      get b() {
        return b;
      },
      get c() {
        return c;
      },
      get n() {
        return n;
      },
      get wells() {
        return wells;
      },
      get pipes() {
        return pipes;
      },
      get p() {
        return p;
      },
      get find() {
        return find;
      },
      get ans() {
        return ans;
      }
    }));
    p[pa] = pb;
    recordStep(23, () => ({
      get pa() {
        return pa;
      },
      get pb() {
        return pb;
      },
      get a() {
        return a;
      },
      get b() {
        return b;
      },
      get c() {
        return c;
      },
      get n() {
        return n;
      },
      get wells() {
        return wells;
      },
      get pipes() {
        return pipes;
      },
      get p() {
        return p;
      },
      get find() {
        return find;
      },
      get ans() {
        return ans;
      }
    }));
    ans += c;
    recordStep(24, () => ({
      get pa() {
        return pa;
      },
      get pb() {
        return pb;
      },
      get a() {
        return a;
      },
      get b() {
        return b;
      },
      get c() {
        return c;
      },
      get n() {
        return n;
      },
      get wells() {
        return wells;
      },
      get pipes() {
        return pipes;
      },
      get p() {
        return p;
      },
      get find() {
        return find;
      },
      get ans() {
        return ans;
      }
    }));
    if (--n === 0) {
      recordStep(25, () => ({
        get pa() {
          return pa;
        },
        get pb() {
          return pb;
        },
        get a() {
          return a;
        },
        get b() {
          return b;
        },
        get c() {
          return c;
        },
        get n() {
          return n;
        },
        get wells() {
          return wells;
        },
        get pipes() {
          return pipes;
        },
        get p() {
          return p;
        },
        get find() {
          return find;
        },
        get ans() {
          return ans;
        }
      }));
      break;
    }
  }
  recordStep(28, () => ({
    get n() {
      return n;
    },
    get wells() {
      return wells;
    },
    get pipes() {
      return pipes;
    },
    get p() {
      return p;
    },
    get find() {
      return find;
    },
    get ans() {
      return ans;
    }
  }));
  return ans;
}
return minCostToSupplyWater;
},
  1489(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function findCriticalAndPseudoCriticalEdges(n, edges) {
  recordStep(2, () => ({
    get n() {
      return n;
    },
    get edges() {
      return edges;
    }
  }));
  const sorted = edges.map(([u, v, w], id) => ({
    u,
    v,
    w,
    id
  })).sort((a, b) => a.w - b.w);
  recordStep(5, () => ({
    get n() {
      return n;
    },
    get edges() {
      return edges;
    },
    get sorted() {
      return sorted;
    }
  }));
  const parent = Array.from({
      length: n
    }, (_, i) => i),
    size = Array(n).fill(1);
  function root(x) {
    recordStep(8, () => ({
      get x() {
        return x;
      },
      get n() {
        return n;
      },
      get edges() {
        return edges;
      },
      get sorted() {
        return sorted;
      },
      get parent() {
        return parent;
      },
      get size() {
        return size;
      }
    }));
    while (x !== parent[x]) {
      recordStep(9, () => ({
        get x() {
          return x;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        },
        get sorted() {
          return sorted;
        },
        get parent() {
          return parent;
        },
        get size() {
          return size;
        }
      }));
      parent[x] = parent[parent[x]];
      recordStep(10, () => ({
        get x() {
          return x;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        },
        get sorted() {
          return sorted;
        },
        get parent() {
          return parent;
        },
        get size() {
          return size;
        }
      }));
      x = parent[x];
    }
    recordStep(12, () => ({
      get x() {
        return x;
      },
      get n() {
        return n;
      },
      get edges() {
        return edges;
      },
      get sorted() {
        return sorted;
      },
      get parent() {
        return parent;
      },
      get size() {
        return size;
      }
    }));
    return x;
  }
  recordStep(14, () => ({
    get n() {
      return n;
    },
    get edges() {
      return edges;
    },
    get sorted() {
      return sorted;
    },
    get parent() {
      return parent;
    },
    get size() {
      return size;
    }
  }));
  const critical = [],
    pseudo = [];
  recordStep(16, () => ({
    get n() {
      return n;
    },
    get edges() {
      return edges;
    },
    get sorted() {
      return sorted;
    },
    get parent() {
      return parent;
    },
    get size() {
      return size;
    },
    get critical() {
      return critical;
    },
    get pseudo() {
      return pseudo;
    }
  }));
  for (let start = 0; start < sorted.length;) {
    recordStep(17, () => ({
      get start() {
        return start;
      },
      get n() {
        return n;
      },
      get edges() {
        return edges;
      },
      get sorted() {
        return sorted;
      },
      get parent() {
        return parent;
      },
      get size() {
        return size;
      },
      get critical() {
        return critical;
      },
      get pseudo() {
        return pseudo;
      }
    }));
    let end = start;
    recordStep(18, () => ({
      get end() {
        return end;
      },
      get start() {
        return start;
      },
      get n() {
        return n;
      },
      get edges() {
        return edges;
      },
      get sorted() {
        return sorted;
      },
      get parent() {
        return parent;
      },
      get size() {
        return size;
      },
      get critical() {
        return critical;
      },
      get pseudo() {
        return pseudo;
      }
    }));
    const graph = new Map(),
      eligible = [];
    recordStep(20, () => ({
      get end() {
        return end;
      },
      get graph() {
        return graph;
      },
      get eligible() {
        return eligible;
      },
      get start() {
        return start;
      },
      get n() {
        return n;
      },
      get edges() {
        return edges;
      },
      get sorted() {
        return sorted;
      },
      get parent() {
        return parent;
      },
      get size() {
        return size;
      },
      get critical() {
        return critical;
      },
      get pseudo() {
        return pseudo;
      }
    }));
    while (end < sorted.length && sorted[end].w === sorted[start].w) {
      recordStep(21, () => ({
        get end() {
          return end;
        },
        get graph() {
          return graph;
        },
        get eligible() {
          return eligible;
        },
        get start() {
          return start;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        },
        get sorted() {
          return sorted;
        },
        get parent() {
          return parent;
        },
        get size() {
          return size;
        },
        get critical() {
          return critical;
        },
        get pseudo() {
          return pseudo;
        }
      }));
      const {
          u,
          v,
          id
        } = sorted[end++],
        a = root(u),
        b = root(v);
      recordStep(24, () => ({
        get u() {
          return u;
        },
        get v() {
          return v;
        },
        get id() {
          return id;
        },
        get a() {
          return a;
        },
        get b() {
          return b;
        },
        get end() {
          return end;
        },
        get graph() {
          return graph;
        },
        get eligible() {
          return eligible;
        },
        get start() {
          return start;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        },
        get sorted() {
          return sorted;
        },
        get parent() {
          return parent;
        },
        get size() {
          return size;
        },
        get critical() {
          return critical;
        },
        get pseudo() {
          return pseudo;
        }
      }));
      if (a === b) {
        recordStep(24, () => ({
          get u() {
            return u;
          },
          get v() {
            return v;
          },
          get id() {
            return id;
          },
          get a() {
            return a;
          },
          get b() {
            return b;
          },
          get end() {
            return end;
          },
          get graph() {
            return graph;
          },
          get eligible() {
            return eligible;
          },
          get start() {
            return start;
          },
          get n() {
            return n;
          },
          get edges() {
            return edges;
          },
          get sorted() {
            return sorted;
          },
          get parent() {
            return parent;
          },
          get size() {
            return size;
          },
          get critical() {
            return critical;
          },
          get pseudo() {
            return pseudo;
          }
        }));
        continue;
      }
      recordStep(25, () => ({
        get u() {
          return u;
        },
        get v() {
          return v;
        },
        get id() {
          return id;
        },
        get a() {
          return a;
        },
        get b() {
          return b;
        },
        get end() {
          return end;
        },
        get graph() {
          return graph;
        },
        get eligible() {
          return eligible;
        },
        get start() {
          return start;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        },
        get sorted() {
          return sorted;
        },
        get parent() {
          return parent;
        },
        get size() {
          return size;
        },
        get critical() {
          return critical;
        },
        get pseudo() {
          return pseudo;
        }
      }));
      if (!graph.has(a)) {
        recordStep(25, () => ({
          get u() {
            return u;
          },
          get v() {
            return v;
          },
          get id() {
            return id;
          },
          get a() {
            return a;
          },
          get b() {
            return b;
          },
          get end() {
            return end;
          },
          get graph() {
            return graph;
          },
          get eligible() {
            return eligible;
          },
          get start() {
            return start;
          },
          get n() {
            return n;
          },
          get edges() {
            return edges;
          },
          get sorted() {
            return sorted;
          },
          get parent() {
            return parent;
          },
          get size() {
            return size;
          },
          get critical() {
            return critical;
          },
          get pseudo() {
            return pseudo;
          }
        }));
        graph.set(a, []);
      }
      recordStep(26, () => ({
        get u() {
          return u;
        },
        get v() {
          return v;
        },
        get id() {
          return id;
        },
        get a() {
          return a;
        },
        get b() {
          return b;
        },
        get end() {
          return end;
        },
        get graph() {
          return graph;
        },
        get eligible() {
          return eligible;
        },
        get start() {
          return start;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        },
        get sorted() {
          return sorted;
        },
        get parent() {
          return parent;
        },
        get size() {
          return size;
        },
        get critical() {
          return critical;
        },
        get pseudo() {
          return pseudo;
        }
      }));
      if (!graph.has(b)) {
        recordStep(26, () => ({
          get u() {
            return u;
          },
          get v() {
            return v;
          },
          get id() {
            return id;
          },
          get a() {
            return a;
          },
          get b() {
            return b;
          },
          get end() {
            return end;
          },
          get graph() {
            return graph;
          },
          get eligible() {
            return eligible;
          },
          get start() {
            return start;
          },
          get n() {
            return n;
          },
          get edges() {
            return edges;
          },
          get sorted() {
            return sorted;
          },
          get parent() {
            return parent;
          },
          get size() {
            return size;
          },
          get critical() {
            return critical;
          },
          get pseudo() {
            return pseudo;
          }
        }));
        graph.set(b, []);
      }
      recordStep(27, () => ({
        get u() {
          return u;
        },
        get v() {
          return v;
        },
        get id() {
          return id;
        },
        get a() {
          return a;
        },
        get b() {
          return b;
        },
        get end() {
          return end;
        },
        get graph() {
          return graph;
        },
        get eligible() {
          return eligible;
        },
        get start() {
          return start;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        },
        get sorted() {
          return sorted;
        },
        get parent() {
          return parent;
        },
        get size() {
          return size;
        },
        get critical() {
          return critical;
        },
        get pseudo() {
          return pseudo;
        }
      }));
      graph.get(a).push([b, id]);
      recordStep(28, () => ({
        get u() {
          return u;
        },
        get v() {
          return v;
        },
        get id() {
          return id;
        },
        get a() {
          return a;
        },
        get b() {
          return b;
        },
        get end() {
          return end;
        },
        get graph() {
          return graph;
        },
        get eligible() {
          return eligible;
        },
        get start() {
          return start;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        },
        get sorted() {
          return sorted;
        },
        get parent() {
          return parent;
        },
        get size() {
          return size;
        },
        get critical() {
          return critical;
        },
        get pseudo() {
          return pseudo;
        }
      }));
      graph.get(b).push([a, id]);
      recordStep(29, () => ({
        get u() {
          return u;
        },
        get v() {
          return v;
        },
        get id() {
          return id;
        },
        get a() {
          return a;
        },
        get b() {
          return b;
        },
        get end() {
          return end;
        },
        get graph() {
          return graph;
        },
        get eligible() {
          return eligible;
        },
        get start() {
          return start;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        },
        get sorted() {
          return sorted;
        },
        get parent() {
          return parent;
        },
        get size() {
          return size;
        },
        get critical() {
          return critical;
        },
        get pseudo() {
          return pseudo;
        }
      }));
      eligible.push(id);
    }
    recordStep(31, () => ({
      get end() {
        return end;
      },
      get graph() {
        return graph;
      },
      get eligible() {
        return eligible;
      },
      get start() {
        return start;
      },
      get n() {
        return n;
      },
      get edges() {
        return edges;
      },
      get sorted() {
        return sorted;
      },
      get parent() {
        return parent;
      },
      get size() {
        return size;
      },
      get critical() {
        return critical;
      },
      get pseudo() {
        return pseudo;
      }
    }));
    const seen = new Map(),
      low = new Map(),
      bridges = new Set();
    recordStep(34, () => ({
      get end() {
        return end;
      },
      get graph() {
        return graph;
      },
      get eligible() {
        return eligible;
      },
      get seen() {
        return seen;
      },
      get low() {
        return low;
      },
      get bridges() {
        return bridges;
      },
      get start() {
        return start;
      },
      get n() {
        return n;
      },
      get edges() {
        return edges;
      },
      get sorted() {
        return sorted;
      },
      get parent() {
        return parent;
      },
      get size() {
        return size;
      },
      get critical() {
        return critical;
      },
      get pseudo() {
        return pseudo;
      }
    }));
    let clock = 0;
    function visit(u, via) {
      recordStep(36, () => ({
        get u() {
          return u;
        },
        get via() {
          return via;
        },
        get end() {
          return end;
        },
        get graph() {
          return graph;
        },
        get eligible() {
          return eligible;
        },
        get seen() {
          return seen;
        },
        get low() {
          return low;
        },
        get bridges() {
          return bridges;
        },
        get clock() {
          return clock;
        },
        get start() {
          return start;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        },
        get sorted() {
          return sorted;
        },
        get parent() {
          return parent;
        },
        get size() {
          return size;
        },
        get critical() {
          return critical;
        },
        get pseudo() {
          return pseudo;
        }
      }));
      seen.set(u, ++clock);
      recordStep(37, () => ({
        get u() {
          return u;
        },
        get via() {
          return via;
        },
        get end() {
          return end;
        },
        get graph() {
          return graph;
        },
        get eligible() {
          return eligible;
        },
        get seen() {
          return seen;
        },
        get low() {
          return low;
        },
        get bridges() {
          return bridges;
        },
        get clock() {
          return clock;
        },
        get start() {
          return start;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        },
        get sorted() {
          return sorted;
        },
        get parent() {
          return parent;
        },
        get size() {
          return size;
        },
        get critical() {
          return critical;
        },
        get pseudo() {
          return pseudo;
        }
      }));
      low.set(u, clock);
      recordStep(38, () => ({
        get u() {
          return u;
        },
        get via() {
          return via;
        },
        get end() {
          return end;
        },
        get graph() {
          return graph;
        },
        get eligible() {
          return eligible;
        },
        get seen() {
          return seen;
        },
        get low() {
          return low;
        },
        get bridges() {
          return bridges;
        },
        get clock() {
          return clock;
        },
        get start() {
          return start;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        },
        get sorted() {
          return sorted;
        },
        get parent() {
          return parent;
        },
        get size() {
          return size;
        },
        get critical() {
          return critical;
        },
        get pseudo() {
          return pseudo;
        }
      }));
      for (const [v, id] of graph.get(u)) {
        recordStep(39, () => ({
          get v() {
            return v;
          },
          get id() {
            return id;
          },
          get u() {
            return u;
          },
          get via() {
            return via;
          },
          get end() {
            return end;
          },
          get graph() {
            return graph;
          },
          get eligible() {
            return eligible;
          },
          get seen() {
            return seen;
          },
          get low() {
            return low;
          },
          get bridges() {
            return bridges;
          },
          get clock() {
            return clock;
          },
          get start() {
            return start;
          },
          get n() {
            return n;
          },
          get edges() {
            return edges;
          },
          get sorted() {
            return sorted;
          },
          get parent() {
            return parent;
          },
          get size() {
            return size;
          },
          get critical() {
            return critical;
          },
          get pseudo() {
            return pseudo;
          }
        }));
        if (id === via) {
          recordStep(39, () => ({
            get v() {
              return v;
            },
            get id() {
              return id;
            },
            get u() {
              return u;
            },
            get via() {
              return via;
            },
            get end() {
              return end;
            },
            get graph() {
              return graph;
            },
            get eligible() {
              return eligible;
            },
            get seen() {
              return seen;
            },
            get low() {
              return low;
            },
            get bridges() {
              return bridges;
            },
            get clock() {
              return clock;
            },
            get start() {
              return start;
            },
            get n() {
              return n;
            },
            get edges() {
              return edges;
            },
            get sorted() {
              return sorted;
            },
            get parent() {
              return parent;
            },
            get size() {
              return size;
            },
            get critical() {
              return critical;
            },
            get pseudo() {
              return pseudo;
            }
          }));
          continue;
        }
        recordStep(40, () => ({
          get v() {
            return v;
          },
          get id() {
            return id;
          },
          get u() {
            return u;
          },
          get via() {
            return via;
          },
          get end() {
            return end;
          },
          get graph() {
            return graph;
          },
          get eligible() {
            return eligible;
          },
          get seen() {
            return seen;
          },
          get low() {
            return low;
          },
          get bridges() {
            return bridges;
          },
          get clock() {
            return clock;
          },
          get start() {
            return start;
          },
          get n() {
            return n;
          },
          get edges() {
            return edges;
          },
          get sorted() {
            return sorted;
          },
          get parent() {
            return parent;
          },
          get size() {
            return size;
          },
          get critical() {
            return critical;
          },
          get pseudo() {
            return pseudo;
          }
        }));
        if (!seen.has(v)) {
          recordStep(41, () => ({
            get v() {
              return v;
            },
            get id() {
              return id;
            },
            get u() {
              return u;
            },
            get via() {
              return via;
            },
            get end() {
              return end;
            },
            get graph() {
              return graph;
            },
            get eligible() {
              return eligible;
            },
            get seen() {
              return seen;
            },
            get low() {
              return low;
            },
            get bridges() {
              return bridges;
            },
            get clock() {
              return clock;
            },
            get start() {
              return start;
            },
            get n() {
              return n;
            },
            get edges() {
              return edges;
            },
            get sorted() {
              return sorted;
            },
            get parent() {
              return parent;
            },
            get size() {
              return size;
            },
            get critical() {
              return critical;
            },
            get pseudo() {
              return pseudo;
            }
          }));
          visit(v, id);
          recordStep(42, () => ({
            get v() {
              return v;
            },
            get id() {
              return id;
            },
            get u() {
              return u;
            },
            get via() {
              return via;
            },
            get end() {
              return end;
            },
            get graph() {
              return graph;
            },
            get eligible() {
              return eligible;
            },
            get seen() {
              return seen;
            },
            get low() {
              return low;
            },
            get bridges() {
              return bridges;
            },
            get clock() {
              return clock;
            },
            get start() {
              return start;
            },
            get n() {
              return n;
            },
            get edges() {
              return edges;
            },
            get sorted() {
              return sorted;
            },
            get parent() {
              return parent;
            },
            get size() {
              return size;
            },
            get critical() {
              return critical;
            },
            get pseudo() {
              return pseudo;
            }
          }));
          low.set(u, Math.min(low.get(u), low.get(v)));
          recordStep(43, () => ({
            get v() {
              return v;
            },
            get id() {
              return id;
            },
            get u() {
              return u;
            },
            get via() {
              return via;
            },
            get end() {
              return end;
            },
            get graph() {
              return graph;
            },
            get eligible() {
              return eligible;
            },
            get seen() {
              return seen;
            },
            get low() {
              return low;
            },
            get bridges() {
              return bridges;
            },
            get clock() {
              return clock;
            },
            get start() {
              return start;
            },
            get n() {
              return n;
            },
            get edges() {
              return edges;
            },
            get sorted() {
              return sorted;
            },
            get parent() {
              return parent;
            },
            get size() {
              return size;
            },
            get critical() {
              return critical;
            },
            get pseudo() {
              return pseudo;
            }
          }));
          if (low.get(v) > seen.get(u)) {
            recordStep(43, () => ({
              get v() {
                return v;
              },
              get id() {
                return id;
              },
              get u() {
                return u;
              },
              get via() {
                return via;
              },
              get end() {
                return end;
              },
              get graph() {
                return graph;
              },
              get eligible() {
                return eligible;
              },
              get seen() {
                return seen;
              },
              get low() {
                return low;
              },
              get bridges() {
                return bridges;
              },
              get clock() {
                return clock;
              },
              get start() {
                return start;
              },
              get n() {
                return n;
              },
              get edges() {
                return edges;
              },
              get sorted() {
                return sorted;
              },
              get parent() {
                return parent;
              },
              get size() {
                return size;
              },
              get critical() {
                return critical;
              },
              get pseudo() {
                return pseudo;
              }
            }));
            bridges.add(id);
          }
        } else {
          recordStep(44, () => ({
            get v() {
              return v;
            },
            get id() {
              return id;
            },
            get u() {
              return u;
            },
            get via() {
              return via;
            },
            get end() {
              return end;
            },
            get graph() {
              return graph;
            },
            get eligible() {
              return eligible;
            },
            get seen() {
              return seen;
            },
            get low() {
              return low;
            },
            get bridges() {
              return bridges;
            },
            get clock() {
              return clock;
            },
            get start() {
              return start;
            },
            get n() {
              return n;
            },
            get edges() {
              return edges;
            },
            get sorted() {
              return sorted;
            },
            get parent() {
              return parent;
            },
            get size() {
              return size;
            },
            get critical() {
              return critical;
            },
            get pseudo() {
              return pseudo;
            }
          }));
          low.set(u, Math.min(low.get(u), seen.get(v)));
        }
      }
    }
    recordStep(47, () => ({
      get end() {
        return end;
      },
      get graph() {
        return graph;
      },
      get eligible() {
        return eligible;
      },
      get seen() {
        return seen;
      },
      get low() {
        return low;
      },
      get bridges() {
        return bridges;
      },
      get clock() {
        return clock;
      },
      get start() {
        return start;
      },
      get n() {
        return n;
      },
      get edges() {
        return edges;
      },
      get sorted() {
        return sorted;
      },
      get parent() {
        return parent;
      },
      get size() {
        return size;
      },
      get critical() {
        return critical;
      },
      get pseudo() {
        return pseudo;
      }
    }));
    for (const u of graph.keys()) {
      recordStep(47, () => ({
        get u() {
          return u;
        },
        get end() {
          return end;
        },
        get graph() {
          return graph;
        },
        get eligible() {
          return eligible;
        },
        get seen() {
          return seen;
        },
        get low() {
          return low;
        },
        get bridges() {
          return bridges;
        },
        get clock() {
          return clock;
        },
        get start() {
          return start;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        },
        get sorted() {
          return sorted;
        },
        get parent() {
          return parent;
        },
        get size() {
          return size;
        },
        get critical() {
          return critical;
        },
        get pseudo() {
          return pseudo;
        }
      }));
      if (!seen.has(u)) {
        recordStep(47, () => ({
          get u() {
            return u;
          },
          get end() {
            return end;
          },
          get graph() {
            return graph;
          },
          get eligible() {
            return eligible;
          },
          get seen() {
            return seen;
          },
          get low() {
            return low;
          },
          get bridges() {
            return bridges;
          },
          get clock() {
            return clock;
          },
          get start() {
            return start;
          },
          get n() {
            return n;
          },
          get edges() {
            return edges;
          },
          get sorted() {
            return sorted;
          },
          get parent() {
            return parent;
          },
          get size() {
            return size;
          },
          get critical() {
            return critical;
          },
          get pseudo() {
            return pseudo;
          }
        }));
        visit(u, -1);
      }
    }
    recordStep(48, () => ({
      get end() {
        return end;
      },
      get graph() {
        return graph;
      },
      get eligible() {
        return eligible;
      },
      get seen() {
        return seen;
      },
      get low() {
        return low;
      },
      get bridges() {
        return bridges;
      },
      get clock() {
        return clock;
      },
      get start() {
        return start;
      },
      get n() {
        return n;
      },
      get edges() {
        return edges;
      },
      get sorted() {
        return sorted;
      },
      get parent() {
        return parent;
      },
      get size() {
        return size;
      },
      get critical() {
        return critical;
      },
      get pseudo() {
        return pseudo;
      }
    }));
    for (const id of eligible) {
      recordStep(49, () => ({
        get id() {
          return id;
        },
        get end() {
          return end;
        },
        get graph() {
          return graph;
        },
        get eligible() {
          return eligible;
        },
        get seen() {
          return seen;
        },
        get low() {
          return low;
        },
        get bridges() {
          return bridges;
        },
        get clock() {
          return clock;
        },
        get start() {
          return start;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        },
        get sorted() {
          return sorted;
        },
        get parent() {
          return parent;
        },
        get size() {
          return size;
        },
        get critical() {
          return critical;
        },
        get pseudo() {
          return pseudo;
        }
      }));
      if (bridges.has(id)) {
        recordStep(49, () => ({
          get id() {
            return id;
          },
          get end() {
            return end;
          },
          get graph() {
            return graph;
          },
          get eligible() {
            return eligible;
          },
          get seen() {
            return seen;
          },
          get low() {
            return low;
          },
          get bridges() {
            return bridges;
          },
          get clock() {
            return clock;
          },
          get start() {
            return start;
          },
          get n() {
            return n;
          },
          get edges() {
            return edges;
          },
          get sorted() {
            return sorted;
          },
          get parent() {
            return parent;
          },
          get size() {
            return size;
          },
          get critical() {
            return critical;
          },
          get pseudo() {
            return pseudo;
          }
        }));
        critical.push(id);
      } else {
        recordStep(50, () => ({
          get id() {
            return id;
          },
          get end() {
            return end;
          },
          get graph() {
            return graph;
          },
          get eligible() {
            return eligible;
          },
          get seen() {
            return seen;
          },
          get low() {
            return low;
          },
          get bridges() {
            return bridges;
          },
          get clock() {
            return clock;
          },
          get start() {
            return start;
          },
          get n() {
            return n;
          },
          get edges() {
            return edges;
          },
          get sorted() {
            return sorted;
          },
          get parent() {
            return parent;
          },
          get size() {
            return size;
          },
          get critical() {
            return critical;
          },
          get pseudo() {
            return pseudo;
          }
        }));
        pseudo.push(id);
      }
      recordStep(51, () => ({
        get id() {
          return id;
        },
        get end() {
          return end;
        },
        get graph() {
          return graph;
        },
        get eligible() {
          return eligible;
        },
        get seen() {
          return seen;
        },
        get low() {
          return low;
        },
        get bridges() {
          return bridges;
        },
        get clock() {
          return clock;
        },
        get start() {
          return start;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        },
        get sorted() {
          return sorted;
        },
        get parent() {
          return parent;
        },
        get size() {
          return size;
        },
        get critical() {
          return critical;
        },
        get pseudo() {
          return pseudo;
        }
      }));
      let a = root(edges[id][0]),
        b = root(edges[id][1]);
      recordStep(53, () => ({
        get a() {
          return a;
        },
        get b() {
          return b;
        },
        get id() {
          return id;
        },
        get end() {
          return end;
        },
        get graph() {
          return graph;
        },
        get eligible() {
          return eligible;
        },
        get seen() {
          return seen;
        },
        get low() {
          return low;
        },
        get bridges() {
          return bridges;
        },
        get clock() {
          return clock;
        },
        get start() {
          return start;
        },
        get n() {
          return n;
        },
        get edges() {
          return edges;
        },
        get sorted() {
          return sorted;
        },
        get parent() {
          return parent;
        },
        get size() {
          return size;
        },
        get critical() {
          return critical;
        },
        get pseudo() {
          return pseudo;
        }
      }));
      if (a !== b) {
        recordStep(54, () => ({
          get a() {
            return a;
          },
          get b() {
            return b;
          },
          get id() {
            return id;
          },
          get end() {
            return end;
          },
          get graph() {
            return graph;
          },
          get eligible() {
            return eligible;
          },
          get seen() {
            return seen;
          },
          get low() {
            return low;
          },
          get bridges() {
            return bridges;
          },
          get clock() {
            return clock;
          },
          get start() {
            return start;
          },
          get n() {
            return n;
          },
          get edges() {
            return edges;
          },
          get sorted() {
            return sorted;
          },
          get parent() {
            return parent;
          },
          get size() {
            return size;
          },
          get critical() {
            return critical;
          },
          get pseudo() {
            return pseudo;
          }
        }));
        if (size[a] < size[b]) {
          recordStep(54, () => ({
            get a() {
              return a;
            },
            get b() {
              return b;
            },
            get id() {
              return id;
            },
            get end() {
              return end;
            },
            get graph() {
              return graph;
            },
            get eligible() {
              return eligible;
            },
            get seen() {
              return seen;
            },
            get low() {
              return low;
            },
            get bridges() {
              return bridges;
            },
            get clock() {
              return clock;
            },
            get start() {
              return start;
            },
            get n() {
              return n;
            },
            get edges() {
              return edges;
            },
            get sorted() {
              return sorted;
            },
            get parent() {
              return parent;
            },
            get size() {
              return size;
            },
            get critical() {
              return critical;
            },
            get pseudo() {
              return pseudo;
            }
          }));
          [a, b] = [b, a];
        }
        recordStep(55, () => ({
          get a() {
            return a;
          },
          get b() {
            return b;
          },
          get id() {
            return id;
          },
          get end() {
            return end;
          },
          get graph() {
            return graph;
          },
          get eligible() {
            return eligible;
          },
          get seen() {
            return seen;
          },
          get low() {
            return low;
          },
          get bridges() {
            return bridges;
          },
          get clock() {
            return clock;
          },
          get start() {
            return start;
          },
          get n() {
            return n;
          },
          get edges() {
            return edges;
          },
          get sorted() {
            return sorted;
          },
          get parent() {
            return parent;
          },
          get size() {
            return size;
          },
          get critical() {
            return critical;
          },
          get pseudo() {
            return pseudo;
          }
        }));
        parent[b] = a;
        recordStep(56, () => ({
          get a() {
            return a;
          },
          get b() {
            return b;
          },
          get id() {
            return id;
          },
          get end() {
            return end;
          },
          get graph() {
            return graph;
          },
          get eligible() {
            return eligible;
          },
          get seen() {
            return seen;
          },
          get low() {
            return low;
          },
          get bridges() {
            return bridges;
          },
          get clock() {
            return clock;
          },
          get start() {
            return start;
          },
          get n() {
            return n;
          },
          get edges() {
            return edges;
          },
          get sorted() {
            return sorted;
          },
          get parent() {
            return parent;
          },
          get size() {
            return size;
          },
          get critical() {
            return critical;
          },
          get pseudo() {
            return pseudo;
          }
        }));
        size[a] += size[b];
      }
    }
    recordStep(59, () => ({
      get end() {
        return end;
      },
      get graph() {
        return graph;
      },
      get eligible() {
        return eligible;
      },
      get seen() {
        return seen;
      },
      get low() {
        return low;
      },
      get bridges() {
        return bridges;
      },
      get clock() {
        return clock;
      },
      get start() {
        return start;
      },
      get n() {
        return n;
      },
      get edges() {
        return edges;
      },
      get sorted() {
        return sorted;
      },
      get parent() {
        return parent;
      },
      get size() {
        return size;
      },
      get critical() {
        return critical;
      },
      get pseudo() {
        return pseudo;
      }
    }));
    start = end;
  }
  recordStep(61, () => ({
    get n() {
      return n;
    },
    get edges() {
      return edges;
    },
    get sorted() {
      return sorted;
    },
    get parent() {
      return parent;
    },
    get size() {
      return size;
    },
    get critical() {
      return critical;
    },
    get pseudo() {
      return pseudo;
    }
  }));
  return [critical, pseudo];
}
return findCriticalAndPseudoCriticalEdges;
},
  778(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function swimInWater(grid) {
  recordStep(2, () => ({
    get grid() {
      return grid;
    }
  }));
  const n = grid.length;
  recordStep(3, () => ({
    get grid() {
      return grid;
    },
    get n() {
      return n;
    }
  }));
  const m = n * n;
  recordStep(4, () => ({
    get grid() {
      return grid;
    },
    get n() {
      return n;
    },
    get m() {
      return m;
    }
  }));
  const p = Array.from({
    length: m
  }, (_, i) => i);
  recordStep(5, () => ({
    get grid() {
      return grid;
    },
    get n() {
      return n;
    },
    get m() {
      return m;
    },
    get p() {
      return p;
    }
  }));
  const hi = new Array(m);
  recordStep(6, () => ({
    get grid() {
      return grid;
    },
    get n() {
      return n;
    },
    get m() {
      return m;
    },
    get p() {
      return p;
    },
    get hi() {
      return hi;
    }
  }));
  const find = x => p[x] === x ? x : p[x] = find(p[x]);
  recordStep(7, () => ({
    get grid() {
      return grid;
    },
    get n() {
      return n;
    },
    get m() {
      return m;
    },
    get p() {
      return p;
    },
    get hi() {
      return hi;
    },
    get find() {
      return find;
    }
  }));
  for (let i = 0; i < n; ++i) {
    recordStep(8, () => ({
      get i() {
        return i;
      },
      get grid() {
        return grid;
      },
      get n() {
        return n;
      },
      get m() {
        return m;
      },
      get p() {
        return p;
      },
      get hi() {
        return hi;
      },
      get find() {
        return find;
      }
    }));
    for (let j = 0; j < n; ++j) {
      recordStep(9, () => ({
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get grid() {
          return grid;
        },
        get n() {
          return n;
        },
        get m() {
          return m;
        },
        get p() {
          return p;
        },
        get hi() {
          return hi;
        },
        get find() {
          return find;
        }
      }));
      hi[grid[i][j]] = i * n + j;
    }
  }
  recordStep(12, () => ({
    get grid() {
      return grid;
    },
    get n() {
      return n;
    },
    get m() {
      return m;
    },
    get p() {
      return p;
    },
    get hi() {
      return hi;
    },
    get find() {
      return find;
    }
  }));
  const dirs = [-1, 0, 1, 0, -1];
  recordStep(13, () => ({
    get grid() {
      return grid;
    },
    get n() {
      return n;
    },
    get m() {
      return m;
    },
    get p() {
      return p;
    },
    get hi() {
      return hi;
    },
    get find() {
      return find;
    },
    get dirs() {
      return dirs;
    }
  }));
  for (let t = 0; t < m; ++t) {
    recordStep(14, () => ({
      get t() {
        return t;
      },
      get grid() {
        return grid;
      },
      get n() {
        return n;
      },
      get m() {
        return m;
      },
      get p() {
        return p;
      },
      get hi() {
        return hi;
      },
      get find() {
        return find;
      },
      get dirs() {
        return dirs;
      }
    }));
    const id = hi[t];
    recordStep(15, () => ({
      get id() {
        return id;
      },
      get t() {
        return t;
      },
      get grid() {
        return grid;
      },
      get n() {
        return n;
      },
      get m() {
        return m;
      },
      get p() {
        return p;
      },
      get hi() {
        return hi;
      },
      get find() {
        return find;
      },
      get dirs() {
        return dirs;
      }
    }));
    const x = Math.floor(id / n);
    recordStep(16, () => ({
      get id() {
        return id;
      },
      get x() {
        return x;
      },
      get t() {
        return t;
      },
      get grid() {
        return grid;
      },
      get n() {
        return n;
      },
      get m() {
        return m;
      },
      get p() {
        return p;
      },
      get hi() {
        return hi;
      },
      get find() {
        return find;
      },
      get dirs() {
        return dirs;
      }
    }));
    const y = id % n;
    recordStep(17, () => ({
      get id() {
        return id;
      },
      get x() {
        return x;
      },
      get y() {
        return y;
      },
      get t() {
        return t;
      },
      get grid() {
        return grid;
      },
      get n() {
        return n;
      },
      get m() {
        return m;
      },
      get p() {
        return p;
      },
      get hi() {
        return hi;
      },
      get find() {
        return find;
      },
      get dirs() {
        return dirs;
      }
    }));
    for (let k = 0; k < 4; ++k) {
      recordStep(18, () => ({
        get k() {
          return k;
        },
        get id() {
          return id;
        },
        get x() {
          return x;
        },
        get y() {
          return y;
        },
        get t() {
          return t;
        },
        get grid() {
          return grid;
        },
        get n() {
          return n;
        },
        get m() {
          return m;
        },
        get p() {
          return p;
        },
        get hi() {
          return hi;
        },
        get find() {
          return find;
        },
        get dirs() {
          return dirs;
        }
      }));
      const nx = x + dirs[k];
      recordStep(19, () => ({
        get nx() {
          return nx;
        },
        get k() {
          return k;
        },
        get id() {
          return id;
        },
        get x() {
          return x;
        },
        get y() {
          return y;
        },
        get t() {
          return t;
        },
        get grid() {
          return grid;
        },
        get n() {
          return n;
        },
        get m() {
          return m;
        },
        get p() {
          return p;
        },
        get hi() {
          return hi;
        },
        get find() {
          return find;
        },
        get dirs() {
          return dirs;
        }
      }));
      const ny = y + dirs[k + 1];
      recordStep(20, () => ({
        get nx() {
          return nx;
        },
        get ny() {
          return ny;
        },
        get k() {
          return k;
        },
        get id() {
          return id;
        },
        get x() {
          return x;
        },
        get y() {
          return y;
        },
        get t() {
          return t;
        },
        get grid() {
          return grid;
        },
        get n() {
          return n;
        },
        get m() {
          return m;
        },
        get p() {
          return p;
        },
        get hi() {
          return hi;
        },
        get find() {
          return find;
        },
        get dirs() {
          return dirs;
        }
      }));
      if (nx >= 0 && nx < n && ny >= 0 && ny < n && grid[nx][ny] <= t) {
        recordStep(21, () => ({
          get nx() {
            return nx;
          },
          get ny() {
            return ny;
          },
          get k() {
            return k;
          },
          get id() {
            return id;
          },
          get x() {
            return x;
          },
          get y() {
            return y;
          },
          get t() {
            return t;
          },
          get grid() {
            return grid;
          },
          get n() {
            return n;
          },
          get m() {
            return m;
          },
          get p() {
            return p;
          },
          get hi() {
            return hi;
          },
          get find() {
            return find;
          },
          get dirs() {
            return dirs;
          }
        }));
        p[find(x * n + y)] = find(nx * n + ny);
      }
    }
    recordStep(24, () => ({
      get id() {
        return id;
      },
      get x() {
        return x;
      },
      get y() {
        return y;
      },
      get t() {
        return t;
      },
      get grid() {
        return grid;
      },
      get n() {
        return n;
      },
      get m() {
        return m;
      },
      get p() {
        return p;
      },
      get hi() {
        return hi;
      },
      get find() {
        return find;
      },
      get dirs() {
        return dirs;
      }
    }));
    if (find(0) === find(m - 1)) {
      recordStep(25, () => ({
        get id() {
          return id;
        },
        get x() {
          return x;
        },
        get y() {
          return y;
        },
        get t() {
          return t;
        },
        get grid() {
          return grid;
        },
        get n() {
          return n;
        },
        get m() {
          return m;
        },
        get p() {
          return p;
        },
        get hi() {
          return hi;
        },
        get find() {
          return find;
        },
        get dirs() {
          return dirs;
        }
      }));
      return t;
    }
  }
  recordStep(28, () => ({
    get grid() {
      return grid;
    },
    get n() {
      return n;
    },
    get m() {
      return m;
    },
    get p() {
      return p;
    },
    get hi() {
      return hi;
    },
    get find() {
      return find;
    },
    get dirs() {
      return dirs;
    }
  }));
  return 0;
}
return swimInWater;
},
  1102(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function maximumMinimumPath(grid) {
  recordStep(2, () => ({
    get grid() {
      return grid;
    }
  }));
  const m = grid.length;
  recordStep(3, () => ({
    get grid() {
      return grid;
    },
    get m() {
      return m;
    }
  }));
  const n = grid[0].length;
  recordStep(4, () => ({
    get grid() {
      return grid;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    }
  }));
  const p = Array(m * n).fill(0).map((_, i) => i);
  recordStep(7, () => ({
    get grid() {
      return grid;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get p() {
      return p;
    }
  }));
  const q = [];
  recordStep(8, () => ({
    get grid() {
      return grid;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get p() {
      return p;
    },
    get q() {
      return q;
    }
  }));
  for (let i = 0; i < m; ++i) {
    recordStep(9, () => ({
      get i() {
        return i;
      },
      get grid() {
        return grid;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get p() {
        return p;
      },
      get q() {
        return q;
      }
    }));
    for (let j = 0; j < n; ++j) {
      recordStep(10, () => ({
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get grid() {
          return grid;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get p() {
          return p;
        },
        get q() {
          return q;
        }
      }));
      q.push([grid[i][j], i, j]);
    }
  }
  recordStep(13, () => ({
    get grid() {
      return grid;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get p() {
      return p;
    },
    get q() {
      return q;
    }
  }));
  q.sort((a, b) => b[0] - a[0]);
  recordStep(14, () => ({
    get grid() {
      return grid;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get p() {
      return p;
    },
    get q() {
      return q;
    }
  }));
  const find = x => {
    recordStep(15, () => ({
      get x() {
        return x;
      },
      get grid() {
        return grid;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get p() {
        return p;
      },
      get q() {
        return q;
      },
      get find() {
        return find;
      }
    }));
    if (p[x] !== x) {
      recordStep(16, () => ({
        get x() {
          return x;
        },
        get grid() {
          return grid;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get p() {
          return p;
        },
        get q() {
          return q;
        },
        get find() {
          return find;
        }
      }));
      p[x] = find(p[x]);
    }
    recordStep(18, () => ({
      get x() {
        return x;
      },
      get grid() {
        return grid;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get p() {
        return p;
      },
      get q() {
        return q;
      },
      get find() {
        return find;
      }
    }));
    return p[x];
  };
  recordStep(20, () => ({
    get grid() {
      return grid;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get p() {
      return p;
    },
    get q() {
      return q;
    },
    get find() {
      return find;
    }
  }));
  const dirs = [-1, 0, 1, 0, -1];
  recordStep(21, () => ({
    get grid() {
      return grid;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get p() {
      return p;
    },
    get q() {
      return q;
    },
    get find() {
      return find;
    },
    get dirs() {
      return dirs;
    }
  }));
  const vis = Array(m).fill(0).map(() => Array(n).fill(false));
  recordStep(24, () => ({
    get grid() {
      return grid;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get p() {
      return p;
    },
    get q() {
      return q;
    },
    get find() {
      return find;
    },
    get dirs() {
      return dirs;
    },
    get vis() {
      return vis;
    }
  }));
  let ans = 0;
  recordStep(25, () => ({
    get grid() {
      return grid;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get p() {
      return p;
    },
    get q() {
      return q;
    },
    get find() {
      return find;
    },
    get dirs() {
      return dirs;
    },
    get vis() {
      return vis;
    },
    get ans() {
      return ans;
    }
  }));
  for (let k = 0; find(0) !== find(m * n - 1); ++k) {
    recordStep(26, () => ({
      get k() {
        return k;
      },
      get grid() {
        return grid;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get p() {
        return p;
      },
      get q() {
        return q;
      },
      get find() {
        return find;
      },
      get dirs() {
        return dirs;
      },
      get vis() {
        return vis;
      },
      get ans() {
        return ans;
      }
    }));
    const [t, i, j] = q[k];
    recordStep(27, () => ({
      get t() {
        return t;
      },
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get k() {
        return k;
      },
      get grid() {
        return grid;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get p() {
        return p;
      },
      get q() {
        return q;
      },
      get find() {
        return find;
      },
      get dirs() {
        return dirs;
      },
      get vis() {
        return vis;
      },
      get ans() {
        return ans;
      }
    }));
    ans = t;
    recordStep(28, () => ({
      get t() {
        return t;
      },
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get k() {
        return k;
      },
      get grid() {
        return grid;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get p() {
        return p;
      },
      get q() {
        return q;
      },
      get find() {
        return find;
      },
      get dirs() {
        return dirs;
      },
      get vis() {
        return vis;
      },
      get ans() {
        return ans;
      }
    }));
    vis[i][j] = true;
    recordStep(29, () => ({
      get t() {
        return t;
      },
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get k() {
        return k;
      },
      get grid() {
        return grid;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get p() {
        return p;
      },
      get q() {
        return q;
      },
      get find() {
        return find;
      },
      get dirs() {
        return dirs;
      },
      get vis() {
        return vis;
      },
      get ans() {
        return ans;
      }
    }));
    for (let d = 0; d < 4; ++d) {
      recordStep(30, () => ({
        get d() {
          return d;
        },
        get t() {
          return t;
        },
        get i() {
          return i;
        },
        get j() {
          return j;
        },
        get k() {
          return k;
        },
        get grid() {
          return grid;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get p() {
          return p;
        },
        get q() {
          return q;
        },
        get find() {
          return find;
        },
        get dirs() {
          return dirs;
        },
        get vis() {
          return vis;
        },
        get ans() {
          return ans;
        }
      }));
      const [x, y] = [i + dirs[d], j + dirs[d + 1]];
      recordStep(31, () => ({
        get x() {
          return x;
        },
        get y() {
          return y;
        },
        get d() {
          return d;
        },
        get t() {
          return t;
        },
        get i() {
          return i;
        },
        get j() {
          return j;
        },
        get k() {
          return k;
        },
        get grid() {
          return grid;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get p() {
          return p;
        },
        get q() {
          return q;
        },
        get find() {
          return find;
        },
        get dirs() {
          return dirs;
        },
        get vis() {
          return vis;
        },
        get ans() {
          return ans;
        }
      }));
      if (x >= 0 && x < m && y >= 0 && y < n && vis[x][y]) {
        recordStep(32, () => ({
          get x() {
            return x;
          },
          get y() {
            return y;
          },
          get d() {
            return d;
          },
          get t() {
            return t;
          },
          get i() {
            return i;
          },
          get j() {
            return j;
          },
          get k() {
            return k;
          },
          get grid() {
            return grid;
          },
          get m() {
            return m;
          },
          get n() {
            return n;
          },
          get p() {
            return p;
          },
          get q() {
            return q;
          },
          get find() {
            return find;
          },
          get dirs() {
            return dirs;
          },
          get vis() {
            return vis;
          },
          get ans() {
            return ans;
          }
        }));
        p[find(i * n + j)] = find(x * n + y);
      }
    }
  }
  recordStep(36, () => ({
    get grid() {
      return grid;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get p() {
      return p;
    },
    get q() {
      return q;
    },
    get find() {
      return find;
    },
    get dirs() {
      return dirs;
    },
    get vis() {
      return vis;
    },
    get ans() {
      return ans;
    }
  }));
  return ans;
}
return maximumMinimumPath;
},
  208(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
class TrieNode {
  children;
  isEnd;
  constructor() {
    recordStep(5, () => ({
      instance: this
    }));
    this.children = new Array(26);
    recordStep(6, () => ({
      instance: this
    }));
    this.isEnd = false;
  }
}
class Trie {
  root;
  constructor() {
    recordStep(12, () => ({
      instance: this
    }));
    this.root = new TrieNode();
  }
  insert(word) {
    recordStep(15, () => ({
      get word() {
        return word;
      },
      instance: this
    }));
    let head = this.root;
    recordStep(16, () => ({
      get word() {
        return word;
      },
      get head() {
        return head;
      },
      instance: this
    }));
    for (let char of word) {
      recordStep(17, () => ({
        get char() {
          return char;
        },
        get word() {
          return word;
        },
        get head() {
          return head;
        },
        instance: this
      }));
      let index = char.charCodeAt(0) - 97;
      recordStep(18, () => ({
        get index() {
          return index;
        },
        get char() {
          return char;
        },
        get word() {
          return word;
        },
        get head() {
          return head;
        },
        instance: this
      }));
      if (!head.children[index]) {
        recordStep(19, () => ({
          get index() {
            return index;
          },
          get char() {
            return char;
          },
          get word() {
            return word;
          },
          get head() {
            return head;
          },
          instance: this
        }));
        head.children[index] = new TrieNode();
      }
      recordStep(21, () => ({
        get index() {
          return index;
        },
        get char() {
          return char;
        },
        get word() {
          return word;
        },
        get head() {
          return head;
        },
        instance: this
      }));
      head = head.children[index];
    }
    recordStep(23, () => ({
      get word() {
        return word;
      },
      get head() {
        return head;
      },
      instance: this
    }));
    head.isEnd = true;
  }
  search(word) {
    recordStep(26, () => ({
      get word() {
        return word;
      },
      instance: this
    }));
    let head = this.searchPrefix(word);
    recordStep(27, () => ({
      get word() {
        return word;
      },
      get head() {
        return head;
      },
      instance: this
    }));
    return head != null && head.isEnd;
  }
  startsWith(prefix) {
    recordStep(30, () => ({
      get prefix() {
        return prefix;
      },
      instance: this
    }));
    return this.searchPrefix(prefix) != null;
  }
  searchPrefix(prefix) {
    recordStep(33, () => ({
      get prefix() {
        return prefix;
      },
      instance: this
    }));
    let head = this.root;
    recordStep(34, () => ({
      get prefix() {
        return prefix;
      },
      get head() {
        return head;
      },
      instance: this
    }));
    for (let char of prefix) {
      recordStep(35, () => ({
        get char() {
          return char;
        },
        get prefix() {
          return prefix;
        },
        get head() {
          return head;
        },
        instance: this
      }));
      let index = char.charCodeAt(0) - 97;
      recordStep(36, () => ({
        get index() {
          return index;
        },
        get char() {
          return char;
        },
        get prefix() {
          return prefix;
        },
        get head() {
          return head;
        },
        instance: this
      }));
      if (!head.children[index]) {
        recordStep(36, () => ({
          get index() {
            return index;
          },
          get char() {
            return char;
          },
          get prefix() {
            return prefix;
          },
          get head() {
            return head;
          },
          instance: this
        }));
        return null;
      }
      recordStep(37, () => ({
        get index() {
          return index;
        },
        get char() {
          return char;
        },
        get prefix() {
          return prefix;
        },
        get head() {
          return head;
        },
        instance: this
      }));
      head = head.children[index];
    }
    recordStep(39, () => ({
      get prefix() {
        return prefix;
      },
      get head() {
        return head;
      },
      instance: this
    }));
    return head;
  }
}
return Trie;
},
  211(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
class WordDictionary {
  constructor() {
    recordStep(3, () => ({
      instance: this
    }));
    this.root = new Map();
  }
  addWord(word) {
    recordStep(6, () => ({
      get word() {
        return word;
      },
      instance: this
    }));
    let node = this.root;
    recordStep(7, () => ({
      get word() {
        return word;
      },
      get node() {
        return node;
      },
      instance: this
    }));
    for (const ch of word) {
      recordStep(8, () => ({
        get ch() {
          return ch;
        },
        get word() {
          return word;
        },
        get node() {
          return node;
        },
        instance: this
      }));
      if (!node.has(ch)) {
        recordStep(8, () => ({
          get ch() {
            return ch;
          },
          get word() {
            return word;
          },
          get node() {
            return node;
          },
          instance: this
        }));
        node.set(ch, new Map());
      }
      recordStep(9, () => ({
        get ch() {
          return ch;
        },
        get word() {
          return word;
        },
        get node() {
          return node;
        },
        instance: this
      }));
      node = node.get(ch);
    }
    recordStep(11, () => ({
      get word() {
        return word;
      },
      get node() {
        return node;
      },
      instance: this
    }));
    node.set('$', true);
  }
  search(word) {
    function match(node, i) {
      recordStep(15, () => ({
        get node() {
          return node;
        },
        get i() {
          return i;
        },
        get word() {
          return word;
        },
        instance: this
      }));
      if (i === word.length) {
        recordStep(15, () => ({
          get node() {
            return node;
          },
          get i() {
            return i;
          },
          get word() {
            return word;
          },
          instance: this
        }));
        return node.has('$');
      }
      recordStep(16, () => ({
        get node() {
          return node;
        },
        get i() {
          return i;
        },
        get word() {
          return word;
        },
        instance: this
      }));
      if (word[i] !== '.') {
        recordStep(16, () => ({
          get node() {
            return node;
          },
          get i() {
            return i;
          },
          get word() {
            return word;
          },
          instance: this
        }));
        return node.has(word[i]) && match(node.get(word[i]), i + 1);
      }
      recordStep(17, () => ({
        get node() {
          return node;
        },
        get i() {
          return i;
        },
        get word() {
          return word;
        },
        instance: this
      }));
      for (const [letter, child] of node) {
        recordStep(18, () => ({
          get letter() {
            return letter;
          },
          get child() {
            return child;
          },
          get node() {
            return node;
          },
          get i() {
            return i;
          },
          get word() {
            return word;
          },
          instance: this
        }));
        if (letter !== '$' && match(child, i + 1)) {
          recordStep(18, () => ({
            get letter() {
              return letter;
            },
            get child() {
              return child;
            },
            get node() {
              return node;
            },
            get i() {
              return i;
            },
            get word() {
              return word;
            },
            instance: this
          }));
          return true;
        }
      }
      recordStep(20, () => ({
        get node() {
          return node;
        },
        get i() {
          return i;
        },
        get word() {
          return word;
        },
        instance: this
      }));
      return false;
    }
    recordStep(22, () => ({
      get word() {
        return word;
      },
      instance: this
    }));
    return match(this.root, 0);
  }
}
return WordDictionary;
},
  212(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
class Trie {
  children;
  ref;
  constructor() {
    recordStep(5, () => ({
      instance: this
    }));
    this.children = new Array(26);
    recordStep(6, () => ({
      instance: this
    }));
    this.ref = -1;
  }
  insert(w, ref) {
    recordStep(9, () => ({
      get w() {
        return w;
      },
      get ref() {
        return ref;
      },
      instance: this
    }));
    let node = this;
    recordStep(10, () => ({
      get w() {
        return w;
      },
      get ref() {
        return ref;
      },
      get node() {
        return node;
      },
      instance: this
    }));
    for (let i = 0; i < w.length; i++) {
      recordStep(11, () => ({
        get i() {
          return i;
        },
        get w() {
          return w;
        },
        get ref() {
          return ref;
        },
        get node() {
          return node;
        },
        instance: this
      }));
      const c = w.charCodeAt(i) - 97;
      recordStep(12, () => ({
        get c() {
          return c;
        },
        get i() {
          return i;
        },
        get w() {
          return w;
        },
        get ref() {
          return ref;
        },
        get node() {
          return node;
        },
        instance: this
      }));
      if (node.children[c] == null) {
        recordStep(13, () => ({
          get c() {
            return c;
          },
          get i() {
            return i;
          },
          get w() {
            return w;
          },
          get ref() {
            return ref;
          },
          get node() {
            return node;
          },
          instance: this
        }));
        node.children[c] = new Trie();
      }
      recordStep(15, () => ({
        get c() {
          return c;
        },
        get i() {
          return i;
        },
        get w() {
          return w;
        },
        get ref() {
          return ref;
        },
        get node() {
          return node;
        },
        instance: this
      }));
      node = node.children[c];
    }
    recordStep(17, () => ({
      get w() {
        return w;
      },
      get ref() {
        return ref;
      },
      get node() {
        return node;
      },
      instance: this
    }));
    node.ref = ref;
  }
}
function findWords(board, words) {
  recordStep(21, () => ({
    get board() {
      return board;
    },
    get words() {
      return words;
    }
  }));
  const tree = new Trie();
  recordStep(22, () => ({
    get board() {
      return board;
    },
    get words() {
      return words;
    },
    get tree() {
      return tree;
    }
  }));
  for (let i = 0; i < words.length; ++i) {
    recordStep(23, () => ({
      get i() {
        return i;
      },
      get board() {
        return board;
      },
      get words() {
        return words;
      },
      get tree() {
        return tree;
      }
    }));
    tree.insert(words[i], i);
  }
  recordStep(25, () => ({
    get board() {
      return board;
    },
    get words() {
      return words;
    },
    get tree() {
      return tree;
    }
  }));
  const m = board.length;
  recordStep(26, () => ({
    get board() {
      return board;
    },
    get words() {
      return words;
    },
    get tree() {
      return tree;
    },
    get m() {
      return m;
    }
  }));
  const n = board[0].length;
  recordStep(27, () => ({
    get board() {
      return board;
    },
    get words() {
      return words;
    },
    get tree() {
      return tree;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    }
  }));
  const ans = [];
  recordStep(28, () => ({
    get board() {
      return board;
    },
    get words() {
      return words;
    },
    get tree() {
      return tree;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get ans() {
      return ans;
    }
  }));
  const dirs = [-1, 0, 1, 0, -1];
  recordStep(29, () => ({
    get board() {
      return board;
    },
    get words() {
      return words;
    },
    get tree() {
      return tree;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get ans() {
      return ans;
    },
    get dirs() {
      return dirs;
    }
  }));
  const dfs = (node, i, j) => {
    recordStep(30, () => ({
      get node() {
        return node;
      },
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get board() {
        return board;
      },
      get words() {
        return words;
      },
      get tree() {
        return tree;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get ans() {
        return ans;
      },
      get dirs() {
        return dirs;
      },
      get dfs() {
        return dfs;
      }
    }));
    const idx = board[i][j].charCodeAt(0) - 97;
    recordStep(31, () => ({
      get node() {
        return node;
      },
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get idx() {
        return idx;
      },
      get board() {
        return board;
      },
      get words() {
        return words;
      },
      get tree() {
        return tree;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get ans() {
        return ans;
      },
      get dirs() {
        return dirs;
      },
      get dfs() {
        return dfs;
      }
    }));
    if (node.children[idx] == null) {
      recordStep(32, () => ({
        get node() {
          return node;
        },
        get i() {
          return i;
        },
        get j() {
          return j;
        },
        get idx() {
          return idx;
        },
        get board() {
          return board;
        },
        get words() {
          return words;
        },
        get tree() {
          return tree;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get ans() {
          return ans;
        },
        get dirs() {
          return dirs;
        },
        get dfs() {
          return dfs;
        }
      }));
      return;
    }
    recordStep(34, () => ({
      get node() {
        return node;
      },
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get idx() {
        return idx;
      },
      get board() {
        return board;
      },
      get words() {
        return words;
      },
      get tree() {
        return tree;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get ans() {
        return ans;
      },
      get dirs() {
        return dirs;
      },
      get dfs() {
        return dfs;
      }
    }));
    node = node.children[idx];
    recordStep(35, () => ({
      get node() {
        return node;
      },
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get idx() {
        return idx;
      },
      get board() {
        return board;
      },
      get words() {
        return words;
      },
      get tree() {
        return tree;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get ans() {
        return ans;
      },
      get dirs() {
        return dirs;
      },
      get dfs() {
        return dfs;
      }
    }));
    if (node.ref != -1) {
      recordStep(36, () => ({
        get node() {
          return node;
        },
        get i() {
          return i;
        },
        get j() {
          return j;
        },
        get idx() {
          return idx;
        },
        get board() {
          return board;
        },
        get words() {
          return words;
        },
        get tree() {
          return tree;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get ans() {
          return ans;
        },
        get dirs() {
          return dirs;
        },
        get dfs() {
          return dfs;
        }
      }));
      ans.push(words[node.ref]);
      recordStep(37, () => ({
        get node() {
          return node;
        },
        get i() {
          return i;
        },
        get j() {
          return j;
        },
        get idx() {
          return idx;
        },
        get board() {
          return board;
        },
        get words() {
          return words;
        },
        get tree() {
          return tree;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get ans() {
          return ans;
        },
        get dirs() {
          return dirs;
        },
        get dfs() {
          return dfs;
        }
      }));
      node.ref = -1;
    }
    recordStep(39, () => ({
      get node() {
        return node;
      },
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get idx() {
        return idx;
      },
      get board() {
        return board;
      },
      get words() {
        return words;
      },
      get tree() {
        return tree;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get ans() {
        return ans;
      },
      get dirs() {
        return dirs;
      },
      get dfs() {
        return dfs;
      }
    }));
    const c = board[i][j];
    recordStep(40, () => ({
      get node() {
        return node;
      },
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get idx() {
        return idx;
      },
      get c() {
        return c;
      },
      get board() {
        return board;
      },
      get words() {
        return words;
      },
      get tree() {
        return tree;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get ans() {
        return ans;
      },
      get dirs() {
        return dirs;
      },
      get dfs() {
        return dfs;
      }
    }));
    board[i][j] = '#';
    recordStep(41, () => ({
      get node() {
        return node;
      },
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get idx() {
        return idx;
      },
      get c() {
        return c;
      },
      get board() {
        return board;
      },
      get words() {
        return words;
      },
      get tree() {
        return tree;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get ans() {
        return ans;
      },
      get dirs() {
        return dirs;
      },
      get dfs() {
        return dfs;
      }
    }));
    for (let k = 0; k < 4; ++k) {
      recordStep(42, () => ({
        get k() {
          return k;
        },
        get node() {
          return node;
        },
        get i() {
          return i;
        },
        get j() {
          return j;
        },
        get idx() {
          return idx;
        },
        get c() {
          return c;
        },
        get board() {
          return board;
        },
        get words() {
          return words;
        },
        get tree() {
          return tree;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get ans() {
          return ans;
        },
        get dirs() {
          return dirs;
        },
        get dfs() {
          return dfs;
        }
      }));
      const x = i + dirs[k];
      recordStep(43, () => ({
        get x() {
          return x;
        },
        get k() {
          return k;
        },
        get node() {
          return node;
        },
        get i() {
          return i;
        },
        get j() {
          return j;
        },
        get idx() {
          return idx;
        },
        get c() {
          return c;
        },
        get board() {
          return board;
        },
        get words() {
          return words;
        },
        get tree() {
          return tree;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get ans() {
          return ans;
        },
        get dirs() {
          return dirs;
        },
        get dfs() {
          return dfs;
        }
      }));
      const y = j + dirs[k + 1];
      recordStep(44, () => ({
        get x() {
          return x;
        },
        get y() {
          return y;
        },
        get k() {
          return k;
        },
        get node() {
          return node;
        },
        get i() {
          return i;
        },
        get j() {
          return j;
        },
        get idx() {
          return idx;
        },
        get c() {
          return c;
        },
        get board() {
          return board;
        },
        get words() {
          return words;
        },
        get tree() {
          return tree;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get ans() {
          return ans;
        },
        get dirs() {
          return dirs;
        },
        get dfs() {
          return dfs;
        }
      }));
      if (x >= 0 && x < m && y >= 0 && y < n && board[x][y] != '#') {
        recordStep(45, () => ({
          get x() {
            return x;
          },
          get y() {
            return y;
          },
          get k() {
            return k;
          },
          get node() {
            return node;
          },
          get i() {
            return i;
          },
          get j() {
            return j;
          },
          get idx() {
            return idx;
          },
          get c() {
            return c;
          },
          get board() {
            return board;
          },
          get words() {
            return words;
          },
          get tree() {
            return tree;
          },
          get m() {
            return m;
          },
          get n() {
            return n;
          },
          get ans() {
            return ans;
          },
          get dirs() {
            return dirs;
          },
          get dfs() {
            return dfs;
          }
        }));
        dfs(node, x, y);
      }
    }
    recordStep(48, () => ({
      get node() {
        return node;
      },
      get i() {
        return i;
      },
      get j() {
        return j;
      },
      get idx() {
        return idx;
      },
      get c() {
        return c;
      },
      get board() {
        return board;
      },
      get words() {
        return words;
      },
      get tree() {
        return tree;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get ans() {
        return ans;
      },
      get dirs() {
        return dirs;
      },
      get dfs() {
        return dfs;
      }
    }));
    board[i][j] = c;
  };
  recordStep(50, () => ({
    get board() {
      return board;
    },
    get words() {
      return words;
    },
    get tree() {
      return tree;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get ans() {
      return ans;
    },
    get dirs() {
      return dirs;
    },
    get dfs() {
      return dfs;
    }
  }));
  for (let i = 0; i < m; ++i) {
    recordStep(51, () => ({
      get i() {
        return i;
      },
      get board() {
        return board;
      },
      get words() {
        return words;
      },
      get tree() {
        return tree;
      },
      get m() {
        return m;
      },
      get n() {
        return n;
      },
      get ans() {
        return ans;
      },
      get dirs() {
        return dirs;
      },
      get dfs() {
        return dfs;
      }
    }));
    for (let j = 0; j < n; ++j) {
      recordStep(52, () => ({
        get j() {
          return j;
        },
        get i() {
          return i;
        },
        get board() {
          return board;
        },
        get words() {
          return words;
        },
        get tree() {
          return tree;
        },
        get m() {
          return m;
        },
        get n() {
          return n;
        },
        get ans() {
          return ans;
        },
        get dirs() {
          return dirs;
        },
        get dfs() {
          return dfs;
        }
      }));
      dfs(tree, i, j);
    }
  }
  recordStep(55, () => ({
    get board() {
      return board;
    },
    get words() {
      return words;
    },
    get tree() {
      return tree;
    },
    get m() {
      return m;
    },
    get n() {
      return n;
    },
    get ans() {
      return ans;
    },
    get dirs() {
      return dirs;
    },
    get dfs() {
      return dfs;
    }
  }));
  return ans;
}
return findWords;
},
  648(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
class Trie {
  children;
  isEnd;
  constructor() {
    recordStep(5, () => ({
      instance: this
    }));
    this.children = new Array(26).fill(null);
    recordStep(6, () => ({
      instance: this
    }));
    this.isEnd = false;
  }
  insert(w) {
    recordStep(9, () => ({
      get w() {
        return w;
      },
      instance: this
    }));
    let node = this;
    recordStep(10, () => ({
      get w() {
        return w;
      },
      get node() {
        return node;
      },
      instance: this
    }));
    for (const c of w) {
      recordStep(11, () => ({
        get c() {
          return c;
        },
        get w() {
          return w;
        },
        get node() {
          return node;
        },
        instance: this
      }));
      const idx = c.charCodeAt(0) - 97;
      recordStep(12, () => ({
        get idx() {
          return idx;
        },
        get c() {
          return c;
        },
        get w() {
          return w;
        },
        get node() {
          return node;
        },
        instance: this
      }));
      if (!node.children[idx]) {
        recordStep(13, () => ({
          get idx() {
            return idx;
          },
          get c() {
            return c;
          },
          get w() {
            return w;
          },
          get node() {
            return node;
          },
          instance: this
        }));
        node.children[idx] = new Trie();
      }
      recordStep(15, () => ({
        get idx() {
          return idx;
        },
        get c() {
          return c;
        },
        get w() {
          return w;
        },
        get node() {
          return node;
        },
        instance: this
      }));
      node = node.children[idx];
    }
    recordStep(17, () => ({
      get w() {
        return w;
      },
      get node() {
        return node;
      },
      instance: this
    }));
    node.isEnd = true;
  }
  search(w) {
    recordStep(20, () => ({
      get w() {
        return w;
      },
      instance: this
    }));
    let node = this;
    recordStep(21, () => ({
      get w() {
        return w;
      },
      get node() {
        return node;
      },
      instance: this
    }));
    for (let i = 0; i < w.length; i++) {
      recordStep(22, () => ({
        get i() {
          return i;
        },
        get w() {
          return w;
        },
        get node() {
          return node;
        },
        instance: this
      }));
      const idx = w.charCodeAt(i) - 97;
      recordStep(23, () => ({
        get idx() {
          return idx;
        },
        get i() {
          return i;
        },
        get w() {
          return w;
        },
        get node() {
          return node;
        },
        instance: this
      }));
      if (!node.children[idx]) {
        recordStep(24, () => ({
          get idx() {
            return idx;
          },
          get i() {
            return i;
          },
          get w() {
            return w;
          },
          get node() {
            return node;
          },
          instance: this
        }));
        return w;
      }
      recordStep(26, () => ({
        get idx() {
          return idx;
        },
        get i() {
          return i;
        },
        get w() {
          return w;
        },
        get node() {
          return node;
        },
        instance: this
      }));
      node = node.children[idx];
      recordStep(27, () => ({
        get idx() {
          return idx;
        },
        get i() {
          return i;
        },
        get w() {
          return w;
        },
        get node() {
          return node;
        },
        instance: this
      }));
      if (node.isEnd) {
        recordStep(28, () => ({
          get idx() {
            return idx;
          },
          get i() {
            return i;
          },
          get w() {
            return w;
          },
          get node() {
            return node;
          },
          instance: this
        }));
        return w.slice(0, i + 1);
      }
    }
    recordStep(31, () => ({
      get w() {
        return w;
      },
      get node() {
        return node;
      },
      instance: this
    }));
    return w;
  }
}
function replaceWords(dictionary, sentence) {
  recordStep(35, () => ({
    get dictionary() {
      return dictionary;
    },
    get sentence() {
      return sentence;
    }
  }));
  const trie = new Trie();
  recordStep(36, () => ({
    get dictionary() {
      return dictionary;
    },
    get sentence() {
      return sentence;
    },
    get trie() {
      return trie;
    }
  }));
  for (const w of dictionary) {
    recordStep(37, () => ({
      get w() {
        return w;
      },
      get dictionary() {
        return dictionary;
      },
      get sentence() {
        return sentence;
      },
      get trie() {
        return trie;
      }
    }));
    trie.insert(w);
  }
  recordStep(39, () => ({
    get dictionary() {
      return dictionary;
    },
    get sentence() {
      return sentence;
    },
    get trie() {
      return trie;
    }
  }));
  return sentence.split(' ').map(w => trie.search(w)).join(' ');
}
return replaceWords;
},
  677(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
class Trie {
  children;
  val;
  constructor() {
    recordStep(5, () => ({
      instance: this
    }));
    this.children = new Array(26);
    recordStep(6, () => ({
      instance: this
    }));
    this.val = 0;
  }
  insert(w, x) {
    recordStep(9, () => ({
      get w() {
        return w;
      },
      get x() {
        return x;
      },
      instance: this
    }));
    let node = this;
    recordStep(10, () => ({
      get w() {
        return w;
      },
      get x() {
        return x;
      },
      get node() {
        return node;
      },
      instance: this
    }));
    for (const c of w) {
      recordStep(11, () => ({
        get c() {
          return c;
        },
        get w() {
          return w;
        },
        get x() {
          return x;
        },
        get node() {
          return node;
        },
        instance: this
      }));
      const i = c.charCodeAt(0) - 97;
      recordStep(12, () => ({
        get i() {
          return i;
        },
        get c() {
          return c;
        },
        get w() {
          return w;
        },
        get x() {
          return x;
        },
        get node() {
          return node;
        },
        instance: this
      }));
      if (!node.children[i]) {
        recordStep(13, () => ({
          get i() {
            return i;
          },
          get c() {
            return c;
          },
          get w() {
            return w;
          },
          get x() {
            return x;
          },
          get node() {
            return node;
          },
          instance: this
        }));
        node.children[i] = new Trie();
      }
      recordStep(15, () => ({
        get i() {
          return i;
        },
        get c() {
          return c;
        },
        get w() {
          return w;
        },
        get x() {
          return x;
        },
        get node() {
          return node;
        },
        instance: this
      }));
      node = node.children[i];
      recordStep(16, () => ({
        get i() {
          return i;
        },
        get c() {
          return c;
        },
        get w() {
          return w;
        },
        get x() {
          return x;
        },
        get node() {
          return node;
        },
        instance: this
      }));
      node.val += x;
    }
  }
  search(w) {
    recordStep(20, () => ({
      get w() {
        return w;
      },
      instance: this
    }));
    let node = this;
    recordStep(21, () => ({
      get w() {
        return w;
      },
      get node() {
        return node;
      },
      instance: this
    }));
    for (const c of w) {
      recordStep(22, () => ({
        get c() {
          return c;
        },
        get w() {
          return w;
        },
        get node() {
          return node;
        },
        instance: this
      }));
      const i = c.charCodeAt(0) - 97;
      recordStep(23, () => ({
        get i() {
          return i;
        },
        get c() {
          return c;
        },
        get w() {
          return w;
        },
        get node() {
          return node;
        },
        instance: this
      }));
      if (!node.children[i]) {
        recordStep(24, () => ({
          get i() {
            return i;
          },
          get c() {
            return c;
          },
          get w() {
            return w;
          },
          get node() {
            return node;
          },
          instance: this
        }));
        return 0;
      }
      recordStep(26, () => ({
        get i() {
          return i;
        },
        get c() {
          return c;
        },
        get w() {
          return w;
        },
        get node() {
          return node;
        },
        instance: this
      }));
      node = node.children[i];
    }
    recordStep(28, () => ({
      get w() {
        return w;
      },
      get node() {
        return node;
      },
      instance: this
    }));
    return node.val;
  }
}
class MapSum {
  d;
  t;
  constructor() {
    recordStep(35, () => ({
      instance: this
    }));
    this.d = new Map();
    recordStep(36, () => ({
      instance: this
    }));
    this.t = new Trie();
  }
  insert(key, val) {
    recordStep(39, () => ({
      get key() {
        return key;
      },
      get val() {
        return val;
      },
      instance: this
    }));
    const x = val - (this.d.get(key) ?? 0);
    recordStep(40, () => ({
      get key() {
        return key;
      },
      get val() {
        return val;
      },
      get x() {
        return x;
      },
      instance: this
    }));
    this.d.set(key, val);
    recordStep(41, () => ({
      get key() {
        return key;
      },
      get val() {
        return val;
      },
      get x() {
        return x;
      },
      instance: this
    }));
    this.t.insert(key, x);
  }
  sum(prefix) {
    recordStep(44, () => ({
      get prefix() {
        return prefix;
      },
      instance: this
    }));
    return this.t.search(prefix);
  }
}
return MapSum;
},
  1268(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function suggestedProducts(products, searchWord) {
  recordStep(2, () => ({
    get products() {
      return products;
    },
    get searchWord() {
      return searchWord;
    }
  }));
  const root = {
    children: new Map(),
    top: []
  };
  recordStep(3, () => ({
    get products() {
      return products;
    },
    get searchWord() {
      return searchWord;
    },
    get root() {
      return root;
    }
  }));
  for (const word of [...products].sort()) {
    recordStep(4, () => ({
      get word() {
        return word;
      },
      get products() {
        return products;
      },
      get searchWord() {
        return searchWord;
      },
      get root() {
        return root;
      }
    }));
    let node = root;
    recordStep(5, () => ({
      get node() {
        return node;
      },
      get word() {
        return word;
      },
      get products() {
        return products;
      },
      get searchWord() {
        return searchWord;
      },
      get root() {
        return root;
      }
    }));
    for (const ch of word) {
      recordStep(6, () => ({
        get ch() {
          return ch;
        },
        get node() {
          return node;
        },
        get word() {
          return word;
        },
        get products() {
          return products;
        },
        get searchWord() {
          return searchWord;
        },
        get root() {
          return root;
        }
      }));
      if (!node.children.has(ch)) {
        recordStep(6, () => ({
          get ch() {
            return ch;
          },
          get node() {
            return node;
          },
          get word() {
            return word;
          },
          get products() {
            return products;
          },
          get searchWord() {
            return searchWord;
          },
          get root() {
            return root;
          }
        }));
        node.children.set(ch, {
          children: new Map(),
          top: []
        });
      }
      recordStep(7, () => ({
        get ch() {
          return ch;
        },
        get node() {
          return node;
        },
        get word() {
          return word;
        },
        get products() {
          return products;
        },
        get searchWord() {
          return searchWord;
        },
        get root() {
          return root;
        }
      }));
      node = node.children.get(ch);
      recordStep(8, () => ({
        get ch() {
          return ch;
        },
        get node() {
          return node;
        },
        get word() {
          return word;
        },
        get products() {
          return products;
        },
        get searchWord() {
          return searchWord;
        },
        get root() {
          return root;
        }
      }));
      if (node.top.length < 3) {
        recordStep(8, () => ({
          get ch() {
            return ch;
          },
          get node() {
            return node;
          },
          get word() {
            return word;
          },
          get products() {
            return products;
          },
          get searchWord() {
            return searchWord;
          },
          get root() {
            return root;
          }
        }));
        node.top.push(word);
      }
    }
  }
  recordStep(11, () => ({
    get products() {
      return products;
    },
    get searchWord() {
      return searchWord;
    },
    get root() {
      return root;
    }
  }));
  const result = [];
  recordStep(12, () => ({
    get products() {
      return products;
    },
    get searchWord() {
      return searchWord;
    },
    get root() {
      return root;
    },
    get result() {
      return result;
    }
  }));
  let node = root;
  recordStep(13, () => ({
    get products() {
      return products;
    },
    get searchWord() {
      return searchWord;
    },
    get root() {
      return root;
    },
    get result() {
      return result;
    },
    get node() {
      return node;
    }
  }));
  for (const ch of searchWord) {
    recordStep(14, () => ({
      get ch() {
        return ch;
      },
      get products() {
        return products;
      },
      get searchWord() {
        return searchWord;
      },
      get root() {
        return root;
      },
      get result() {
        return result;
      },
      get node() {
        return node;
      }
    }));
    node = node?.children.get(ch);
    recordStep(15, () => ({
      get ch() {
        return ch;
      },
      get products() {
        return products;
      },
      get searchWord() {
        return searchWord;
      },
      get root() {
        return root;
      },
      get result() {
        return result;
      },
      get node() {
        return node;
      }
    }));
    result.push(node?.top || []);
  }
  recordStep(17, () => ({
    get products() {
      return products;
    },
    get searchWord() {
      return searchWord;
    },
    get root() {
      return root;
    },
    get result() {
      return result;
    },
    get node() {
      return node;
    }
  }));
  return result;
}
return suggestedProducts;
},
  136(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function singleNumber(nums) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    }
  }));
  return nums.reduce((r, v) => r ^ v);
}
return singleNumber;
},
  137(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function singleNumber(nums) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    }
  }));
  let ans = 0;
  recordStep(3, () => ({
    get nums() {
      return nums;
    },
    get ans() {
      return ans;
    }
  }));
  for (let i = 0; i < 32; i++) {
    recordStep(4, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get ans() {
        return ans;
      }
    }));
    const cnt = nums.reduce((r, num) => r + (num >> i & 1), 0);
    recordStep(5, () => ({
      get cnt() {
        return cnt;
      },
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get ans() {
        return ans;
      }
    }));
    ans |= cnt % 3 << i;
  }
  recordStep(7, () => ({
    get nums() {
      return nums;
    },
    get ans() {
      return ans;
    }
  }));
  return ans;
}
return singleNumber;
},
  191(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function hammingWeight(n) {
  recordStep(2, () => ({
    get n() {
      return n;
    }
  }));
  let ans = 0;
  recordStep(3, () => ({
    get n() {
      return n;
    },
    get ans() {
      return ans;
    }
  }));
  while (n !== 0) {
    recordStep(4, () => ({
      get n() {
        return n;
      },
      get ans() {
        return ans;
      }
    }));
    ans++;
    recordStep(5, () => ({
      get n() {
        return n;
      },
      get ans() {
        return ans;
      }
    }));
    n &= n - 1;
  }
  recordStep(7, () => ({
    get n() {
      return n;
    },
    get ans() {
      return ans;
    }
  }));
  return ans;
}
return hammingWeight;
},
  338(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function countBits(n) {
  recordStep(2, () => ({
    get n() {
      return n;
    }
  }));
  const ans = Array(n + 1).fill(0);
  recordStep(3, () => ({
    get n() {
      return n;
    },
    get ans() {
      return ans;
    }
  }));
  for (let i = 0; i <= n; ++i) {
    recordStep(4, () => ({
      get i() {
        return i;
      },
      get n() {
        return n;
      },
      get ans() {
        return ans;
      }
    }));
    ans[i] = bitCount(i);
  }
  recordStep(6, () => ({
    get n() {
      return n;
    },
    get ans() {
      return ans;
    }
  }));
  return ans;
}
function bitCount(n) {
  recordStep(9, () => ({
    get n() {
      return n;
    }
  }));
  let count = 0;
  recordStep(10, () => ({
    get n() {
      return n;
    },
    get count() {
      return count;
    }
  }));
  while (n) {
    recordStep(11, () => ({
      get n() {
        return n;
      },
      get count() {
        return count;
      }
    }));
    n &= n - 1;
    recordStep(12, () => ({
      get n() {
        return n;
      },
      get count() {
        return count;
      }
    }));
    ++count;
  }
  recordStep(14, () => ({
    get n() {
      return n;
    },
    get count() {
      return count;
    }
  }));
  return count;
}
return countBits;
},
  268(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function missingNumber(nums) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    }
  }));
  const n = nums.length;
  recordStep(3, () => ({
    get nums() {
      return nums;
    },
    get n() {
      return n;
    }
  }));
  let ans = n;
  recordStep(4, () => ({
    get nums() {
      return nums;
    },
    get n() {
      return n;
    },
    get ans() {
      return ans;
    }
  }));
  for (let i = 0; i < n; ++i) {
    recordStep(5, () => ({
      get i() {
        return i;
      },
      get nums() {
        return nums;
      },
      get n() {
        return n;
      },
      get ans() {
        return ans;
      }
    }));
    ans ^= i ^ nums[i];
  }
  recordStep(7, () => ({
    get nums() {
      return nums;
    },
    get n() {
      return n;
    },
    get ans() {
      return ans;
    }
  }));
  return ans;
}
return missingNumber;
},
  190(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function reverseBits(n) {
  recordStep(2, () => ({
    get n() {
      return n;
    }
  }));
  let ans = 0;
  recordStep(3, () => ({
    get n() {
      return n;
    },
    get ans() {
      return ans;
    }
  }));
  for (let i = 0; i < 32 && n; ++i) {
    recordStep(4, () => ({
      get i() {
        return i;
      },
      get n() {
        return n;
      },
      get ans() {
        return ans;
      }
    }));
    ans |= (n & 1) << 31 - i;
    recordStep(5, () => ({
      get i() {
        return i;
      },
      get n() {
        return n;
      },
      get ans() {
        return ans;
      }
    }));
    n >>= 1;
  }
  recordStep(7, () => ({
    get n() {
      return n;
    },
    get ans() {
      return ans;
    }
  }));
  return ans >>> 0;
}
return reverseBits;
},
  70(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function climbStairs(n) {
  recordStep(2, () => ({
    get n() {
      return n;
    }
  }));
  let p = 1;
  recordStep(3, () => ({
    get n() {
      return n;
    },
    get p() {
      return p;
    }
  }));
  let q = 1;
  recordStep(4, () => ({
    get n() {
      return n;
    },
    get p() {
      return p;
    },
    get q() {
      return q;
    }
  }));
  for (let i = 1; i < n; i++) {
    recordStep(5, () => ({
      get i() {
        return i;
      },
      get n() {
        return n;
      },
      get p() {
        return p;
      },
      get q() {
        return q;
      }
    }));
    [p, q] = [q, p + q];
  }
  recordStep(7, () => ({
    get n() {
      return n;
    },
    get p() {
      return p;
    },
    get q() {
      return q;
    }
  }));
  return q;
}
return climbStairs;
},
  198(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function rob(nums) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    }
  }));
  let twoBack = 0,
    oneBack = 0;
  recordStep(4, () => ({
    get nums() {
      return nums;
    },
    get twoBack() {
      return twoBack;
    },
    get oneBack() {
      return oneBack;
    }
  }));
  for (const value of nums) {
    recordStep(5, () => ({
      get value() {
        return value;
      },
      get nums() {
        return nums;
      },
      get twoBack() {
        return twoBack;
      },
      get oneBack() {
        return oneBack;
      }
    }));
    const best = Math.max(oneBack, twoBack + value);
    recordStep(6, () => ({
      get best() {
        return best;
      },
      get value() {
        return value;
      },
      get nums() {
        return nums;
      },
      get twoBack() {
        return twoBack;
      },
      get oneBack() {
        return oneBack;
      }
    }));
    twoBack = oneBack;
    recordStep(7, () => ({
      get best() {
        return best;
      },
      get value() {
        return value;
      },
      get nums() {
        return nums;
      },
      get twoBack() {
        return twoBack;
      },
      get oneBack() {
        return oneBack;
      }
    }));
    oneBack = best;
  }
  recordStep(9, () => ({
    get nums() {
      return nums;
    },
    get twoBack() {
      return twoBack;
    },
    get oneBack() {
      return oneBack;
    }
  }));
  return oneBack;
}
return rob;
},
  213(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function rob(nums) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    }
  }));
  const n = nums.length;
  recordStep(3, () => ({
    get nums() {
      return nums;
    },
    get n() {
      return n;
    }
  }));
  if (n === 1) {
    recordStep(4, () => ({
      get nums() {
        return nums;
      },
      get n() {
        return n;
      }
    }));
    return nums[0];
  }
  recordStep(6, () => ({
    get nums() {
      return nums;
    },
    get n() {
      return n;
    }
  }));
  const robRange = (l, r) => {
    recordStep(7, () => ({
      get l() {
        return l;
      },
      get r() {
        return r;
      },
      get nums() {
        return nums;
      },
      get n() {
        return n;
      },
      get robRange() {
        return robRange;
      }
    }));
    let [f, g] = [0, 0];
    recordStep(8, () => ({
      get l() {
        return l;
      },
      get r() {
        return r;
      },
      get f() {
        return f;
      },
      get g() {
        return g;
      },
      get nums() {
        return nums;
      },
      get n() {
        return n;
      },
      get robRange() {
        return robRange;
      }
    }));
    for (; l <= r; ++l) {
      recordStep(9, () => ({
        get l() {
          return l;
        },
        get r() {
          return r;
        },
        get f() {
          return f;
        },
        get g() {
          return g;
        },
        get nums() {
          return nums;
        },
        get n() {
          return n;
        },
        get robRange() {
          return robRange;
        }
      }));
      [f, g] = [Math.max(f, g), f + nums[l]];
    }
    recordStep(11, () => ({
      get l() {
        return l;
      },
      get r() {
        return r;
      },
      get f() {
        return f;
      },
      get g() {
        return g;
      },
      get nums() {
        return nums;
      },
      get n() {
        return n;
      },
      get robRange() {
        return robRange;
      }
    }));
    return Math.max(f, g);
  };
  recordStep(13, () => ({
    get nums() {
      return nums;
    },
    get n() {
      return n;
    },
    get robRange() {
      return robRange;
    }
  }));
  return Math.max(robRange(0, n - 2), robRange(1, n - 1));
}
return rob;
},
  322(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function coinChange(coins, amount) {
  recordStep(2, () => ({
    get coins() {
      return coins;
    },
    get amount() {
      return amount;
    }
  }));
  const count = Array(amount + 1).fill(Infinity);
  recordStep(3, () => ({
    get coins() {
      return coins;
    },
    get amount() {
      return amount;
    },
    get count() {
      return count;
    }
  }));
  count[0] = 0;
  recordStep(4, () => ({
    get coins() {
      return coins;
    },
    get amount() {
      return amount;
    },
    get count() {
      return count;
    }
  }));
  for (let sum = 1; sum <= amount; sum++) {
    recordStep(5, () => ({
      get sum() {
        return sum;
      },
      get coins() {
        return coins;
      },
      get amount() {
        return amount;
      },
      get count() {
        return count;
      }
    }));
    for (const coin of coins) {
      recordStep(6, () => ({
        get coin() {
          return coin;
        },
        get sum() {
          return sum;
        },
        get coins() {
          return coins;
        },
        get amount() {
          return amount;
        },
        get count() {
          return count;
        }
      }));
      if (coin <= sum) {
        recordStep(6, () => ({
          get coin() {
            return coin;
          },
          get sum() {
            return sum;
          },
          get coins() {
            return coins;
          },
          get amount() {
            return amount;
          },
          get count() {
            return count;
          }
        }));
        count[sum] = Math.min(count[sum], count[sum - coin] + 1);
      }
    }
  }
  recordStep(8, () => ({
    get coins() {
      return coins;
    },
    get amount() {
      return amount;
    },
    get count() {
      return count;
    }
  }));
  return count[amount] === Infinity ? -1 : count[amount];
}
return coinChange;
},
  279(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function numSquares(n) {
  recordStep(2, () => ({
    get n() {
      return n;
    }
  }));
  const best = Array(n + 1).fill(Infinity);
  recordStep(3, () => ({
    get n() {
      return n;
    },
    get best() {
      return best;
    }
  }));
  best[0] = 0;
  recordStep(4, () => ({
    get n() {
      return n;
    },
    get best() {
      return best;
    }
  }));
  for (let value = 1; value <= n; value++) {
    recordStep(5, () => ({
      get value() {
        return value;
      },
      get n() {
        return n;
      },
      get best() {
        return best;
      }
    }));
    for (let root = 1; root * root <= value; root++) {
      recordStep(6, () => ({
        get root() {
          return root;
        },
        get value() {
          return value;
        },
        get n() {
          return n;
        },
        get best() {
          return best;
        }
      }));
      best[value] = Math.min(best[value], best[value - root * root] + 1);
    }
  }
  recordStep(9, () => ({
    get n() {
      return n;
    },
    get best() {
      return best;
    }
  }));
  return best[n];
}
return numSquares;
},
  300(recordStep, support) {
    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue, Node, Deque } = support;
function lengthOfLIS(nums) {
  recordStep(2, () => ({
    get nums() {
      return nums;
    }
  }));
  const tails = [];
  recordStep(3, () => ({
    get nums() {
      return nums;
    },
    get tails() {
      return tails;
    }
  }));
  for (const value of nums) {
    recordStep(4, () => ({
      get value() {
        return value;
      },
      get nums() {
        return nums;
      },
      get tails() {
        return tails;
      }
    }));
    let left = 0,
      right = tails.length;
    recordStep(6, () => ({
      get left() {
        return left;
      },
      get right() {
        return right;
      },
      get value() {
        return value;
      },
      get nums() {
        return nums;
      },
      get tails() {
        return tails;
      }
    }));
    while (left < right) {
      recordStep(7, () => ({
        get left() {
          return left;
        },
        get right() {
          return right;
        },
        get value() {
          return value;
        },
        get nums() {
          return nums;
        },
        get tails() {
          return tails;
        }
      }));
      const mid = left + right >> 1;
      recordStep(8, () => ({
        get mid() {
          return mid;
        },
        get left() {
          return left;
        },
        get right() {
          return right;
        },
        get value() {
          return value;
        },
        get nums() {
          return nums;
        },
        get tails() {
          return tails;
        }
      }));
      if (tails[mid] < value) {
        recordStep(8, () => ({
          get mid() {
            return mid;
          },
          get left() {
            return left;
          },
          get right() {
            return right;
          },
          get value() {
            return value;
          },
          get nums() {
            return nums;
          },
          get tails() {
            return tails;
          }
        }));
        left = mid + 1;
      } else {
        recordStep(9, () => ({
          get mid() {
            return mid;
          },
          get left() {
            return left;
          },
          get right() {
            return right;
          },
          get value() {
            return value;
          },
          get nums() {
            return nums;
          },
          get tails() {
            return tails;
          }
        }));
        right = mid;
      }
    }
    recordStep(11, () => ({
      get left() {
        return left;
      },
      get right() {
        return right;
      },
      get value() {
        return value;
      },
      get nums() {
        return nums;
      },
      get tails() {
        return tails;
      }
    }));
    tails[left] = value;
  }
  recordStep(13, () => ({
    get nums() {
      return nums;
    },
    get tails() {
      return tails;
    }
  }));
  return tails.length;
}
return lengthOfLIS;
}
};
