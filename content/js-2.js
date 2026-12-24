// JavaScript Level 2: data and scope
LEVELS.push({ subject: "js", level: 2, name: "Data and scope", topics: [
{
  id: "js.arrays", title: "Arrays and array methods",
  simple: ["An array is an ordered list. Index starts at 0. Its methods either change it or return something new."],
  subtopics: [
    ["Add and remove", ["push/pop at the end.", "unshift/shift at the start.", "splice(start, count, ...items) edits in place.", "slice(start, end) copies."], `const a = [1, 2, 3];\na.push(4);\na.splice(1, 1);  // removes 2\na.slice(0, 2);   // copy`],
    ["Transform", ["map: same length, new values.", "filter: items that pass.", "reduce: one result.", "flat and flatMap."], `[1,2,3].map(n => n * 2);\n[1,2,3].filter(n => n > 1);\n[1,2,3].reduce((sum, n) => sum + n, 0);`],
    ["Search and test", ["find, findIndex, indexOf, includes.", "some: any passes. every: all pass."], `[5,8].find(n => n > 6); // 8\n[5,8].every(n => n > 1); // true`],
    ["Sort and reverse", ["sort and reverse change the array.", "Default sort compares text; give a compare function.", "toSorted returns a copy."], `[10, 2, 1].sort((a, b) => a - b);`]
  ],
  why: "Most app data is a list: products, users, messages.",
  analogy: "A numbered queue of seats.",
  syntax: `arr.map(fn)  arr.filter(fn)  arr.reduce(fn, initial)`,
  examples: [["Cart total", `const cart = [{ p: 50, q: 2 }, { p: 80, q: 1 }];\nconsole.log(cart.reduce((t, i) => t + i.p * i.q, 0));`, "180."], ["Names of passers", `const s = [{ n: "A", m: 30 }, { n: "B", m: 70 }];\nconsole.log(s.filter(x => x.m >= 40).map(x => x.n));`, "[\"B\"]"]],
  mistakes: ["Sorting numbers without a compare function.", "Forgetting the initial value of reduce.", "Using map when nothing is returned.", "Mixing up slice and splice.", "Mutating state arrays in React."],
  oldQuiz: [8, 9, 10, 11],
  quiz: [
    ["Which returns one item or undefined?", ["find", "filter", "map", "some"], "First match.", ["Returns an array.", "Returns an array.", "Returns a boolean."]],
    ["[1,2,3].includes(2) returns?", ["true", "1", "2", "undefined"], "Boolean test.", ["That is indexOf.", "Not the item.", "No."]],
    ["[].reduce((a,b)=>a+b) with no initial value?", ["TypeError", "0", "undefined", "[]"], "Empty array needs an initial value.", ["Only if 0 is given.", "It throws.", "It throws."]],
    ["Which does NOT change the original?", ["slice", "push", "reverse", "sort"], "slice copies.", ["Mutates.", "Mutates.", "Mutates."]],
    ["arr.length after arr = [1]; arr[4] = 5 ?", ["5", "2", "1", "4"], "Holes are counted.", ["Length is last index + 1.", "It grows.", "Index 4 means length 5."]]
  ],
  outputs: [["Printed?", `const a = [1, 2, 3];\nconst b = a;\nb.push(4);\nconsole.log(a.length);`, "4. Both names point to one array."], ["Printed?", `console.log([1, 2, 3].map(n => { n * 2; }));`, "[null, null, null] here; in a console it shows [undefined, undefined, undefined]. The braces have no return."]],
  exercise: { task: "From [1,2,3,4,5,6] keep the even numbers, square them and log the sum.", start: `const nums = [1, 2, 3, 4, 5, 6];\n`, checks: [[/\.filter\s*\(/, "filter"], [/\.map\s*\(/, "map"], [/\.reduce\s*\(/, "reduce"], [/console\.log/, "Logs"]], solution: `const nums = [1, 2, 3, 4, 5, 6];\nconst total = nums.filter(n => n % 2 === 0).map(n => n * n).reduce((s, n) => s + n, 0);\nconsole.log(total);` },
  scenario: ["A list is sorted as 1, 10, 2. Why?", "sort compares strings by default. Use sort((a, b) => a - b)."],
  qa: { Beginner: [["★ map vs filter vs reduce?", "map transforms, filter selects, reduce combines into one value."], ["★ slice vs splice?", "slice copies a part; splice changes the array."]], Intermediate: [["★ map vs forEach?", "map returns a new array; forEach returns nothing."]], Advanced: [["How do you remove duplicates?", "[...new Set(arr)] for primitives; by key with a Map for objects."]] },
  oldWritten: [4],
  summary: ["Know which methods mutate.", "reduce needs an initial value.", "Compare function for numbers.", "find for one, filter for many."]
},
{
  id: "js.objects", title: "Objects",
  simple: ["An object groups related values as key: value pairs."],
  subtopics: [
    ["Create and access", ["Dot: user.name.", "Bracket: user[key] for dynamic keys.", "Add, change and delete properties."], `const user = { name: "S", age: 20 };\nconst k = "age";\nuser[k] = 21;\ndelete user.name;`],
    ["Looping and helpers", ["Object.keys, values, entries.", "'key' in obj checks presence.", "Object.assign or spread to merge."], `for (const [k, v] of Object.entries(user)) console.log(k, v);`],
    ["Safe access", ["?. stops when the left side is null or undefined.", "Combine with ?? for a default."], `const city = user.address?.city ?? "Unknown";`],
    ["References and methods", ["Objects are compared by reference.", "A method is a function property and can use this."], `({}) === ({}); // false\nconst o = { n: 1, get() { return this.n; } };`]
  ],
  why: "Objects model real things and most API data.",
  analogy: "A contact card with labelled fields.",
  syntax: `const obj = { key: value, method() {} };`,
  examples: [["Count words", `const count = {};\nfor (const w of ["a", "b", "a"]) count[w] = (count[w] || 0) + 1;\nconsole.log(count);`, "{\"a\":2,\"b\":1}"], ["Nested access", `const res = { data: null };\nconsole.log(res.data?.user?.name);`, "undefined, without an error."]],
  mistakes: ["Comparing objects with ===.", "user.key when the key is in a variable.", "Copying with = and changing both.", "Accessing a property of undefined.", "Arrow methods using this."],
  oldQuiz: [19],
  quiz: [
    ["const k=\"a\"; const o={[k]:1}. o is?", ["{ a: 1 }", "{ k: 1 }", "{ [k]: 1 }", "An error"], "Computed key.", ["That is without brackets.", "Brackets evaluate.", "Valid."]],
    ["What does Object.entries return?", ["Array of [key, value] pairs", "Only keys", "Only values", "A new object"], "Useful for looping.", ["That is keys.", "That is values.", "It is an array."]],
    ["{a:1} === {a:1} is?", ["false", "true", "undefined", "An error"], "Different objects.", ["Compares references.", "Booleans only.", "Valid."]],
    ["\"toString\" in {} is?", ["true", "false", "undefined", "An error"], "in also checks the prototype.", ["It is inherited.", "Boolean.", "Valid."]],
    ["Reading a missing property gives?", ["undefined", "null", "An error", "\"\""], "No error for one level.", ["Not null.", "Only reading from undefined throws.", "Not a string."]]
  ],
  outputs: [["Printed?", `const a = { n: 1 };\nfunction f(o) { o.n = 2; o = { n: 3 }; }\nf(a);\nconsole.log(a.n);`, "2. The object was changed; reassigning the parameter does not affect a."], ["Printed?", `const o = { 1: "x", b: 2 };\nconsole.log(Object.keys(o));`, "[\"1\",\"b\"]. Keys are strings."]],
  exercise: { task: "Create an object book with title and price, then log each key and value.", start: `// your code`, checks: [[/const\s+book\s*=\s*\{[^}]*title[^}]*price|const\s+book\s*=\s*\{[^}]*price[^}]*title/, "book with title and price"], [/(Object\.entries|for\s*\([^)]*\bin\b|Object\.keys)/, "Loops over keys"], [/console\.log/, "Logs"]], solution: `const book = { title: "JS", price: 300 };\nfor (const [key, value] of Object.entries(book)) console.log(key, value);` },
  scenario: ["'Cannot read properties of undefined' appears when data is loading. How do you fix it?", "Guard with ?. and a loading state so you render only after data arrives."],
  qa: { Beginner: [["★ Dot vs bracket notation?", "Bracket allows variables and unusual keys."]], Intermediate: [["★ Pass by value or reference?", "Arguments are passed by value; for objects the value is a reference."]], Advanced: [["Map vs object?", "Map allows any key type, keeps order, has size and is better for frequent add/delete."]] },
  summary: ["Key-value pairs.", "Compared by reference.", "?. for safe access.", "entries to loop."]
},
{
  id: "js.destructuring", title: "Destructuring, spread and rest",
  simple: ["Destructuring unpacks values into variables. ... spreads items out, or collects the remaining ones (rest)."],
  subtopics: [
    ["Destructuring", ["Objects match by name; arrays by position.", "Defaults and renaming.", "Works in parameters."], `const { name, age = 18, city: town } = user;\nconst [first, , third] = list;\nfunction Card({ title }) {}`],
    ["Spread", ["Copy or merge arrays and objects.", "Later keys win.", "Pass an array as arguments."], `const b = [...a, 4];\nconst u2 = { ...user, age: 21 };\nMath.max(...a);`],
    ["Rest", ["Collects what is left.", "Must be last."], `const [head, ...tail] = [1, 2, 3];\nconst { id, ...others } = product;`]
  ],
  why: "Shorter, clearer code, used everywhere in React.",
  analogy: "Unpacking a bag: take out what you need and keep the rest together.",
  syntax: `const { a, b } = obj;\nconst [x, y] = arr;\nconst copy = [...arr];`,
  examples: [["Swap", `let a = 1, b = 2;\n[a, b] = [b, a];\nconsole.log(a, b);`, "2 1"], ["Remove a field", `const user = { n: "S", pass: "x" };\nconst { pass, ...safe } = user;\nconsole.log(safe);`, "{\"n\":\"S\"}"]],
  mistakes: ["Destructuring null or undefined.", "Thinking spread makes a deep copy.", "Putting spread after the override.", "Rest not at the end."],
  quiz: [
    ["const [a, b = 5] = [1]; b is?", ["5", "undefined", "1", "null"], "Default for missing item.", ["A default exists.", "That is a.", "No."]],
    ["{...{a:1,b:2}, b:3} gives?", ["{a:1,b:3}", "{a:1,b:2}", "An error", "{b:3}"], "Later wins.", ["b is overridden.", "Valid.", "a stays."]],
    ["const {x: y} = {x: 7}; which variable exists?", ["y", "x", "Both", "Neither"], "Renaming.", ["x is only the key.", "Only y.", "y is created."]],
    ["Is [...arr] a deep copy?", ["No, shallow", "Yes", "Only for numbers inside objects", "Only with const"], "Nested objects are shared.", ["Only one level.", "Objects stay shared.", "Irrelevant."]],
    ["Where must a rest element be?", ["Last", "First", "Anywhere", "Middle"], "It takes what remains.", ["Error.", "Error.", "Error."]]
  ],
  outputs: [["Printed?", `const [a, ...b] = "abc";\nconsole.log(a, b);`, "a [\"b\",\"c\"]"], ["Printed?", `const o = { p: { q: 1 } };\nconst c = { ...o };\nc.p.q = 9;\nconsole.log(o.p.q);`, "9. Nested object is shared."]],
  exercise: { task: "From const user = {name:\"Sneha\", city:\"Pune\"} destructure name, and create updated with city \"Delhi\" using spread.", start: `const user = { name: "Sneha", city: "Pune" };\n`, checks: [[/const\s*\{\s*name\s*\}\s*=\s*user/, "Destructures name"], [/\{\s*\.\.\.user\s*,\s*city\s*:/, "Spread then override"]], solution: `const user = { name: "Sneha", city: "Pune" };\nconst { name } = user;\nconst updated = { ...user, city: "Delhi" };\nconsole.log(name, updated);` },
  scenario: ["You need to update one field in React state without mutating it. How?", "setUser(u => ({ ...u, city: 'Delhi' }))."],
  qa: { Beginner: [["★ What is destructuring?", "Syntax to take values out of arrays or objects into variables."]], Intermediate: [["★ Spread vs rest?", "Same dots: spread expands, rest collects."]], Advanced: [["How do you destructure safely from possibly undefined?", "Provide a default: const { a } = obj ?? {}."]] },
  summary: ["Objects by name, arrays by position.", "Spread copies one level.", "Later keys win.", "Rest is last."]
},
{
  id: "js.scope", title: "Scope, hoisting and the temporal dead zone",
  simple: ["Scope is where a name can be used. Hoisting means declarations are registered before code runs."],
  subtopics: [
    ["Kinds of scope", ["Global.", "Function.", "Block { } for let and const.", "Module.", "Inner code can see outer names, not the reverse."], `const g = 1;\nfunction f() { const inner = 2; return g + inner; }`],
    ["Hoisting", ["Function declarations: fully usable.", "var: exists as undefined.", "let, const, class: exist but cannot be used yet."], `hi();\nfunction hi() {}\nconsole.log(a); var a = 1;`],
    ["Temporal dead zone", ["From the start of the block to the declaration line.", "Accessing gives ReferenceError."], `{\n  // console.log(x); ReferenceError\n  let x = 1;\n}`],
    ["Lexical scope", ["Decided by where code is written, not where it is called."], `const v = "global";\nfunction show() { console.log(v); }`]
  ],
  why: "It explains surprising undefined values and errors.",
  analogy: "Rooms in a house: from a bedroom you can use the living room's things, but not the other way.",
  syntax: `{ let a; }  function f() { var b; }`,
  examples: [["Lexical lookup", `const x = "outer";\nfunction show() { console.log(x); }\nfunction run() { const x = "inner"; show(); }\nrun();`, "outer."], ["Shadowing", `let n = 1;\nfunction f() { let n = 2; return n; }\nconsole.log(f(), n);`, "2 1"]],
  mistakes: ["Thinking let is not hoisted at all.", "Relying on var hoisting.", "Creating accidental globals.", "Confusing where a function is called with where it was defined."],
  oldQuiz: [6],
  quiz: [
    ["What is hoisting?", ["Declarations are known before code runs", "Moving code to another file", "Faster loops", "Garbage collection"], "Registration in the creation phase.", ["No.", "No.", "No."]],
    ["Calling a const arrow before its line?", ["ReferenceError", "Works", "undefined", "TypeError always"], "It is in the dead zone.", ["Only declarations.", "That is var (then TypeError when called).", "ReferenceError here."]],
    ["var f = () => 1 ... calling f() before that line?", ["TypeError", "ReferenceError", "1", "undefined"], "f is undefined, not a function.", ["The name exists.", "Not assigned yet.", "Calling undefined throws."]],
    ["Lexical scope depends on?", ["Where the function is written", "Where it is called", "The file size", "The browser"], "Static.", ["That is this.", "No.", "No."]],
    ["Can outer code read a let inside a block?", ["No", "Yes", "Only in loops", "Only if const"], "Block scoped.", ["Only var leaks.", "No.", "Same rule."]]
  ],
  outputs: [["Printed?", `var x = 1;\nfunction f() { console.log(x); var x = 2; }\nf();`, "undefined. The local var x is hoisted and hides the outer one."], ["Result?", `let y = 1;\nfunction g() { console.log(y); let y = 2; }\ng();`, "ReferenceError: the local y is in the dead zone."]],
  exercise: { task: "Fix it so it logs 10: the variable is trapped inside the block.", start: `if (true) {\n  const total = 10;\n}\nconsole.log(total);`, checks: [[/let\s+total\b[\s\S]*if\s*\(|const\s+total\s*=\s*10\s*;?\s*\n?\s*(if|console)/, "total declared outside the block"], [/console\.log\s*\(\s*total\s*\)/, "Logs total"]], solution: `let total;\nif (true) {\n  total = 10;\n}\nconsole.log(total);` },
  scenario: ["A function prints undefined although a global has a value. What is the likely cause?", "A later var with the same name inside the function shadows the global."],
  qa: { Beginner: [["★ What is scope?", "The region where a variable is accessible."]], Intermediate: [["★ Explain hoisting.", "Declarations are processed first; functions are ready, var is undefined, let/const are in the dead zone."]], Advanced: [["What is the scope chain?", "Lookup from the current scope outward through parent scopes to global."]] },
  summary: ["Block, function, global.", "var: undefined before line.", "let/const: dead zone.", "Scope is lexical."]
},
{
  id: "js.closures", title: "Closures",
  simple: ["A closure is a function together with the variables around it where it was created. It can still use them after the outer function has finished."],
  subtopics: [
    ["The idea", ["Inner function uses an outer variable.", "That variable stays alive.", "Each call of the outer function makes a new one."], `function counter() {\n  let n = 0;\n  return () => ++n;\n}\nconst next = counter();\nnext(); next(); // 2`],
    ["Uses", ["Private data.", "Function factories.", "Event handlers and timers.", "Debounce, memoisation, React hooks."], `const once = fn => { let done; return () => done ?? (done = fn()); };`],
    ["The loop problem", ["var shares one variable.", "let creates one per turn."], `for (let i = 0; i < 3; i++) setTimeout(() => console.log(i));`],
    ["Cost", ["Captured data cannot be freed while the function lives.", "Stale closures: an old value is remembered."], `element.removeEventListener("click", handler);`]
  ],
  why: "It gives functions memory without global variables.",
  analogy: "A backpack: the function carries its variables wherever it goes.",
  syntax: `function outer() { let v = 0; return function inner() { return v; }; }`,
  examples: [["Private balance", `function account() {\n  let bal = 100;\n  return { add: x => bal += x, get: () => bal };\n}\nconst a = account();\na.add(50);\nconsole.log(a.get(), a.bal);`, "150 undefined: bal is private."], ["Factory", `const tax = rate => price => price * rate;\nconst gst = tax(1.18);\nconsole.log(gst(100).toFixed(0));`, "118"]],
  mistakes: ["Saying closure copies the value (it keeps the variable).", "var in loops.", "Forgetting each factory call is separate.", "Leaking memory with listeners never removed."],
  oldQuiz: [5],
  quiz: [
    ["Does a closure keep a copy or the variable?", ["The variable itself", "A copy at creation", "Only its name", "A string"], "Later changes are visible.", ["Changes are seen.", "The binding is kept.", "No."]],
    ["Two calls of counter() share n?", ["No, each has its own", "Yes", "Only with var", "Only in modules"], "New scope per call.", ["New scope.", "var is also per call.", "No."]],
    ["A common use of closures?", ["Private state", "Styling", "Loading images", "Declaring types"], "Data hidden behind functions.", ["CSS.", "HTML.", "No types."]],
    ["What is a stale closure?", ["A function using an old captured value", "A closed tab", "A deleted function", "A syntax error"], "Common in React effects.", ["No.", "No.", "No."]],
    ["When is the outer variable freed?", ["When no function referencing it remains reachable", "When outer returns", "After one call", "Never"], "Garbage collection.", ["It survives.", "It survives.", "It can be freed."]]
  ],
  outputs: [["Printed?", `let x = 1;\nconst read = () => x;\nx = 2;\nconsole.log(read());`, "2. The variable is read at call time."], ["Printed?", `function c() { let n = 0; return () => ++n; }\nconst a = c(), b = c();\nconsole.log(a(), a(), b());`, "1 2 1"]],
  exercise: { task: "Write makeCounter() that returns a function giving 1, 2, 3 on each call.", start: `// your code`, checks: [[/function\s+makeCounter|makeCounter\s*=/, "makeCounter"], [/let\s+\w+\s*=\s*0/, "Private counter"], [/return[\s\S]*(=>|function)/, "Returns a function"]], solution: `function makeCounter() {\n  let count = 0;\n  return () => ++count;\n}\nconst next = makeCounter();\nconsole.log(next(), next(), next());` },
  scenario: ["All buttons created in a loop report the same number. Why and how do you fix it?", "The handlers close over one var. Use let, or pass the value into a function."],
  qa: { Beginner: [["★ What is a closure?", "A function that remembers variables from where it was defined."]], Intermediate: [["★ Give a practical use.", "Counter, private data, debounce, function factories."]], Advanced: [["Can closures cause memory leaks?", "Yes, if long-lived references keep large data reachable."]] },
  oldWritten: [1],
  summary: ["Function + remembered scope.", "Keeps the variable, not a copy.", "New scope per call.", "Great for private state."]
},
{
  id: "js.context", title: "Execution context and call stack",
  simple: ["Every time code runs, JavaScript creates an execution context. Contexts are stacked: the newest function runs first and leaves first."],
  subtopics: [
    ["Contexts", ["Global context first.", "A new one for each function call.", "Each has variables, scope chain and this."], `function a() { b(); }\nfunction b() {}\na();`],
    ["Two phases", ["Creation: memory is set up (hoisting).", "Execution: code runs line by line."], `console.log(f()); function f() { return 1; }`],
    ["Call stack", ["Last in, first out.", "Too deep gives 'Maximum call stack size exceeded'.", "The stack trace in errors shows it."], `function r() { r(); } // stack overflow`],
    ["Single thread", ["One stack: one thing at a time.", "Long tasks freeze the page."], `while (Date.now() < end) {} // blocks everything`]
  ],
  why: "It explains hoisting, recursion errors and why long code freezes the UI.",
  analogy: "A pile of plates: you take the top one first.",
  syntax: `global → a() → b()   then b leaves, then a`,
  examples: [["Order of calls", `function one() { console.log("1 start"); two(); console.log("1 end"); }\nfunction two() { console.log("2"); }\none();`, "1 start, 2, 1 end."], ["Recursion", `const fact = n => n <= 1 ? 1 : n * fact(n - 1);\nconsole.log(fact(5));`, "120; each call adds a frame."]],
  mistakes: ["Recursion without a base case.", "Thinking JavaScript runs functions in parallel.", "Ignoring the stack trace.", "Heavy loops on the main thread."],
  quiz: [
    ["The call stack is?", ["Last in, first out", "First in, first out", "Random", "Sorted by name"], "Newest returns first.", ["That is a queue.", "No.", "No."]],
    ["What causes stack overflow?", ["Recursion with no base case", "A long string", "Too many variables in an array", "A slow network"], "Frames keep piling.", ["Heap, not stack.", "Heap.", "Async does not stack."]],
    ["What is created first?", ["The global execution context", "A function context", "The DOM event", "A promise"], "Before any code.", ["Only when called.", "No.", "No."]],
    ["In the creation phase a var is?", ["Set to undefined", "Given its final value", "Removed", "Made constant"], "Hoisting.", ["Assigned later.", "No.", "No."]],
    ["How many call stacks does the main thread have?", ["One", "Two", "One per function", "Unlimited"], "Single threaded.", ["No.", "Frames, not stacks.", "No."]]
  ],
  outputs: [["Printed?", `function a() { console.log("a"); b(); console.log("c"); }\nfunction b() { console.log("b"); }\na();`, "a b c"], ["Printed?", `function f(n) { if (n === 0) return; f(n - 1); console.log(n); }\nf(3);`, "1 2 3. Logs happen while the stack unwinds."]],
  exercise: { task: "Write a recursive countdown(n) that logs n down to 1.", start: `// your code`, checks: [[/countdown/, "countdown"], [/if\s*\([^)]*(<=|<|===)/, "Base case"], [/countdown\s*\(\s*n\s*-\s*1\s*\)/, "Recursive call"]], solution: `function countdown(n) {\n  if (n <= 0) return;\n  console.log(n);\n  countdown(n - 1);\n}\ncountdown(3);` },
  scenario: ["An error says 'Maximum call stack size exceeded'. How do you debug?", "Read the stack trace, find the repeating function, check its base case and any two functions calling each other."],
  qa: { Beginner: [["★ What is the call stack?", "The record of which functions are running."]], Intermediate: [["★ What is an execution context?", "The environment of a running piece of code: variables, scope chain and this."]], Advanced: [["Stack vs heap?", "Stack holds call frames and primitives in them; heap holds objects."]] },
  summary: ["One context per call.", "LIFO stack.", "Creation then execution.", "Long tasks block."]
}]});

Object.assign(WRONG_NOTES, {
  "js-5": ["Not about loops.", "Not about files.", "It does not stop functions."],
  "js-6": ["That is var.", "Not null.", "Not 0."],
  "js-8": ["filter may return fewer.", "reduce returns one value.", "find returns one item."],
  "js-9": ["That is find.", "Not null.", "Not a boolean."],
  "js-10": ["sort does change the order.", "That would be numeric sorting.", "Not descending."],
  "js-11": ["map returns a new array.", "filter returns a new array.", "slice copies."],
  "js-19": ["?. prevents the error.", "Not null.", "Not an empty string."]
});
