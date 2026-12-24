// DSA Level 1: complexity and basic structures
LEVELS.push({ subject: "dsa", level: 1, name: "Basics", topics: [
{
  id: "dsa.complexity", title: "Time and space complexity",
  simple: ["Complexity tells how the work or memory grows when the input grows. It is not measured in seconds."],
  subtopics: [
    ["Time", ["Count how often steps run.", "Best, average and worst case."], `for (const x of arr) total += x;   // n steps`],
    ["Space", ["Extra memory your solution uses."], `const copy = [...arr];   // O(n) space`],
    ["Trade-off", ["Often use more memory to save time."], `a Set for fast lookup`]
  ],
  why: "A solution that works on 10 items may freeze on a million.",
  analogy: "Finding a name by reading every page against using the alphabet tabs.",
  syntax: `time: steps as a function of n\nspace: extra memory as a function of n`,
  examples: [["One variable", `let max = arr[0];\nfor (const x of arr) if (x > max) max = x;`, "O(n) time, O(1) space."], ["Nested work", `for (const a of arr)\n  for (const b of arr) pairs.push([a, b]);`, "O(n²) time and space."]],
  mistakes: ["Measuring with a stopwatch only.", "Forgetting hidden loops such as includes.", "Ignoring space.", "Counting input size as extra space."],
  oldQuiz: [19], oldWritten: [8],
  quiz: [
    ["Complexity describes?", ["How cost grows with input size", "Exact run time in seconds", "Lines of code", "Language speed"], "Growth.", ["Depends on machine.", "Unrelated.", "Unrelated."]],
    ["arr.includes(x) inside a loop over arr is?", ["O(n²)", "O(n)", "O(1)", "O(log n)"], "includes is itself a loop.", ["Hidden loop.", "No.", "No."]],
    ["Space complexity counts?", ["Extra memory used", "Disk size of code", "Number of loops", "Network calls"], "Beyond the input.", ["No.", "That is time.", "No."]],
    ["Which case is usually quoted?", ["Worst", "Best", "Random", "None"], "A guarantee.", ["Too optimistic.", "Not standard.", "We do quote."]],
    ["Making a copy of an n-item array costs space?", ["O(n)", "O(1)", "O(n²)", "O(log n)"], "n new slots.", ["It is not constant.", "No.", "No."]]
  ],
  outputs: [["How many times is the body run?", `let c = 0;\nfor (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) c++;\nconsole.log(c);`, "16"], ["Printed?", `let n = 16, s = 0;\nwhile (n > 1) { n /= 2; s++; }\nconsole.log(s);`, "4"]],
  exercise: { task: "Find the largest number using one loop and O(1) space.", start: `function largest(arr) {\n\n}\nconsole.log(largest([3, 9, 2]));`, checks: [[/for\s*\(/, "Uses a loop"], [/return\s+\w+/, "Returns a value"], [/>/, "Compares"]], solution: `function largest(arr) {\n  let max = arr[0];\n  for (const x of arr) if (x > max) max = x;\n  return max;\n}\nconsole.log(largest([3, 9, 2]));` },
  scenario: ["Your code is fine with 100 records but hangs with 100,000. What do you check?", "Nested loops or repeated scans; replace lookups with a Set or Map."],
  qa: { Beginner: [["★ What are time and space complexity?", "Growth of steps and of extra memory with input size."]], Intermediate: [["★ How can you trade space for time?", "Store seen values in a map to avoid rescanning."]], Advanced: [["What is amortised complexity?", "Average cost over many operations, such as array push."]] },
  summary: ["Growth, not seconds.", "Time and space.", "Watch hidden loops."]
},
{
  id: "dsa.bigo", title: "Big O notation",
  simple: ["Big O names the growth rate, ignoring constants and small terms."],
  subtopics: [
    ["Common orders", ["O(1) constant.", "O(log n) halving.", "O(n) one pass.", "O(n log n) good sorting.", "O(n²) pairs.", "O(2ⁿ) all subsets."], `1 < log n < n < n log n < n² < 2ⁿ`],
    ["Rules", ["Drop constants.", "Keep the biggest term.", "Separate inputs: O(a + b) or O(a·b)."], `3n² + 5n + 7 → O(n²)`],
    ["Reading code", ["Sequential loops add.", "Nested loops multiply."], `loop; loop → O(n)\nloop { loop } → O(n²)`]
  ],
  why: "It lets you compare solutions quickly in interviews.",
  analogy: "Saying walking, car or plane instead of exact minutes.",
  syntax: `O(f(n))`,
  examples: [["Constant", `const first = arr[0];`, "O(1)"], ["Logarithmic", `for (let i = n; i > 1; i = Math.floor(i / 2)) {}`, "O(log n)"]],
  mistakes: ["Writing O(2n).", "Calling two separate loops O(n²).", "Using one n for two different inputs.", "Saying O(1) for a slice."],
  oldQuiz: [0, 1],
  quiz: [
    ["Two loops one after another over n give?", ["O(n)", "O(n²)", "O(log n)", "O(1)"], "n + n.", ["That needs nesting.", "No.", "No."]],
    ["Loop over a, inside it loop over b?", ["O(a·b)", "O(a+b)", "O(a)", "O(1)"], "Multiply.", ["Sequential loops.", "No.", "No."]],
    ["Which grows slowest?", ["O(log n)", "O(n)", "O(n log n)", "O(n²)"], "Halving.", ["Faster growth.", "Faster.", "Faster."]],
    ["O(n² + n) is?", ["O(n²)", "O(n)", "O(n³)", "O(2n)"], "Keep the biggest.", ["Drops the big term.", "No.", "No."]],
    ["Generating all subsets is about?", ["O(2ⁿ)", "O(n)", "O(n²)", "O(log n)"], "Each item in or out.", ["Too small.", "No.", "No."]]
  ],
  outputs: [["Count for n = 5?", `let c = 0, n = 5;\nfor (let i = 0; i < n; i++) c++;\nfor (let i = 0; i < n; i++) c++;\nconsole.log(c);`, "10"], ["Count for n = 4?", `let c = 0, n = 4;\nfor (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) c++;\nconsole.log(c);`, "6"]],
  exercise: { task: "Write sumTo(n) in O(1) using a formula.", start: `function sumTo(n) {\n\n}\nconsole.log(sumTo(100));`, checks: [[/n\s*\*\s*\(\s*n\s*\+\s*1\s*\)/, "Uses n*(n+1)"], [/\/\s*2/, "Divides by 2"]], solution: `function sumTo(n) {\n  return (n * (n + 1)) / 2;\n}\nconsole.log(sumTo(100));` },
  scenario: ["An interviewer asks: can you do better than O(n²)?", "Look for repeated work: sorting, hashing, two pointers or a window."],
  qa: { Beginner: [["★ What is Big O?", "Upper bound on how cost grows."]], Intermediate: [["★ Why drop constants?", "Growth matters for large n, not machine factors."]], Advanced: [["Big O vs Θ?", "Upper bound against a tight bound."]] },
  summary: ["Drop constants.", "Add sequential, multiply nested.", "Know the order."]
},
{
  id: "dsa.arrays", title: "Arrays",
  simple: ["An array keeps items in order, reachable by index."],
  subtopics: [
    ["Costs", ["Read/write by index O(1).", "push/pop O(1).", "shift/unshift O(n).", "search O(n)."], `arr[2]; arr.push(1); arr.shift();`],
    ["Traversal patterns", ["Running max or sum.", "Index pairs.", "Reverse in place."], `for (let i = 0; i < arr.length; i++) {}`],
    ["Copy vs mutate", ["slice copies; splice changes.", "sort changes the original."], `const b = arr.slice();`]
  ],
  why: "Most problems start with an array.",
  analogy: "Numbered lockers in a row.",
  syntax: `const a = [1, 2, 3]; a[0]; a.length;`,
  examples: [["Second largest", `let first = -Infinity, second = -Infinity;\nfor (const x of arr) {\n  if (x > first) { second = first; first = x; }\n  else if (x > second && x < first) second = x;\n}`, "One pass."], ["Rotate by k", `const r = [...arr.slice(-k), ...arr.slice(0, -k)];`, "For 0 < k < length."]],
  mistakes: ["Off by one with <=.", "Using shift in a loop.", "Sorting numbers without a comparator.", "Changing an array while looping it."],
  oldQuiz: [2, 13],
  quiz: [
    ["Last element of arr?", ["arr[arr.length - 1]", "arr[arr.length]", "arr[-1]", "arr.last"], "Indexes start at 0.", ["Undefined.", "Undefined in JS.", "No such property."]],
    ["[10, 2, 1].sort() gives?", ["[1, 10, 2]", "[1, 2, 10]", "[10, 2, 1]", "Error"], "Default sorts as text.", ["Needs a comparator.", "It changes.", "Valid."]],
    ["Which changes the original?", ["splice", "slice", "map", "filter"], "Edits in place.", ["Copies.", "New array.", "New array."]],
    ["push is usually?", ["O(1)", "O(n)", "O(n²)", "O(log n)"], "Adds at the end.", ["No shifting.", "No.", "No."]],
    ["i <= arr.length in a loop causes?", ["One read past the end", "Nothing", "A syntax error", "Skipped first item"], "Off by one.", ["It reads undefined.", "Valid syntax.", "No."]]
  ],
  outputs: [["Printed?", `const a = [1, 2, 3];\nconst b = a;\nb.push(4);\nconsole.log(a.length);`, "4"], ["Printed?", `console.log([1,2,3,4].slice(-2));`, "[3,4]"]],
  exercise: { task: "Return the second largest distinct number.", start: `function second(arr) {\n\n}\nconsole.log(second([5, 9, 9, 3]));`, checks: [[/(new\s+Set|for\s*\()/, "Handles all items"], [/return/, "Returns"], [/(sort\(\s*\(|second|\[1\])/, "Finds the second"]], solution: `function second(arr) {\n  const u = [...new Set(arr)].sort((a, b) => b - a);\n  return u[1];\n}\nconsole.log(second([5, 9, 9, 3]));` },
  scenario: ["Removing items from the front of a huge queue is slow. Why?", "shift moves every element. Keep a head index or use a linked list."],
  qa: { Beginner: [["★ Why is index access O(1)?", "The position is computed directly."]], Intermediate: [["★ How do you reverse in place?", "Swap ends moving inward."]], Advanced: [["What happens when a dynamic array is full?", "It allocates bigger storage and copies; push stays amortised O(1)."]] },
  summary: ["Index O(1).", "Front changes O(n).", "Comparator for numbers."]
},
{
  id: "dsa.strings", title: "Strings",
  simple: ["A string is a sequence of characters. In JavaScript it cannot be changed; you make new ones."],
  subtopics: [
    ["Basics", ["length, index, slice, split, join."], `"abc".split("") // ["a","b","c"]`],
    ["Common tasks", ["Reverse, palindrome, anagram, frequency."], `s.split("").reverse().join("")`],
    ["Cleaning", ["toLowerCase, remove non-letters."], `s.toLowerCase().replace(/[^a-z0-9]/g, "")`]
  ],
  why: "String questions are the most common in first-round interviews.",
  analogy: "Beads on a thread: to change one you rethread.",
  syntax: `for (const ch of str) {}`,
  examples: [["Vowel count", `let n = 0;\nfor (const c of s.toLowerCase()) if ("aeiou".includes(c)) n++;`, "O(n)."], ["Capitalise words", `s.split(" ").map(w => w[0].toUpperCase() + w.slice(1)).join(" ")`, "Assumes single spaces."]],
  mistakes: ["Trying str[0] = 'x'.", "Forgetting case and spaces.", "Building with many splits inside loops.", "Not handling empty strings."],
  oldWritten: [0],
  quiz: [
    ["Strings in JavaScript are?", ["Immutable", "Mutable", "Arrays", "Numbers"], "Methods return new strings.", ["Cannot change.", "Array-like only.", "No."]],
    ["\"hello\".slice(1, 3)?", ["\"el\"", "\"ell\"", "\"he\"", "\"lo\""], "End excluded.", ["Includes end.", "Starts at 0.", "Last two."]],
    ["\"a-b\".split(\"-\")?", ["[\"a\",\"b\"]", "\"ab\"", "[\"a-b\"]", "[\"a\",\"-\",\"b\"]"], "Separator removed.", ["Returns array.", "It splits.", "Separator dropped."]],
    ["Reversing a string of n characters costs?", ["O(n)", "O(1)", "O(n²)", "O(log n)"], "Touch each once.", ["No.", "No.", "No."]],
    ["\"A\".charCodeAt(0)?", ["65", "97", "0", "1"], "Uppercase A.", ["Lowercase a.", "No.", "No."]]
  ],
  outputs: [["Printed?", `let s = "cat";\ns[0] = "b";\nconsole.log(s);`, "cat"], ["Printed?", `console.log("abc".split("").reverse().join("-"));`, "c-b-a"]],
  exercise: { task: "Count vowels in a string.", start: `function vowels(s) {\n\n}\nconsole.log(vowels("Strawberry"));`, checks: [[/aeiou/, "Vowel set"], [/toLowerCase|AEIOU|\/g?i\b/, "Handles capitals"], [/return/, "Returns"]], solution: `function vowels(s) {\n  return (s.match(/[aeiou]/gi) || []).length;\n}\nconsole.log(vowels("Strawberry"));` },
  scenario: ["A search misses 'Sneha' when the user types 'sneha '. Fix?", "Trim and lowercase both sides before comparing."],
  qa: { Beginner: [["★ How do you reverse a string?", "Split, reverse, join; or loop from the end."]], Intermediate: [["★ How do you find the first non-repeating character?", "Count with a map, then scan again."]], Advanced: [["How do you find the longest common prefix?", "Compare characters position by position across words."]] },
  summary: ["Immutable.", "split/join.", "Normalise input."]
},
{
  id: "dsa.hashmaps", title: "Hash maps",
  simple: ["A hash map stores key → value pairs with very fast lookup."],
  subtopics: [
    ["In JavaScript", ["Map or plain object.", "get, set, has, delete, size."], `const m = new Map();\nm.set("a", 1);\nm.get("a");`],
    ["Frequency counting", ["The classic pattern."], `m.set(x, (m.get(x) || 0) + 1);`],
    ["Seen values", ["Remember previous items to find partners."], `if (seen.has(target - x)) ...`]
  ],
  why: "Turns many O(n²) searches into O(n).",
  analogy: "A phone's contact list: name straight to number.",
  syntax: `map.set(k, v); map.get(k); map.has(k);`,
  examples: [["Two Sum", `const seen = new Map();\nfor (let i = 0; i < a.length; i++) {\n  if (seen.has(t - a[i])) return [seen.get(t - a[i]), i];\n  seen.set(a[i], i);\n}`, "One pass."], ["Anagram", `for (const c of a) n[c] = (n[c] || 0) + 1;\nfor (const c of b) { if (!n[c]) return false; n[c]--; }`, "Check lengths first."]],
  mistakes: ["Object keys becoming strings.", "Using m[key] on a Map.", "Testing a value of 0 as missing.", "Assuming worst case is always O(1)."],
  oldQuiz: [7, 16, 17], oldWritten: [3, 5],
  quiz: [
    ["Average lookup in a hash map?", ["O(1)", "O(n)", "O(log n)", "O(n²)"], "Hashing finds the slot.", ["Only bad collisions.", "That is a tree.", "No."]],
    ["Which can use an object as a key?", ["Map", "Plain object", "String", "Number"], "Map keys can be anything.", ["Keys become strings.", "No.", "No."]],
    ["A collision is?", ["Two keys landing in the same slot", "A duplicate value", "A syntax error", "A full disk"], "Handled by chaining and similar.", ["Allowed.", "No.", "No."]],
    ["map.get of a missing key?", ["undefined", "null", "0", "Error"], "Use has to check.", ["No.", "No.", "No."]],
    ["map.size after setting 'a' twice?", ["1", "2", "0", "Error"], "Same key is updated.", ["Keys are unique.", "No.", "No."]]
  ],
  outputs: [["Printed?", `const o = {};\no[1] = "a";\no["1"] = "b";\nconsole.log(Object.keys(o).length);`, "1"], ["Printed?", `const c = {};\nfor (const x of "aab") c[x] = (c[x] || 0) + 1;\nconsole.log(c);`, `{"a":2,"b":1}`]],
  exercise: { task: "Solve Two Sum: return indices of two numbers adding to target.", start: `function twoSum(a, t) {\n\n}\nconsole.log(twoSum([2, 7, 11, 15], 9));`, checks: [[/new\s+Map|\{\s*\}/, "Map or object"], [/t\s*-\s*/, "Looks for the partner"], [/return/, "Returns"]], solution: `function twoSum(a, t) {\n  const seen = new Map();\n  for (let i = 0; i < a.length; i++) {\n    if (seen.has(t - a[i])) return [seen.get(t - a[i]), i];\n    seen.set(a[i], i);\n  }\n  return [];\n}\nconsole.log(twoSum([2, 7, 11, 15], 9));` },
  scenario: ["You match 10,000 orders to 10,000 users with nested loops. Improve it.", "Build a map of users by id once, then look each up."],
  qa: { Beginner: [["★ What is a hash map?", "Key-value storage with average O(1) access."]], Intermediate: [["★ Map vs object?", "Map keeps any key type, size and order; objects use string or symbol keys."]], Advanced: [["How are collisions handled?", "Chaining or open addressing, with resizing."]] },
  summary: ["Fast key lookup.", "Count frequencies.", "Remember seen items."]
},
{
  id: "dsa.sets", title: "Sets",
  simple: ["A set holds unique values and answers 'is it there?' quickly."],
  subtopics: [
    ["Operations", ["add, has, delete, size."], `const s = new Set([1,1,2]); // {1,2}`],
    ["Uses", ["Remove duplicates.", "Detect repeats.", "Intersection."], `const unique = [...new Set(arr)];`],
    ["Objects in sets", ["Compared by reference."], `new Set([{a:1},{a:1}]).size // 2`]
  ],
  why: "The cleanest way to handle uniqueness.",
  analogy: "A guest list where a name cannot be written twice.",
  syntax: `const set = new Set(); set.add(x); set.has(x);`,
  examples: [["Find duplicates", `const seen = new Set(), dup = new Set();\nfor (const x of arr) seen.has(x) ? dup.add(x) : seen.add(x);`, "O(n)."], ["Common values", `const b = new Set(B);\nconst common = A.filter(x => b.has(x));`, "Intersection."]],
  mistakes: ["Using length instead of size.", "Expecting equal objects to merge.", "Using includes on an array inside loops.", "Trying set[0]."],
  oldQuiz: [8], oldWritten: [2],
  quiz: [
    ["new Set([2,2,3]).size?", ["2", "3", "1", "0"], "Duplicates removed.", ["Counts unique.", "No.", "No."]],
    ["Check membership with?", ["has", "includes", "find", "in array"], "set.has(x).", ["Array method.", "Array method.", "No."]],
    ["Sets keep order of?", ["Insertion", "Sorted value", "Random", "Reverse"], "Iteration follows insertion.", ["No sorting.", "No.", "No."]],
    ["set.has is on average?", ["O(1)", "O(n)", "O(n²)", "O(n log n)"], "Hashing.", ["Array includes.", "No.", "No."]],
    ["Set of two identical object literals has size?", ["2", "1", "0", "Error"], "Different references.", ["Not the same object.", "No.", "No."]]
  ],
  outputs: [["Printed?", `console.log([...new Set("banana")].join(""));`, "ban"], ["Printed?", `const s = new Set([1]);\ns.add(1).add("1");\nconsole.log(s.size);`, "2"]],
  exercise: { task: "Return the duplicate values of an array.", start: `function dups(a) {\n\n}\nconsole.log(dups([1, 2, 2, 3, 1]));`, checks: [[/new\s+Set/, "Uses Set"], [/\.has\(/, "Checks seen"], [/return/, "Returns"]], solution: `function dups(a) {\n  const seen = new Set(), dup = new Set();\n  for (const x of a) {\n    if (seen.has(x)) dup.add(x);\n    else seen.add(x);\n  }\n  return [...dup];\n}\nconsole.log(dups([1, 2, 2, 3, 1]));` },
  scenario: ["Users can follow the same tag twice in your app. What structure or rule helps?", "A Set in code and a unique constraint in the database."],
  qa: { Beginner: [["★ What is a Set?", "A collection of unique values."]], Intermediate: [["★ How do you remove duplicates?", "[...new Set(arr)]."]], Advanced: [["What is a WeakSet?", "Holds objects weakly so they can be garbage collected."]] },
  summary: ["Unique values.", "has is fast.", "size, not length."]
}]});

Object.assign(WRONG_NOTES, {
  "dsa-0": ["Constant would not loop.", "Needs nested loops.", "Needs halving."],
  "dsa-1": ["Needs one loop only.", "Constants are dropped.", "It grows with n."],
  "dsa-2": ["No scanning is needed.", "No halving.", "No loops."],
  "dsa-7": ["A stack finds only the top.", "Lookup is slow.", "A queue finds only the front."],
  "dsa-8": ["Keeps repeats.", "Keeps repeats.", "Keeps repeats."],
  "dsa-13": ["Every item must move.", "No halving.", "Only one pass."],
  "dsa-16": ["That is two loops.", "Must read the items.", "No halving."],
  "dsa-17": ["The map grows with n.", "Too much.", "A map is used."],
  "dsa-19": ["Constants are dropped.", "n remains.", "No nesting."]
});
