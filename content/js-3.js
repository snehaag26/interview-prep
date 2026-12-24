// JavaScript Level 3: objects in depth
LEVELS.push({ subject: "js", level: 3, name: "Objects in depth", topics: [
{
  id: "js.this", title: "The this keyword",
  simple: ["this is an object chosen at the moment a function is called. The same function can get a different this each time."],
  subtopics: [
    ["The rules", ["Method call obj.f(): this is obj.", "Plain call f(): undefined in strict mode and modules.", "new F(): the new object.", "call/apply/bind: what you pass."], `const u = { n: "S", hi() { return this.n; } };\nu.hi(); // "S"`],
    ["Arrows", ["No own this; they use the surrounding one.", "Good for callbacks inside methods.", "Bad as object methods."], `const t = {\n  items: [1],\n  name: "x",\n  show() { this.items.forEach(() => console.log(this.name)); }\n};`],
    ["Losing this", ["Passing obj.method as a callback loses obj.", "Fix with bind or an arrow."], `setTimeout(u.hi, 0);           // lost\nsetTimeout(() => u.hi(), 0);   // kept`]
  ],
  why: "Methods need to refer to the object they belong to without naming it.",
  analogy: "The word 'here' means a different place depending on who says it and where.",
  syntax: `obj.method()      // this = obj\nfn.call(other)    // this = other`,
  examples: [["Method vs extracted", `const c = { v: 1, get() { return this?.v; } };\nconst g = c.get;\nconsole.log(c.get(), g());`, "1 undefined"], ["Constructor", `function P(n) { this.n = n; }\nconsole.log(new P("A").n);`, "A"]],
  mistakes: ["Assuming this is where the function was written (for normal functions).", "Arrow as a method.", "Passing methods as callbacks unbound.", "Forgetting new with constructors."],
  quiz: [
    ["this inside obj.run() is?", ["obj", "window always", "run", "undefined"], "Call site decides.", ["Only sloppy plain calls.", "Not the function.", "It has a receiver."]],
    ["this in an arrow function comes from?", ["The enclosing scope", "The caller", "The arrow itself", "The DOM"], "Lexical this.", ["Ignored by arrows.", "They have none.", "Unrelated."]],
    ["In a plain strict-mode call f(), this is?", ["undefined", "window", "f", "null"], "No receiver.", ["Sloppy mode only.", "No.", "No."]],
    ["In a normal function event listener, this is?", ["The element the listener is on", "The event", "window", "The document always"], "currentTarget.", ["That is the argument.", "No.", "No."]],
    ["new F() makes this equal to?", ["The new object", "F", "window", "The prototype only"], "A fresh object linked to F.prototype.", ["No.", "No.", "It is an instance."]]
  ],
  outputs: [["Printed?", `const a = { x: 1, f() { return () => this.x; } };\nconsole.log(a.f()());`, "1. The arrow takes this from f."], ["Printed?", `const b = { x: 2, g: () => typeof this.x };\nconsole.log(b.g());`, "undefined. The arrow does not use b."]],
  exercise: { task: "Make user with name and a greet method that returns \"Hi \" + this.name, then log it.", start: `// your code`, checks: [[/greet\s*\(\s*\)\s*\{|greet\s*:\s*function/, "Normal method"], [/this\.name/, "Uses this.name"], [/console\.log/, "Logs"]], solution: `const user = {\n  name: "Sneha",\n  greet() { return "Hi " + this.name; }\n};\nconsole.log(user.greet());` },
  scenario: ["In a class, a button handler throws 'cannot read property of undefined' on this. Fix?", "The method lost this. Use an arrow class field, bind it in the constructor or wrap it in an arrow."],
  qa: { Beginner: [["★ What is this?", "A reference to the object for the current call."]], Intermediate: [["★ How is this decided?", "By call site: new, explicit binding, method, then default. Arrows are lexical."]], Advanced: [["Can you rebind an arrow function?", "No. call, apply and bind cannot change its this."]] },
  oldWritten: [7],
  summary: ["Decided at call time.", "obj.f() → obj.", "Arrows use outer this.", "bind to keep it."]
},
{
  id: "js.bind", title: "call, apply and bind",
  simple: ["These let you choose what this is when using a function."],
  subtopics: [
    ["call and apply", ["Both run the function now.", "call takes arguments one by one.", "apply takes them as an array."], `greet.call(user, "Hi", "!");\ngreet.apply(user, ["Hi", "!"]);`],
    ["bind", ["Returns a new function.", "this is fixed permanently.", "Can preset arguments."], `const f = greet.bind(user, "Hello");\nf("?");`],
    ["Uses", ["Borrowing methods.", "Keeping this in callbacks.", "Partial application."], `Array.prototype.slice.call("abc"); // ["a","b","c"]`]
  ],
  why: "Reuse one function for many objects.",
  analogy: "call: phone now. apply: phone now with a list. bind: save the contact to call later.",
  syntax: `fn.call(thisArg, a, b)\nfn.apply(thisArg, [a, b])\nconst g = fn.bind(thisArg, a)`,
  examples: [["Borrow a method", `const p1 = { n: "A", say() { return this.n; } };\nconsole.log(p1.say.call({ n: "B" }));`, "B"], ["Partial application", `const mul = (a, b) => a * b;\nconsole.log(mul.bind(null, 2)(5));`, "10"]],
  mistakes: ["Expecting bind to run the function.", "Passing an array to call.", "Trying to bind an arrow's this.", "Binding again and expecting a change."],
  quiz: [
    ["Which returns a new function?", ["bind", "call", "apply", "None"], "It does not run yet.", ["Runs now.", "Runs now.", "bind does."]],
    ["apply takes arguments as?", ["An array", "Separate values", "An object", "A string"], "A for array.", ["That is call.", "Array-like.", "No."]],
    ["const g = f.bind(a); g.call(b) uses this =?", ["a", "b", "undefined", "g"], "bind cannot be overridden.", ["Ignored.", "It is bound.", "No."]],
    ["Math.max.apply(null, [1,9,3]) gives?", ["9", "NaN", "[1,9,3]", "3"], "Array becomes arguments.", ["Works.", "Not the array.", "Max is 9."]],
    ["Main reason to bind in callbacks?", ["Keep the right this", "Speed", "Type checking", "Cloning"], "Callbacks lose the receiver.", ["No.", "No.", "No."]]
  ],
  outputs: [["Printed?", `function f(x, y) { return this.k + x + y; }\nconsole.log(f.call({ k: 1 }, 2, 3));`, "6"], ["Printed?", `const o = { n: 5 };\nfunction g() { return this.n; }\nconst h = g.bind(o);\nconsole.log(h.call({ n: 9 }));`, "5"]],
  exercise: { task: "Use call to run introduce with {name:\"Sneha\"} as this.", start: `function introduce() { console.log("I am " + this.name); }\n`, checks: [[/introduce\s*\.\s*(call|apply)\s*\(\s*\{[^}]*name/, "Uses call or apply with an object"]], solution: `function introduce() { console.log("I am " + this.name); }\nintroduce.call({ name: "Sneha" });` },
  scenario: ["You pass a logger method to another library and it breaks. What do you pass instead?", "logger.log.bind(logger)."],
  qa: { Beginner: [["★ call vs apply vs bind?", "call: now with list of args; apply: now with array; bind: new function for later."]], Intermediate: [["What is method borrowing?", "Using another object's method with call/apply."]], Advanced: [["Write a simple bind.", "const myBind = (fn, ctx, ...a) => (...b) => fn.apply(ctx, [...a, ...b]);"]] },
  summary: ["call: list.", "apply: array.", "bind: later.", "bind is permanent."]
},
{
  id: "js.prototypes", title: "Prototypes and inheritance",
  simple: ["Every object has a hidden link to another object, its prototype. If a property is not found on the object, JavaScript looks up that chain."],
  subtopics: [
    ["The chain", ["obj → prototype → ... → null.", "Object.getPrototypeOf shows it.", "Arrays get map from Array.prototype."], `const a = [];\nObject.getPrototypeOf(a) === Array.prototype; // true`],
    ["Sharing methods", ["Methods on a prototype are shared by all instances.", "Object.create sets the prototype directly."], `const animal = { speak() { return this.sound; } };\nconst cat = Object.create(animal);\ncat.sound = "meow";`],
    ["Constructor functions", ["F.prototype becomes the prototype of new F().", "hasOwnProperty / Object.hasOwn checks own keys."], `function User(n) { this.n = n; }\nUser.prototype.hi = function () { return this.n; };`]
  ],
  why: "It is how JavaScript shares behaviour; classes use it underneath.",
  analogy: "If you do not know something, you ask your parent, who may ask theirs.",
  syntax: `Object.create(proto)\nObject.getPrototypeOf(obj)`,
  examples: [["Inherited method", `const base = { hello() { return "hi"; } };\nconst child = Object.create(base);\nconsole.log(child.hello(), Object.hasOwn(child, "hello"));`, "hi false"], ["Own overrides inherited", `const p = { x: 1 };\nconst c = Object.create(p);\nc.x = 2;\nconsole.log(c.x, p.x);`, "2 1"]],
  mistakes: ["Confusing prototype (on functions) with an object's own prototype link.", "Editing Object.prototype.", "Defining methods inside the constructor for every instance.", "Assuming for...in shows only own keys."],
  quiz: [
    ["Where does lookup go after the object itself?", ["Its prototype", "The global scope", "Local storage", "The call stack"], "Prototype chain.", ["That is variables.", "No.", "No."]],
    ["The chain ends at?", ["null", "undefined", "window", "Object()"], "Object.prototype's prototype.", ["It is null.", "No.", "No."]],
    ["Methods on F.prototype are?", ["Shared by all instances", "Copied to each instance", "Private", "Static only"], "One function object.", ["No copy.", "Public.", "Static is on F."]],
    ["Object.create(null) makes?", ["An object with no prototype", "null", "An empty array", "A copy of Object"], "No inherited methods.", ["It is an object.", "Not an array.", "No."]],
    ["Which checks only own properties?", ["Object.hasOwn", "in", "typeof", "Object.create"], "Ignores the chain.", ["in includes inherited.", "Type only.", "Creates."]]
  ],
  outputs: [["Printed?", `const p = { n: 1 };\nconst c = Object.create(p);\np.n = 5;\nconsole.log(c.n);`, "5. It is looked up live."], ["Printed?", `function A() {}\nconst a = new A();\nconsole.log(Object.getPrototypeOf(a) === A.prototype);`, "true"]],
  exercise: { task: "Create animal with a speak method, make dog from it with Object.create and log dog.speak().", start: `// your code`, checks: [[/Object\.create\s*\(\s*animal\s*\)/, "Object.create(animal)"], [/speak/, "speak method"], [/console\.log\s*\(\s*dog\.speak\(\)/, "Logs dog.speak()"]], solution: `const animal = { speak() { return this.sound; } };\nconst dog = Object.create(animal);\ndog.sound = "woof";\nconsole.log(dog.speak());` },
  scenario: ["for...in prints unexpected keys. Why?", "It includes enumerable inherited properties. Use Object.keys or check Object.hasOwn."],
  qa: { Beginner: [["★ What is a prototype?", "An object another object inherits properties from."]], Intermediate: [["★ What is the prototype chain?", "The series of prototypes searched until the property is found or null."]], Advanced: [["__proto__ vs prototype?", "prototype is a property of constructor functions; __proto__ is an object's link to its prototype."]] },
  summary: ["Objects inherit from objects.", "Lookup walks the chain.", "Shared methods save memory.", "Classes use prototypes."]
},
{
  id: "js.classes", title: "Classes and OOP in JavaScript",
  simple: ["A class is a blueprint for objects with data and methods. It is a cleaner syntax over prototypes."],
  subtopics: [
    ["Basics", ["constructor sets up fields.", "Methods go on the prototype.", "new creates an instance."], `class User {\n  constructor(name) { this.name = name; }\n  greet() { return "Hi " + this.name; }\n}`],
    ["Inheritance", ["extends makes a child class.", "super calls the parent; required before this in a child constructor."], `class Admin extends User {\n  constructor(n) { super(n); this.role = "admin"; }\n}`],
    ["Extras", ["static belongs to the class.", "#field is private.", "get and set accessors."], `class Box {\n  #v = 0;\n  static make() { return new Box(); }\n  get value() { return this.#v; }\n}`]
  ],
  why: "Organises code around things with state and behaviour.",
  analogy: "A cookie cutter and the cookies.",
  syntax: `class A { constructor() {} method() {} static s() {} }`,
  examples: [["Instance and override", `class Shape { area() { return 0; } show() { return "Area " + this.area(); } }\nclass Sq extends Shape { area() { return 4; } }\nconsole.log(new Sq().show());`, "Area 4"], ["Private field", `class C { #n = 0; inc() { return ++this.#n; } }\nconst c = new C();\nconsole.log(c.inc(), c.n);`, "1 undefined"]],
  mistakes: ["Forgetting new.", "Using this before super().", "Arrow fields everywhere (each instance gets its own copy).", "Deep inheritance chains.", "Expecting classes to be hoisted like functions."],
  quiz: [
    ["What must a child constructor call before this?", ["super()", "new()", "this()", "static()"], "Parent must initialise.", ["No.", "No.", "No."]],
    ["A static method is called on?", ["The class", "An instance", "The prototype only", "window"], "User.make().", ["Not available there.", "No.", "No."]],
    ["What is #count?", ["A private field", "A comment", "An id selector", "A static field"], "Only inside the class.", ["No.", "CSS.", "Needs static."]],
    ["typeof a class is?", ["\"function\"", "\"class\"", "\"object\"", "\"prototype\""], "Classes are functions.", ["No such type.", "Instances are objects.", "No."]],
    ["Method override means?", ["A child defines a method with the same name", "Calling twice", "Deleting a method", "Private access"], "The child's runs first.", ["No.", "No.", "No."]]
  ],
  outputs: [["Printed?", `class A { who() { return "A"; } }\nclass B extends A { who() { return super.who() + "B"; } }\nconsole.log(new B().who());`, "AB"], ["Printed?", `class P {}\nconsole.log(typeof P, new P() instanceof P);`, "function true"]],
  exercise: { task: "Write class Product with name and price, and a label() method. Log a product's label.", start: `// your code`, checks: [[/class\s+Product/, "class Product"], [/constructor\s*\(/, "constructor"], [/label\s*\(\s*\)/, "label method"], [/new\s+Product/, "Creates one"]], solution: `class Product {\n  constructor(name, price) { this.name = name; this.price = price; }\n  label() { return this.name + " ₹" + this.price; }\n}\nconsole.log(new Product("Rose", 50).label());` },
  scenario: ["Two classes share most behaviour. Inheritance or composition?", "Inherit only for a true 'is a' relation; otherwise share functions or objects (composition)."],
  qa: { Beginner: [["★ What are the OOP pillars?", "Encapsulation, abstraction, inheritance, polymorphism."]], Intermediate: [["★ Are classes real classes in JS?", "They are syntax over prototype-based inheritance."]], Advanced: [["Composition vs inheritance?", "Composition combines small behaviours and avoids rigid hierarchies."]] },
  summary: ["class is prototype sugar.", "super before this.", "static on class, # private.", "Prefer composition."]
},
{
  id: "js.modules", title: "Modules",
  simple: ["A module is a file with its own scope that exports some things and imports others."],
  subtopics: [
    ["ES modules", ["export and import.", "Named exports: many per file.", "Default export: one per file.", "Rename with as."], `export const tax = 0.18;\nexport default function total(p) { }\n\nimport total, { tax } from "./price.js";`],
    ["In browser and Node", ["script type=module; strict mode by default.", "Deferred automatically.", "CommonJS uses require and module.exports."], `<script type="module" src="main.js"><\/script>\nconst fs = require("fs"); // CommonJS`],
    ["Dynamic import", ["Loads on demand and returns a promise.", "Used for code splitting."], `const { draw } = await import("./chart.js");`]
  ],
  why: "Large apps need organised files without global name clashes.",
  analogy: "Departments that share only what is on their notice board.",
  syntax: `export const x = 1;\nimport { x } from "./file.js";`,
  examples: [["Named export", `// math.js\nexport const add = (a, b) => a + b;\n// app.js\nimport { add } from "./math.js";`, "Braces must match the exported name. (Modules need files, so this does not run in the preview.)"], ["Default export", `// Card.js\nexport default function Card() {}\n// page.js\nimport AnyName from "./Card.js";`, "A default can be imported with any name."]],
  mistakes: ["Braces for a default import or none for a named one.", "Missing type=module.", "Opening modules from file:// (blocked).", "Circular imports.", "Mixing require and import carelessly."],
  quiz: [
    ["How many default exports per module?", ["One", "Unlimited", "Two", "None allowed"], "Only one.", ["Named are unlimited.", "No.", "One is allowed."]],
    ["import { a } from \"x\" imports?", ["A named export a", "The default export", "Everything", "A file called a"], "Braces mean named.", ["No braces for default.", "That is * as.", "No."]],
    ["Which is CommonJS?", ["require()", "import", "export default", "import()"], "Node's older system.", ["ESM.", "ESM.", "ESM dynamic."]],
    ["What does import() return?", ["A promise", "The module directly", "A string", "undefined"], "Await it.", ["Asynchronous.", "No.", "No."]],
    ["Are module variables global?", ["No", "Yes", "Only const", "Only in Node"], "Each module has its own scope.", ["Scoped.", "No.", "Scoped in both."]]
  ],
  outputs: [["In a module, what is this at the top level?", `// inside module.js\nconsole.log(this);`, "undefined."], ["Two files import the same module. How many times does it run?", `// counter.js\nconsole.log("loaded");`, "Once; the module is cached and shared."]],
  exercise: { task: "Write (as text) a module that exports a named const PI and a default function area, and the matching import line.", start: `// math.js\n\n// app.js\n`, checks: [[/export\s+const\s+PI/, "Named export PI"], [/export\s+default/, "Default export"], [/import\s+\w+\s*,\s*\{\s*PI\s*\}\s*from/, "Combined import"]], solution: `// math.js\nexport const PI = 3.14;\nexport default function area(r) { return PI * r * r; }\n// app.js\nimport area, { PI } from "./math.js";` },
  scenario: ["The console says 'Cannot use import statement outside a module'. Fix?", "Add type=module to the script, or set type: module in package.json for Node."],
  qa: { Beginner: [["★ Named vs default export?", "Named are imported by exact name in braces; default has any name, one per file."]], Intermediate: [["★ CommonJS vs ES modules?", "require is runtime and synchronous; import is static, analysable and standard."]], Advanced: [["What is tree shaking?", "Bundlers removing unused exports thanks to static imports."]] },
  oldWritten: [8],
  summary: ["export / import.", "One default.", "type=module.", "Dynamic import for splitting."]
},
{
  id: "js.copy", title: "Shallow and deep copy",
  simple: ["Assigning an object copies the reference, not the object. A shallow copy duplicates one level; a deep copy duplicates everything."],
  subtopics: [
    ["Reference", ["b = a means two names, one object."], `const a = { n: 1 };\nconst b = a;\nb.n = 2; // a.n is 2`],
    ["Shallow", ["Spread, Object.assign, slice.", "Nested objects are still shared."], `const c = { ...a };\nconst d = arr.slice();`],
    ["Deep", ["structuredClone is built in.", "JSON round trip loses functions, undefined and turns dates into strings."], `const e = structuredClone(a);\nconst f = JSON.parse(JSON.stringify(a));`]
  ],
  why: "Accidental sharing causes bugs where changing one thing changes another.",
  analogy: "Shallow: a photocopy of the folder's index, same documents inside. Deep: copying every document.",
  syntax: `{ ...obj }   [...arr]   structuredClone(obj)`,
  examples: [["Shallow trap", `const a = { s: { m: 1 } };\nconst b = { ...a };\nb.s.m = 9;\nconsole.log(a.s.m);`, "9"], ["Deep copy", `const a = { s: { m: 1 } };\nconst b = structuredClone(a);\nb.s.m = 9;\nconsole.log(a.s.m);`, "1"]],
  mistakes: ["Calling spread a deep copy.", "JSON copy with dates or functions.", "Mutating React state after a shallow copy of nested data.", "structuredClone on functions (it throws)."],
  quiz: [
    ["Which makes a deep copy?", ["structuredClone", "spread", "Object.assign", "="], "Copies nested data.", ["Shallow.", "Shallow.", "No copy."]],
    ["JSON copy of { f() {} } gives?", ["{}", "{ f: function }", "An error", "null"], "Functions are dropped.", ["Lost.", "No error.", "An object."]],
    ["const b = [...a]; b.push(1) changes a?", ["No", "Yes", "Only if const", "Only numbers"], "New outer array.", ["Different array.", "Irrelevant.", "Irrelevant."]],
    ["JSON copy turns a Date into?", ["A string", "A Date", "A number", "undefined"], "toJSON gives ISO text.", ["Not revived.", "Text.", "Kept as text."]],
    ["structuredClone on a function?", ["Throws", "Copies it", "Ignores it", "Returns a string"], "Functions are not cloneable.", ["No.", "It errors.", "No."]]
  ],
  outputs: [["Printed?", `const a = [[1], [2]];\nconst b = a.slice();\nb[0].push(9);\nb.push([3]);\nconsole.log(a);`, "[[1,9],[2]]. Inner arrays shared, outer not."], ["Printed?", `const x = { d: undefined, n: NaN };\nconsole.log(JSON.stringify(x));`, "{\"n\":null}"]],
  exercise: { task: "Deep copy settings, change copy.theme.color and log the original color.", start: `const settings = { theme: { color: "pink" } };\n`, checks: [[/structuredClone|JSON\.parse\s*\(\s*JSON\.stringify/, "Deep copy"], [/\.theme\.color\s*=/, "Changes the copy"], [/console\.log\s*\(\s*settings\.theme\.color/, "Logs original"]], solution: `const settings = { theme: { color: "pink" } };\nconst copy = structuredClone(settings);\ncopy.theme.color = "blue";\nconsole.log(settings.theme.color);` },
  scenario: ["Editing a form also changes the list behind it before saving. Why?", "The form edits the same object. Copy it (deep if nested) before editing."],
  qa: { Beginner: [["★ Shallow vs deep copy?", "Shallow copies the top level; deep copies all nested values."]], Intermediate: [["★ How do you deep copy?", "structuredClone, or a library; JSON only for plain data."]], Advanced: [["Why immutability in React?", "Change detection compares references; mutating keeps the same reference."]] },
  summary: ["= shares.", "Spread is shallow.", "structuredClone is deep.", "JSON loses types."]
}]});
