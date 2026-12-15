// ==============================================================================
// SERVER-ONLY Private Bank for C++ Pack (54 Questions)
// ==============================================================================

import { CPP_PACK } from "../../src/data/packs/cppPack.js";
import { buildServerDriver } from "../../src/data/packs/driverBuilders.js";

const SOLS = {
  // --- 1. C++ Fundamentals & Functions ---
  "cpp-fun-digital-root": {
    ref: `int digitalRoot(long long n) {
    return n == 0 ? 0 : (int)(1 + (n - 1) % 9);
}`,
    hidden: [
      { stdin: "9", expectedOutput: "9" },
      { stdin: "999999999999", expectedOutput: "9" },
      { stdin: "12345", expectedOutput: "6" },
      { stdin: "100", expectedOutput: "1" },
      { stdin: "987654321", expectedOutput: "9" }
    ]
  },
  "cpp-fun-gcd": {
    ref: `long long gcdVal(long long a, long long b) {
    while (b) { long long t = a % b; a = b; b = t; }
    return a;
}`,
    hidden: [
      { stdin: "1 1", expectedOutput: "1" },
      { stdin: "15 15", expectedOutput: "15" },
      { stdin: "100 25", expectedOutput: "25" },
      { stdin: "48 180", expectedOutput: "12" },
      { stdin: "999983 2", expectedOutput: "1" }
    ]
  },
  "cpp-fun-is-prime": {
    ref: `bool isPrime(long long n) {
    if (n < 2) return false;
    if (n < 4) return true;
    if (n % 2 == 0 || n % 3 == 0) return false;
    for (long long i = 5; i * i <= n; i += 6) {
        if (n % i == 0 || n % (i + 2) == 0) return false;
    }
    return true;
}`,
    hidden: [
      { stdin: "-7", expectedOutput: "false" },
      { stdin: "0", expectedOutput: "false" },
      { stdin: "2", expectedOutput: "true" },
      { stdin: "999983", expectedOutput: "true" },
      { stdin: "1000001", expectedOutput: "false" }
    ]
  },
  "cpp-fun-power-mod": {
    ref: `long long modPow(long long a, long long b) {
    const long long MOD = 1000000007LL;
    long long base = ((a % MOD) + MOD) % MOD, ans = 1;
    while (b > 0) {
        if (b & 1LL) ans = (ans * base) % MOD;
        base = (base * base) % MOD;
        b >>= 1LL;
    }
    return ans;
}`,
    hidden: [
      { stdin: "0 0", expectedOutput: "1" },
      { stdin: "0 5", expectedOutput: "0" },
      { stdin: "2 1000000000", expectedOutput: "140625001" },
      { stdin: "1000000006 2", expectedOutput: "1" },
      { stdin: "3 0", expectedOutput: "1" }
    ]
  },
  "cpp-fun-count-bits": {
    ref: `int countBits(long long n) {
    int c = 0;
    while (n > 0) { n &= (n - 1); c++; }
    return c;
}`,
    hidden: [
      { stdin: "1", expectedOutput: "1" },
      { stdin: "15", expectedOutput: "4" },
      { stdin: "1024", expectedOutput: "1" },
      { stdin: "2147483647", expectedOutput: "31" },
      { stdin: "255", expectedOutput: "8" }
    ]
  },
  "cpp-fun-trailing-zeros": {
    ref: `long long trailingZeroes(long long n) {
    long long ans = 0;
    while (n >= 5) { n /= 5; ans += n; }
    return ans;
}`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "5", expectedOutput: "1" },
      { stdin: "100", expectedOutput: "24" },
      { stdin: "1000", expectedOutput: "249" },
      { stdin: "1000000000", expectedOutput: "249999998" }
    ]
  },
  "cpp-fun-fibonacci": {
    ref: `long long fibMod(long long n) {
    const long long MOD = 1000000007LL;
    if (n <= 1) return n;
    long long a = 0, b = 1;
    for (long long i = 2; i <= n; i++) {
        long long c = (a + b) % MOD;
        a = b; b = c;
    }
    return b;
}`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "1", expectedOutput: "1" },
      { stdin: "2", expectedOutput: "1" },
      { stdin: "50", expectedOutput: "586268941" },
      { stdin: "1000", expectedOutput: "517691607" }
    ]
  },
  "cpp-fun-sieve": {
    ref: `int countPrimes(long long n) {
    if (n < 3) return 0;
    vector<char> p(n, 1);
    p[0] = p[1] = 0;
    for (long long i = 2; i * i < n; i++) {
        if (p[i]) for (long long j = i * i; j < n; j += i) p[j] = 0;
    }
    int c = 0;
    for (long long i = 2; i < n; i++) c += p[i];
    return c;
}`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "3", expectedOutput: "1" },
      { stdin: "100", expectedOutput: "25" },
      { stdin: "1000", expectedOutput: "168" },
      { stdin: "10000", expectedOutput: "1229" }
    ]
  },
  "cpp-fun-tower-moves": {
    ref: `long long hanoiMoves(long long n) {
    const long long MOD = 1000000007LL;
    long long base = 2, ans = 1, e = n;
    while (e > 0) {
        if (e & 1LL) ans = (ans * base) % MOD;
        base = (base * base) % MOD;
        e >>= 1LL;
    }
    return (ans - 1 + MOD) % MOD;
}`,
    hidden: [
      { stdin: "1", expectedOutput: "1" },
      { stdin: "4", expectedOutput: "15" },
      { stdin: "10", expectedOutput: "1023" },
      { stdin: "30", expectedOutput: "73741816" },
      { stdin: "1000000000", expectedOutput: "140625000" }
    ]
  },
  "cpp-fun-climbing-stairs": {
    ref: `long long climbStairs(long long n) {
    if (n <= 1) return 1;
    long long a = 1, b = 1;
    for (long long i = 2; i <= n; i++) { long long c = a + b; a = b; b = c; }
    return b;
}`,
    hidden: [
      { stdin: "0", expectedOutput: "1" },
      { stdin: "1", expectedOutput: "1" },
      { stdin: "2", expectedOutput: "2" },
      { stdin: "10", expectedOutput: "89" },
      { stdin: "45", expectedOutput: "1836311903" }
    ]
  },
  "cpp-fun-josephus": {
    ref: `long long josephus(long long n, long long k) {
    long long ans = 0;
    for (long long i = 2; i <= n; i++) ans = (ans + k) % i;
    return ans + 1;
}`,
    hidden: [
      { stdin: "1 5", expectedOutput: "1" },
      { stdin: "7 3", expectedOutput: "4" },
      { stdin: "10 1", expectedOutput: "10" },
      { stdin: "41 2", expectedOutput: "19" },
      { stdin: "1000 7", expectedOutput: "404" }
    ]
  },

  // --- 2. Arrays & Strings ---
  "cpp-as-second-largest": {
    ref: `int secondLargest(const vector<int>& arr) {
    bool h1 = false, h2 = false;
    int m1 = 0, m2 = 0;
    for (int x : arr) {
        if (!h1 || x > m1) {
            if (h1) { m2 = m1; h2 = true; }
            m1 = x; h1 = true;
        } else if (x < m1 && (!h2 || x > m2)) {
            m2 = x; h2 = true;
        }
    }
    return h2 ? m2 : -1;
}`,
    hidden: [
      { stdin: "0", expectedOutput: "-1" },
      { stdin: "1\n9", expectedOutput: "-1" },
      { stdin: "4\n-5 -2 -2 -10", expectedOutput: "-5" },
      { stdin: "4\n1 2 3 4", expectedOutput: "3" },
      { stdin: "5\n50 50 49 49 1", expectedOutput: "49" }
    ]
  },
  "cpp-as-rotate-right": {
    ref: `vector<int> rotateRight(vector<int> arr, int k) {
    int n = (int)arr.size();
    if (!n) return arr;
    k = ((k % n) + n) % n;
    rotate(arr.begin(), arr.begin() + (n - k), arr.end());
    return arr;
}`,
    hidden: [
      { stdin: "0\n3", expectedOutput: "EMPTY" },
      { stdin: "1\n42\n99", expectedOutput: "42" },
      { stdin: "4\n1 2 3 4\n0", expectedOutput: "1 2 3 4" },
      { stdin: "4\n1 2 3 4\n5", expectedOutput: "4 1 2 3" },
      { stdin: "5\n-1 -2 3 4 5\n3", expectedOutput: "3 4 5 -1 -2" }
    ]
  },
  "cpp-as-max-subarray": {
    ref: `long long maxSubArray(const vector<int>& arr) {
    long long cur = arr[0], best = arr[0];
    for (size_t i = 1; i < arr.size(); i++) {
        cur = max<long long>(arr[i], cur + arr[i]);
        best = max(best, cur);
    }
    return best;
}`,
    hidden: [
      { stdin: "1\n-7", expectedOutput: "-7" },
      { stdin: "1\n42", expectedOutput: "42" },
      { stdin: "4\n1 2 3 4", expectedOutput: "10" },
      { stdin: "5\n5 -9 6 1 -2", expectedOutput: "7" },
      { stdin: "6\n0 0 -1 0 0 0", expectedOutput: "0" }
    ]
  },
  "cpp-as-product-except-self": {
    ref: `vector<long long> productExceptSelf(const vector<int>& arr) {
    int n = (int)arr.size();
    vector<long long> res(n, 1);
    long long p = 1;
    for (int i = 0; i < n; i++) { res[i] = p; p *= arr[i]; }
    p = 1;
    for (int i = n - 1; i >= 0; i--) { res[i] *= p; p *= arr[i]; }
    return res;
}`,
    hidden: [
      { stdin: "0", expectedOutput: "EMPTY" },
      { stdin: "1\n9", expectedOutput: "1" },
      { stdin: "3\n0 0 5", expectedOutput: "0 0 0" },
      { stdin: "3\n-2 3 -4", expectedOutput: "-12 8 -6" },
      { stdin: "4\n2 2 2 2", expectedOutput: "8 8 8 8" }
    ]
  },
  "cpp-as-spiral-matrix": {
    ref: `vector<int> spiralOrder(const vector<vector<int>>& grid) {
    if (grid.empty() || grid[0].empty()) return {};
    int top = 0, bot = (int)grid.size() - 1, left = 0, right = (int)grid[0].size() - 1;
    vector<int> out;
    while (top <= bot && left <= right) {
        for (int c = left; c <= right; c++) out.push_back(grid[top][c]);
        top++;
        for (int r = top; r <= bot; r++) out.push_back(grid[r][right]);
        right--;
        if (top <= bot) { for (int c = right; c >= left; c--) out.push_back(grid[bot][c]); bot--; }
        if (left <= right) { for (int r = bot; r >= top; r--) out.push_back(grid[r][left]); left++; }
    }
    return out;
}`,
    hidden: [
      { stdin: "0 0", expectedOutput: "EMPTY" },
      { stdin: "1 1\n8", expectedOutput: "8" },
      { stdin: "3 1\n1\n2\n3", expectedOutput: "1 2 3" },
      { stdin: "1 4\n1 2 3 4", expectedOutput: "1 2 3 4" },
      { stdin: "3 4\n1 2 3 4\n5 6 7 8\n9 10 11 12", expectedOutput: "1 2 3 4 8 12 11 10 9 5 6 7" }
    ]
  },
  "cpp-as-valid-palindrome": {
    ref: `bool isAlphaPalindrome(const string& s) {
    int l = 0, r = (int)s.size() - 1;
    while (l < r) {
        while (l < r && !isalnum((unsigned char)s[l])) l++;
        while (l < r && !isalnum((unsigned char)s[r])) r--;
        if (tolower((unsigned char)s[l]) != tolower((unsigned char)s[r])) return false;
        l++; r--;
    }
    return true;
}`,
    hidden: [
      { stdin: "", expectedOutput: "true" },
      { stdin: "   !@#", expectedOutput: "true" },
      { stdin: "12321", expectedOutput: "true" },
      { stdin: "0P", expectedOutput: "false" },
      { stdin: "No lemon, no melon!", expectedOutput: "true" }
    ]
  },
  "cpp-as-reverse-words": {
    ref: `string reverseWords(const string& s) {
    vector<string> words;
    int i = 0, n = (int)s.size();
    while (i < n) {
        while (i < n && s[i] == ' ') i++;
        if (i >= n) break;
        int j = i;
        while (j < n && s[j] != ' ') j++;
        words.push_back(s.substr(i, j - i));
        i = j;
    }
    string out;
    for (int k = (int)words.size() - 1; k >= 0; k--) {
        if (!out.empty()) out += ' ';
        out += words[k];
    }
    return out;
}`,
    hidden: [
      { stdin: "   ", expectedOutput: "" },
      { stdin: "word", expectedOutput: "word" },
      { stdin: "a good   example", expectedOutput: "example good a" },
      { stdin: "x   y", expectedOutput: "y x" },
      { stdin: "  one two three  ", expectedOutput: "three two one" }
    ]
  },
  "cpp-as-valid-anagram": {
    ref: `bool isAnagram(const string& a, const string& b) {
    if (a.size() != b.size()) return false;
    int cnt[256] = {0};
    for (unsigned char c : a) cnt[c]++;
    for (unsigned char c : b) if (--cnt[c] < 0) return false;
    return true;
}`,
    hidden: [
      { stdin: "listen silent", expectedOutput: "true" },
      { stdin: "a ab", expectedOutput: "false" },
      { stdin: "aabb abab", expectedOutput: "true" },
      { stdin: "aa bb", expectedOutput: "false" },
      { stdin: "x x", expectedOutput: "true" }
    ]
  },
  "cpp-as-longest-unique": {
    ref: `int longestUniqueSubstr(const string& s) {
    int last[256];
    fill(begin(last), end(last), -1);
    int l = 0, best = 0;
    for (int r = 0; r < (int)s.size(); r++) {
        unsigned char c = s[r];
        if (last[c] >= l) l = last[c] + 1;
        last[c] = r;
        best = max(best, r - l + 1);
    }
    return best;
}`,
    hidden: [
      { stdin: "", expectedOutput: "0" },
      { stdin: " ", expectedOutput: "1" },
      { stdin: "pwwkew", expectedOutput: "3" },
      { stdin: "abcdef", expectedOutput: "6" },
      { stdin: "abba", expectedOutput: "2" }
    ]
  },
  "cpp-as-longest-palindrome": {
    ref: `string longestPalindrome(const string& s) {
    if (s.empty()) return "";
    int bestL = 0, bestLen = 1, n = (int)s.size();
    auto expand = [&](int l, int r) {
        while (l >= 0 && r < n && s[l] == s[r]) {
            if (r - l + 1 > bestLen) { bestL = l; bestLen = r - l + 1; }
            l--; r++;
        }
    };
    for (int i = 0; i < n; i++) { expand(i, i); expand(i, i + 1); }
    return s.substr(bestL, bestLen);
}`,
    hidden: [
      { stdin: "a", expectedOutput: "a" },
      { stdin: "ac", expectedOutput: "a" },
      { stdin: "racecar", expectedOutput: "racecar" },
      { stdin: "forgeeksskeegfor", expectedOutput: "geeksskeeg" },
      { stdin: "aaaa", expectedOutput: "aaaa" }
    ]
  },
  "cpp-as-edit-distance": {
    ref: `int editDistance(const string& a, const string& b) {
    int m = (int)a.size(), n = (int)b.size();
    vector<int> dp(n + 1);
    for (int j = 0; j <= n; j++) dp[j] = j;
    for (int i = 1; i <= m; i++) {
        int prev = dp[0];
        dp[0] = i;
        for (int j = 1; j <= n; j++) {
            int cur = dp[j];
            if (a[i - 1] == b[j - 1]) dp[j] = prev;
            else dp[j] = 1 + min({prev, dp[j], dp[j - 1]});
            prev = cur;
        }
    }
    return dp[n];
}`,
    hidden: [
      { stdin: "abc abc", expectedOutput: "0" },
      { stdin: "a b", expectedOutput: "1" },
      { stdin: "kitten sitting", expectedOutput: "3" },
      { stdin: "sunday saturday", expectedOutput: "3" },
      { stdin: "ab acd", expectedOutput: "2" }
    ]
  },

  // --- 3. STL Containers ---
  "cpp-stl-two-sum": {
    ref: `vector<int> twoSum(const vector<int>& arr, int target) {
    unordered_map<int, int> seen;
    for (int i = 0; i < (int)arr.size(); i++) {
        int need = target - arr[i];
        auto it = seen.find(need);
        if (it != seen.end()) return {it->second, i};
        if (!seen.count(arr[i])) seen[arr[i]] = i;
    }
    return {-1, -1};
}`,
    hidden: [
      { stdin: "0\n5", expectedOutput: "-1 -1" },
      { stdin: "2\n3 3\n6", expectedOutput: "0 1" },
      { stdin: "4\n-1 -2 -3 -4\n-6", expectedOutput: "1 3" },
      { stdin: "3\n3 2 4\n6", expectedOutput: "1 2" },
      { stdin: "4\n0 4 3 0\n0", expectedOutput: "0 3" }
    ]
  },
  "cpp-stl-intersection": {
    ref: `vector<int> sortedIntersection(const vector<int>& a, const vector<int>& b) {
    set<int> sa(a.begin(), a.end()), sb(b.begin(), b.end());
    vector<int> out;
    for (int x : sa) if (sb.count(x)) out.push_back(x);
    return out;
}`,
    hidden: [
      { stdin: "0\n2\n1 2", expectedOutput: "EMPTY" },
      { stdin: "2\n1 2\n2\n3 4", expectedOutput: "EMPTY" },
      { stdin: "3\n5 5 5\n2\n5 5", expectedOutput: "5" },
      { stdin: "4\n-1 -2 3 4\n3\n4 -2 9", expectedOutput: "-2 4" },
      { stdin: "3\n1 2 3\n3\n3 2 1", expectedOutput: "1 2 3" }
    ]
  },
  "cpp-stl-valid-parens": {
    ref: `bool isBalanced(const string& s) {
    stack<char> st;
    for (char c : s) {
        if (c == '(') st.push(')');
        else if (c == '[') st.push(']');
        else if (c == '{') st.push('}');
        else { if (st.empty() || st.top() != c) return false; st.pop(); }
    }
    return st.empty();
}`,
    hidden: [
      { stdin: "", expectedOutput: "true" },
      { stdin: "(((", expectedOutput: "false" },
      { stdin: "]", expectedOutput: "false" },
      { stdin: "{[()]}", expectedOutput: "true" },
      { stdin: "(]", expectedOutput: "false" }
    ]
  },
  "cpp-stl-next-greater": {
    ref: `vector<int> nextGreater(const vector<int>& arr) {
    int n = (int)arr.size();
    vector<int> ans(n, -1);
    stack<int> st;
    for (int i = 0; i < n; i++) {
        while (!st.empty() && arr[st.top()] < arr[i]) { ans[st.top()] = arr[i]; st.pop(); }
        st.push(i);
    }
    return ans;
}`,
    hidden: [
      { stdin: "0", expectedOutput: "EMPTY" },
      { stdin: "1\n8", expectedOutput: "-1" },
      { stdin: "4\n1 1 1 2", expectedOutput: "2 2 2 -1" },
      { stdin: "5\n1 3 2 4 1", expectedOutput: "3 4 4 -1 -1" },
      { stdin: "4\n-5 -2 -10 0", expectedOutput: "-2 0 0 -1" }
    ]
  },
  "cpp-stl-kth-largest": {
    ref: `int kthLargest(const vector<int>& arr, int k) {
    priority_queue<int, vector<int>, greater<int>> pq;
    for (int x : arr) {
        pq.push(x);
        if ((int)pq.size() > k) pq.pop();
    }
    return pq.top();
}`,
    hidden: [
      { stdin: "1\n10\n1", expectedOutput: "10" },
      { stdin: "4\n-1 -2 -3 -4\n2", expectedOutput: "-2" },
      { stdin: "5\n5 5 5 5 5\n3", expectedOutput: "5" },
      { stdin: "5\n1 2 3 4 5\n5", expectedOutput: "1" },
      { stdin: "5\n1 2 3 4 5\n1", expectedOutput: "5" }
    ]
  },
  "cpp-stl-top-k-freq": {
    ref: `vector<int> topKFrequent(const vector<int>& arr, int k) {
    unordered_map<int, int> freq;
    for (int x : arr) freq[x]++;
    vector<pair<int, int>> items(freq.begin(), freq.end());
    sort(items.begin(), items.end(), [](auto &a, auto &b) {
        return a.second != b.second ? a.second > b.second : a.first < b.first;
    });
    vector<int> out;
    for (int i = 0; i < k && i < (int)items.size(); i++) out.push_back(items[i].first);
    return out;
}`,
    hidden: [
      { stdin: "1\n1\n1", expectedOutput: "1" },
      { stdin: "5\n4 4 6 6 2\n2", expectedOutput: "4 6" },
      { stdin: "4\n3 2 1 4\n4", expectedOutput: "1 2 3 4" },
      { stdin: "6\n-1 -1 0 0 0 2\n2", expectedOutput: "0 -1" },
      { stdin: "3\n9 9 9\n1", expectedOutput: "9" }
    ]
  },
  "cpp-stl-subarray-sum-k": {
    ref: `long long subarraySum(const vector<int>& arr, int k) {
    unordered_map<long long, long long> pref;
    pref[0] = 1;
    long long s = 0, ans = 0;
    for (int x : arr) {
        s += x;
        auto it = pref.find(s - k);
        if (it != pref.end()) ans += it->second;
        pref[s]++;
    }
    return ans;
}`,
    hidden: [
      { stdin: "0\n0", expectedOutput: "0" },
      { stdin: "3\n0 0 0\n0", expectedOutput: "6" },
      { stdin: "5\n1 -1 1 -1 1\n0", expectedOutput: "6" },
      { stdin: "4\n3 4 7 -7\n7", expectedOutput: "3" },
      { stdin: "1\n5\n5", expectedOutput: "1" }
    ]
  },
  "cpp-stl-group-anagrams": {
    ref: `vector<vector<string>> groupAnagrams(const vector<string>& words) {
    unordered_map<string, vector<string>> m;
    for (const string &w : words) {
        string k = w;
        sort(k.begin(), k.end());
        m[k].push_back(w);
    }
    vector<vector<string>> out;
    for (auto &kv : m) {
        sort(kv.second.begin(), kv.second.end());
        out.push_back(move(kv.second));
    }
    sort(out.begin(), out.end(), [](const auto &a, const auto &b) { return a[0] < b[0]; });
    return out;
}`,
    hidden: [
      { stdin: "1\nhello", expectedOutput: "hello" },
      { stdin: "3\nabc bca cab", expectedOutput: "abc bca cab" },
      { stdin: "4\nzz aa bb a", expectedOutput: "a\naa\nbb\nzz" },
      { stdin: "4\nrat tar arc car", expectedOutput: "arc car\nrat tar" },
      { stdin: "2\nab ba", expectedOutput: "ab ba" }
    ]
  },
  "cpp-stl-sliding-max": {
    ref: `vector<int> maxSlidingWindow(const vector<int>& arr, int k) {
    int n = (int)arr.size();
    if (!n || k <= 0 || k > n) return {};
    deque<int> dq;
    vector<int> out;
    for (int i = 0; i < n; i++) {
        while (!dq.empty() && dq.front() <= i - k) dq.pop_front();
        while (!dq.empty() && arr[dq.back()] <= arr[i]) dq.pop_back();
        dq.push_back(i);
        if (i >= k - 1) out.push_back(arr[dq.front()]);
    }
    return out;
}`,
    hidden: [
      { stdin: "0\n1", expectedOutput: "EMPTY" },
      { stdin: "1\n7\n1", expectedOutput: "7" },
      { stdin: "4\n9 7 5 3\n2", expectedOutput: "9 7 5" },
      { stdin: "5\n-7 -8 -5 -6 -4\n3", expectedOutput: "-5 -5 -4" },
      { stdin: "4\n5 5 5 5\n4", expectedOutput: "5" }
    ]
  },
  "cpp-stl-largest-rect": {
    ref: `long long largestRectangleArea(const vector<int>& arr) {
    int n = (int)arr.size();
    stack<int> st;
    long long best = 0;
    for (int i = 0; i <= n; i++) {
        int h = (i == n) ? 0 : arr[i];
        while (!st.empty() && arr[st.top()] >= h) {
            long long height = arr[st.top()]; st.pop();
            long long width = st.empty() ? i : i - st.top() - 1;
            best = max(best, height * width);
        }
        st.push(i);
    }
    return best;
}`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "1\n9", expectedOutput: "9" },
      { stdin: "4\n0 0 0 0", expectedOutput: "0" },
      { stdin: "5\n1 2 3 4 5", expectedOutput: "9" },
      { stdin: "5\n5 4 3 2 1", expectedOutput: "9" }
    ]
  },

  // --- 4. Searching & Sorting ---
  "cpp-ss-binary-search": {
    ref: `int binarySearch(const vector<int>& arr, int target) {
    int lo = 0, hi = (int)arr.size() - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) lo = mid + 1; else hi = mid - 1;
    }
    return -1;
}`,
    hidden: [
      { stdin: "0\n4", expectedOutput: "-1" },
      { stdin: "1\n7\n7", expectedOutput: "0" },
      { stdin: "4\n-5 -2 0 9\n-5", expectedOutput: "0" },
      { stdin: "4\n-5 -2 0 9\n9", expectedOutput: "3" },
      { stdin: "4\n-5 -2 0 9\n1", expectedOutput: "-1" }
    ]
  },
  "cpp-ss-first-last": {
    ref: `vector<int> searchRange(const vector<int>& arr, int target) {
    auto l = lower_bound(arr.begin(), arr.end(), target);
    if (l == arr.end() || *l != target) return {-1, -1};
    auto r = upper_bound(arr.begin(), arr.end(), target);
    return {(int)(l - arr.begin()), (int)(r - arr.begin()) - 1};
}`,
    hidden: [
      { stdin: "0\n1", expectedOutput: "-1 -1" },
      { stdin: "1\n5\n5", expectedOutput: "0 0" },
      { stdin: "4\n2 2 2 2\n2", expectedOutput: "0 3" },
      { stdin: "5\n1 3 5 7 9\n1", expectedOutput: "0 0" },
      { stdin: "5\n1 3 5 7 9\n9", expectedOutput: "4 4" }
    ]
  },
  "cpp-ss-rotated-search": {
    ref: `int searchRotated(const vector<int>& arr, int target) {
    int lo = 0, hi = (int)arr.size() - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] == target) return mid;
        if (arr[lo] <= arr[mid]) {
            if (arr[lo] <= target && target < arr[mid]) hi = mid - 1;
            else lo = mid + 1;
        } else {
            if (arr[mid] < target && target <= arr[hi]) lo = mid + 1;
            else hi = mid - 1;
        }
    }
    return -1;
}`,
    hidden: [
      { stdin: "0\n1", expectedOutput: "-1" },
      { stdin: "1\n1\n1", expectedOutput: "0" },
      { stdin: "2\n3 1\n1", expectedOutput: "1" },
      { stdin: "5\n5 1 2 3 4\n5", expectedOutput: "0" },
      { stdin: "5\n5 1 2 3 4\n4", expectedOutput: "4" }
    ]
  },
  "cpp-ss-rotated-min": {
    ref: `int findMinRotated(const vector<int>& arr) {
    int lo = 0, hi = (int)arr.size() - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] > arr[hi]) lo = mid + 1; else hi = mid;
    }
    return arr[lo];
}`,
    hidden: [
      { stdin: "1\n7", expectedOutput: "7" },
      { stdin: "2\n2 1", expectedOutput: "1" },
      { stdin: "7\n4 5 6 7 0 1 2", expectedOutput: "0" },
      { stdin: "5\n-1 0 1 2 -3", expectedOutput: "-3" },
      { stdin: "3\n2 3 1", expectedOutput: "1" }
    ]
  },
  "cpp-ss-dutch-flag": {
    ref: `vector<int> sortColors(vector<int> arr) {
    int l = 0, m = 0, h = (int)arr.size() - 1;
    while (m <= h) {
        if (arr[m] == 0) swap(arr[l++], arr[m++]);
        else if (arr[m] == 1) m++;
        else swap(arr[m], arr[h--]);
    }
    return arr;
}`,
    hidden: [
      { stdin: "0", expectedOutput: "EMPTY" },
      { stdin: "1\n1", expectedOutput: "1" },
      { stdin: "4\n2 2 0 0", expectedOutput: "0 0 2 2" },
      { stdin: "5\n0 1 2 0 1", expectedOutput: "0 0 1 1 2" },
      { stdin: "3\n2 1 0", expectedOutput: "0 1 2" }
    ]
  },
  "cpp-ss-merge-intervals": {
    ref: `vector<vector<int>> mergeIntervals(vector<vector<int>> grid) {
    if (grid.empty()) return {};
    sort(grid.begin(), grid.end());
    vector<vector<int>> out{grid[0]};
    for (size_t i = 1; i < grid.size(); i++) {
        if (grid[i][0] <= out.back()[1]) out.back()[1] = max(out.back()[1], grid[i][1]);
        else out.push_back(grid[i]);
    }
    return out;
}`,
    hidden: [
      { stdin: "0 2", expectedOutput: "EMPTY" },
      { stdin: "1 2\n3 7", expectedOutput: "3 7" },
      { stdin: "3 2\n1 4\n4 5\n5 9", expectedOutput: "1 9" },
      { stdin: "3 2\n1 10\n2 3\n4 6", expectedOutput: "1 10" },
      { stdin: "3 2\n-5 -2\n-3 0\n2 4", expectedOutput: "-5 0\n2 4" }
    ]
  },
  "cpp-ss-koko-bananas": {
    ref: `int minEatingSpeed(const vector<int>& piles, int h) {
    int lo = 1, hi = *max_element(piles.begin(), piles.end());
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        long long hrs = 0;
        for (int p : piles) hrs += (p + (long long)mid - 1) / mid;
        if (hrs <= h) hi = mid; else lo = mid + 1;
    }
    return lo;
}`,
    hidden: [
      { stdin: "1\n10\n1", expectedOutput: "10" },
      { stdin: "1\n10\n100", expectedOutput: "1" },
      { stdin: "5\n30 11 23 4 20\n6", expectedOutput: "23" },
      { stdin: "3\n1000000000 1000000000 1000000000\n3", expectedOutput: "1000000000" },
      { stdin: "4\n5 5 5 5\n8", expectedOutput: "3" }
    ]
  },
  "cpp-ss-custom-sort": {
    ref: `vector<vector<int>> sortLeaderboard(vector<vector<int>> rows) {
    sort(rows.begin(), rows.end(), [](const auto &a, const auto &b) {
        return a[1] != b[1] ? a[1] > b[1] : a[0] < b[0];
    });
    return rows;
}`,
    hidden: [
      { stdin: "0 2", expectedOutput: "EMPTY" },
      { stdin: "3 2\n30 50\n10 50\n20 50", expectedOutput: "10 50\n20 50\n30 50" },
      { stdin: "2 2\n1 -10\n2 0", expectedOutput: "2 0\n1 -10" },
      { stdin: "4 2\n4 10\n2 30\n1 30\n3 20", expectedOutput: "1 30\n2 30\n3 20\n4 10" },
      { stdin: "2 2\n99 100\n1 99", expectedOutput: "99 100\n1 99" }
    ]
  },
  "cpp-ss-aggressive-cows": {
    ref: `int maxMinDist(vector<int> stalls, int k) {
    sort(stalls.begin(), stalls.end());
    int lo = 1, hi = stalls.back() - stalls.front(), ans = 0;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        int cnt = 1, last = stalls[0];
        for (size_t i = 1; i < stalls.size(); i++) {
            if (stalls[i] - last >= mid) { cnt++; last = stalls[i]; }
        }
        if (cnt >= k) { ans = mid; lo = mid + 1; } else hi = mid - 1;
    }
    return ans;
}`,
    hidden: [
      { stdin: "3\n1 2 3\n3", expectedOutput: "1" },
      { stdin: "2\n0 1000000000\n2", expectedOutput: "1000000000" },
      { stdin: "6\n10 1 2 7 5 12\n3", expectedOutput: "5" },
      { stdin: "4\n2 6 11 16\n3", expectedOutput: "5" },
      { stdin: "5\n0 3 4 7 10\n4", expectedOutput: "3" }
    ]
  },
  "cpp-ss-count-inversions": {
    ref: `long long mergeCount(vector<int>& a, vector<int>& t, int l, int r) {
    if (l >= r) return 0;
    int m = l + (r - l) / 2;
    long long inv = mergeCount(a, t, l, m) + mergeCount(a, t, m + 1, r);
    int i = l, j = m + 1, k = l;
    while (i <= m && j <= r) {
        if (a[i] <= a[j]) t[k++] = a[i++];
        else { inv += (m - i + 1); t[k++] = a[j++]; }
    }
    while (i <= m) t[k++] = a[i++];
    while (j <= r) t[k++] = a[j++];
    for (int x = l; x <= r; x++) a[x] = t[x];
    return inv;
}
long long countInversions(vector<int> arr) {
    if (arr.size() < 2) return 0;
    vector<int> tmp(arr.size());
    return mergeCount(arr, tmp, 0, (int)arr.size() - 1);
}`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "1\n10", expectedOutput: "0" },
      { stdin: "5\n1 2 3 4 5", expectedOutput: "0" },
      { stdin: "5\n5 5 2 2 1", expectedOutput: "8" },
      { stdin: "6\n8 4 2 1 3 0", expectedOutput: "13" }
    ]
  },
  "cpp-ss-median-sorted": {
    ref: `double findMedianSorted(const vector<int>& a, const vector<int>& b) {
    if (a.size() > b.size()) return findMedianSorted(b, a);
    int m = (int)a.size(), n = (int)b.size(), lo = 0, hi = m;
    while (lo <= hi) {
        int i = (lo + hi) / 2, j = (m + n + 1) / 2 - i;
        int la = i == 0 ? INT_MIN : a[i - 1], ra = i == m ? INT_MAX : a[i];
        int lb = j == 0 ? INT_MIN : b[j - 1], rb = j == n ? INT_MAX : b[j];
        if (la <= rb && lb <= ra) {
            if ((m + n) % 2 == 0) return (max(la, lb) + min(ra, rb)) / 2.0;
            return (double)max(la, lb);
        } else if (la > rb) hi = i - 1; else lo = i + 1;
    }
    return 0.0;
}`,
    hidden: [
      { stdin: "0\n1\n5", expectedOutput: "5.00" },
      { stdin: "2\n0 0\n2\n0 0", expectedOutput: "0.00" },
      { stdin: "2\n-5 -3\n2\n-1 2", expectedOutput: "-2.00" },
      { stdin: "3\n1 3 8\n4\n2 4 6 9", expectedOutput: "4.00" },
      { stdin: "1\n10\n0", expectedOutput: "10.00" }
    ]
  },

  // --- 5. Problem-Solving Patterns ---
  "cpp-pat-two-sum-sorted": {
    ref: `vector<int> twoSumSorted(const vector<int>& arr, int target) {
    int l = 0, r = (int)arr.size() - 1;
    while (l < r) {
        int s = arr[l] + arr[r];
        if (s == target) return {l, r};
        if (s < target) l++; else r--;
    }
    return {-1, -1};
}`,
    hidden: [
      { stdin: "0\n5", expectedOutput: "-1 -1" },
      { stdin: "2\n-1 0\n-1", expectedOutput: "0 1" },
      { stdin: "4\n1 2 3 4\n10", expectedOutput: "-1 -1" },
      { stdin: "5\n-5 -2 0 3 8\n1", expectedOutput: "1 3" },
      { stdin: "4\n1 5 5 9\n10", expectedOutput: "0 3" }
    ]
  },
  "cpp-pat-container-water": {
    ref: `int maxArea(const vector<int>& arr) {
    int l = 0, r = (int)arr.size() - 1, best = 0;
    while (l < r) {
        best = max(best, (r - l) * min(arr[l], arr[r]));
        if (arr[l] < arr[r]) l++; else r--;
    }
    return best;
}`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "1\n9", expectedOutput: "0" },
      { stdin: "5\n4 3 2 1 4", expectedOutput: "16" },
      { stdin: "4\n0 0 0 0", expectedOutput: "0" },
      { stdin: "4\n1 10 10 1", expectedOutput: "10" }
    ]
  },
  "cpp-pat-three-sum-count": {
    ref: `int countZeroTriplets(vector<int> arr) {
    sort(arr.begin(), arr.end());
    int cnt = 0, n = (int)arr.size();
    for (int i = 0; i + 2 < n; i++) {
        if (i > 0 && arr[i] == arr[i - 1]) continue;
        int l = i + 1, r = n - 1;
        while (l < r) {
            long long s = (long long)arr[i] + arr[l] + arr[r];
            if (s == 0) {
                cnt++;
                while (l < r && arr[l] == arr[l + 1]) l++;
                while (l < r && arr[r] == arr[r - 1]) r--;
                l++; r--;
            } else if (s < 0) l++; else r--;
        }
    }
    return cnt;
}`,
    hidden: [
      { stdin: "2\n0 0", expectedOutput: "0" },
      { stdin: "4\n0 0 0 0", expectedOutput: "1" },
      { stdin: "3\n1 2 -2", expectedOutput: "0" },
      { stdin: "7\n-2 0 1 1 2 -1 -1", expectedOutput: "4" },
      { stdin: "5\n-1 -1 2 2 0", expectedOutput: "1" }
    ]
  },
  "cpp-pat-min-size-sub": {
    ref: `int minSubArrayLen(const vector<int>& arr, int target) {
    int l = 0, best = INT_MAX;
    long long s = 0;
    for (int r = 0; r < (int)arr.size(); r++) {
        s += arr[r];
        while (s >= target) { best = min(best, r - l + 1); s -= arr[l++]; }
    }
    return best == INT_MAX ? 0 : best;
}`,
    hidden: [
      { stdin: "0\n5", expectedOutput: "0" },
      { stdin: "3\n1 4 4\n4", expectedOutput: "1" },
      { stdin: "4\n1 2 3 4\n10", expectedOutput: "4" },
      { stdin: "4\n5 1 2 4\n7", expectedOutput: "3" },
      { stdin: "2\n2 2\n5", expectedOutput: "0" }
    ]
  },
  "cpp-pat-longest-consecutive": {
    ref: `int longestConsecutive(const vector<int>& arr) {
    unordered_set<int> s(arr.begin(), arr.end());
    int best = 0;
    for (int x : s) {
        if (!s.count(x - 1)) {
            int y = x;
            while (s.count(y)) y++;
            best = max(best, y - x);
        }
    }
    return best;
}`,
    hidden: [
      { stdin: "1\n42", expectedOutput: "1" },
      { stdin: "5\n10 20 30 40 50", expectedOutput: "1" },
      { stdin: "7\n0 3 7 2 5 8 4", expectedOutput: "4" },
      { stdin: "5\n-2 -1 0 1 1", expectedOutput: "4" },
      { stdin: "4\n1 2 2 3", expectedOutput: "3" }
    ]
  },
  "cpp-pat-subarray-div-k": {
    ref: `int subarraysDivByK(const vector<int>& arr, int k) {
    vector<int> cnt(k, 0);
    cnt[0] = 1;
    int rem = 0, total = 0;
    for (int x : arr) {
        rem = ((rem + x) % k + k) % k;
        total += cnt[rem]++;
    }
    return total;
}`,
    hidden: [
      { stdin: "0\n5", expectedOutput: "0" },
      { stdin: "3\n0 0 0\n3", expectedOutput: "6" },
      { stdin: "3\n-1 2 9\n2", expectedOutput: "2" },
      { stdin: "2\n-5 -5\n5", expectedOutput: "3" },
      { stdin: "4\n1 2 3 4\n5", expectedOutput: "2" }
    ]
  },
  "cpp-pat-house-robber": {
    ref: `long long robMax(const vector<int>& arr) {
    long long p2 = 0, p1 = 0;
    for (int x : arr) {
        long long c = max(p1, p2 + x);
        p2 = p1; p1 = c;
    }
    return p1;
}`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "1\n9", expectedOutput: "9" },
      { stdin: "2\n5 9", expectedOutput: "9" },
      { stdin: "4\n2 1 1 2", expectedOutput: "4" },
      { stdin: "5\n10 5 1 5 10", expectedOutput: "21" }
    ]
  },
  "cpp-pat-coin-change": {
    ref: `int coinChange(const vector<int>& coins, int amount) {
    vector<int> dp(amount + 1, amount + 1);
    dp[0] = 0;
    for (int a = 1; a <= amount; a++) {
        for (int c : coins) if (c <= a) dp[a] = min(dp[a], dp[a - c] + 1);
    }
    return dp[amount] > amount ? -1 : dp[amount];
}`,
    hidden: [
      { stdin: "1\n1\n0", expectedOutput: "0" },
      { stdin: "1\n1\n2", expectedOutput: "2" },
      { stdin: "3\n2 5 10\n27", expectedOutput: "4" },
      { stdin: "2\n3 7\n5", expectedOutput: "-1" },
      { stdin: "4\n1 3 4 5\n7", expectedOutput: "2" }
    ]
  },
  "cpp-pat-trap-water": {
    ref: `long long trapWater(const vector<int>& arr) {
    int l = 0, r = (int)arr.size() - 1;
    long long lm = 0, rm = 0, total = 0;
    while (l < r) {
        if (arr[l] < arr[r]) { lm = max<long long>(lm, arr[l]); total += lm - arr[l++]; }
        else { rm = max<long long>(rm, arr[r]); total += rm - arr[r--]; }
    }
    return total;
}`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "2\n3 5", expectedOutput: "0" },
      { stdin: "3\n3 0 3", expectedOutput: "3" },
      { stdin: "4\n1 2 3 4", expectedOutput: "0" },
      { stdin: "5\n5 0 2 0 4", expectedOutput: "10" }
    ]
  },
  "cpp-pat-min-window": {
    ref: `string minWindow(const string& a, const string& b) {
    int need[128] = {0};
    for (unsigned char c : b) need[c]++;
    int missing = (int)b.size(), l = 0, bestL = 0, bestLen = INT_MAX;
    for (int r = 0; r < (int)a.size(); r++) {
        unsigned char c = a[r];
        if (need[c] > 0) missing--;
        need[c]--;
        while (missing == 0) {
            if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestL = l; }
            unsigned char lc = a[l++];
            need[lc]++;
            if (need[lc] > 0) missing++;
        }
    }
    return bestLen == INT_MAX ? "NONE" : a.substr(bestL, bestLen);
}`,
    hidden: [
      { stdin: "a a", expectedOutput: "a" },
      { stdin: "ab b", expectedOutput: "b" },
      { stdin: "bba ab", expectedOutput: "ba" },
      { stdin: "xyz w", expectedOutput: "NONE" },
      { stdin: "aaflslflfldkalskaaa aaa", expectedOutput: "aaa" }
    ]
  },
  "cpp-pat-lis-nlogn": {
    ref: `int lengthOfLIS(const vector<int>& arr) {
    vector<int> tails;
    for (int x : arr) {
        auto it = lower_bound(tails.begin(), tails.end(), x);
        if (it == tails.end()) tails.push_back(x);
        else *it = x;
    }
    return (int)tails.size();
}`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "1\n5", expectedOutput: "1" },
      { stdin: "5\n5 4 3 2 1", expectedOutput: "1" },
      { stdin: "5\n1 2 3 4 5", expectedOutput: "5" },
      { stdin: "6\n0 1 0 3 2 3", expectedOutput: "4" }
    ]
  }
};

export const CPP_PRIV = Object.fromEntries(
  CPP_PACK.map((q) => {
    const s = SOLS[q.id];
    return [q.id, buildServerDriver(q, s.ref, s.hidden)];
  })
);
