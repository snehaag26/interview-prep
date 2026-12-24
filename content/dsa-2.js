// DSA Level 2: patterns
LEVELS.push({ subject: "dsa", level: 2, name: "Patterns", topics: [
{
  id: "dsa.searching", title: "Linear and binary search",
  simple: ["Linear search checks one by one. Binary search halves a sorted list each step."],
  subtopics: [
    ["Linear", ["Works on any list.", "O(n)."], `arr.indexOf(x)`],
    ["Binary", ["Needs sorted data.", "low, high, mid.", "O(log n)."], `while (lo <= hi) {\n  const mid = Math.floor((lo + hi) / 2);\n}`],
    ["Variants", ["First occurrence.", "Insert position."], `when found, keep searching left`]
  ],
  why: "Searching is everywhere, and binary search is a favourite question.",
  analogy: "Guess a number between 1 and 100 with higher/lower hints.",
  syntax: `lo = 0, hi = n - 1; compare arr[mid]`,
  examples: [["Binary search", `function bs(a, x) {\n  let lo = 0, hi = a.length - 1;\n  while (lo <= hi) {\n    const m = Math.floor((lo + hi) / 2);\n    if (a[m] === x) return m;\n    if (a[m] < x) lo = m + 1; else hi = m - 1;\n  }\n  return -1;\n}`, "Returns index or -1."], ["Linear", `for (let i = 0; i < a.length; i++) if (a[i] === x) return i;\nreturn -1;`, "No sorting needed."]],
  mistakes: ["Binary search on unsorted data.", "lo < hi missing the last item.", "lo = mid causing an endless loop.", "Forgetting the not-found case."],
  oldQuiz: [3, 4, 15], oldWritten: [6],
  quiz: [
    ["Maximum comparisons for binary search on 1,000,000 items is about?", ["20", "1,000", "500,000", "1,000,000"], "log₂ of a million.", ["Too many.", "Linear average.", "Linear worst."]],
    ["After a[mid] < target?", ["lo = mid + 1", "hi = mid - 1", "lo = 0", "Stop"], "Target is on the right.", ["Goes left.", "Restarts.", "Not found yet."]],
    ["Linear search needs sorted data?", ["No", "Yes", "Only numbers", "Only strings"], "Checks all.", ["Binary does.", "No.", "No."]],
    ["indexOf returns when not found?", ["-1", "0", "null", "undefined"], "Convention.", ["That is the first index.", "No.", "No."]],
    ["Sorting once then searching many times is?", ["Often worthwhile", "Always wasteful", "Impossible", "O(1) sorting"], "Many O(log n) searches.", ["Pays off.", "Possible.", "Sorting is n log n."]]
  ],
  outputs: [["Which mid values are printed?", `const a=[1,3,5,7,9];\nlet lo=0,hi=4;\nwhile(lo<=hi){const m=Math.floor((lo+hi)/2);console.log(a[m]);if(a[m]===7)break;a[m]<7?lo=m+1:hi=m-1;}`, "5 7"], ["Printed?", `console.log([4,8,4].indexOf(4), [4,8,4].lastIndexOf(4));`, "0 2"]],
  exercise: { task: "Write binary search returning the index or -1.", start: `function search(a, x) {\n\n}\nconsole.log(search([1, 4, 7, 9, 12], 9));`, checks: [[/while\s*\([^)]*<=/, "Loop with <="], [/Math\.floor|>>\s*1/, "Middle"], [/\+\s*1/, "Moves lo"], [/return\s+-1/, "Not found"]], solution: `function search(a, x) {\n  let lo = 0, hi = a.length - 1;\n  while (lo <= hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    if (a[mid] === x) return mid;\n    if (a[mid] < x) lo = mid + 1;\n    else hi = mid - 1;\n  }\n  return -1;\n}\nconsole.log(search([1, 4, 7, 9, 12], 9));` },
  scenario: ["Find the first version of a build that broke among 500.", "Binary search over versions: test the middle and keep the failing half."],
  qa: { Beginner: [["★ Linear vs binary search?", "Check all against halve sorted data."]], Intermediate: [["★ Why O(log n)?", "The range halves every step."]], Advanced: [["How do you find the first occurrence?", "On a match, record it and continue in the left half."]] },
  summary: ["Binary needs sorted.", "lo <= hi.", "Halve."]
},
{
  id: "dsa.sorting", title: "Sorting",
  simple: ["Sorting puts data in order. Know the simple methods, merge sort and how to use built-in sort."],
  subtopics: [
    ["Built in", ["sort mutates.", "Comparator (a, b) => a - b."], `arr.sort((a, b) => a - b);\nnames.sort((a, b) => a.localeCompare(b));`],
    ["Simple sorts", ["Bubble, selection, insertion: O(n²).", "Insertion is good on nearly sorted data."], `swap neighbours`],
    ["Efficient", ["Merge sort: split, sort, merge; O(n log n), extra space.", "Quick sort: partition; average O(n log n), worst O(n²)."], `merge(sort(left), sort(right))`]
  ],
  why: "Sorted data makes searching and grouping easy.",
  analogy: "Arranging playing cards in your hand (insertion sort).",
  syntax: `arr.sort(compareFn)`,
  examples: [["Sort objects", `users.sort((a, b) => b.marks - a.marks);`, "Highest first."], ["Merge", `function merge(a, b) {\n  const r = []; let i = 0, j = 0;\n  while (i < a.length && j < b.length) r.push(a[i] <= b[j] ? a[i++] : b[j++]);\n  return [...r, ...a.slice(i), ...b.slice(j)];\n}`, "The core of merge sort."]],
  mistakes: ["No comparator for numbers.", "Forgetting sort mutates.", "Returning true/false from the comparator.", "Saying quick sort is always n log n."],
  oldQuiz: [11, 12],
  quiz: [
    ["Comparator for ascending numbers?", ["(a, b) => a - b", "(a, b) => b - a", "(a, b) => a > b", "none"], "Negative means a first.", ["Descending.", "Returns boolean.", "Sorts as text."]],
    ["A stable sort keeps?", ["Original order of equal items", "Memory constant", "Speed constant", "Unique items"], "Ties stay in order.", ["No.", "No.", "No."]],
    ["Quick sort worst case?", ["O(n²)", "O(n log n)", "O(n)", "O(log n)"], "Bad pivots.", ["That is average.", "No.", "No."]],
    ["Merge sort needs?", ["Extra space", "Sorted input", "A hash map", "No memory"], "O(n) for merging.", ["No.", "No.", "No."]],
    ["Best simple sort for almost sorted data?", ["Insertion sort", "Selection sort", "Random shuffle", "Bogo sort"], "Few shifts, near O(n).", ["Always O(n²).", "Not a sort.", "Terrible."]]
  ],
  outputs: [["Printed?", `console.log([3,1,2].sort((a,b)=>b-a));`, "[3,2,1]"], ["Printed?", `const a = [2,1];\nconst b = [...a].sort();\nconsole.log(a, b);`, "[2,1] [1,2]"]],
  exercise: { task: "Write bubble sort.", start: `function bubble(a) {\n\n}\nconsole.log(bubble([5, 2, 8, 1]));`, checks: [[/for[\s\S]*for/, "Two loops"], [/\[\s*a\[\w+\],\s*a\[\w+\s*\+\s*1\]\s*\]\s*=|temp|tmp/, "Swaps"], [/return/, "Returns"]], solution: `function bubble(a) {\n  for (let i = 0; i < a.length; i++)\n    for (let j = 0; j < a.length - 1 - i; j++)\n      if (a[j] > a[j + 1]) [a[j], a[j + 1]] = [a[j + 1], a[j]];\n  return a;\n}\nconsole.log(bubble([5, 2, 8, 1]));` },
  scenario: ["A leaderboard sorts scores wrongly: 100 comes before 9. Why?", "Default sort compares text. Pass a numeric comparator."],
  qa: { Beginner: [["★ How does bubble sort work?", "Swap neighbours until no more swaps."]], Intermediate: [["★ Explain merge sort.", "Split in halves, sort each, merge."]], Advanced: [["Merge vs quick sort?", "Merge is stable with guaranteed n log n; quick is in place and usually faster."]] },
  summary: ["Comparator.", "Simple n².", "Merge n log n.", "Stability."]
},
{
  id: "dsa.twopointers", title: "Two pointers",
  simple: ["Use two indexes moving through data to avoid nested loops."],
  subtopics: [
    ["Opposite ends", ["Palindrome, reverse, pair sum in sorted array."], `let l = 0, r = n - 1;`],
    ["Same direction", ["Slow and fast: remove duplicates, move zeros."], `slow writes, fast reads`],
    ["When", ["Sorted arrays, pairs, in-place changes."], `O(n) time, O(1) space`]
  ],
  why: "Turns O(n²) pair checks into one pass.",
  analogy: "Two friends walking from both ends of a shelf towards each other.",
  syntax: `while (l < r) { ...; l++ or r--; }`,
  examples: [["Palindrome", `while (l < r) {\n  if (s[l++] !== s[r--]) return false;\n}\nreturn true;`, "O(1) space."], ["Sorted pair sum", `while (l < r) {\n  const sum = a[l] + a[r];\n  if (sum === t) return [l, r];\n  sum < t ? l++ : r--;\n}`, "Needs sorted."]],
  mistakes: ["Using it on unsorted data for sums.", "l <= r when the same item must not repeat.", "Forgetting to move a pointer.", "Skipping duplicates handling."],
  oldQuiz: [18], oldWritten: [1],
  quiz: [
    ["Sorted pair sum is too small. Move?", ["Left pointer right", "Right pointer left", "Both out", "Restart"], "Needs a bigger value.", ["Makes it smaller.", "No.", "No."]],
    ["Time of a two-pointer pass?", ["O(n)", "O(n²)", "O(log n)", "O(1)"], "Each index moves one way.", ["No nesting.", "No.", "No."]],
    ["Move zeros to the end in place uses?", ["Slow and fast pointers", "A second array only", "Binary search", "Recursion only"], "Write and read positions.", ["Not in place.", "No.", "Not needed."]],
    ["Reversing with pointers stops when?", ["l >= r", "l == 0", "r == n", "Never"], "Met in the middle.", ["Start.", "Start.", "Endless."]],
    ["Pair sum in an unsorted array without sorting is best with?", ["A hash map", "Two pointers", "Binary search", "A stack"], "Order unknown.", ["Needs sorted.", "Needs sorted.", "No."]]
  ],
  outputs: [["Printed?", `const a=[1,2,3,4];\nlet l=0,r=3;\nwhile(l<r){[a[l],a[r]]=[a[r],a[l]];l++;r--;}\nconsole.log(a);`, "[4,3,2,1]"], ["Printed?", `const a=[0,1,0,3];\nlet s=0;\nfor(let f=0;f<a.length;f++) if(a[f]!==0){[a[s],a[f]]=[a[f],a[s]];s++;}\nconsole.log(a);`, "[1,3,0,0]"]],
  exercise: { task: "Check a palindrome ignoring case, using two pointers.", start: `function isPal(s) {\n\n}\nconsole.log(isPal("Madam"));`, checks: [[/toLowerCase/, "Ignores case"], [/while\s*\(\s*\w+\s*<\s*\w+/, "Pointer loop"], [/return\s+false/, "Early exit"], [/return\s+true/, "True"]], solution: `function isPal(s) {\n  const t = s.toLowerCase();\n  let l = 0, r = t.length - 1;\n  while (l < r) {\n    if (t[l] !== t[r]) return false;\n    l++; r--;\n  }\n  return true;\n}\nconsole.log(isPal("Madam"));` },
  scenario: ["Remove duplicates from a sorted array without extra space.", "Slow pointer writes each new value found by the fast pointer."],
  qa: { Beginner: [["★ What is the two pointer technique?", "Two indexes traversing to solve in one pass."]], Intermediate: [["★ When does it apply?", "Sorted data, palindromes, in-place filtering."]], Advanced: [["How do you solve 3Sum?", "Sort, fix one value, use two pointers, skip duplicates: O(n²)."]] },
  summary: ["Two indexes.", "Ends or slow/fast.", "O(n), O(1)."]
},
{
  id: "dsa.window", title: "Sliding window",
  simple: ["Keep a moving range and update it instead of recalculating from scratch."],
  subtopics: [
    ["Fixed size", ["Add the new item, remove the old."], `sum += a[i] - a[i - k];`],
    ["Variable size", ["Grow right, shrink left while invalid."], `for (r...) { add; while (bad) remove(l++); best = max }`],
    ["Signals", ["Contiguous subarray or substring, max/min/longest."], `"longest substring without repeats"`]
  ],
  why: "Avoids O(n·k) repeated work.",
  analogy: "A train window: one new house appears, one disappears.",
  syntax: `add right → shrink left → record best`,
  examples: [["Max sum of k", `let sum = 0, best = -Infinity;\nfor (let i = 0; i < a.length; i++) {\n  sum += a[i];\n  if (i >= k) sum -= a[i - k];\n  if (i >= k - 1) best = Math.max(best, sum);\n}`, "O(n)."], ["Longest unique substring", `const seen = new Set(); let l = 0, best = 0;\nfor (let r = 0; r < s.length; r++) {\n  while (seen.has(s[r])) seen.delete(s[l++]);\n  seen.add(s[r]);\n  best = Math.max(best, r - l + 1);\n}`, "Variable window."]],
  mistakes: ["Recomputing the sum each time.", "Wrong window length (r - l + 1).", "Using it for non-contiguous picks.", "Recording before the window is full."],
  quiz: [
    ["Sliding window works on?", ["Contiguous ranges", "Any subset", "Trees only", "Sorted data only"], "Adjacent items.", ["Not subsets.", "No.", "Not required."]],
    ["Window length from l to r inclusive?", ["r - l + 1", "r - l", "r + l", "l - r"], "Count both ends.", ["One short.", "No.", "Negative."]],
    ["When is left moved in a variable window?", ["When the window breaks the rule", "Every step", "Never", "Only at the end"], "Shrink to restore.", ["Not necessarily.", "Sometimes.", "No."]],
    ["Total time even with an inner while?", ["O(n)", "O(n²)", "O(log n)", "O(1)"], "Each item enters and leaves once.", ["Looks nested but is not.", "No.", "No."]],
    ["Max sum of 2 adjacent in [1,4,2]?", ["6", "5", "7", "4"], "4+2.", ["1+4.", "All three.", "Single value."]]
  ],
  outputs: [["Printed?", `const a=[2,1,5,1,3],k=3;\nlet s=0,b=0;\nfor(let i=0;i<a.length;i++){s+=a[i];if(i>=k)s-=a[i-k];b=Math.max(b,s);}\nconsole.log(b);`, "9"], ["Printed?", `const s="abcabc", seen=new Set();\nlet l=0,b=0;\nfor(let r=0;r<s.length;r++){while(seen.has(s[r]))seen.delete(s[l++]);seen.add(s[r]);b=Math.max(b,r-l+1);}\nconsole.log(b);`, "3"]],
  exercise: { task: "Maximum sum of k consecutive numbers.", start: `function maxSum(a, k) {\n\n}\nconsole.log(maxSum([2, 1, 5, 1, 3, 2], 3));`, checks: [[/a\[\s*\w+\s*-\s*k\s*\]/, "Removes the old item"], [/Math\.max|>/, "Keeps the best"], [/return/, "Returns"]], solution: `function maxSum(a, k) {\n  let sum = 0, best = -Infinity;\n  for (let i = 0; i < a.length; i++) {\n    sum += a[i];\n    if (i >= k) sum -= a[i - k];\n    if (i >= k - 1) best = Math.max(best, sum);\n  }\n  return best;\n}\nconsole.log(maxSum([2, 1, 5, 1, 3, 2], 3));` },
  scenario: ["Find the busiest 7 days in a year of sales.", "A window of size 7, adding the new day and dropping the old."],
  qa: { Beginner: [["★ What is a sliding window?", "A moving range updated incrementally."]], Intermediate: [["★ Longest substring without repeating characters?", "Variable window with a set."]], Advanced: [["Why is it O(n) with a while loop?", "Each index is added and removed at most once."]] },
  summary: ["Contiguous.", "Add new, drop old.", "Shrink when invalid."]
},
{
  id: "dsa.prefix", title: "Prefix sum",
  simple: ["Store running totals so any range sum is one subtraction."],
  subtopics: [
    ["Build", ["pre[i] = sum of first i items."], `pre = [0]; for (x of a) pre.push(pre.at(-1) + x);`],
    ["Query", ["sum(l..r) = pre[r+1] - pre[l]."], `pre[r + 1] - pre[l]`],
    ["With a map", ["Count subarrays with sum k."], `count += seen.get(sum - k) || 0`]
  ],
  why: "Many range queries become instant.",
  analogy: "An odometer: distance of a leg is end reading minus start.",
  syntax: `pre[r+1] - pre[l]`,
  examples: [["Range sums", `const pre = [0];\nfor (const x of a) pre.push(pre[pre.length - 1] + x);\nconst s = pre[r + 1] - pre[l];`, "O(1) each."], ["Balance point", `let left = 0; const total = a.reduce((s, x) => s + x, 0);\nfor (let i = 0; i < a.length; i++) {\n  if (left === total - left - a[i]) return i;\n  left += a[i];\n}`, "Equal sides."]],
  mistakes: ["Missing the leading 0.", "Off by one in the range.", "Rebuilding per query.", "Forgetting seen.set(0, 1) when counting."],
  quiz: [
    ["Prefix array of [1,2,3] with leading 0?", ["[0,1,3,6]", "[1,2,3]", "[0,6]", "[1,3,5]"], "Running totals.", ["Original.", "Missing steps.", "Pairs."]],
    ["Range sum after building takes?", ["O(1)", "O(n)", "O(log n)", "O(n²)"], "One subtraction.", ["Without prefix.", "No.", "No."]],
    ["Building the prefix array costs?", ["O(n)", "O(1)", "O(n²)", "O(log n)"], "One pass.", ["Must read all.", "No.", "No."]],
    ["pre = [0,2,7,8]. Sum of items 1..2?", ["6", "8", "5", "1"], "pre[3] - pre[1] = 8 - 2.", ["Total.", "Single item.", "Single item."]],
    ["Best when?", ["Many range queries on unchanging data", "Data changes every query", "Single value lookup", "Sorting"], "Precompute once.", ["Needs rebuild.", "Unneeded.", "Unrelated."]]
  ],
  outputs: [["Printed?", `const p=[0];\nfor(const x of [4,1,2]) p.push(p[p.length-1]+x);\nconsole.log(p);`, "[0,4,5,7]"], ["Printed?", `const p=[0,4,5,7];\nconsole.log(p[3]-p[1]);`, "3"]],
  exercise: { task: "Return the running sum of an array.", start: `function running(a) {\n\n}\nconsole.log(running([1, 2, 3, 4]));`, checks: [[/(for|map|reduce)/, "Iterates"], [/\+=|\+/, "Accumulates"], [/return/, "Returns"]], solution: `function running(a) {\n  let sum = 0;\n  return a.map(x => (sum += x));\n}\nconsole.log(running([1, 2, 3, 4]));` },
  scenario: ["A dashboard asks for total sales between any two days, many times.", "Precompute prefix sums once."],
  qa: { Beginner: [["★ What is a prefix sum?", "Cumulative totals."]], Intermediate: [["★ How do you count subarrays with sum k?", "Track prefix counts in a map."]], Advanced: [["What if values change often?", "Use a Fenwick or segment tree."]] },
  summary: ["Running totals.", "Range = subtraction.", "Leading zero."]
},
{
  id: "dsa.recursion", title: "Recursion",
  simple: ["A function that calls itself on a smaller problem until a base case."],
  subtopics: [
    ["Two parts", ["Base case stops.", "Recursive case shrinks."], `function f(n) { if (n <= 1) return 1; return n * f(n - 1); }`],
    ["Call stack", ["Each call waits for the next.", "Too deep: stack overflow."], `f(3) → 3 * f(2) → 3 * 2 * f(1)`],
    ["Memoisation", ["Remember results to avoid repeats."], `const memo = new Map();`]
  ],
  why: "Trees, nested data and backtracking are naturally recursive.",
  analogy: "Opening boxes inside boxes until you find the last one.",
  syntax: `if (base) return; return combine(f(smaller));`,
  examples: [["Sum array", `const sum = a => a.length === 0 ? 0 : a[0] + sum(a.slice(1));`, "Simple but copies."], ["Flatten", `const flat = a => a.reduce((r, x) => r.concat(Array.isArray(x) ? flat(x) : x), []);`, "Any depth."]],
  mistakes: ["No base case.", "Not moving towards it.", "Forgetting to return the recursive call.", "Exponential fib without memo."],
  oldQuiz: [10],
  quiz: [
    ["factorial(4) equals?", ["24", "10", "16", "4"], "4·3·2·1.", ["That is the sum.", "4².", "Input."]],
    ["Missing base case causes?", ["Stack overflow", "O(1)", "Nothing", "Sorted output"], "Endless calls.", ["No.", "It crashes.", "No."]],
    ["Naive fib(n) time is about?", ["O(2ⁿ)", "O(n)", "O(log n)", "O(1)"], "Repeats work.", ["With memo.", "No.", "No."]],
    ["Memoised fib time?", ["O(n)", "O(2ⁿ)", "O(n²)", "O(1)"], "Each value once.", ["Without memo.", "No.", "No."]],
    ["Recursion uses extra space for?", ["The call stack", "The disk", "The network", "Nothing"], "One frame per call.", ["No.", "No.", "It does."]]
  ],
  outputs: [["Printed?", `function f(n){ if(n===0) return; console.log(n); f(n-1); }\nf(3);`, "3 2 1"], ["Order now?", `function g(n){ if(n===0) return; g(n-1); console.log(n); }\ng(3);`, "1 2 3"]],
  exercise: { task: "Write factorial recursively.", start: `function fact(n) {\n\n}\nconsole.log(fact(5));`, checks: [[/if\s*\(\s*n\s*(<=|<|===|==)\s*[012]/, "Base case"], [/fact\(\s*n\s*-\s*1\s*\)/, "Recursive call"], [/return/, "Returns"]], solution: `function fact(n) {\n  if (n <= 1) return 1;\n  return n * fact(n - 1);\n}\nconsole.log(fact(5));` },
  scenario: ["Render nested comments of unknown depth.", "A recursive component or function that renders each comment's replies."],
  qa: { Beginner: [["★ What is recursion?", "A function calling itself with a base case."]], Intermediate: [["★ Recursion vs loop?", "Recursion is clearer for nested data but uses stack space."]], Advanced: [["What is memoisation?", "Caching results by input."]] },
  summary: ["Base case.", "Shrink.", "Stack space.", "Memoise repeats."]
}]});

Object.assign(WRONG_NOTES, {
  "dsa-3": ["A stack is not required.", "Duplicates are allowed.", "A loop works too."],
  "dsa-4": ["That is linear.", "That is sorting.", "Only the best case."],
  "dsa-10": ["Recursion replaces loops.", "Not needed.", "Not needed."],
  "dsa-11": ["Simple sorts.", "Too fast for sorting.", "That is searching."],
  "dsa-12": ["Only the best case.", "Too fast.", "That is merge sort."],
  "dsa-15": ["It must look.", "Needs sorted data.", "Only one pass."],
  "dsa-18": ["No new array.", "Too much.", "No halving."]
});
