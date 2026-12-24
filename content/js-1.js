// JavaScript Level 1: basics
LEVELS.push({ subject: "js", level: 1, name: "Basics", topics: [
{
  id: "js.variables", title: "var, let and const",
  simple: ["A variable is a name for a value. JavaScript has three ways to declare one: var, let and const.", "Modern code uses const by default, let when the value must change, and avoids var."],
  subtopics: [
    ["The three keywords", ["const: cannot be reassigned, needs a value at once.", "let: can be reassigned.", "var: old style, function scoped."], `const name = "Sneha";\nlet score = 0;\nscore = 10;`],
    ["Scope", ["let and const live inside the nearest { } block.", "var ignores blocks and lives in the whole function."], `if (true) { var a = 1; let b = 2; }\nconsole.log(a); // 1\n// console.log(b); ReferenceError`],
    ["Redeclaring and hoisting", ["var can be declared twice; let and const cannot in one scope.", "var is hoisted as undefined; let and const are hoisted but unusable before the line."], `var x = 1; var x = 2; // allowed`],
    ["const with objects", ["const protects the name, not the contents.", "Object.freeze stops top-level changes."], `const list = [1];\nlist.push(2); // fine\n// list = []; TypeError`]
  ],
  why: "Clear declarations prevent accidental changes and bugs from leaking scope.",
  analogy: "const is a name tag glued to a box; you may still change what is inside the box.",
  syntax: `const x = 1;\nlet y = 2;\nvar z = 3;`,
  examples: [["Counter", `let count = 0;\ncount += 1;\nconsole.log(count);`, "let, because the value changes."], ["Mutating a const object", `const user = { name: "S" };\nuser.name = "Sneha";\nconsole.log(user.name);`, "Allowed: the same object is changed."]],
  mistakes: ["Thinking const makes objects immutable.", "Using var inside loops with callbacks.", "Declaring without any keyword (creates a global).", "Using a let variable before its line."],
  oldQuiz: [0],
  quiz: [
    ["Which scope does var have?", ["Function scope", "Block scope", "File scope only", "No scope"], "Blocks do not contain it.", ["That is let and const.", "Not only files.", "It has a scope."]],
    ["const a = []; a.push(1) gives?", ["It works", "TypeError", "SyntaxError", "Nothing happens"], "The array is changed, not reassigned.", ["Only reassignment throws.", "Syntax is valid.", "The item is added."]],
    ["const x; (no value) gives?", ["SyntaxError", "undefined", "null", "0"], "const needs an initialiser.", ["That is let x.", "No automatic null.", "No automatic number."]],
    ["let a = 1; let a = 2; in one block?", ["SyntaxError", "a is 2", "a is 1", "undefined"], "No redeclaration.", ["That is var.", "It never runs.", "It never runs."]],
    ["Which should be your default?", ["const", "var", "let", "no keyword"], "Change to let only if reassigned.", ["Old behaviour.", "Only when needed.", "Creates globals."]]
  ],
  outputs: [["What is printed?", `console.log(a);\nvar a = 5;`, "undefined. The declaration is hoisted, the value is not."], ["What is printed?", `let n = 1;\n{ let n = 2; }\nconsole.log(n);`, "1. The inner n is a different variable."]],
  exercise: { task: "Declare a constant goal = 100 and a variable points = 0, add 25 to points and log goal - points.", start: `// your code`, checks: [[/const\s+goal\s*=\s*100/, "const goal"], [/let\s+points\s*=\s*0/, "let points"], [/console\.log\s*\(\s*goal\s*-\s*points\s*\)/, "Logs the difference"]], solution: `const goal = 100;\nlet points = 0;\npoints += 25;\nconsole.log(goal - points);` },
  scenario: ["A value changes unexpectedly in a large old file. It is declared with var. What do you suspect?", "Another declaration or assignment in the same function scope. Change to const/let so the engine reports the conflict."],
  qa: { Beginner: [["★ var vs let vs const?", "var is function scoped and hoisted as undefined; let and const are block scoped; const cannot be reassigned."]], Intermediate: [["★ Is a const object immutable?", "No. Only the binding is fixed."]], Advanced: [["What is shallow freezing?", "Object.freeze locks own properties only; nested objects stay changeable."]] },
  oldWritten: [0],
  summary: ["const by default.", "let when reassigning.", "var is function scoped.", "const is not deep immutability."]
},
{
  id: "js.types", title: "Data types and coercion",
  simple: ["Every value has a type. Coercion means JavaScript converting one type to another, sometimes without you asking."],
  subtopics: [
    ["Types", ["Primitives: string, number, bigint, boolean, undefined, null, symbol.", "Everything else is an object (arrays and functions too).", "Primitives are copied by value, objects by reference."], `typeof "a";  // "string"\ntypeof null; // "object" (old bug)\ntypeof [];   // "object"\nArray.isArray([]); // true`],
    ["Truthy and falsy", ["Falsy: false, 0, -0, 0n, \"\", null, undefined, NaN.", "Everything else is truthy, including [] and {}."], `if ([]) console.log("runs");`],
    ["Coercion", ["+ with a string joins.", "- * / convert to numbers.", "Number(), String(), Boolean() convert clearly."], `"5" + 1; // "51"\n"5" - 1; // 4\nNumber("12px"); // NaN\nparseInt("12px", 10); // 12`],
    ["== and ===", ["=== compares type and value.", "== converts first; null == undefined is true.", "NaN is not equal to itself; use Number.isNaN."], `1 == "1";  // true\n1 === "1"; // false`]
  ],
  why: "Many bugs come from unexpected conversion, for example adding form inputs that are strings.",
  analogy: "A helpful but over-eager translator who changes your words before comparing them.",
  syntax: `typeof value\nNumber(x)  String(x)  Boolean(x)\na === b`,
  examples: [["Adding input values", `const a = "10", b = "5";\nconsole.log(a + b, Number(a) + Number(b));`, "105 as text, 15 as numbers."], ["Checking for a number", `console.log(Number.isNaN(Number("abc")));`, "true: the conversion failed."]],
  mistakes: ["Using == without meaning to.", "Testing x === NaN.", "Treating 0 or \"\" as missing.", "Using typeof to detect arrays.", "Forgetting input.value is a string."],
  oldQuiz: [1, 2, 4],
  quiz: [
    ["typeof undefined is?", ["\"undefined\"", "\"object\"", "\"null\"", "\"boolean\""], "Its own type.", ["That is null.", "typeof never returns this.", "No."]],
    ["null == undefined is?", ["true", "false", "An error", "undefined"], "A special rule of ==.", ["With === it is false.", "Valid code.", "Comparisons give booleans."]],
    ["Which is falsy?", ["NaN", "\"0\"", "{}", "\"false\""], "NaN is in the falsy list.", ["Non-empty string.", "Objects are truthy.", "Non-empty string."]],
    ["\"6\" * \"2\" is?", ["12", "\"62\"", "NaN", "\"12\""], "* converts to numbers.", ["Only + joins.", "Both convert.", "The result is a number."]],
    ["How do you test for an array?", ["Array.isArray(x)", "typeof x === \"array\"", "x.type", "x === []"], "typeof says object.", ["Never true.", "No such property.", "Compares references."]]
  ],
  outputs: [["Printed?", `console.log(1 + 2 + "3");\nconsole.log("1" + 2 + 3);`, "33 and then 123. Evaluation goes left to right."], ["Printed?", `console.log(NaN === NaN, 0.1 + 0.2 === 0.3);`, "false false. Floating point gives 0.30000000000000004."]],
  exercise: { task: "Given const x = \"7\", log x plus 3 as the number 10.", start: `const x = "7";\n`, checks: [[/(Number\s*\(\s*x\s*\)|parseInt\s*\(\s*x|\+\s*x\b)/, "Converts x to a number"], [/console\.log/, "Logs it"]], solution: `const x = "7";\nconsole.log(Number(x) + 3);` },
  scenario: ["A cart total shows 0200150. What happened?", "Prices are strings, so + joined them. Convert with Number before adding."],
  qa: { Beginner: [["★ What are the data types?", "string, number, bigint, boolean, undefined, null, symbol and object."], ["★ == vs ===?", "== converts types first; === does not."]], Intermediate: [["★ null vs undefined?", "undefined: no value assigned yet. null: intentionally empty."]], Advanced: [["Why is 0.1 + 0.2 not 0.3?", "Numbers are binary floating point; compare with a tolerance or use integers for money."]] },
  oldWritten: [6],
  summary: ["7 primitives plus object.", "Know the falsy values.", "+ joins strings.", "Prefer ===."]
},
{
  id: "js.operators", title: "Operators and conditions",
  simple: ["Operators calculate and compare. Conditions choose which code runs."],
  subtopics: [
    ["Arithmetic and assignment", ["+ - * / % **", "+= -= ++ --", "% gives the remainder."], `7 % 3;  // 1\n2 ** 3; // 8`],
    ["Logical", ["&& returns the first falsy value or the last.", "|| returns the first truthy value or the last.", "! negates.", "?? falls back only for null or undefined."], `"" || "guest"; // "guest"\n0 ?? 5;        // 0\nuser && user.name;`],
    ["Conditions", ["if / else if / else.", "Ternary: cond ? a : b.", "switch compares with === and needs break.", "Early return avoids deep nesting."], `const grade = marks >= 40 ? "pass" : "fail";`]
  ],
  why: "Every program makes decisions.",
  analogy: "Traffic rules: if the light is green, go; else wait.",
  syntax: `if (a > b) { } else { }\nswitch (x) { case 1: break; default: }`,
  examples: [["Even or odd", `const n = 7;\nconsole.log(n % 2 === 0 ? "even" : "odd");`, "Uses remainder and ternary."], ["Default value", `const qty = 0;\nconsole.log(qty || 1, qty ?? 1);`, "1 and 0: ?? keeps a real zero."]],
  mistakes: ["= instead of === in a condition.", "Missing break in switch.", "Using || when 0 or \"\" are valid.", "Long nested ternaries.", "Forgetting operator precedence."],
  oldQuiz: [3],
  quiz: [
    ["\"a\" && \"b\" returns?", ["\"b\"", "\"a\"", "true", "false"], "Both truthy, so the last value.", ["Only if 'a' were falsy.", "Values, not booleans.", "Both are truthy."]],
    ["null || 0 || \"x\" returns?", ["\"x\"", "0", "null", "true"], "First truthy value.", ["0 is falsy.", "null is falsy.", "A value is returned."]],
    ["What happens without break in switch?", ["Execution falls into the next case", "An error", "The switch stops", "The case repeats"], "Fall-through.", ["It is legal.", "That needs break.", "No loop."]],
    ["-7 % 3 is?", ["-1", "2", "1", "-2"], "The sign follows the left side.", ["That is mathematical modulo.", "Sign is negative.", "Remainder is 1."]],
    ["Which compares with === internally?", ["switch", "==", "if with strings only", "Ternary"], "case matching is strict.", ["Loose.", "if just tests truthiness.", "Tests truthiness."]]
  ],
  outputs: [["Printed?", `const x = 5;\nswitch (x) { case 5: console.log("A"); case 6: console.log("B"); break; default: console.log("C"); }`, "A then B (fall-through)."], ["Printed?", `console.log(0 || "hi", 0 && "hi");`, "hi 0"]],
  exercise: { task: "Write code for marks = 72: log \"A\" if 75 or more, \"B\" if 60 or more, else \"C\".", start: `const marks = 72;\n`, checks: [[/marks\s*>=\s*75/, "Checks 75"], [/marks\s*>=\s*60/, "Checks 60"], [/console\.log/, "Logs the grade"]], solution: `const marks = 72;\nif (marks >= 75) console.log("A");\nelse if (marks >= 60) console.log("B");\nelse console.log("C");` },
  scenario: ["A settings screen shows the default volume 50 even when the user set 0. Why?", "The code used volume || 50. Use volume ?? 50."],
  qa: { Beginner: [["★ What is the ternary operator?", "condition ? valueIfTrue : valueIfFalse."]], Intermediate: [["★ || vs ??", "|| falls back on any falsy value; ?? only on null or undefined."]], Advanced: [["What is short-circuiting?", "The right side is evaluated only when needed."]] },
  summary: ["&& and || return values.", "?? for missing values.", "switch needs break.", "Return early."]
},
{
  id: "js.loops", title: "Loops",
  simple: ["A loop repeats code. Choose by what you are looping over: a count, a list or an object's keys."],
  subtopics: [
    ["Loop types", ["for: counter based.", "while: until a condition fails.", "do...while: runs at least once."], `for (let i = 0; i < 3; i++) {}\nwhile (x > 0) x--;\ndo { } while (false);`],
    ["Over data", ["for...of: values of arrays and strings.", "for...in: keys of objects (not ideal for arrays).", "forEach: a callback per item; cannot break."], `for (const ch of "hi") console.log(ch);\nfor (const key in user) console.log(key);`],
    ["Control", ["break leaves the loop.", "continue skips to the next turn.", "Nested loops multiply the work (O(n²))."], `if (x === 0) continue;`]
  ],
  why: "Without loops you would copy code for every item.",
  analogy: "Checking each roll number on an attendance sheet.",
  syntax: `for (let i = 0; i < n; i++) { }\nfor (const item of list) { }`,
  examples: [["Sum", `let total = 0;\nfor (const n of [2, 4, 6]) total += n;\nconsole.log(total);`, "12."], ["Keys of an object", `const s = { html: 9, css: 8 };\nfor (const k in s) console.log(k, s[k]);`, "Prints each key and value."]],
  mistakes: ["Off-by-one: <= length.", "for...in on arrays.", "Infinite loop because the condition never changes.", "Expecting break to work in forEach.", "var in a loop with setTimeout."],
  quiz: [
    ["Which gives array values directly?", ["for...of", "for...in", "while", "switch"], "of gives values.", ["in gives keys.", "Needs an index.", "Not a loop."]],
    ["do...while runs at least?", ["Once", "Zero times", "Twice", "Depends on the array"], "Condition is checked after.", ["That is while.", "No.", "No arrays needed."]],
    ["How do you stop forEach early?", ["You cannot; use for...of or some", "break", "continue", "return false"], "The callback just returns.", ["Syntax error.", "Syntax error.", "It only ends that call."]],
    ["for (let i=0;i<=3;i++) runs how many times?", ["4", "3", "2", "5"], "0,1,2,3.", ["That is i<3.", "Too few.", "Too many."]],
    ["What does continue do?", ["Skips to the next iteration", "Ends the loop", "Ends the function", "Restarts from zero"], "Rest of this turn is skipped.", ["That is break.", "That is return.", "No restart."]]
  ],
  outputs: [["Printed?", `for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0);`, "3 3 3. One shared var."], ["Printed?", `for (let i = 0; i < 3; i++) { if (i === 1) continue; console.log(i); }`, "0 then 2."]],
  exercise: { task: "Log the even numbers from 2 to 10 using a loop.", start: `// your code`, checks: [[/for\s*\(|while\s*\(/, "Uses a loop"], [/console\.log/, "Logs"], [/(\+=\s*2|%\s*2)/, "Picks even numbers"]], solution: `for (let i = 2; i <= 10; i += 2) console.log(i);` },
  scenario: ["The browser freezes after your change. You added a while loop. What do you check?", "That something inside changes the condition; add a stop condition."],
  qa: { Beginner: [["★ for vs while?", "for when you know the count; while when you only know the stop condition."]], Intermediate: [["★ for...in vs for...of?", "in iterates keys; of iterates values of iterables."]], Advanced: [["Does await work inside forEach?", "forEach does not wait. Use for...of for sequence or Promise.all with map for parallel."]] },
  summary: ["for: counting.", "of: values, in: keys.", "forEach cannot break.", "Watch off-by-one."]
},
{
  id: "js.functions", title: "Functions and arrow functions",
  simple: ["A function is a reusable block that takes inputs (parameters) and can return a value."],
  subtopics: [
    ["Ways to write", ["Declaration: hoisted.", "Expression: stored in a variable.", "Arrow: short form."], `function add(a, b) { return a + b; }\nconst add2 = function (a, b) { return a + b; };\nconst add3 = (a, b) => a + b;`],
    ["Parameters", ["Default values.", "Rest collects extra arguments.", "Missing arguments are undefined."], `const hi = (name = "friend") => "Hi " + name;\nconst sum = (...n) => n.reduce((a, b) => a + b, 0);`],
    ["Arrow differences", ["No own this or arguments.", "Cannot be used with new.", "Returning an object needs ( )."], `const make = id => ({ id });`],
    ["Good habits", ["One job per function.", "Pure functions: same input, same output.", "IIFE runs immediately."], `(() => console.log("run once"))();`]
  ],
  why: "Functions remove repetition and make code testable.",
  analogy: "A juicer: put fruit in, get juice out.",
  syntax: `const name = (a, b = 0) => { return a + b; };`,
  examples: [["Price with tax", `const withTax = (price, rate = 0.18) => price * (1 + rate);\nconsole.log(withTax(100));`, "118."], ["Declaration hoisting", `console.log(square(4));\nfunction square(n) { return n * n; }`, "Works before the definition."]],
  mistakes: ["Forgetting return inside { }.", "Arrow as an object method that needs this.", "Calling instead of passing: onClick={save()}.", "Too many parameters.", "Changing arguments that the caller still uses."],
  oldQuiz: [7],
  quiz: [
    ["const f = () => {}; f() returns?", ["undefined", "{}", "null", "0"], "Braces are a body, not an object.", ["Needs ({}).", "No.", "No."]],
    ["Which is fully hoisted?", ["Function declaration", "Arrow in const", "Function expression in let", "Class"], "Usable before its line.", ["In the dead zone.", "In the dead zone.", "Also in the dead zone."]],
    ["What does ...args give?", ["An array of the remaining arguments", "An object", "The first argument", "A string"], "Rest parameter.", ["It is an array.", "It collects all.", "Not text."]],
    ["When is a default parameter used?", ["When the argument is undefined", "When it is null", "When it is 0", "Always"], "Only undefined triggers it.", ["null is kept.", "0 is kept.", "Only if missing."]],
    ["What is a pure function?", ["Same output for same input and no side effects", "A function without parameters", "An arrow function", "A hoisted function"], "Easy to test.", ["Parameters are fine.", "Style does not matter.", "Unrelated."]]
  ],
  outputs: [["Printed?", `function f(a, b) { console.log(a, b); }\nf(1);`, "1 undefined"], ["Printed?", `const g = (x = 5) => x;\nconsole.log(g(null), g(undefined));`, "null 5"]],
  exercise: { task: "Write an arrow function isAdult(age) that returns true for 18 or more, and log isAdult(20).", start: `// your code`, checks: [[/const\s+isAdult\s*=\s*\(?\s*age\s*\)?\s*=>/, "Arrow function isAdult"], [/>=\s*18/, "18 or more"], [/console\.log\s*\(\s*isAdult\(\s*20\s*\)/, "Logs isAdult(20)"]], solution: `const isAdult = age => age >= 18;\nconsole.log(isAdult(20));` },
  scenario: ["The same validation code appears in three places. What do you do?", "Move it into one function with clear inputs and a return value, and call it everywhere."],
  qa: { Beginner: [["★ What is a function?", "A reusable block with inputs and an output."]], Intermediate: [["★ Arrow vs normal function?", "Arrows have no own this/arguments and cannot be constructors."]], Advanced: [["What are first-class functions?", "Functions are values: stored, passed and returned."]] },
  summary: ["Return explicitly in braces.", "Declarations are hoisted.", "Defaults for undefined.", "Arrows borrow this."]
},
{
  id: "js.callbacks", title: "Callbacks and higher-order functions",
  simple: ["A callback is a function passed to another function to be called later. A higher-order function takes or returns a function."],
  subtopics: [
    ["Passing functions", ["Pass the name, do not call it.", "The receiver decides when to call."], `setTimeout(greet, 1000);      // right\n// setTimeout(greet(), 1000); // wrong`],
    ["Higher-order functions", ["map, filter, forEach, sort take callbacks.", "A function may return a new function."], `const times = n => x => x * n;\nconst double = times(2);`],
    ["Sync and async callbacks", ["map calls the callback immediately.", "setTimeout and event listeners call it later."], `[1].forEach(n => console.log(n)); // now\nsetTimeout(() => console.log("later"), 0);`]
  ],
  why: "It lets one function handle the 'how' while you supply the 'what'.",
  analogy: "Leaving your number: 'call me when the food is ready'.",
  syntax: `function run(callback) { callback("done"); }\nrun(result => console.log(result));`,
  examples: [["Own higher-order function", `function repeat(n, fn) { for (let i = 0; i < n; i++) fn(i); }\nrepeat(3, i => console.log("round", i));`, "Prints three rounds."], ["Function factory", `const greet = word => name => word + " " + name;\nconsole.log(greet("Hi")("Sneha"));`, "Hi Sneha"]],
  mistakes: ["Calling the callback while passing it.", "Forgetting async callbacks run later.", "Passing parseInt directly to map (it receives the index).", "Deeply nested callbacks.", "Not handling errors in callbacks."],
  quiz: [
    ["Which is a higher-order function?", ["map", "Math.abs", "String", "parseFloat"], "It takes a function.", ["Takes a number.", "Takes a value.", "Takes text."]],
    ["[\"1\",\"2\",\"3\"].map(parseInt) gives?", ["[1, NaN, NaN]", "[1, 2, 3]", "[NaN, NaN, NaN]", "[1, 1, 1]"], "The index becomes the radix.", ["Needs map(Number).", "Radix 0 works for '1'.", "No."]],
    ["When does setTimeout's callback run?", ["Later, after current code finishes", "Immediately", "Before the next line", "Never with 0"], "It is queued.", ["It is async.", "Current code first.", "It runs soon."]],
    ["What does const d = times(2) hold if times returns a function?", ["A function", "2", "undefined", "An array"], "It is called later with x.", ["2 is remembered inside.", "A value was returned.", "No."]],
    ["In button.addEventListener(\"click\", save), save is?", ["A callback", "A return value", "A string", "A promise"], "Called on click.", ["It is not called yet.", "A function reference.", "No."]]
  ],
  outputs: [["Printed order?", `console.log("A");\nsetTimeout(() => console.log("B"), 0);\n[1].forEach(() => console.log("C"));\nconsole.log("D");`, "A C D B"], ["Printed?", `const add = a => b => a + b;\nconsole.log(add(2)(3));`, "5"]],
  exercise: { task: "Write applyTwice(fn, x) that returns fn(fn(x)), then log applyTwice(n => n * 3, 2).", start: `// your code`, checks: [[/applyTwice/, "applyTwice"], [/fn\s*\(\s*fn\s*\(\s*x\s*\)\s*\)/, "Calls fn twice"], [/console\.log/, "Logs"]], solution: `const applyTwice = (fn, x) => fn(fn(x));\nconsole.log(applyTwice(n => n * 3, 2));` },
  scenario: ["A click handler runs when the page loads, not on click. Why?", "It was called while being registered: addEventListener('click', save()). Pass save."],
  qa: { Beginner: [["★ What is a callback?", "A function passed into another to be called by it."]], Intermediate: [["★ What is a higher-order function?", "One that accepts or returns functions."]], Advanced: [["What is currying?", "Turning f(a, b) into f(a)(b), so arguments can be fixed early."]] },
  summary: ["Pass, do not call.", "map/filter are higher-order.", "Some callbacks run later.", "Functions can return functions."]
}]});

Object.assign(WRONG_NOTES, {
  "js-0": ["let can be reassigned.", "var can be reassigned.", "const cannot."],
  "js-1": ["There is no 'null' result.", "null is not undefined here.", "It is not boolean."],
  "js-2": ["0 is falsy.", "Empty string is falsy.", "NaN is falsy."],
  "js-3": ["?? keeps 0.", "Neither side is null.", "No boolean is produced."],
  "js-4": ["+ joins here, not adds.", "1 is appended to 5, not the reverse.", "No error is thrown."],
  "js-7": ["Arrows take parameters.", "Arrows return values.", "Arrows have their own scope."]
});
