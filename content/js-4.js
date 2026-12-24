// JavaScript Level 4: browser and async
LEVELS.push({ subject: "js", level: 4, name: "Browser and async", topics: [
{
  id: "js.dom", title: "DOM manipulation",
  simple: ["JavaScript changes a page through the DOM: find elements, read them, change them, add or remove them."],
  subtopics: [
    ["Select", ["getElementById, querySelector, querySelectorAll.", "closest, parentElement, children."], `document.querySelector("#list li.active");`],
    ["Read and change", ["textContent, value.", "classList.add/remove/toggle.", "style, setAttribute, dataset."], `el.textContent = "Done";\nel.classList.toggle("open");`],
    ["Create and remove", ["createElement, append, prepend, remove.", "A DocumentFragment batches inserts."], `const li = document.createElement("li");\nli.textContent = task;\nul.append(li);`],
    ["Safety", ["textContent for user text.", "innerHTML runs markup and can allow XSS."], `box.textContent = userInput;`]
  ],
  why: "This is how pages react without reloading.",
  analogy: "Rearranging furniture in a room that is already built.",
  syntax: `const el = document.querySelector(sel);\nel.textContent = "x";`,
  examples: [["Add a task", `<ul id="l"></ul>\n<script>\nconst li = document.createElement("li");\nli.textContent = "Revise DOM";\nl.append(li);\n<\/script>`, "A new list item is created."], ["Toggle a class", `<p id="p">Theme</p>\n<script>p.classList.toggle("dark");<\/script>`, "toggle adds the class if missing."]],
  mistakes: ["innerHTML with user data.", "Selecting before the element exists.", "Reading layout and writing styles repeatedly in loops.", "Using value on a non-input.", "Forgetting querySelectorAll returns a list."],
  oldQuiz: [12],
  quiz: [
    ["Which adds a class only if missing and removes it if present?", ["classList.toggle", "classList.add", "className =", "setClass"], "Switches state.", ["Only adds.", "Replaces all.", "Not a method."]],
    ["Which reads what the user typed in an input?", ["input.value", "input.textContent", "input.innerHTML", "input.text"], "value holds form data.", ["Empty for inputs.", "Empty.", "Not the property."]],
    ["How do you remove an element?", ["el.remove()", "el.delete()", "delete el", "el.hide()"], "Removes from the DOM.", ["No such method.", "Does not work.", "No such method."]],
    ["querySelector(\".x\") with several matches returns?", ["The first", "All", "The last", "null"], "Use querySelectorAll for all.", ["That is All.", "No.", "Only if none."]],
    ["Why use a DocumentFragment?", ["To add many nodes with fewer reflows", "To encrypt", "To store cookies", "To delay scripts"], "One insertion.", ["No.", "No.", "No."]]
  ],
  outputs: [["What is shown?", `<p id="a">old</p>\n<script>a.textContent = "<b>new</b>";<\/script>`, "Scripts are off in this preview; in a browser it shows the literal text <b>new</b>."], ["How many li exist after this runs?", `<ul><li>1</li></ul>\n<script>const u = document.querySelector("ul");\nu.append(u.firstElementChild);<\/script>`, "One. Appending an existing node moves it."]],
  exercise: { task: "Write code that creates an li with text \"SQL\" and appends it to the element with id list.", start: `// your code`, checks: [[/createElement\s*\(\s*["']li["']/, "Creates li"], [/textContent\s*=\s*["']SQL["']/, "Sets text"], [/(append|appendChild)\s*\(/, "Appends"]], solution: `const li = document.createElement("li");\nli.textContent = "SQL";\ndocument.getElementById("list")?.append(li);` },
  scenario: ["Rendering 5000 rows freezes the page. What do you do?", "Batch inserts with a fragment, paginate or virtualise, and avoid layout reads inside the loop."],
  qa: { Beginner: [["★ How do you select elements?", "getElementById, querySelector and querySelectorAll."]], Intermediate: [["★ innerHTML vs textContent?", "innerHTML parses HTML; textContent is plain and safe."]], Advanced: [["What triggers reflow?", "Changing size, position or content, and reading layout values after writes."]] },
  summary: ["Select, change, append.", "textContent for safety.", "classList for styling.", "Batch heavy updates."]
},
{
  id: "js.events", title: "Events, bubbling and delegation",
  simple: ["An event is a signal such as click or input. You attach a listener. Events travel down the tree (capture), reach the target, then bubble up."],
  subtopics: [
    ["Listening", ["addEventListener(type, handler).", "removeEventListener needs the same function.", "Options: once, passive, capture."], `btn.addEventListener("click", handle, { once: true });`],
    ["The event object", ["target: where it happened.", "currentTarget: where the listener is.", "preventDefault stops the default action.", "stopPropagation stops travelling."], `form.addEventListener("submit", e => e.preventDefault());`],
    ["Phases", ["Capture: window → target.", "Bubble: target → window (default)."], `parent.addEventListener("click", f, true); // capture`],
    ["Delegation", ["One listener on the parent.", "Use closest to find the item.", "Works for items added later."], `ul.addEventListener("click", e => {\n  const li = e.target.closest("li");\n  if (li) li.remove();\n});`]
  ],
  why: "Interactivity is events; delegation keeps it efficient.",
  analogy: "A shout from a child's room is heard by the floor, then the whole house.",
  syntax: `element.addEventListener("click", event => { });`,
  examples: [["Bubbling order", `<div id="o"><button id="b">Go</button></div>\n<script>\no.onclick = () => console.log("outer");\nb.onclick = () => console.log("button");\n<\/script>`, "A click logs button then outer."], ["Delegated list", `<ul id="u"><li>A</li><li>B</li></ul>\n<script>\nu.addEventListener("click", e => e.target.closest("li")?.classList.toggle("done"));\n<\/script>`, "One listener serves all items."]],
  mistakes: ["Calling the handler while adding it.", "Confusing target and currentTarget.", "Removing with a different arrow function.", "stopPropagation everywhere.", "Forgetting preventDefault on forms."],
  oldQuiz: [13, 14],
  quiz: [
    ["e.target is?", ["The element where the event started", "The element with the listener", "The window", "The event type"], "The origin.", ["That is currentTarget.", "No.", "That is e.type."]],
    ["Why delegation?", ["One listener also covers future children", "It is the only way", "It disables bubbling", "It is async"], "Less memory, dynamic items.", ["Not the only way.", "It relies on bubbling.", "No."]],
    ["Third argument true means?", ["Listen in the capture phase", "Run once", "Passive", "Stop propagation"], "Capture.", ["once option.", "passive option.", "A method."]],
    ["Which event fires on each keystroke in a field?", ["input", "change", "submit", "load"], "Immediate updates.", ["After leaving the field.", "On form send.", "Resource loaded."]],
    ["removeEventListener needs?", ["The same function reference", "Only the type", "A new identical arrow", "The element id"], "References must match.", ["Not enough.", "Different reference.", "No."]]
  ],
  outputs: [["Order of logs on clicking the inner element?", `// parent capture: log("P-capture")\n// child: log("C")\n// parent bubble: log("P-bubble")`, "P-capture, C, P-bubble."], ["Printed?", `const t = new EventTarget();\nt.addEventListener("x", () => console.log("got"), { once: true });\nt.dispatchEvent(new Event("x"));\nt.dispatchEvent(new Event("x"));`, "got (once only)."]],
  exercise: { task: "Using delegation, remove an li when it is clicked inside #list.", start: `// your code`, checks: [[/addEventListener\s*\(\s*["']click["']/, "Click listener"], [/(closest|target)/, "Finds the clicked item"], [/remove\s*\(\s*\)/, "Removes it"]], solution: `document.getElementById("list")?.addEventListener("click", e => {\n  e.target.closest("li")?.remove();\n});` },
  scenario: ["New rows added by JavaScript do not respond to clicks. Why?", "Listeners were attached to the old rows only. Delegate on the table."],
  qa: { Beginner: [["★ What is event bubbling?", "The event moves from the target up through ancestors."]], Intermediate: [["★ What is event delegation?", "Handling children's events with one listener on a parent."], ["preventDefault vs stopPropagation?", "One cancels the browser action; the other stops the event travelling."]], Advanced: [["What is a passive listener?", "It promises not to call preventDefault, so scrolling stays smooth."]] },
  oldWritten: [5],
  summary: ["capture → target → bubble.", "target vs currentTarget.", "Delegate on parents.", "preventDefault for forms."]
},
{
  id: "js.eventloop", title: "Event loop, microtasks and macrotasks",
  simple: ["JavaScript runs one thing at a time. Slow things (timers, network) happen outside; their callbacks wait in queues. The event loop moves them to the stack when it is empty."],
  subtopics: [
    ["Pieces", ["Call stack.", "Web APIs (browser) or libuv (Node).", "Microtask queue: promises, queueMicrotask.", "Macrotask queue: setTimeout, events, I/O."], `setTimeout(fn, 0);          // macrotask\nPromise.resolve().then(fn); // microtask`],
    ["The order", ["1. Run all synchronous code.", "2. Run ALL microtasks.", "3. Render if needed.", "4. Take ONE macrotask, then repeat from 2."], `sync → microtasks → macrotask → microtasks → ...`],
    ["Consequences", ["setTimeout 0 is not immediate.", "Endless microtasks block rendering.", "await continuation is a microtask."], `async function f() { console.log(1); await null; console.log(3); }\nf(); console.log(2);`]
  ],
  why: "It explains output order and why the UI freezes.",
  analogy: "One cashier: serves the current customer, then all urgent notes, then the next in line.",
  syntax: `stack empty → drain microtasks → next macrotask`,
  examples: [["Classic order", `console.log("1");\nsetTimeout(() => console.log("4"), 0);\nPromise.resolve().then(() => console.log("3"));\nconsole.log("2");`, "1 2 3 4"], ["await splits a function", `async function f() { console.log("a"); await 0; console.log("c"); }\nf();\nconsole.log("b");`, "a b c"]],
  mistakes: ["Saying setTimeout 0 runs immediately.", "Thinking promises run before synchronous code.", "Believing the executor of new Promise is async.", "Blocking the stack with heavy loops."],
  oldQuiz: [16],
  quiz: [
    ["Which queue do promise callbacks use?", ["Microtask", "Macrotask", "Render", "Call stack directly"], "Higher priority.", ["Timers use that.", "No.", "They wait."]],
    ["The new Promise(executor) function runs?", ["Immediately, synchronously", "Later", "As a macrotask", "On await"], "Only then callbacks are async.", ["It runs now.", "No.", "No."]],
    ["How many macrotasks run before microtasks are drained again?", ["One", "All", "Two", "None"], "Microtasks after each.", ["One at a time.", "No.", "One."]],
    ["A 3 second while loop will?", ["Block clicks and painting", "Run in the background", "Be paused by timers", "Become async"], "Single thread.", ["No.", "Timers wait.", "No."]],
    ["setTimeout(f, 100) guarantees?", ["At least about 100ms delay", "Exactly 100ms", "At most 100ms", "Immediate run"], "Waits for a free stack.", ["May be later.", "Can be later.", "No."]]
  ],
  outputs: [["Printed?", `setTimeout(() => console.log("T"));\nPromise.resolve().then(() => console.log("P1")).then(() => console.log("P2"));\nconsole.log("S");`, "S P1 P2 T"], ["Printed?", `new Promise(r => { console.log("A"); r(); }).then(() => console.log("C"));\nconsole.log("B");`, "A B C"]],
  exercise: { task: "Write code that logs sync, micro, macro in that order, scheduling the macro one first.", start: `// your code`, checks: [[/setTimeout[\s\S]*macro[\s\S]*then[\s\S]*micro|setTimeout[\s\S]*macro[\s\S]*queueMicrotask[\s\S]*micro/, "Timer written first, then a microtask"], [/console\.log\s*\(\s*["']sync["']/, "Logs sync"]], solution: `setTimeout(() => console.log("macro"), 0);\nPromise.resolve().then(() => console.log("micro"));\nconsole.log("sync");` },
  scenario: ["A spinner does not appear before a heavy calculation. Why?", "The stack is busy, so the browser cannot paint. Defer the work, split it or use a Web Worker."],
  qa: { Beginner: [["★ Is JavaScript single threaded?", "The main execution is; the environment handles async work."]], Intermediate: [["★ Explain the event loop.", "It runs queued callbacks when the stack is empty: microtasks first, then one macrotask."]], Advanced: [["What is Node's difference?", "libuv phases (timers, poll, check) and process.nextTick running before promises."]] },
  oldWritten: [2],
  summary: ["Sync first.", "All microtasks.", "One macrotask.", "Long tasks block."]
},
{
  id: "js.promises", title: "Promises and callback hell",
  simple: ["A promise is an object for a result that arrives later: pending, then fulfilled or rejected, once."],
  subtopics: [
    ["Callback hell", ["Nested callbacks for steps in order.", "Hard to read and to handle errors."], `login(u, user => {\n  getOrders(user, orders => {\n    getDetail(orders[0], d => {});\n  });\n});`],
    ["Chaining", ["then returns a new promise.", "Return inside then to pass on.", "catch handles earlier errors.", "finally always runs."], `fetchUser()\n  .then(u => getOrders(u))\n  .then(show)\n  .catch(console.error)\n  .finally(hideSpinner);`],
    ["Combinators", ["all: all succeed or first failure.", "allSettled: every result.", "race: first to settle.", "any: first success."], `const [a, b] = await Promise.all([getA(), getB()]);`],
    ["Creating", ["new Promise((resolve, reject) => ...)."], `const wait = ms => new Promise(r => setTimeout(r, ms));`]
  ],
  why: "They make async steps readable and errors catchable.",
  analogy: "A food court token: pending now, later your food or an apology.",
  syntax: `promise.then(onOk).catch(onError).finally(cleanup)`,
  examples: [["Chain passes values", `Promise.resolve(2)\n  .then(n => n * 5)\n  .then(n => console.log(n));`, "10"], ["Catching", `Promise.reject(new Error("no"))\n  .catch(e => { console.log(e.message); return "ok"; })\n  .then(v => console.log(v));`, "no, then ok"]],
  mistakes: ["Forgetting return inside then.", "No catch.", "Nesting then inside then.", "Using all when partial results are fine.", "Running independent requests one after another."],
  oldQuiz: [18],
  quiz: [
    ["How many times can a promise settle?", ["Once", "Many", "Twice", "Never"], "State is final.", ["Later calls are ignored.", "No.", "It can once."]],
    ["What does then return?", ["A new promise", "The value", "undefined", "The same promise"], "Allows chaining.", ["Wrapped.", "No.", "A new one."]],
    ["Which waits for all, even failures?", ["allSettled", "all", "race", "any"], "Gives status for each.", ["Stops at first rejection.", "First settled.", "First success."]],
    ["Promise.race resolves with?", ["The first promise to settle", "The fastest success only", "All results", "The last one"], "Success or failure.", ["That is any.", "That is all.", "No."]],
    ["After catch returns a value, the chain is?", ["Fulfilled with it", "Still rejected", "Pending forever", "Stopped"], "catch recovers.", ["Unless it throws.", "No.", "It continues."]]
  ],
  outputs: [["Printed?", `Promise.resolve(1)\n  .then(x => { x + 1; })\n  .then(x => console.log(x));`, "undefined. The first then has no return."], ["Printed?", `Promise.all([1, Promise.resolve(2)]).then(v => console.log(v));`, "[1,2]"]],
  exercise: { task: "Write wait(ms) returning a promise and log \"done\" after waiting.", start: `// your code`, checks: [[/new\s+Promise/, "Creates a promise"], [/setTimeout/, "Uses a timer"], [/(\.then\s*\(|await)/, "Waits for it"]], solution: `const wait = ms => new Promise(resolve => setTimeout(resolve, ms));\nwait(500).then(() => console.log("done"));` },
  scenario: ["A dashboard loads three independent APIs and takes too long. Fix?", "Start them together with Promise.all or allSettled instead of awaiting one by one."],
  qa: { Beginner: [["★ What are the promise states?", "Pending, fulfilled, rejected."]], Intermediate: [["★ What is callback hell and its fix?", "Deep nesting; use promises or async/await."], ["all vs allSettled?", "all fails fast; allSettled reports everything."]], Advanced: [["Implement a timeout for a request.", "Promise.race between the request and a rejecting timer, or AbortSignal.timeout."]] },
  summary: ["Settles once.", "Return in then.", "Always catch.", "all for parallel."]
},
{
  id: "js.async", title: "async and await",
  simple: ["async functions always return a promise. await pauses that function until a promise settles, so async code reads like normal code."],
  subtopics: [
    ["Basics", ["await inside async functions (and modules).", "A returned value is wrapped in a promise."], `async function load() {\n  const res = await fetch("/api");\n  return res.json();\n}`],
    ["Errors", ["try/catch around await.", "A thrown error rejects the promise."], `try { await save(); }\ncatch (e) { console.error(e); }\nfinally { loading = false; }`],
    ["Sequence vs parallel", ["await one after another is sequential.", "Start first, then await together."], `const a = getA(), b = getB();\nconst [x, y] = await Promise.all([a, b]);`]
  ],
  why: "Readable asynchronous code with ordinary error handling.",
  analogy: "Putting a bookmark in one task while doing others.",
  syntax: `const f = async () => { const v = await promise; };`,
  examples: [["Using await", `const wait = v => new Promise(r => setTimeout(() => r(v), 10));\n(async () => {\n  const a = await wait(1);\n  console.log(a + 1);\n})();`, "2"], ["Catching a failure", `(async () => {\n  try { await Promise.reject(new Error("down")); }\n  catch (e) { console.log("Caught", e.message); }\n})();`, "Caught down"]],
  mistakes: ["Forgetting await and using the promise as data.", "No try/catch.", "Sequential awaits for independent work.", "await inside forEach.", "Thinking await blocks the whole page."],
  oldQuiz: [17],
  quiz: [
    ["An async function returning 5 gives?", ["A promise of 5", "5", "undefined", "A callback"], "Always a promise.", ["Wrapped.", "No.", "No."]],
    ["Forgetting await on fetch gives you?", ["A pending promise", "The response", "null", "An error at once"], "Not the value.", ["Needs await.", "No.", "Errors come later when used."]],
    ["How do you handle errors with await?", ["try/catch", "if (error)", "onerror attribute", "They cannot fail"], "Rejections throw.", ["Nothing to test.", "HTML only.", "They can."]],
    ["Two independent 1s requests awaited one by one take about?", ["2s", "1s", "0.5s", "4s"], "Sequential.", ["That is parallel.", "No.", "No."]],
    ["Which loop awaits in order?", ["for...of", "forEach", "map without all", "filter"], "Each turn waits.", ["Ignores promises.", "Returns promises.", "No."]]
  ],
  outputs: [["Printed?", `async function f() { return 1; }\nconsole.log(typeof f(), typeof f().then);`, "object function"], ["Printed?", `(async () => {\n  console.log("A");\n  await null;\n  console.log("C");\n})();\nconsole.log("B");`, "A B C"]],
  exercise: { task: "Write an async function that awaits Promise.resolve(\"ok\") inside try/catch and logs it.", start: `// your code`, checks: [[/async/, "async"], [/await/, "await"], [/try\s*\{[\s\S]*catch/, "try/catch"], [/console\.log/, "Logs"]], solution: `async function run() {\n  try {\n    const v = await Promise.resolve("ok");\n    console.log(v);\n  } catch (e) {\n    console.log(e.message);\n  }\n}\nrun();` },
  scenario: ["The UI shows [object Promise]. What happened?", "An async result was used without await or then."],
  qa: { Beginner: [["★ What is async/await?", "Syntax over promises for writing async code in order."]], Intermediate: [["★ How do you run tasks in parallel?", "Start them and await Promise.all."]], Advanced: [["What happens to an unhandled rejection?", "It is reported; in Node it can terminate the process."]] },
  oldWritten: [3],
  summary: ["async returns a promise.", "await pauses the function only.", "try/catch.", "Parallel with all."]
},
{
  id: "js.errors", title: "Error handling",
  simple: ["Errors happen: bad input, network failure, bugs. Handle them so the app can explain and recover."],
  subtopics: [
    ["try, catch, finally", ["catch receives the error.", "finally always runs.", "try only catches synchronous or awaited errors."], `try { JSON.parse(text); }\ncatch (e) { console.log(e.name, e.message); }\nfinally { }`],
    ["Throwing", ["throw new Error('message').", "Custom classes extend Error."], `class NotFound extends Error {}\nif (!user) throw new NotFound("No user");`],
    ["Common error types", ["ReferenceError: unknown name.", "TypeError: wrong type, e.g. reading from undefined.", "SyntaxError: cannot parse.", "RangeError: out of range."], `null.x;      // TypeError\nfoo();       // ReferenceError`],
    ["Practice", ["Show a friendly message, log details.", "Do not swallow errors silently."], `catch (e) { log(e); showToast("Could not save"); }`]
  ],
  why: "A blank screen loses users; a clear message keeps trust.",
  analogy: "A safety net under a performer.",
  syntax: `try { } catch (error) { } finally { }`,
  examples: [["Safe JSON", `const safe = t => { try { return JSON.parse(t); } catch { return null; } };\nconsole.log(safe("{bad"), safe("[1]"));`, "null [1]"], ["finally runs", `function f() { try { return "try"; } finally { console.log("finally"); } }\nconsole.log(f());`, "finally, then try"]],
  mistakes: ["Empty catch.", "try around setTimeout expecting to catch the later error.", "Throwing strings.", "Showing raw errors to users.", "Not checking res.ok."],
  quiz: [
    ["When does finally run?", ["Always, after try or catch", "Only on error", "Only on success", "Never with return"], "Cleanup.", ["That is catch.", "No.", "It still runs."]],
    ["Reading a property of undefined throws?", ["TypeError", "ReferenceError", "SyntaxError", "RangeError"], "Wrong type of value.", ["Unknown names.", "Parse problems.", "Out of range."]],
    ["Can try/catch catch an error thrown inside a later setTimeout callback?", ["No", "Yes", "Only in Node", "Only with finally"], "The stack has already left.", ["Catch inside the callback.", "No.", "No."]],
    ["Why throw Error objects, not strings?", ["They carry a stack trace", "Strings are illegal", "They are faster", "They auto-retry"], "Better debugging.", ["Legal but poor.", "No.", "No."]],
    ["JSON.parse(\"{a:1}\") gives?", ["SyntaxError", "{a:1}", "null", "undefined"], "Keys need quotes.", ["Invalid JSON.", "It throws.", "It throws."]]
  ],
  outputs: [["Printed?", `try { console.log("1"); throw new Error("x"); console.log("2"); }\ncatch { console.log("3"); }\nfinally { console.log("4"); }`, "1 3 4"], ["Printed?", `const f = () => { try { return 1; } finally { return 2; } };\nconsole.log(f());`, "2. A return in finally overrides."]],
  exercise: { task: "Write divide(a, b) that throws when b is 0, and call it inside try/catch.", start: `// your code`, checks: [[/throw\s+new\s+Error/, "Throws an Error"], [/b\s*===?\s*0/, "Checks zero"], [/try\s*\{[\s\S]*catch/, "try/catch"]], solution: `function divide(a, b) {\n  if (b === 0) throw new Error("Cannot divide by zero");\n  return a / b;\n}\ntry { console.log(divide(4, 0)); }\ncatch (e) { console.log(e.message); }` },
  scenario: ["Users see a blank page when the API is down. What do you add?", "Loading and error states, res.ok check, try/catch, a retry button and logging."],
  qa: { Beginner: [["★ How do you handle errors?", "try/catch/finally, and catch on promises."]], Intermediate: [["★ Error types?", "ReferenceError, TypeError, SyntaxError, RangeError."]], Advanced: [["Where to catch in a big app?", "Where you can act on it, plus a global handler for reporting."]] },
  summary: ["try/catch/finally.", "Throw Error objects.", "Async errors need await or catch.", "Never swallow."]
}]});

Object.assign(WRONG_NOTES, {
  "js-12": ["It parses HTML, allowing injection.", "It writes raw markup.", "eval runs code."],
  "js-13": ["About declarations.", "Not an event term here.", "About this."],
  "js-14": ["It only stops bubbling.", "Returning from a listener does not cancel.", "target is a property."],
  "js-16": ["Timers are macrotasks.", "It waits for the user.", "Timers are macrotasks."],
  "js-17": ["Only the function pauses.", "Other code keeps running.", "Nothing to do with CSS."],
  "js-18": ["That is not required.", "It can reject.", "Resolving does not reject."]
});
