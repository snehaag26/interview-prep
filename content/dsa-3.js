// DSA Level 3: linear structures and trees
LEVELS.push({ subject: "dsa", level: 3, name: "Structures", topics: [
{
  id: "dsa.stack", title: "Stacks",
  simple: ["A stack is last in, first out. Add and remove at the top."],
  subtopics: [
    ["Operations", ["push, pop, peek, all O(1)."], `const s = []; s.push(1); s.pop(); s[s.length - 1];`],
    ["Uses", ["Undo, back button, call stack, brackets."], `history.push(page)`],
    ["Monotonic stack", ["Keeps values in order: next greater element."], `while (st.length && a[st.at(-1)] < x) ...`]
  ],
  why: "Problems where the latest thing is handled first.",
  analogy: "A pile of plates.",
  syntax: `push / pop`,
  examples: [["Brackets", `for (const c of s) {\n  if ("([{".includes(c)) st.push(c);\n  else if (st.pop() !== pair[c]) return false;\n}\nreturn st.length === 0;`, "O(n)."], ["Reverse", `const st = [..."abc"]; let r = "";\nwhile (st.length) r += st.pop();`, "cba."]],
  mistakes: ["Popping an empty stack without thought.", "Forgetting the final emptiness check.", "Using shift instead of pop.", "Peeking with st[0]."],
  oldQuiz: [5, 9], oldWritten: [4, 7],
  quiz: [
    ["Push 1, 2, 3 then pop returns?", ["3", "1", "2", "6"], "Last in.", ["First in.", "Middle.", "No sum."]],
    ["\"([)]\" is?", ["Invalid", "Valid", "Half valid", "Empty"], "Order is crossed.", ["Counts alone are not enough.", "No.", "No."]],
    ["Browser back uses which idea?", ["Stack", "Queue", "Set", "Tree"], "Latest page first.", ["Wrong order.", "No.", "No."]],
    ["Peek does?", ["Reads the top without removing", "Removes the top", "Adds an item", "Sorts"], "Look only.", ["That is pop.", "Push.", "No."]],
    ["Unmatched opener left at the end means?", ["Not valid", "Valid", "Error thrown", "Ignore"], "Stack must be empty.", ["No.", "No.", "No."]]
  ],
  outputs: [["Printed?", `const s=[];\ns.push("a"); s.push("b");\nconsole.log(s.pop(), s.length);`, "b 1"], ["Popping empty?", `console.log([].pop());`, "undefined"]],
  exercise: { task: "Check valid brackets ()[]{}.", start: `function valid(s) {\n\n}\nconsole.log(valid("{[()]}"));`, checks: [[/\.push\(/, "Pushes openers"], [/\.pop\(/, "Pops"], [/length\s*===?\s*0|!\s*\w+\.length/, "Empty at end"]], solution: `function valid(s) {\n  const pair = { ")": "(", "]": "[", "}": "{" };\n  const st = [];\n  for (const c of s) {\n    if (!(c in pair)) st.push(c);\n    else if (st.pop() !== pair[c]) return false;\n  }\n  return st.length === 0;\n}\nconsole.log(valid("{[()]}"));` },
  scenario: ["Add undo and redo to an editor.", "Two stacks: undo pops to redo."],
  qa: { Beginner: [["★ Stack vs queue?", "LIFO against FIFO."]], Intermediate: [["★ How do you check brackets?", "Push openers, match on closers, end empty."]], Advanced: [["How do you build a min stack?", "Keep a second stack of current minimums."]] },
  summary: ["LIFO.", "push/pop O(1).", "Brackets, undo."]
},
{
  id: "dsa.queue", title: "Queues",
  simple: ["A queue is first in, first out. Add at the back, remove from the front."],
  subtopics: [
    ["Operations", ["enqueue, dequeue.", "shift is O(n); use a head index for big queues."], `q.push(x); q.shift();`],
    ["Kinds", ["Circular queue.", "Deque: both ends.", "Priority queue: by priority."], `deque: push/unshift/pop/shift`],
    ["Uses", ["Print jobs, BFS, task queues."], `jobs.push(job)`]
  ],
  why: "Fair order of processing.",
  analogy: "A line at a ticket counter.",
  syntax: `push at back, take from front`,
  examples: [["Efficient queue", `class Queue {\n  items = []; head = 0;\n  add(x) { this.items.push(x); }\n  take() { return this.items[this.head++]; }\n}`, "O(1) dequeue."], ["BFS order", `const q = [start];\nfor (let i = 0; i < q.length; i++) q.push(...children(q[i]));`, "Level by level."]],
  mistakes: ["Using pop (that is a stack).", "shift in very large loops.", "Not marking visited in BFS.", "Forgetting empty checks."],
  oldQuiz: [6],
  quiz: [
    ["Enqueue 1, 2, 3 then dequeue gives?", ["1", "3", "2", "6"], "First in.", ["Stack order.", "No.", "No."]],
    ["Breadth-first search uses?", ["A queue", "A stack", "A set only", "Sorting"], "Level order.", ["That gives depth first.", "Set tracks visited.", "No."]],
    ["A priority queue serves?", ["The highest priority first", "The oldest only", "The newest", "Random"], "By priority.", ["Plain queue.", "Stack.", "No."]],
    ["Array shift costs?", ["O(n)", "O(1)", "O(log n)", "O(n²)"], "Items move.", ["Not in arrays.", "No.", "No."]],
    ["A deque allows?", ["Add and remove at both ends", "Only front", "Only back", "Only middle"], "Double ended.", ["Both ends.", "Both ends.", "No."]]
  ],
  outputs: [["Printed?", `const q=[1,2];\nq.push(3);\nconsole.log(q.shift(), q);`, "1 [2,3]"], ["Printed?", `const q=["a"];\nfor(let i=0;i<q.length;i++) if(q[i].length<3) q.push(q[i]+"a");\nconsole.log(q);`, `["a","aa","aaa"]`]],
  exercise: { task: "Make a Queue class with add, take and size.", start: `class Queue {\n\n}`, checks: [[/add\s*\(/, "add"], [/take\s*\(/, "take"], [/size\s*\(|get\s+size/, "size"], [/head|shift\(/, "Removes from front"]], solution: `class Queue {\n  items = [];\n  head = 0;\n  add(x) { this.items.push(x); }\n  take() {\n    if (this.head === this.items.length) return undefined;\n    return this.items[this.head++];\n  }\n  size() { return this.items.length - this.head; }\n}\nconst q = new Queue(); q.add(1); q.add(2);\nconsole.log(q.take(), q.size());` },
  scenario: ["Emails should be sent without slowing signup.", "Put them in a job queue processed by a worker."],
  qa: { Beginner: [["★ What is a queue?", "FIFO structure."]], Intermediate: [["★ Queue using two stacks?", "Push to one; when the other is empty, move all and pop."]], Advanced: [["How is a priority queue implemented?", "Usually with a binary heap."]] },
  summary: ["FIFO.", "Back in, front out.", "BFS."]
},
{
  id: "dsa.linkedlist", title: "Linked lists",
  simple: ["Nodes where each holds a value and a pointer to the next."],
  subtopics: [
    ["Node", ["head is the entry."], `{ val: 1, next: { val: 2, next: null } }`],
    ["Costs", ["Insert at head O(1).", "Access by position O(n)."], `node = node.next`],
    ["Techniques", ["Reverse with prev/curr/next.", "Fast and slow pointers for middle and cycles."], `slow = slow.next; fast = fast.next.next;`]
  ],
  why: "Cheap insert and delete once you hold the node; classic interview topic.",
  analogy: "A treasure hunt: each clue tells where the next one is.",
  syntax: `class Node { constructor(val, next = null) {} }`,
  examples: [["Reverse", `let prev = null;\nwhile (head) {\n  const next = head.next;\n  head.next = prev;\n  prev = head;\n  head = next;\n}\nreturn prev;`, "O(n), O(1)."], ["Cycle", `let s = head, f = head;\nwhile (f && f.next) {\n  s = s.next; f = f.next.next;\n  if (s === f) return true;\n}\nreturn false;`, "Floyd's method."]],
  mistakes: ["Losing next before rewiring.", "Not handling an empty list.", "Forgetting to return the new head.", "Reading next of null."],
  oldQuiz: [14],
  quiz: [
    ["Getting the k-th node costs?", ["O(k)", "O(1)", "O(log k)", "O(k²)"], "Walk the links.", ["No indexing.", "No.", "No."]],
    ["Fast and slow pointers meet when?", ["There is a cycle", "The list is sorted", "The list is empty", "Never"], "Fast catches up.", ["No.", "No.", "They can."]],
    ["When fast reaches the end, slow is at?", ["The middle", "The head", "The end", "Random"], "Half speed.", ["It moved.", "Half as far.", "Deterministic."]],
    ["The last node's next is?", ["null", "head", "0", "itself"], "End marker.", ["Only in circular lists.", "No.", "No."]],
    ["Doubly linked list adds?", ["A previous pointer", "Indexes", "Sorting", "Keys"], "Move both ways.", ["No.", "No.", "No."]]
  ],
  outputs: [["Printed?", `const l={val:1,next:{val:2,next:{val:3,next:null}}};\nlet n=l, s=0;\nwhile(n){s+=n.val;n=n.next;}\nconsole.log(s);`, "6"], ["Printed?", `const b={v:2,n:null}, a={v:1,n:b};\na.n=a.n.n;\nconsole.log(a.n);`, "null"]],
  exercise: { task: "Reverse a linked list.", start: `function reverse(head) {\n\n}\nconst list = { val: 1, next: { val: 2, next: null } };`, checks: [[/prev/, "Tracks previous"], [/\.next\s*=\s*prev/, "Rewires"], [/return\s+prev/, "Returns new head"]], solution: `function reverse(head) {\n  let prev = null;\n  while (head) {\n    const next = head.next;\n    head.next = prev;\n    prev = head;\n    head = next;\n  }\n  return prev;\n}\nconst list = { val: 1, next: { val: 2, next: null } };\nconsole.log(reverse(list).val);` },
  scenario: ["A music playlist needs next, previous and easy removal.", "A doubly linked list."],
  qa: { Beginner: [["★ Array vs linked list?", "Indexed O(1) access against O(1) head insert."]], Intermediate: [["★ How do you detect a cycle?", "Fast and slow pointers."]], Advanced: [["How do you merge two sorted lists?", "Walk both with a dummy head, taking the smaller."]] },
  summary: ["Nodes and pointers.", "Save next first.", "Two speeds."]
},
{
  id: "dsa.trees", title: "Binary trees",
  simple: ["A tree of nodes where each has at most two children: left and right."],
  subtopics: [
    ["Words", ["root, leaf, parent, child, height, depth."], `{ val, left, right }`],
    ["Recursion", ["Solve left, solve right, combine."], `const height = n => n ? 1 + Math.max(height(n.left), height(n.right)) : 0;`],
    ["Shapes", ["Full, complete, balanced, skewed."], `skewed tree behaves like a list`]
  ],
  why: "The DOM, folders and comments are trees.",
  analogy: "A family tree with up to two children each.",
  syntax: `function walk(node) { if (!node) return; walk(node.left); walk(node.right); }`,
  examples: [["Count nodes", `const count = n => n ? 1 + count(n.left) + count(n.right) : 0;`, "O(n)."], ["Invert", `function invert(n) {\n  if (!n) return null;\n  [n.left, n.right] = [invert(n.right), invert(n.left)];\n  return n;\n}`, "Mirror."]],
  mistakes: ["No null check.", "Confusing height and depth.", "Assuming the tree is balanced.", "Forgetting to return from recursion."],
  quiz: [
    ["A node with no children is?", ["A leaf", "The root", "A branch", "A parent"], "End node.", ["Top node.", "Has children.", "Has children."]],
    ["Maximum children in a binary tree node?", ["2", "1", "3", "Unlimited"], "Left and right.", ["Up to two.", "No.", "That is a general tree."]],
    ["Visiting every node costs?", ["O(n)", "O(log n)", "O(1)", "O(n²)"], "Each once.", ["Only balanced search.", "No.", "No."]],
    ["Height of a balanced tree with n nodes is about?", ["log n", "n", "n²", "1"], "Doubling per level.", ["Skewed.", "No.", "No."]],
    ["The base case in tree recursion is usually?", ["node is null", "node is root", "n = 100", "Never"], "Nothing to do.", ["Root has children.", "No.", "Needed."]]
  ],
  outputs: [["Printed?", `const t={v:1,left:{v:2,left:null,right:null},right:null};\nconst h=n=>n?1+Math.max(h(n.left),h(n.right)):0;\nconsole.log(h(t));`, "2"], ["Printed?", `const t={v:1,left:{v:2},right:{v:3}};\nconst s=n=>n?n.v+s(n.left)+s(n.right):0;\nconsole.log(s(t));`, "6"]],
  exercise: { task: "Return the maximum depth of a binary tree.", start: `function depth(node) {\n\n}`, checks: [[/if\s*\(\s*!\s*node\s*\)|node\s*===?\s*null|!node\s*\?|node\s*\?/, "Null base case"], [/depth\(\s*node\.left\s*\)/, "Left"], [/depth\(\s*node\.right\s*\)/, "Right"], [/Math\.max/, "Max"]], solution: `function depth(node) {\n  if (!node) return 0;\n  return 1 + Math.max(depth(node.left), depth(node.right));\n}\nconsole.log(depth({ left: { left: null, right: null }, right: null }));` },
  scenario: ["Show a folder structure with total size per folder.", "Recurse: a folder's size is the sum of its children."],
  qa: { Beginner: [["★ What is a binary tree?", "Each node has at most two children."]], Intermediate: [["★ How do you find its height?", "1 + the larger height of the two subtrees."]], Advanced: [["What is a balanced tree?", "Subtree heights differ only slightly, keeping height logarithmic."]] },
  summary: ["root, leaf.", "Recurse left and right.", "Check null."]
},
{
  id: "dsa.bst", title: "Binary search trees",
  simple: ["A binary tree where left values are smaller and right values are larger than the node."],
  subtopics: [
    ["Search", ["Go left or right.", "O(height)."], `while (n && n.val !== x) n = x < n.val ? n.left : n.right;`],
    ["Insert", ["Walk until an empty spot."], `if (x < n.val) n.left = insert(n.left, x);`],
    ["Balance", ["Sorted inserts make a list.", "AVL and red-black trees stay balanced."], `1→2→3→4`]
  ],
  why: "Ordered data with fast search and insert.",
  analogy: "Guess-the-number as a map of choices.",
  syntax: `left < node < right`,
  examples: [["Insert", `function insert(n, x) {\n  if (!n) return { val: x, left: null, right: null };\n  if (x < n.val) n.left = insert(n.left, x);\n  else n.right = insert(n.right, x);\n  return n;\n}`, "Returns the root."], ["Minimum", `while (n.left) n = n.left;`, "Leftmost."]],
  mistakes: ["Validating only direct children.", "Assuming O(log n) on skewed trees.", "Ignoring duplicates.", "Losing the returned node on insert."],
  quiz: [
    ["In a BST, smaller values go?", ["Left", "Right", "Top", "Anywhere"], "Ordering rule.", ["Larger go right.", "No.", "No."]],
    ["In-order traversal of a BST gives?", ["Sorted values", "Reverse order", "Level order", "Random"], "Left, node, right.", ["Right-node-left would.", "That is BFS.", "No."]],
    ["Worst case search?", ["O(n)", "O(log n)", "O(1)", "O(n log n)"], "Skewed tree.", ["Balanced only.", "No.", "No."]],
    ["Smallest value is at?", ["The leftmost node", "The root", "The rightmost node", "Any leaf"], "Keep going left.", ["No.", "Largest.", "No."]],
    ["Valid BST check needs?", ["A min-max range for every subtree", "Only child comparison", "Sorting the nodes first", "A queue"], "Ancestors matter.", ["Misses deeper errors.", "No.", "Not needed."]]
  ],
  outputs: [["Printed?", `const ins=(n,x)=>{if(!n)return{v:x};x<n.v?n.l=ins(n.l,x):n.r=ins(n.r,x);return n;};\nlet t;\nfor(const x of [5,3,8,4]) t=ins(t,x);\nconsole.log(t.l.r.v);`, "4"], ["Printed (height after inserting 1, 2, 3)?", `const ins=(n,x)=>{if(!n)return{v:x};x<n.v?n.l=ins(n.l,x):n.r=ins(n.r,x);return n;};\nlet t;\nfor(const x of [1,2,3]) t=ins(t,x);\nconst h=n=>n?1+Math.max(h(n.l),h(n.r)):0;\nconsole.log(h(t));`, "3"]],
  exercise: { task: "Search a BST for a value; return true or false.", start: `function has(node, x) {\n\n}`, checks: [[/<\s*node\.val|node\.val\s*>/, "Compares"], [/node\.left/, "Left"], [/node\.right/, "Right"], [/false/, "Not found"]], solution: `function has(node, x) {\n  while (node) {\n    if (node.val === x) return true;\n    node = x < node.val ? node.left : node.right;\n  }\n  return false;\n}\nconsole.log(has({ val: 5, left: { val: 3 }, right: { val: 8 } }, 8));` },
  scenario: ["You need ordered data with range queries. Which structure?", "A balanced search tree, which is also what database indexes resemble (B-trees)."],
  qa: { Beginner: [["★ What is a BST?", "Ordered binary tree."]], Intermediate: [["★ Search cost?", "O(height): log n balanced, n skewed."]], Advanced: [["How do you delete a node with two children?", "Replace it with its in-order successor."]] },
  summary: ["Left smaller.", "In-order sorted.", "Balance matters."]
},
{
  id: "dsa.traversal", title: "Tree traversals",
  simple: ["Ways to visit every node: depth first (pre, in, post) and breadth first (level order)."],
  subtopics: [
    ["Depth first", ["Pre: node, left, right.", "In: left, node, right.", "Post: left, right, node."], `walk(n.left); visit(n); walk(n.right);`],
    ["Level order", ["Use a queue."], `const q = [root];`],
    ["Which when", ["Pre: copy.", "In: sorted BST.", "Post: delete or sizes."], `post: children first`]
  ],
  why: "Most tree questions are a traversal with a small twist.",
  analogy: "Touring a house: floor by floor, or one room chain to the end.",
  syntax: `DFS: recursion · BFS: queue`,
  examples: [["In-order", `function inorder(n, out = []) {\n  if (!n) return out;\n  inorder(n.left, out);\n  out.push(n.val);\n  inorder(n.right, out);\n  return out;\n}`, "Collects values."], ["Level order", `const q = [root], out = [];\nfor (let i = 0; i < q.length; i++) {\n  const n = q[i]; out.push(n.val);\n  if (n.left) q.push(n.left);\n  if (n.right) q.push(n.right);\n}`, "Top to bottom."]],
  mistakes: ["Mixing up the orders.", "Using a stack for level order.", "Not passing the result array down.", "No empty tree check."],
  quiz: [
    ["Root 1, left 2, right 3. Pre-order?", ["1 2 3", "2 1 3", "2 3 1", "3 2 1"], "Node first.", ["In-order.", "Post-order.", "Reverse."]],
    ["Same tree in-order?", ["2 1 3", "1 2 3", "2 3 1", "1 3 2"], "Left, node, right.", ["Pre.", "Post.", "No."]],
    ["Same tree post-order?", ["2 3 1", "1 2 3", "2 1 3", "3 1 2"], "Node last.", ["Pre.", "In.", "No."]],
    ["Level order uses?", ["Queue", "Stack", "Hash map", "Sorting"], "First in first out.", ["Gives DFS.", "No.", "No."]],
    ["Deleting a whole tree safely uses?", ["Post-order", "Pre-order", "In-order", "Level order from top"], "Children first.", ["Loses children.", "Loses right side.", "Loses links."]]
  ],
  outputs: [["Printed?", `const t={v:1,l:{v:2},r:{v:3}};\nfunction f(n){ if(!n) return; f(n.l); f(n.r); console.log(n.v); }\nf(t);`, "2 3 1"], ["Printed?", `const t={v:1,l:{v:2,l:{v:4}},r:{v:3}};\nconst q=[t];\nfor(let i=0;i<q.length;i++){const n=q[i];if(n.l)q.push(n.l);if(n.r)q.push(n.r);}\nconsole.log(q.map(n=>n.v));`, "[1,2,3,4]"]],
  exercise: { task: "Return the in-order values of a tree.", start: `function inorder(n, out = []) {\n\n}`, checks: [[/inorder\(\s*n\.left[\s\S]*push\(\s*n\.val[\s\S]*inorder\(\s*n\.right/, "Left, node, right"], [/return\s+out/, "Returns"]], solution: `function inorder(n, out = []) {\n  if (!n) return out;\n  inorder(n.left, out);\n  out.push(n.val);\n  inorder(n.right, out);\n  return out;\n}\nconsole.log(inorder({ val: 2, left: { val: 1 }, right: { val: 3 } }));` },
  scenario: ["Print an organisation chart level by level.", "Breadth-first with a queue."],
  qa: { Beginner: [["★ Name the traversals.", "Pre, in, post and level order."]], Intermediate: [["★ DFS vs BFS?", "Go deep with a stack or recursion against level by level with a queue."]], Advanced: [["Iterative in-order?", "Push left nodes to a stack, pop, visit, go right."]] },
  summary: ["Pre, in, post.", "Queue for levels.", "In-order sorts a BST."]
},
{
  id: "dsa.backtracking", title: "Backtracking",
  simple: ["Try a choice, explore further, undo it, try the next."],
  subtopics: [
    ["Template", ["choose, explore, un-choose."], `path.push(x); go(); path.pop();`],
    ["Problems", ["Subsets, permutations, combinations, N-Queens, maze."], `all possibilities`],
    ["Pruning", ["Stop paths that cannot work."], `if (sum > target) return;`]
  ],
  why: "The method for 'list all valid arrangements'.",
  analogy: "Exploring a maze and returning to the last junction.",
  syntax: `function go(start) { record; for (...) { choose; go(next); undo; } }`,
  examples: [["Subsets", `function subsets(a) {\n  const res = [], path = [];\n  (function go(i) {\n    res.push([...path]);\n    for (let j = i; j < a.length; j++) {\n      path.push(a[j]); go(j + 1); path.pop();\n    }\n  })(0);\n  return res;\n}`, "2ⁿ results."], ["Permutations", `function perm(a, path = [], res = []) {\n  if (path.length === a.length) res.push([...path]);\n  for (const x of a) if (!path.includes(x)) {\n    path.push(x); perm(a, path, res); path.pop();\n  }\n  return res;\n}`, "n! results for distinct items."]],
  mistakes: ["Saving path without copying.", "Forgetting to undo.", "No pruning.", "Wrong start index, giving repeats."],
  quiz: [
    ["Why push [...path]?", ["path keeps changing", "It is faster", "To sort", "To save memory"], "Store a copy.", ["No.", "No.", "Uses more."]],
    ["Number of subsets of 3 items?", ["8", "6", "3", "9"], "2³.", ["Permutations.", "Items.", "No."]],
    ["Number of permutations of 3 distinct items?", ["6", "8", "3", "9"], "3!.", ["Subsets.", "No.", "No."]],
    ["After exploring a choice you?", ["Undo it", "Keep it forever", "Restart", "Sort"], "Backtrack.", ["Pollutes other paths.", "No.", "No."]],
    ["Pruning means?", ["Skipping hopeless branches", "Deleting input", "Caching all", "Using a queue"], "Saves work.", ["No.", "No.", "No."]]
  ],
  outputs: [["How many results?", `const r=[];\n(function go(p){ if(p.length===2){r.push(p);return;} go(p+"0"); go(p+"1"); })("");\nconsole.log(r);`, `["00","01","10","11"]`], ["Printed?", `const res=[], path=[1];\nres.push(path);\npath.pop();\nconsole.log(res);`, "[[]]"]],
  exercise: { task: "Generate all subsets of an array.", start: `function subsets(a) {\n\n}\nconsole.log(subsets([1, 2, 3]));`, checks: [[/\.push\(\s*\[\s*\.\.\.|slice\(\)/, "Saves a copy"], [/\.pop\(\)|concat|\[\s*\.\.\.\s*\w+\s*,/, "Undo or new array"], [/return/, "Returns"]], solution: `function subsets(a) {\n  const res = [], path = [];\n  (function go(i) {\n    res.push([...path]);\n    for (let j = i; j < a.length; j++) {\n      path.push(a[j]);\n      go(j + 1);\n      path.pop();\n    }\n  })(0);\n  return res;\n}\nconsole.log(subsets([1, 2, 3]));` },
  scenario: ["Suggest all outfit combinations from tops and bottoms with rules.", "Build choices step by step and prune those breaking a rule."],
  qa: { Beginner: [["★ What is backtracking?", "Exploring choices and undoing them."]], Intermediate: [["★ Subsets approach?", "Include or skip each item, or loop from a start index."]], Advanced: [["How does N-Queens prune?", "Track used columns and diagonals."]] },
  summary: ["Choose, explore, undo.", "Copy results.", "Prune early."]
}]});

Object.assign(WRONG_NOTES, {
  "dsa-5": ["First in, first out.", "Key based.", "Unique values."],
  "dsa-6": ["Last in, first out.", "Hierarchical.", "Unique values."],
  "dsa-9": ["Serves the oldest first.", "Loses order.", "Unneeded."],
  "dsa-14": ["No shifting in a list.", "Far too slow.", "No search."]
});
