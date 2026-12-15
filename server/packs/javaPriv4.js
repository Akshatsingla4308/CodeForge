// ==============================================================================
// SERVER-ONLY Private Bank for Java Pack 4 (Lists, Sets, Maps - 40 Qs)
// ==============================================================================

import { JAVA_PACK_4 } from "../../src/data/packs/javaPack4.js";
import { buildServerDriver } from "../../src/data/packs/driverBuilders.js";

const SOLS = {
  "java-list-filter-odds": {
    ref: `    public static ArrayList<Integer> filterOddNumbers(ArrayList<Integer> list) {
        ArrayList<Integer> out = new ArrayList<>();
        for (int x : list) if ((x & 1) != 0) out.add(x);
        return out;
    }`,
    hidden: [
      { stdin: "0", expectedOutput: "EMPTY" },
      { stdin: "1\n-7", expectedOutput: "-7" },
      { stdin: "5\n0 -2 -4 11 13", expectedOutput: "11 13" },
      { stdin: "4\n1 3 5 7", expectedOutput: "1 3 5 7" },
      { stdin: "2\n-101 102", expectedOutput: "-101" }
    ]
  },
  "java-list-merge-sorted": {
    ref: `    public static ArrayList<Integer> mergeSortedLists(ArrayList<Integer> a, ArrayList<Integer> b) {
        ArrayList<Integer> res = new ArrayList<>(a.size() + b.size());
        int i = 0, j = 0;
        while (i < a.size() && j < b.size()) {
            if (a.get(i) <= b.get(j)) res.add(a.get(i++));
            else res.add(b.get(j++));
        }
        while (i < a.size()) res.add(a.get(i++));
        while (j < b.size()) res.add(b.get(j++));
        return res;
    }`,
    hidden: [
      { stdin: "0\n0", expectedOutput: "EMPTY" },
      { stdin: "2\n-5 0\n0", expectedOutput: "-5 0" },
      { stdin: "3\n1 2 2\n3\n2 2 5", expectedOutput: "1 2 2 2 2 5" },
      { stdin: "2\n10 20\n2\n1 2", expectedOutput: "1 2 10 20" },
      { stdin: "1\n-100\n1\n-200", expectedOutput: "-200 -100" }
    ]
  },
  "java-list-remove-consec-dups": {
    ref: `    public static ArrayList<Integer> compressConsecutive(ArrayList<Integer> list) {
        ArrayList<Integer> out = new ArrayList<>();
        for (Integer x : list) {
            if (out.isEmpty() || !Objects.equals(out.get(out.size() - 1), x)) out.add(x);
        }
        return out;
    }`,
    hidden: [
      { stdin: "0", expectedOutput: "EMPTY" },
      { stdin: "1\n500", expectedOutput: "500" },
      { stdin: "4\n500 500 600 600", expectedOutput: "500 600" },
      { stdin: "5\n1 2 1 2 1", expectedOutput: "1 2 1 2 1" },
      { stdin: "4\n-1 -1 0 0", expectedOutput: "-1 0" }
    ]
  },
  "java-list-palindrome-check": {
    ref: `    public static boolean isPalindromeList(ArrayList<Integer> list) {
        int l = 0, r = list.size() - 1;
        while (l < r) {
            if (!Objects.equals(list.get(l), list.get(r))) return false;
            l++; r--;
        }
        return true;
    }`,
    hidden: [
      { stdin: "0", expectedOutput: "true" },
      { stdin: "1\n999", expectedOutput: "true" },
      { stdin: "4\n300 400 400 300", expectedOutput: "true" },
      { stdin: "4\n300 400 500 300", expectedOutput: "false" },
      { stdin: "3\n-5 0 -5", expectedOutput: "true" }
    ]
  },
  "java-list-partition-pivot": {
    ref: `    public static ArrayList<Integer> partitionPivot(ArrayList<Integer> list, int pivot) {
        ArrayList<Integer> less = new ArrayList<>(), eq = new ArrayList<>(), gt = new ArrayList<>();
        for (int x : list) {
            if (x < pivot) less.add(x);
            else if (x == pivot) eq.add(x);
            else gt.add(x);
        }
        less.addAll(eq);
        less.addAll(gt);
        return less;
    }`,
    hidden: [
      { stdin: "0\n5", expectedOutput: "EMPTY" },
      { stdin: "4\n10 20 30 40\n5", expectedOutput: "10 20 30 40" },
      { stdin: "4\n10 20 30 40\n50", expectedOutput: "10 20 30 40" },
      { stdin: "5\n5 1 5 2 5\n5", expectedOutput: "1 2 5 5 5" },
      { stdin: "4\n-10 0 10 -10\n0", expectedOutput: "-10 -10 0 10" }
    ]
  },
  "java-list-zigzag-merge": {
    ref: `    public static ArrayList<Integer> zigzagMerge(ArrayList<Integer> a, ArrayList<Integer> b) {
        ArrayList<Integer> out = new ArrayList<>();
        int max = Math.max(a.size(), b.size());
        for (int i = 0; i < max; i++) {
            if (i < a.size()) out.add(a.get(i));
            if (i < b.size()) out.add(b.get(i));
        }
        return out;
    }`,
    hidden: [
      { stdin: "3\n1 2 3\n0", expectedOutput: "1 2 3" },
      { stdin: "0\n2\n7 8", expectedOutput: "7 8" },
      { stdin: "1\n10\n1\n20", expectedOutput: "10 20" },
      { stdin: "4\n1 3 5 7\n1\n2", expectedOutput: "1 2 3 5 7" },
      { stdin: "2\n-1 -2\n2\n1 2", expectedOutput: "-1 1 -2 2" }
    ]
  },
  "java-list-majority-n3": {
    ref: `    public static ArrayList<Integer> majorityElementsN3(ArrayList<Integer> list) {
        int c1 = 0, c2 = 0, v1 = 0, v2 = 0;
        for (int x : list) {
            if (c1 > 0 && x == v1) c1++;
            else if (c2 > 0 && x == v2) c2++;
            else if (c1 == 0) { v1 = x; c1 = 1; }
            else if (c2 == 0) { v2 = x; c2 = 1; }
            else { c1--; c2--; }
        }
        int cnt1 = 0, cnt2 = 0;
        for (int x : list) {
            if (c1 > 0 && x == v1) cnt1++;
            else if (c2 > 0 && x == v2) cnt2++;
        }
        ArrayList<Integer> out = new ArrayList<>();
        if (cnt1 > list.size() / 3) out.add(v1);
        if (cnt2 > list.size() / 3) out.add(v2);
        Collections.sort(out);
        return out;
    }`,
    hidden: [
      { stdin: "0", expectedOutput: "EMPTY" },
      { stdin: "1\n9", expectedOutput: "9" },
      { stdin: "2\n5 6", expectedOutput: "5 6" },
      { stdin: "6\n2 2 1 3 1 1", expectedOutput: "1" },
      { stdin: "5\n-1 -1 2 2 -1", expectedOutput: "-1 2" }
    ]
  },
  "java-list-all-disappeared-1n": {
    ref: `    public static ArrayList<Integer> findMissingNumbers(ArrayList<Integer> list) {
        int n = list.size();
        boolean[] seen = new boolean[n + 1];
        for (int x : list) if (x >= 1 && x <= n) seen[x] = true;
        ArrayList<Integer> out = new ArrayList<>();
        for (int i = 1; i <= n; i++) if (!seen[i]) out.add(i);
        return out;
    }`,
    hidden: [
      { stdin: "0", expectedOutput: "EMPTY" },
      { stdin: "3\n2 2 2", expectedOutput: "1 3" },
      { stdin: "1\n1", expectedOutput: "EMPTY" },
      { stdin: "4\n1 1 1 1", expectedOutput: "2 3 4" },
      { stdin: "5\n5 4 3 2 1", expectedOutput: "EMPTY" }
    ]
  },
  "java-list-pascal-row": {
    ref: `    public static ArrayList<Integer> getPascalRow(int k) {
        ArrayList<Integer> row = new ArrayList<>();
        row.add(1);
        for (int i = 1; i <= k; i++) {
            for (int j = i - 1; j >= 1; j--) {
                row.set(j, row.get(j) + row.get(j - 1));
            }
            row.add(1);
        }
        return row;
    }`,
    hidden: [
      { stdin: "1", expectedOutput: "1 1" },
      { stdin: "2", expectedOutput: "1 2 1" },
      { stdin: "3", expectedOutput: "1 3 3 1" },
      { stdin: "5", expectedOutput: "1 5 10 10 5 1" },
      { stdin: "10", expectedOutput: "1 10 45 120 210 252 210 120 45 10 1" }
    ]
  },
  "java-list-kth-largest-distinct": {
    ref: `    public static int kthLargestDistinct(ArrayList<Integer> list, int k) {
        TreeSet<Integer> set = new TreeSet<>(Collections.reverseOrder());
        set.addAll(list);
        if (k <= 0 || set.size() < k) return -1;
        int idx = 0;
        for (int val : set) {
            if (++idx == k) return val;
        }
        return -1;
    }`,
    hidden: [
      { stdin: "0\n1", expectedOutput: "-1" },
      { stdin: "1\n7\n1", expectedOutput: "7" },
      { stdin: "5\n-10 -5 -5 -1 0\n2", expectedOutput: "-1" },
      { stdin: "4\n1 2 3 4\n4", expectedOutput: "1" },
      { stdin: "4\n1 2 3 4\n5", expectedOutput: "-1" }
    ]
  },
  "java-list-sublist-max-avg": {
    ref: `    public static double maxAverageSublist(ArrayList<Integer> list, int k) {
        long sum = 0;
        for (int i = 0; i < k; i++) sum += list.get(i);
        long max = sum;
        for (int i = k; i < list.size(); i++) {
            sum += list.get(i) - list.get(i - k);
            if (sum > max) max = sum;
        }
        return max * 1.0 / k;
    }`,
    hidden: [
      { stdin: "3\n-5 -2 -10\n2", expectedOutput: "-3.50" },
      { stdin: "4\n0 0 0 0\n4", expectedOutput: "0.00" },
      { stdin: "5\n10 20 30 40 50\n5", expectedOutput: "30.00" },
      { stdin: "4\n5 10 15 20\n2", expectedOutput: "17.50" },
      { stdin: "3\n1 2 4\n2", expectedOutput: "3.00" }
    ]
  },
  "java-list-lis-length": {
    ref: `    public static int lengthOfLIS(ArrayList<Integer> nums) {
        ArrayList<Integer> tails = new ArrayList<>();
        for (int x : nums) {
            int l = 0, r = tails.size();
            while (l < r) {
                int mid = (l + r) >>> 1;
                if (tails.get(mid) < x) l = mid + 1;
                else r = mid;
            }
            if (l == tails.size()) tails.add(x);
            else tails.set(l, x);
        }
        return tails.size();
    }`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "1\n10", expectedOutput: "1" },
      { stdin: "6\n0 1 0 3 2 3", expectedOutput: "4" },
      { stdin: "5\n5 4 3 2 1", expectedOutput: "1" },
      { stdin: "7\n-10 -5 -2 0 1 1 5", expectedOutput: "6" }
    ]
  },
  "java-list-product-window-queries": {
    ref: `    public static void reverseSublist(ArrayList<Integer> list, int L, int R) {
        if (list.isEmpty()) return;
        int l = Math.max(0, L), r = Math.min(list.size() - 1, R);
        while (l < r) {
            int tmp = list.get(l);
            list.set(l++, list.get(r));
            list.set(r--, tmp);
        }
    }`,
    hidden: [
      { stdin: "0\n0 0", expectedOutput: "EMPTY" },
      { stdin: "4\n1 2 3 4\n0 3", expectedOutput: "4 3 2 1" },
      { stdin: "4\n1 2 3 4\n-5 1", expectedOutput: "2 1 3 4" },
      { stdin: "4\n1 2 3 4\n2 10", expectedOutput: "1 2 4 3" },
      { stdin: "4\n1 2 3 4\n3 1", expectedOutput: "1 2 3 4" }
    ]
  },

  // --- Sets ---
  "java-set-longest-consecutive": {
    ref: `    public static int longestConsecutive(int[] nums) {
        Set<Integer> set = new HashSet<>();
        for (int x : nums) set.add(x);
        int best = 0;
        for (int x : set) {
            if (!set.contains(x - 1)) {
                int len = 1;
                while (set.contains(x + len)) len++;
                if (len > best) best = len;
            }
        }
        return best;
    }`,
    hidden: [
      { stdin: "1\n0", expectedOutput: "1" },
      { stdin: "4\n1 1 1 1", expectedOutput: "1" },
      { stdin: "10\n0 3 7 2 5 8 4 6 0 1", expectedOutput: "9" },
      { stdin: "5\n-3 -2 -1 0 10", expectedOutput: "4" },
      { stdin: "4\n10 30 50 70", expectedOutput: "1" }
    ]
  },
  "java-set-symmetric-diff": {
    ref: `    public static List<Integer> symmetricDifference(int[] a, int[] b) {
        Set<Integer> sa = new TreeSet<>(), sb = new TreeSet<>();
        for (int x : a) sa.add(x);
        for (int x : b) sb.add(x);
        TreeSet<Integer> res = new TreeSet<>(sa);
        res.addAll(sb);
        for (int x : sa) if (sb.contains(x)) res.remove(x);
        return new ArrayList<>(res);
    }`,
    hidden: [
      { stdin: "0\n0", expectedOutput: "EMPTY" },
      { stdin: "3\n3 1 2\n0", expectedOutput: "1 2 3" },
      { stdin: "2\n-1 -5\n2\n-5 2", expectedOutput: "-1 2" },
      { stdin: "3\n1 2 3\n3\n3 2 1", expectedOutput: "EMPTY" },
      { stdin: "4\n10 20 10 30\n2\n20 40", expectedOutput: "10 30 40" }
    ]
  },
  "java-set-first-repeating-index": {
    ref: `    public static int firstRepeatingByEarliestStart(int[] nums) {
        Set<Integer> seen = new HashSet<>();
        int ans = -1;
        for (int i = nums.length - 1; i >= 0; i--) {
            if (!seen.add(nums[i])) ans = nums[i];
        }
        return ans;
    }`,
    hidden: [
      { stdin: "0", expectedOutput: "-1" },
      { stdin: "1\n5", expectedOutput: "-1" },
      { stdin: "4\n1 2 2 1", expectedOutput: "1" },
      { stdin: "5\n0 1 2 3 0", expectedOutput: "0" },
      { stdin: "4\n9 8 7 8", expectedOutput: "8" }
    ]
  },
  "java-set-first-missing-positive": {
    ref: `    public static int firstMissingPositive(int[] nums) {
        int n = nums.length;
        for (int i = 0; i < n; i++) {
            while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {
                int t = nums[nums[i] - 1];
                nums[nums[i] - 1] = nums[i];
                nums[i] = t;
            }
        }
        for (int i = 0; i < n; i++) if (nums[i] != i + 1) return i + 1;
        return n + 1;
    }`,
    hidden: [
      { stdin: "0", expectedOutput: "1" },
      { stdin: "1\n1", expectedOutput: "2" },
      { stdin: "3\n1 2 0", expectedOutput: "3" },
      { stdin: "5\n-5 -2 0 -1 -3", expectedOutput: "1" },
      { stdin: "4\n2 1 4 3", expectedOutput: "5" }
    ]
  },
  "java-set-subarray-zero-exists": {
    ref: `    public static boolean hasZeroSumSubarray(int[] nums) {
        Set<Long> seen = new HashSet<>();
        seen.add(0L);
        long s = 0;
        for (int x : nums) {
            s += x;
            if (!seen.add(s)) return true;
        }
        return false;
    }`,
    hidden: [
      { stdin: "0", expectedOutput: "false" },
      { stdin: "1\n0", expectedOutput: "true" },
      { stdin: "4\n-1 -2 3 5", expectedOutput: "true" },
      { stdin: "3\n-5 -2 -1", expectedOutput: "false" },
      { stdin: "5\n1 4 -2 -2 5", expectedOutput: "true" }
    ]
  },
  "java-set-pair-diff-k": {
    ref: `    public static boolean hasPairWithDiff(int[] nums, long k) {
        Set<Long> seen = new HashSet<>();
        for (int v : nums) {
            long x = v;
            if (seen.contains(x - k) || seen.contains(x + k)) return true;
            seen.add(x);
        }
        return false;
    }`,
    hidden: [
      { stdin: "0\n5", expectedOutput: "false" },
      { stdin: "1\n10\n0", expectedOutput: "false" },
      { stdin: "2\n10 10\n0", expectedOutput: "true" },
      { stdin: "3\n-5 5 10\n15", expectedOutput: "true" },
      { stdin: "4\n100 200 300 400\n99", expectedOutput: "false" }
    ]
  },
  "java-set-is-subset": {
    ref: `    public static boolean isSubset(int[] a, int[] b) {
        Set<Integer> sa = new HashSet<>();
        for (int x : a) sa.add(x);
        for (int x : b) if (!sa.contains(x)) return false;
        return true;
    }`,
    hidden: [
      { stdin: "3\n1 2 3\n0", expectedOutput: "true" },
      { stdin: "0\n1\n5", expectedOutput: "false" },
      { stdin: "0\n0", expectedOutput: "true" },
      { stdin: "4\n-1 -2 0 5\n3\n-2 5 -1", expectedOutput: "true" },
      { stdin: "2\n1 2\n3\n1 2 1", expectedOutput: "true" }
    ]
  },
  "java-set-distinct-pairs-sum-k": {
    ref: `    public static int countUniquePairsWithSum(int[] nums, long target) {
        Set<Long> seen = new HashSet<>();
        Set<Long> pairs = new HashSet<>();
        for (int v : nums) {
            long x = v;
            long comp = target - x;
            if (seen.contains(comp)) {
                pairs.add(Math.min(x, comp));
            }
            seen.add(x);
        }
        return pairs.size();
    }`,
    hidden: [
      { stdin: "0\n5", expectedOutput: "0" },
      { stdin: "2\n5 5\n10", expectedOutput: "1" },
      { stdin: "6\n-1 7 -1 7 3 3\n6", expectedOutput: "2" },
      { stdin: "4\n2 4 6 8\n100", expectedOutput: "0" },
      { stdin: "5\n0 0 0 0 0\n0", expectedOutput: "1" }
    ]
  },
  "java-set-treeset-ceiling-queries": {
    ref: `    public static List<Integer> queryCeilings(int[] nums, int[] queries) {
        TreeSet<Integer> ts = new TreeSet<>();
        for (int x : nums) ts.add(x);
        List<Integer> out = new ArrayList<>();
        for (int q : queries) {
            Integer c = ts.ceiling(q);
            out.add(c == null ? -1 : c);
        }
        return out;
    }`,
    hidden: [
      { stdin: "3\n1 5 9\n0", expectedOutput: "EMPTY" },
      { stdin: "3\n-10 0 10\n3\n-20 -10 1", expectedOutput: "-10 -10 10" },
      { stdin: "2\n5 5\n2\n5 6", expectedOutput: "5 -1" },
      { stdin: "1\n100\n1\n100", expectedOutput: "100" },
      { stdin: "4\n2 4 6 8\n4\n1 3 7 9", expectedOutput: "2 4 8 -1" }
    ]
  },
  "java-set-unique-morse-words": {
    ref: `    public static int countUniqueVowelSignatures(String[] words) {
        Set<String> set = new HashSet<>();
        for (String w : words) {
            StringBuilder sb = new StringBuilder();
            String lw = w.toLowerCase();
            for (int i = 0; i < lw.length(); i++) {
                char c = lw.charAt(i);
                if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') sb.append(c);
            }
            set.add(sb.toString());
        }
        return set.size();
    }`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "3\nAPPLE apple ApPlE", expectedOutput: "1" },
      { stdin: "3\na e i", expectedOutput: "3" },
      { stdin: "2\nby my", expectedOutput: "1" },
      { stdin: "4\ncat bat rat eat", expectedOutput: "2" }
    ]
  },
  "java-set-disjoint-check": {
    ref: `    public static boolean areDisjoint(int[] a, int[] b) {
        Set<Integer> set = new HashSet<>();
        for (int x : a) set.add(x);
        for (int x : b) if (set.contains(x)) return false;
        return true;
    }`,
    hidden: [
      { stdin: "0\n0", expectedOutput: "true" },
      { stdin: "2\n0 1\n0", expectedOutput: "true" },
      { stdin: "2\n-5 5\n2\n-6 -5", expectedOutput: "false" },
      { stdin: "4\n1 1 2 2\n2\n3 4", expectedOutput: "true" },
      { stdin: "1\n7\n1\n7", expectedOutput: "false" }
    ]
  },
  "java-set-min-window-k-unique": {
    ref: `    public static int shortestSubarrayKDistinct(int[] nums, int k) {
        Map<Integer, Integer> freq = new HashMap<>();
        int left = 0, best = Integer.MAX_VALUE;
        for (int right = 0; right < nums.length; right++) {
            freq.put(nums[right], freq.getOrDefault(nums[right], 0) + 1);
            while (freq.size() >= k) {
                best = Math.min(best, right - left + 1);
                int lv = nums[left++];
                int c = freq.get(lv) - 1;
                if (c == 0) freq.remove(lv); else freq.put(lv, c);
            }
        }
        return best == Integer.MAX_VALUE ? -1 : best;
    }`,
    hidden: [
      { stdin: "0\n1", expectedOutput: "-1" },
      { stdin: "3\n5 5 5\n1", expectedOutput: "1" },
      { stdin: "5\n1 2 3 4 5\n5", expectedOutput: "5" },
      { stdin: "7\n1 2 1 1 2 3 1\n3", expectedOutput: "3" },
      { stdin: "4\n10 20 10 30\n2", expectedOutput: "2" }
    ]
  },
  "java-set-contains-nearby-duplicate": {
    ref: `    public static boolean containsNearbyDuplicate(int[] nums, int k) {
        if (k <= 0) return false;
        Set<Integer> win = new HashSet<>();
        for (int i = 0; i < nums.length; i++) {
            if (!win.add(nums[i])) return true;
            if (win.size() > k) win.remove(nums[i - k]);
        }
        return false;
    }`,
    hidden: [
      { stdin: "0\n2", expectedOutput: "false" },
      { stdin: "4\n1 1 2 3\n0", expectedOutput: "false" },
      { stdin: "2\n99 99\n2", expectedOutput: "true" },
      { stdin: "5\n1 2 3 4 1\n3", expectedOutput: "false" },
      { stdin: "5\n1 2 3 4 1\n4", expectedOutput: "true" }
    ]
  },

  // --- Maps ---
  "java-map-two-sum-indices": {
    ref: `    public static int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> seen = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            Integer prev = seen.get(target - nums[i]);
            if (prev != null) return new int[]{prev, i};
            seen.putIfAbsent(nums[i], i);
        }
        return new int[0];
    }`,
    hidden: [
      { stdin: "0\n0", expectedOutput: "EMPTY" },
      { stdin: "3\n3 3 3\n6", expectedOutput: "0 1" },
      { stdin: "4\n-3 4 3 90\n0", expectedOutput: "0 2" },
      { stdin: "2\n0 0\n0", expectedOutput: "0 1" },
      { stdin: "4\n1 5 2 8\n10", expectedOutput: "2 3" }
    ]
  },
  "java-map-subarray-sum-k": {
    ref: `    public static long subarraySumEqualsK(int[] nums, long k) {
        Map<Long, Long> pref = new HashMap<>();
        pref.put(0L, 1L);
        long sum = 0, ans = 0;
        for (int x : nums) {
            sum += x;
            ans += pref.getOrDefault(sum - k, 0L);
            pref.put(sum, pref.getOrDefault(sum, 0L) + 1);
        }
        return ans;
    }`,
    hidden: [
      { stdin: "0\n0", expectedOutput: "0" },
      { stdin: "3\n0 0 0\n0", expectedOutput: "6" },
      { stdin: "6\n3 4 7 2 -3 1\n7", expectedOutput: "3" },
      { stdin: "3\n-1 -1 1\n0", expectedOutput: "1" },
      { stdin: "1\n5\n5", expectedOutput: "1" }
    ]
  },
  "java-map-group-anagrams": {
    ref: `    public static List<List<String>> groupAnagrams(String[] strs) {
        Map<String, List<String>> map = new HashMap<>();
        for (String s : strs) {
            char[] ch = s.toCharArray();
            Arrays.sort(ch);
            String key = new String(ch);
            map.computeIfAbsent(key, x -> new ArrayList<>()).add(s);
        }
        List<List<String>> out = new ArrayList<>(map.values());
        for (List<String> g : out) Collections.sort(g);
        out.sort((a, b) -> a.get(0).compareTo(b.get(0)));
        return out;
    }`,
    hidden: [
      { stdin: "0", expectedOutput: "EMPTY" },
      { stdin: "3\nab ba c", expectedOutput: "ab ba | c" },
      { stdin: "4\na a b b", expectedOutput: "a a | b b" },
      { stdin: "2\nxyz zyx", expectedOutput: "xyz zyx" },
      { stdin: "4\ncat dog tac god", expectedOutput: "cat tac | dog god" }
    ]
  },
  "java-map-top-k-frequent": {
    ref: `    public static List<Integer> topKFrequent(int[] nums, int k) {
        Map<Integer, Integer> freq = new HashMap<>();
        for (int x : nums) freq.put(x, freq.getOrDefault(x, 0) + 1);
        List<Integer> keys = new ArrayList<>(freq.keySet());
        keys.sort((a, b) -> {
            int fa = freq.get(a), fb = freq.get(b);
            return fa != fb ? Integer.compare(fb, fa) : Integer.compare(a, b);
        });
        return keys.subList(0, Math.min(k, keys.size()));
    }`,
    hidden: [
      { stdin: "4\n4 1 2 3\n2", expectedOutput: "1 2" },
      { stdin: "5\n-1 -1 2 2 -1\n2", expectedOutput: "-1 2" },
      { stdin: "6\n5 5 10 10 10 1\n1", expectedOutput: "10" },
      { stdin: "4\n7 7 8 8\n2", expectedOutput: "7 8" },
      { stdin: "3\n9 9 9\n1", expectedOutput: "9" }
    ]
  },
  "java-map-word-pattern": {
    ref: `    public static boolean wordPattern(String pattern, String[] words) {
        if (pattern.length() != words.length) return false;
        Map<Character, String> c2w = new HashMap<>();
        Map<String, Character> w2c = new HashMap<>();
        for (int i = 0; i < words.length; i++) {
            char c = pattern.charAt(i);
            String w = words[i];
            if (c2w.containsKey(c) && !c2w.get(c).equals(w)) return false;
            if (w2c.containsKey(w) && w2c.get(w) != c) return false;
            c2w.put(c, w);
            w2c.put(w, c);
        }
        return true;
    }`,
    hidden: [
      { stdin: "aaaa 4\na a a a", expectedOutput: "true" },
      { stdin: "abc 3\none two one", expectedOutput: "false" },
      { stdin: "ab 3\none two three", expectedOutput: "false" },
      { stdin: "x 1\nword", expectedOutput: "true" },
      { stdin: "abab 4\nred blue red blue", expectedOutput: "true" }
    ]
  },
  "java-map-distinct-in-window": {
    ref: `    public static List<Integer> distinctInWindows(int[] nums, int k) {
        List<Integer> out = new ArrayList<>();
        if (k <= 0 || nums.length < k) return out;
        Map<Integer, Integer> freq = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            freq.put(nums[i], freq.getOrDefault(nums[i], 0) + 1);
            if (i >= k) {
                int old = nums[i - k];
                int c = freq.get(old) - 1;
                if (c == 0) freq.remove(old); else freq.put(old, c);
            }
            if (i >= k - 1) out.add(freq.size());
        }
        return out;
    }`,
    hidden: [
      { stdin: "2\n1 2\n5", expectedOutput: "EMPTY" },
      { stdin: "4\n1 2 3 4\n1", expectedOutput: "1 1 1 1" },
      { stdin: "4\n1 2 1 2\n4", expectedOutput: "2" },
      { stdin: "5\n-1 -1 0 1 0\n3", expectedOutput: "2 3 2" },
      { stdin: "1\n9\n1", expectedOutput: "1" }
    ]
  },
  "java-map-find-all-anagrams": {
    ref: `    public static List<Integer> findAnagramIndices(String s, String p) {
        List<Integer> out = new ArrayList<>();
        if (s.length() < p.length()) return out;
        int[] pc = new int[26], sc = new int[26];
        for (int i = 0; i < p.length(); i++) {
            pc[p.charAt(i) - 'a']++;
            sc[s.charAt(i) - 'a']++;
        }
        if (Arrays.equals(pc, sc)) out.add(0);
        for (int i = p.length(); i < s.length(); i++) {
            sc[s.charAt(i) - 'a']++;
            sc[s.charAt(i - p.length()) - 'a']--;
            if (Arrays.equals(pc, sc)) out.add(i - p.length() + 1);
        }
        return out;
    }`,
    hidden: [
      { stdin: "abab ab", expectedOutput: "0 1 2" },
      { stdin: "aa aaa", expectedOutput: "EMPTY" },
      { stdin: "aaaa a", expectedOutput: "0 1 2 3" },
      { stdin: "ab ba", expectedOutput: "0" },
      { stdin: "leetcode code", expectedOutput: "4" }
    ]
  },
  "java-map-contiguous-01": {
    ref: `    public static int findMaxEqual01Length(int[] nums) {
        Map<Integer, Integer> first = new HashMap<>();
        first.put(0, -1);
        int bal = 0, best = 0;
        for (int i = 0; i < nums.length; i++) {
            bal += (nums[i] == 1 ? 1 : -1);
            Integer prev = first.get(bal);
            if (prev != null) best = Math.max(best, i - prev);
            else first.put(bal, i);
        }
        return best;
    }`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "2\n0 1", expectedOutput: "2" },
      { stdin: "5\n0 0 1 0 0", expectedOutput: "2" },
      { stdin: "8\n0 1 1 0 1 1 1 0", expectedOutput: "4" },
      { stdin: "4\n1 0 1 0", expectedOutput: "4" }
    ]
  },
  "java-map-longest-subarray-sum-k": {
    ref: `    public static int longestSubarrayWithSumK(int[] nums, long k) {
        Map<Long, Integer> first = new HashMap<>();
        first.put(0L, -1);
        long sum = 0;
        int best = 0;
        for (int i = 0; i < nums.length; i++) {
            sum += nums[i];
            Integer prev = first.get(sum - k);
            if (prev != null) best = Math.max(best, i - prev);
            first.putIfAbsent(sum, i);
        }
        return best;
    }`,
    hidden: [
      { stdin: "0\n0", expectedOutput: "0" },
      { stdin: "4\n1 2 3 4\n100", expectedOutput: "0" },
      { stdin: "5\n-5 8 -14 2 4\n-5", expectedOutput: "5" },
      { stdin: "4\n0 0 0 0\n0", expectedOutput: "4" },
      { stdin: "5\n1 -1 5 -2 3\n3", expectedOutput: "4" }
    ]
  },
  "java-map-treemap-floor-range": {
    ref: `    public static List<String> aggregateInRange(String[] keys, int[] vals, String low, String high) {
        TreeMap<String, Integer> map = new TreeMap<>();
        int n = Math.min(keys.length, vals.length);
        for (int i = 0; i < n; i++) map.put(keys[i], map.getOrDefault(keys[i], 0) + vals[i]);
        List<String> out = new ArrayList<>();
        if (low.compareTo(high) > 0) return out;
        for (Map.Entry<String, Integer> e : map.subMap(low, true, high, true).entrySet()) {
            out.add(e.getKey() + ":" + e.getValue());
        }
        return out;
    }`,
    hidden: [
      { stdin: "0\n0\na z", expectedOutput: "EMPTY" },
      { stdin: "3\nb a c\n3\n1 2 3\na c", expectedOutput: "a:2 b:1 c:3" },
      { stdin: "2\na b\n2\n1 2\nz a", expectedOutput: "EMPTY" },
      { stdin: "3\nfoo foo bar\n3\n-5 10 4\nbar fop", expectedOutput: "bar:4 foo:5" },
      { stdin: "1\nmid\n1\n7\nmid mid", expectedOutput: "mid:7" }
    ]
  },
  "java-map-sort-chars-freq": {
    ref: `    public static String frequencySortString(String s) {
        Map<Character, Integer> freq = new HashMap<>();
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            freq.put(c, freq.getOrDefault(c, 0) + 1);
        }
        List<Character> chars = new ArrayList<>(freq.keySet());
        chars.sort((a, b) -> {
            int fa = freq.get(a), fb = freq.get(b);
            return fa != fb ? Integer.compare(fb, fa) : Character.compare(a, b);
        });
        StringBuilder sb = new StringBuilder();
        for (char c : chars) {
            int f = freq.get(c);
            for (int i = 0; i < f; i++) sb.append(c);
        }
        return sb.toString();
    }`,
    hidden: [
      { stdin: "z", expectedOutput: "z" },
      { stdin: "Aabb", expectedOutput: "bbAa" },
      { stdin: "banana", expectedOutput: "aaannb" },
      { stdin: "dcba", expectedOutput: "abcd" },
      { stdin: "1122333", expectedOutput: "3331122" }
    ]
  },
  "java-map-min-index-sum": {
    ref: `    public static List<String> minIndexSumCommon(String[] list1, String[] list2) {
        Map<String, Integer> map = new HashMap<>();
        for (int i = 0; i < list1.length; i++) map.put(list1[i], i);
        int minSum = Integer.MAX_VALUE;
        List<String> out = new ArrayList<>();
        for (int j = 0; j < list2.length; j++) {
            Integer idx1 = map.get(list2[j]);
            if (idx1 != null) {
                int s = idx1 + j;
                if (s < minSum) { minSum = s; out.clear(); out.add(list2[j]); }
                else if (s == minSum) out.add(list2[j]);
            }
        }
        Collections.sort(out);
        return out;
    }`,
    hidden: [
      { stdin: "0\n0", expectedOutput: "EMPTY" },
      { stdin: "4\nShogun Tapioca BK KFC\n4\nPiatti TheGrill HungryHunter Shogun", expectedOutput: "Shogun" },
      { stdin: "2\nA B\n2\nB A", expectedOutput: "A B" },
      { stdin: "3\nX Y Z\n3\nZ X Y", expectedOutput: "X" },
      { stdin: "1\nSolo\n1\nSolo", expectedOutput: "Solo" }
    ]
  },
  "java-map-subarrays-divisible-k": {
    ref: `    public static long subarraysDivByK(int[] nums, int k) {
        Map<Integer, Long> modCnt = new HashMap<>();
        modCnt.put(0, 1L);
        long sum = 0, ans = 0;
        for (int x : nums) {
            sum += x;
            int rem = (int) (((sum % k) + k) % k);
            long prev = modCnt.getOrDefault(rem, 0L);
            ans += prev;
            modCnt.put(rem, prev + 1);
        }
        return ans;
    }`,
    hidden: [
      { stdin: "0\n3", expectedOutput: "0" },
      { stdin: "2\n-1 2\n2", expectedOutput: "1" },
      { stdin: "3\n0 0 0\n5", expectedOutput: "6" },
      { stdin: "4\n2 4 6 8\n2", expectedOutput: "10" },
      { stdin: "4\n1 2 3 4\n7", expectedOutput: "1" }
    ]
  },
  "java-map-rabbits-forest": {
    ref: `    public static int minTotalGroups(int[] answers) {
        Map<Integer, Integer> freq = new HashMap<>();
        for (int a : answers) freq.put(a, freq.getOrDefault(a, 0) + 1);
        int total = 0;
        for (Map.Entry<Integer, Integer> e : freq.entrySet()) {
            int gSize = e.getKey() + 1;
            int groups = (e.getValue() + gSize - 1) / gSize;
            total += groups * gSize;
        }
        return total;
    }`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "3\n0 0 0", expectedOutput: "3" },
      { stdin: "3\n1 1 1", expectedOutput: "4" },
      { stdin: "5\n2 2 2 2 0", expectedOutput: "7" },
      { stdin: "1\n99", expectedOutput: "100" }
    ]
  }
};

export const JAVA_PRIV_4 = Object.fromEntries(
  JAVA_PACK_4.map((q) => {
    const s = SOLS[q.id];
    return [q.id, buildServerDriver(q, s.ref, s.hidden)];
  })
);
