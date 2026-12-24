// DSA Level 4: optional advanced
LEVELS.push({ subject: "dsa", level: 4, name: "Optional advanced", topics: [
{
  id: "dsa.graphs", title: "Graphs (optional)",
  simple: ["Nodes connected by edges, such as friends or roads."],
  subtopics: [
    ["Representation", ["Adjacency list or matrix.", "Directed or undirected, weighted or not."], `{ A: ["B","C"], B: ["A"], C: ["A"] }`],
    ["Traversal", ["BFS (queue): shortest path without weights.", "DFS (recursion): connectivity, cycles."], `visited = new Set()`]
  ],
  why: "Maps, networks and recommendations are graphs.",
  analogy: "Cities joined by roads.",
  syntax: `BFS: queue + visited`,
  examples: [["BFS", `const q = [start], seen = new Set([start]);\nfor (let i = 0; i < q.length; i++)\n  for (const n of g[q[i]])\n    if (!seen.has(n)) { seen.add(n); q.push(n); }`, "Visits by distance."], ["DFS", `function dfs(n, seen = new Set()) {\n  seen.add(n);\n  for (const m of g[n]) if (!seen.has(m)) dfs(m, seen);\n  return seen;\n}`, "Goes deep."]],
  mistakes: ["No visited set.", "Marking visited too late in BFS.", "Forgetting disconnected parts.", "Using BFS for weighted shortest path."],
  quiz: [
    ["Why a visited set?", ["Cycles would loop forever", "To sort", "To save edges", "Not needed"], "Avoid repeats.", ["No.", "No.", "Needed."]],
    ["Shortest path in an unweighted graph?", ["BFS", "DFS", "Sorting", "Binary search"], "Level by level.", ["May take a long way.", "No.", "No."]],
    ["Adjacency list space?", ["O(V + E)", "O(V²)", "O(1)", "O(E²)"], "Nodes plus edges.", ["Matrix.", "No.", "No."]],
    ["Weighted shortest path (non-negative)?", ["Dijkstra", "Bubble sort", "Plain DFS", "Two pointers"], "Priority queue based.", ["No.", "Ignores weights.", "No."]],
    ["A tree is a graph that is?", ["Connected with no cycles", "Full of cycles", "Disconnected", "Weighted only"], "Definition.", ["No cycles.", "Connected.", "No."]]
  ],
  outputs: [["Printed (BFS)?", `const g={A:["B","C"],B:["D"],C:[],D:[]};\nconst q=["A"];\nfor(let i=0;i<q.length;i++) q.push(...g[q[i]]);\nconsole.log(q.join(" "));`, "A B C D"], ["Printed (DFS)?", `const g={A:["B","C"],B:["D"],C:[],D:[]};\nconst out=[];\n(function d(n){out.push(n);g[n].forEach(d);})("A");\nconsole.log(out.join(" "));`, "A B D C"]],
  exercise: { task: "Write BFS returning the visit order.", start: `function bfs(g, start) {\n\n}`, checks: [[/new\s+Set/, "Visited set"], [/\.push\(/, "Queue"], [/\.has\(/, "Checks visited"], [/return/, "Returns"]], solution: `function bfs(g, start) {\n  const q = [start], seen = new Set([start]);\n  for (let i = 0; i < q.length; i++) {\n    for (const n of g[q[i]]) {\n      if (!seen.has(n)) { seen.add(n); q.push(n); }\n    }\n  }\n  return q;\n}\nconsole.log(bfs({ A: ["B", "C"], B: ["A"], C: ["A"] }, "A"));` },
  scenario: ["Suggest friends of friends.", "BFS two levels from the user, excluding current friends."],
  qa: { Beginner: [["★ What is a graph?", "Nodes and edges."]], Intermediate: [["★ BFS vs DFS?", "Level order with a queue against depth with recursion."]], Advanced: [["What is topological sort?", "Ordering a directed acyclic graph by dependencies."]] },
  summary: ["Nodes and edges.", "visited set.", "BFS shortest."]
},
{
  id: "dsa.heaps", title: "Heaps (optional)",
  simple: ["A heap is a tree kept so the smallest (or largest) value is always on top."],
  subtopics: [
    ["Rules", ["Min-heap: parent ≤ children.", "Stored in an array: children of i are 2i+1 and 2i+2."], `[1, 3, 2, 7, 4]`],
    ["Costs", ["peek O(1), insert and remove O(log n)."], `bubble up / bubble down`],
    ["Uses", ["Priority queues, top K, scheduling."], `keep a heap of size K`]
  ],
  why: "Repeatedly getting the smallest or largest is cheap.",
  analogy: "A hospital queue where the most urgent goes first.",
  syntax: `parent = floor((i - 1) / 2)`,
  examples: [["Insert", `h.push(x);\nlet i = h.length - 1;\nwhile (i > 0) {\n  const p = Math.floor((i - 1) / 2);\n  if (h[p] <= h[i]) break;\n  [h[p], h[i]] = [h[i], h[p]];\n  i = p;\n}`, "Bubble up."], ["Top K idea", `keep a min-heap of K largest; if x > top, replace top`, "O(n log K)."]],
  mistakes: ["Thinking a heap is fully sorted.", "Wrong child index maths.", "Expecting a built-in heap in JavaScript.", "Using full sort when only top K is needed."],
  quiz: [
    ["Min-heap root is?", ["The smallest value", "The largest", "The median", "Random"], "Heap property.", ["Max-heap.", "No.", "No."]],
    ["Is a heap array fully sorted?", ["No", "Yes", "Only ascending", "Only when small"], "Only parent-child order.", ["Not required.", "No.", "No."]],
    ["Children of index 1?", ["3 and 4", "2 and 3", "1 and 2", "4 and 5"], "2i+1, 2i+2.", ["No.", "No.", "No."]],
    ["Insert cost?", ["O(log n)", "O(1) always", "O(n²)", "O(n log n)"], "Height of the tree.", ["Peek is O(1).", "No.", "No."]],
    ["Best for the K largest of a big stream?", ["A min-heap of size K", "Sorting each time", "A stack", "A linked list"], "Small and efficient.", ["Costly.", "No.", "No."]]
  ],
  outputs: [["Parent of index 4?", `console.log(Math.floor((4 - 1) / 2));`, "1"], ["Is [1,3,2,7,4] a min-heap?", `const h=[1,3,2,7,4];\nconsole.log(h.every((x,i)=>i===0||h[Math.floor((i-1)/2)]<=x));`, "true"]],
  exercise: { task: "Write isMinHeap(a).", start: `function isMinHeap(a) {\n\n}\nconsole.log(isMinHeap([1, 3, 2]));`, checks: [[/Math\.floor|2\s*\*\s*\w+\s*\+\s*[12]/, "Parent/child index"], [/return/, "Returns"]], solution: `function isMinHeap(a) {\n  for (let i = 1; i < a.length; i++) {\n    if (a[Math.floor((i - 1) / 2)] > a[i]) return false;\n  }\n  return true;\n}\nconsole.log(isMinHeap([1, 3, 2]));` },
  scenario: ["Show the 10 highest scores from millions of records.", "A min-heap of 10, or let the database do ORDER BY with an index and LIMIT."],
  qa: { Beginner: [["★ What is a heap?", "A tree with the extreme value on top."]], Intermediate: [["★ Where are heaps used?", "Priority queues, top K, schedulers."]], Advanced: [["What is heap sort?", "Build a heap and remove the top repeatedly: O(n log n)."]] },
  summary: ["Top is min or max.", "log n updates.", "Array layout."]
},
{
  id: "dsa.dp", title: "Dynamic programming (optional)",
  simple: ["Solve a problem from smaller overlapping problems, saving each answer."],
  subtopics: [
    ["When", ["Overlapping subproblems.", "Best answer built from best sub-answers."], `count ways, min cost`],
    ["Two styles", ["Memoisation: recursion + cache.", "Tabulation: fill from small to large."], `dp[i] = dp[i-1] + dp[i-2]`],
    ["Method", ["State, recurrence, base case, order."], `dp[0]=1, dp[1]=1`]
  ],
  why: "Turns exponential solutions into polynomial ones.",
  analogy: "Writing down answers so you never solve the same sum twice.",
  syntax: `dp[i] = f(dp[smaller])`,
  examples: [["Climb stairs", `let a = 1, b = 1;\nfor (let i = 2; i <= n; i++) [a, b] = [b, a + b];\nreturn b;`, "1 or 2 steps."], ["House robber", `let take = 0, skip = 0;\nfor (const x of nums) [take, skip] = [skip + x, Math.max(take, skip)];\nreturn Math.max(take, skip);`, "No two neighbours."]],
  mistakes: ["No base case.", "Wrong state definition.", "Filling in the wrong order.", "Caching with incomplete keys."],
  quiz: [
    ["DP needs?", ["Overlapping subproblems", "Sorted input", "A graph", "A queue"], "Reuse answers.", ["No.", "Not required.", "No."]],
    ["Top-down DP is?", ["Recursion with memoisation", "A loop only", "Sorting", "Binary search"], "Cache results.", ["Bottom-up.", "No.", "No."]],
    ["Ways to climb 4 stairs with 1 or 2 steps?", ["5", "4", "8", "3"], "1,2,3,5.", ["No.", "No.", "That is 3 stairs."]],
    ["Bottom-up is also called?", ["Tabulation", "Recursion", "Hashing", "Pruning"], "Fill a table.", ["Top-down.", "No.", "No."]],
    ["Space of Fibonacci with two variables?", ["O(1)", "O(n)", "O(n²)", "O(2ⁿ)"], "Only last two needed.", ["With an array.", "No.", "No."]]
  ],
  outputs: [["Printed?", `let a=1,b=1;\nfor(let i=2;i<=5;i++)[a,b]=[b,a+b];\nconsole.log(b);`, "8"], ["Printed?", `let take=0,skip=0;\nfor(const x of [2,7,9,3,1])[take,skip]=[skip+x,Math.max(take,skip)];\nconsole.log(Math.max(take,skip));`, "12"]],
  exercise: { task: "Fibonacci in O(n) without repeated recursion.", start: `function fib(n) {\n\n}\nconsole.log(fib(10));`, checks: [[/for\s*\(|memo/, "Loop or memo"], [/return/, "Returns"]], solution: `function fib(n) {\n  let a = 0, b = 1;\n  for (let i = 0; i < n; i++) [a, b] = [b, a + b];\n  return a;\n}\nconsole.log(fib(10));` },
  scenario: ["A recursive solution times out for n = 40. Fix?", "Memoise or convert to a bottom-up loop."],
  qa: { Beginner: [["★ What is DP?", "Solving overlapping subproblems once."]], Intermediate: [["★ Memoisation vs tabulation?", "Top-down cache against bottom-up table."]], Advanced: [["DP vs greedy?", "DP considers all options; greedy takes the local best."]] },
  summary: ["State and recurrence.", "Base case.", "Cache or table."]
}]});
