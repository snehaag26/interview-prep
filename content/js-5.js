// JavaScript Level 5: web platform
LEVELS.push({ subject: "js", level: 5, name: "Web platform", topics: [
{
  id: "js.debounce", title: "Debounce and throttle",
  simple: ["Some events fire very often. Debounce runs a function after the activity stops. Throttle runs it at most once per interval."],
  subtopics: [
    ["Debounce", ["Reset the timer on every call.", "Search boxes, autosave, resize end."], `function debounce(fn, ms) {\n  let t;\n  return (...a) => {\n    clearTimeout(t);\n    t = setTimeout(() => fn(...a), ms);\n  };\n}`],
    ["Throttle", ["Ignore calls until the interval passes.", "Scroll, mouse move, button spam."], `function throttle(fn, ms) {\n  let last = 0;\n  return (...a) => {\n    const now = Date.now();\n    if (now - last >= ms) { last = now; fn(...a); }\n  };\n}`]
  ],
  why: "Calling an API on every keystroke wastes network and feels slow.",
  analogy: "Debounce: a lift waits until people stop entering. Throttle: a bus leaves every 10 minutes.",
  syntax: `input.addEventListener("input", debounce(search, 300));`,
  examples: [["Debounced log", `const debounce = (fn, ms) => { let t; return v => { clearTimeout(t); t = setTimeout(() => fn(v), ms); }; };\nconst log = debounce(v => console.log(v), 50);\nlog("a"); log("ab"); log("abc");`, "Only abc."], ["Throttle", `const throttle = (fn, ms) => { let last = 0; return v => { if (Date.now() - last >= ms) { last = Date.now(); fn(v); } }; };\nconst log = throttle(v => console.log(v), 1000);\nlog(1); log(2); log(3);`, "Only 1."]],
  mistakes: ["Creating a new debounced function on every render.", "Using debounce where regular updates are needed.", "Forgetting to pass arguments.", "Losing this."],
  oldQuiz: [20],
  quiz: [
    ["Best for a live search box?", ["Debounce", "Throttle every 1ms", "setInterval", "Neither"], "Wait for typing to pause.", ["No benefit.", "Polls needlessly.", "It helps."]],
    ["Best for scroll position updates?", ["Throttle", "Debounce of 5s", "alert", "Recursion"], "Regular updates while scrolling.", ["Would update only after stopping.", "No.", "No."]],
    ["Which function keeps the timer between calls?", ["A closure", "A prototype", "A module path", "this"], "The variable t persists.", ["No.", "No.", "No."]],
    ["Debounce 300ms, keys every 100ms for 1s. Calls?", ["One, after typing stops", "Ten", "Three", "None ever"], "Timer keeps resetting.", ["Without debounce.", "That is throttle-like.", "It fires once."]],
    ["clearTimeout does?", ["Cancels a scheduled timer", "Deletes a function", "Clears storage", "Stops the loop"], "Cancel before rescheduling.", ["No.", "No.", "No."]]
  ],
  outputs: [["Printed?", `let t;\nfor (const x of [1, 2, 3]) { clearTimeout(t); t = setTimeout(() => console.log(x), 10); }`, "3"], ["Printed?", `const id = setTimeout(() => console.log("hi"), 10);\nclearTimeout(id);\nconsole.log("end");`, "end only."]],
  exercise: { task: "Write debounce(fn, ms).", start: `// your code`, checks: [[/debounce/, "debounce"], [/clearTimeout/, "Cancels the old timer"], [/setTimeout/, "Schedules a new one"], [/return/, "Returns a function"]], solution: `function debounce(fn, ms) {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), ms);\n  };\n}` },
  scenario: ["The server receives 12 requests when a user types one word. Fix?", "Debounce the input and cancel or ignore older requests with AbortController."],
  qa: { Beginner: [["★ Debounce vs throttle?", "Debounce waits for quiet; throttle limits the rate."]], Intermediate: [["★ Write debounce.", "Keep a timer in a closure, clear it on each call and schedule again."]], Advanced: [["What are leading and trailing calls?", "Whether it fires at the start, the end of the burst, or both."]] },
  summary: ["Debounce: after quiet.", "Throttle: steady rate.", "Both use closures.", "Cancel stale requests."]
},
{
  id: "js.storage", title: "localStorage, sessionStorage and cookies",
  simple: ["The browser can remember data. Which storage you use depends on how long it must live and whether the server needs it."],
  subtopics: [
    ["Web storage", ["localStorage: until cleared.", "sessionStorage: until the tab closes.", "About 5MB, strings only, synchronous."], `localStorage.setItem("theme", "pink");\nlocalStorage.getItem("theme");\nlocalStorage.removeItem("theme");`],
    ["Cookies", ["About 4KB, sent with every matching request.", "Expires/Max-Age.", "HttpOnly: hidden from JavaScript.", "Secure: HTTPS only.", "SameSite: limits cross-site sending."], `Set-Cookie: sid=abc; HttpOnly; Secure; SameSite=Lax`],
    ["Choosing", ["Preferences: localStorage.", "One-tab wizard: sessionStorage.", "Login session: HttpOnly cookie.", "Large data: IndexedDB."], `JSON.stringify(obj) / JSON.parse(text)`]
  ],
  why: "Web requests are stateless; storage keeps preferences and sessions.",
  analogy: "localStorage: a drawer. sessionStorage: a desk cleared when you leave. Cookie: an ID card shown at every visit.",
  syntax: `localStorage.setItem(key, JSON.stringify(value));`,
  examples: [["Save an array", `// in your browser console\nlocalStorage.setItem("t", JSON.stringify([1, 2]));\nJSON.parse(localStorage.getItem("t"));`, "Returns the array again. (Storage is blocked inside this preview.)"], ["Missing key", `// localStorage.getItem("nope") → null\nconsole.log(JSON.parse(null) ?? []);`, "[] as a safe default."]],
  mistakes: ["Tokens in localStorage (readable by injected scripts).", "Forgetting JSON conversion.", "Assuming storage cannot be full or blocked.", "Large cookies slowing requests."],
  quiz: [
    ["Which survives closing the browser?", ["localStorage", "sessionStorage", "A variable", "The call stack"], "Persistent.", ["Ends with the tab.", "Memory only.", "No."]],
    ["Which cookie flag hides it from JavaScript?", ["HttpOnly", "Secure", "SameSite", "Path"], "Protects against XSS theft.", ["HTTPS only.", "Cross-site rule.", "Scope by URL."]],
    ["getItem for a missing key returns?", ["null", "undefined", "\"\"", "An error"], "Check for null.", ["It is null.", "No.", "No."]],
    ["Which helps against CSRF?", ["SameSite", "HttpOnly only", "Max-Age", "Domain only"], "Limits cross-site sending.", ["Stops reading, not sending.", "Lifetime.", "Scope."]],
    ["sessionStorage is shared between tabs?", ["No", "Yes", "Only same day", "Only in Safari"], "Per tab.", ["localStorage is shared.", "No.", "No."]]
  ],
  outputs: [["Printed?", `console.log(String({ a: 1 }));`, "[object Object]. This is what storing an object directly saves."], ["Printed?", `console.log(JSON.parse(JSON.stringify(5)) + 1);`, "6. JSON keeps the number type."]],
  exercise: { task: "Write code that saves an array todos to localStorage and reads it back.", start: `const todos = ["a", "b"];\n`, checks: [[/localStorage\.setItem\s*\(\s*[^,]+,\s*JSON\.stringify/, "Saves as JSON"], [/JSON\.parse\s*\(\s*localStorage\.getItem/, "Reads and parses"]], solution: `const todos = ["a", "b"];\nlocalStorage.setItem("todos", JSON.stringify(todos));\nconst saved = JSON.parse(localStorage.getItem("todos")) ?? [];` },
  scenario: ["Where would you keep a login token and why?", "In an HttpOnly, Secure, SameSite cookie, so scripts cannot read it; then add CSRF protection."],
  qa: { Beginner: [["★ localStorage vs sessionStorage vs cookies?", "Lifetime, size, and only cookies go to the server automatically."]], Intermediate: [["★ Why not store JWT in localStorage?", "XSS can read it."]], Advanced: [["What is IndexedDB?", "An asynchronous browser database for larger structured data."]] },
  summary: ["local: persistent.", "session: tab.", "cookies: sent to server.", "Secrets in HttpOnly cookies."]
},
{
  id: "js.fetch", title: "JSON and the Fetch API",
  simple: ["JSON is the text format APIs use. fetch sends a request and returns a promise of a response."],
  subtopics: [
    ["JSON", ["Keys and strings use double quotes.", "No functions, comments or trailing commas.", "stringify and parse."], `JSON.stringify({ a: 1 });  // '{"a":1}'\nJSON.parse('{"a":1}').a;   // 1`],
    ["GET", ["await the response, then await json().", "Check res.ok."], `const res = await fetch("/api/users");\nif (!res.ok) throw new Error(res.status);\nconst users = await res.json();`],
    ["POST", ["method, headers, body."], `await fetch("/api/users", {\n  method: "POST",\n  headers: { "Content-Type": "application/json" },\n  body: JSON.stringify({ name: "S" })\n});`],
    ["Control", ["AbortController cancels.", "credentials: 'include' sends cross-origin cookies."], `const c = new AbortController();\nfetch(url, { signal: c.signal });\nc.abort();`]
  ],
  why: "Modern pages load and save data without reloading.",
  analogy: "Ordering by a written slip (JSON) and waiting for the parcel (response).",
  syntax: `const data = await (await fetch(url)).json();`,
  examples: [["Parse and use", `const text = '[{"n":"A","m":80}]';\nconsole.log(JSON.parse(text)[0].n);`, "A"], ["Complete request function", `async function getJSON(url) {\n  const r = await fetch(url);\n  if (!r.ok) throw new Error("HTTP " + r.status);\n  return r.json();\n}`, "Handles HTTP errors that fetch does not reject."]],
  mistakes: ["Not checking res.ok.", "Forgetting await on json().", "Sending an object as body without stringify.", "Missing Content-Type.", "Calling json() twice."],
  oldQuiz: [15],
  quiz: [
    ["When does fetch reject?", ["Network or CORS failure", "Any 404", "Any 500", "Never"], "HTTP errors still resolve.", ["Resolves with ok false.", "Resolves.", "It can reject."]],
    ["Which header says the body is JSON?", ["Content-Type: application/json", "Accept-Language", "Authorization", "Host"], "Server parses by it.", ["Language.", "Identity.", "Server name."]],
    ["Which is valid JSON?", ["{\"a\": [1, 2]}", "{a: 1}", "{'a': 1}", "{\"a\": 1,}"], "Double quotes, no trailing comma.", ["Unquoted key.", "Single quotes.", "Trailing comma."]],
    ["res.json() returns?", ["A promise", "An object directly", "A string", "A boolean"], "Await it.", ["Asynchronous.", "That is text() result after await.", "No."]],
    ["How do you cancel a fetch?", ["AbortController", "clearTimeout", "return false", "fetch.stop()"], "Pass its signal.", ["For timers.", "No.", "No such method."]]
  ],
  outputs: [["Printed?", `console.log(JSON.stringify([undefined, () => 1, NaN]));`, "[null,null,null]"], ["Printed?", `console.log(typeof JSON.parse('"5"'), typeof JSON.parse("5"));`, "string number"]],
  exercise: { task: "Write an async POST that sends {title} as JSON to /api/todos and checks res.ok.", start: `// your code`, checks: [[/method\s*:\s*["']POST["']/, "POST"], [/JSON\.stringify/, "stringify body"], [/Content-Type/, "Content-Type header"], [/\.ok/, "Checks ok"]], solution: `async function add(title) {\n  const res = await fetch("/api/todos", {\n    method: "POST",\n    headers: { "Content-Type": "application/json" },\n    body: JSON.stringify({ title })\n  });\n  if (!res.ok) throw new Error(res.status);\n  return res.json();\n}` },
  scenario: ["The server says the body is empty although you sent data. Check?", "Stringified body, Content-Type header, method, and the server's JSON parser middleware."],
  qa: { Beginner: [["★ What is JSON?", "A text format for data, used between client and server."]], Intermediate: [["★ fetch vs Axios?", "fetch is built in; Axios adds auto JSON, interceptors and rejects on error statuses."]], Advanced: [["How do you avoid race conditions in search?", "Abort the previous request or ignore stale responses."]] },
  summary: ["stringify/parse.", "Check res.ok.", "Await json().", "Abort stale requests."]
},
{
  id: "js.http", title: "HTTP, HTTPS and CORS",
  simple: ["HTTP is the protocol browsers and servers use: a request and a response. HTTPS is the same, encrypted. CORS controls which other sites may read responses."],
  subtopics: [
    ["Request and response", ["Method, URL, headers, body.", "Status, headers, body."], `GET /users/1 HTTP/1.1\nHost: api.example.com\n\nHTTP/1.1 200 OK\nContent-Type: application/json`],
    ["Methods and statuses", ["GET read, POST create, PUT replace, PATCH update, DELETE remove.", "2xx success, 3xx redirect, 4xx client error, 5xx server error."], `200 201 204 301 304 400 401 403 404 409 429 500`],
    ["HTTPS", ["TLS encrypts and verifies the server with a certificate.", "Protects against reading and tampering."], `https://`],
    ["CORS", ["Origin = protocol + host + port.", "Server allows origins with Access-Control-Allow-Origin.", "Non-simple requests send an OPTIONS preflight.", "CORS is enforced by the browser only."], `Access-Control-Allow-Origin: https://myapp.com`]
  ],
  why: "Every web app talks over HTTP; these are very common interview questions.",
  analogy: "HTTP: a postcard. HTTPS: a sealed envelope. CORS: a guest list at the door.",
  syntax: `METHOD /path\nHeader: value\n\nbody`,
  examples: [["Different origins", `http://localhost:3000  →  http://localhost:5000`, "Ports differ, so it is cross-origin and needs CORS."], ["Express fix", `const cors = require("cors");\napp.use(cors({ origin: "http://localhost:3000" }));`, "The server, not the frontend, allows it."]],
  mistakes: ["Trying to fix CORS in the frontend.", "Allowing * together with credentials.", "Confusing 401 and 403.", "Using GET to change data.", "Thinking CORS protects the server from all clients."],
  quiz: [
    ["401 means?", ["Not authenticated", "Forbidden although logged in", "Not found", "Server crash"], "Identity is missing or invalid.", ["403.", "404.", "500."]],
    ["Which are different origins?", ["a.com and api.a.com", "a.com/x and a.com/y", "a.com?q=1 and a.com", "a.com#top and a.com"], "Host differs.", ["Path only.", "Query only.", "Fragment only."]],
    ["Who enforces CORS?", ["The browser", "The database", "The DNS", "The server firewall"], "Server headers, browser enforcement.", ["No.", "No.", "No."]],
    ["What is a preflight?", ["An OPTIONS request asking permission", "A retry", "A redirect", "A cache hit"], "Before non-simple requests.", ["No.", "No.", "No."]],
    ["What does HTTPS add?", ["Encryption and server identity", "Faster database", "Automatic login", "No need for validation"], "TLS.", ["No.", "No.", "Still needed."]]
  ],
  outputs: [["Status for a successful resource creation?", `POST /todos → ?`, "201 Created."], ["Same origin?", `https://site.com  vs  http://site.com`, "No: the protocol differs."]],
  exercise: { task: "Write the method and path for: list products, create one, update price of product 5, delete product 5.", start: ``, checks: [[/GET\s+\/products\b/i, "List"], [/POST\s+\/products\b/i, "Create"], [/(PATCH|PUT)\s+\/products\/5/i, "Update"], [/DELETE\s+\/products\/5/i, "Delete"]], solution: `GET /products\nPOST /products\nPATCH /products/5\nDELETE /products/5` },
  scenario: ["Your React app shows a CORS error but Postman works. Explain.", "Postman is not a browser and does not enforce CORS. Configure the server's allowed origin."],
  qa: { Beginner: [["★ HTTP vs HTTPS?", "HTTPS is HTTP over TLS: encrypted and authenticated."], ["★ Common status codes?", "200, 201, 400, 401, 403, 404, 500."]], Intermediate: [["★ What is CORS?", "A browser rule letting servers allow cross-origin reads."]], Advanced: [["What happens when you type a URL?", "DNS lookup, TCP and TLS, HTTP request, server response, parsing, rendering."]] },
  summary: ["Request/response.", "Know status families.", "HTTPS encrypts.", "CORS is set on the server."]
},
{
  id: "js.rest", title: "REST API concepts",
  simple: ["REST is a style for APIs: resources have URLs, HTTP methods say what to do, and each request is complete on its own."],
  subtopics: [
    ["Design", ["Nouns in URLs, plural.", "Methods express the action.", "Nest for relations.", "Query strings for filter, sort, page."], `GET /users/3/orders?status=paid&page=2`],
    ["Principles", ["Stateless.", "Uniform interface.", "Cacheable responses.", "Client and server separate."], `Authorization: Bearer <token>`],
    ["Idempotency", ["GET, PUT, DELETE: repeating gives the same state.", "POST is not: it may create twice."], `PUT /users/3   { ...full user }\nPATCH /users/3 { "city": "Pune" }`],
    ["Good responses", ["Right status code.", "Consistent error shape.", "Versioning when breaking changes happen."], `{ "error": "Email already used" }  // 409`]
  ],
  why: "A predictable API is easy to use and maintain.",
  analogy: "A library counter: each book has a number, and there are standard forms to borrow or return.",
  syntax: `METHOD /resources/:id`,
  examples: [["Todo API", `GET    /todos\nPOST   /todos\nGET    /todos/:id\nPATCH  /todos/:id\nDELETE /todos/:id`, "Five routes cover CRUD."], ["Calling it", `const res = await fetch("/todos/7", { method: "DELETE" });\n// 204 No Content`, "No body is needed."]],
  mistakes: ["Verbs in URLs (/getUsers).", "Always returning 200.", "Changing data with GET.", "No pagination.", "Leaking internal errors."],
  quiz: [
    ["Which URL is most RESTful?", ["DELETE /posts/4", "GET /deletePost?id=4", "POST /removePost4", "GET /posts/delete/4"], "Method + resource.", ["GET must not change.", "Verb in URL.", "Verb and GET."]],
    ["Which method is not idempotent?", ["POST", "GET", "PUT", "DELETE"], "Repeating can create duplicates.", ["Idempotent.", "Idempotent.", "Idempotent."]],
    ["PUT vs PATCH?", ["PUT replaces, PATCH updates part", "They create and delete", "PATCH replaces, PUT reads", "No difference in meaning"], "Partial vs full.", ["No.", "No.", "They differ."]],
    ["Stateless means?", ["Each request carries what the server needs", "No database", "No errors", "No authentication"], "Scales easily.", ["Data is stored.", "No.", "Auth is sent each time."]],
    ["Status when a resource does not exist?", ["404", "200", "201", "302"], "Not found.", ["Success.", "Created.", "Redirect."]]
  ],
  outputs: [["After calling this twice, how many users exist?", `POST /users {"name":"S"}\nPOST /users {"name":"S"}`, "Two, unless the server prevents duplicates."], ["After calling this twice?", `DELETE /users/9`, "User 9 is gone; the state is the same as after one call."]],
  exercise: { task: "Write routes to list comments of post 2 and add one to it.", start: ``, checks: [[/GET\s+\/posts\/2\/comments/i, "List comments"], [/POST\s+\/posts\/2\/comments/i, "Add a comment"]], solution: `GET /posts/2/comments\nPOST /posts/2/comments` },
  scenario: ["The mobile team says your errors are hard to handle. What do you change?", "Use correct status codes and one consistent error format with a message and code, and document it."],
  qa: { Beginner: [["★ What is a REST API?", "An HTTP API organised around resources and methods."]], Intermediate: [["★ PUT vs PATCH vs POST?", "Replace, partial update, create."]], Advanced: [["REST vs GraphQL?", "REST has many endpoints with fixed shapes; GraphQL has one endpoint where the client chooses fields."]] },
  summary: ["Resources as nouns.", "Methods as verbs.", "Right status codes.", "Stateless."]
},
{
  id: "js.rendering", title: "Browser rendering",
  simple: ["The browser turns HTML, CSS and JavaScript into pixels in steps. Knowing them explains speed problems."],
  subtopics: [
    ["The pipeline", ["HTML → DOM.", "CSS → CSSOM.", "DOM + CSSOM → render tree.", "Layout (reflow), paint, composite."], `parse → style → layout → paint → composite`],
    ["Blocking", ["CSS blocks rendering.", "Scripts block parsing unless defer or async."], `<script src="app.js" defer><\/script>`],
    ["Reflow and repaint", ["Size or position change: reflow.", "Colour change: repaint.", "transform/opacity: composite only."], `el.style.transform = "translateX(10px)";`],
    ["Speed", ["Fewer and smaller files.", "Lazy load images.", "requestAnimationFrame for animation.", "Measure with Lighthouse."], `requestAnimationFrame(step);`]
  ],
  why: "Fast first paint and smooth scrolling keep users.",
  analogy: "Building a stage: gather the script (DOM) and costumes (CSSOM), place actors (layout), then paint.",
  syntax: `DOM + CSSOM → Render tree → Layout → Paint`,
  examples: [["Read then write", `const w = box.offsetWidth;          // read once\nitems.forEach(i => i.style.width = w + "px");`, "Avoids repeated forced layouts."], ["Animation frame", `function step() { /* move */ requestAnimationFrame(step); }\nrequestAnimationFrame(step);`, "Runs in sync with the screen refresh."]],
  mistakes: ["Alternating layout reads and writes in loops.", "Animating top/left.", "Huge unoptimised images.", "Blocking scripts in head.", "setInterval for animation."],
  quiz: [
    ["Which step calculates sizes and positions?", ["Layout", "Paint", "Parse", "Composite"], "Also called reflow.", ["Draws pixels.", "Builds trees.", "Combines layers."]],
    ["Is a display:none element in the render tree?", ["No", "Yes", "Only its text", "Only in Chrome"], "Not rendered.", ["It is in the DOM only.", "No.", "No."]],
    ["Cheapest change to animate?", ["opacity", "height", "margin", "font-size"], "Composite only.", ["Layout.", "Layout.", "Layout."]],
    ["Why is CSS render-blocking?", ["The page would flash unstyled", "It is large by rule", "It runs scripts", "It stores data"], "Styles are needed before painting.", ["Size is not the rule.", "No.", "No."]],
    ["Which is best for smooth animation in JS?", ["requestAnimationFrame", "setInterval 1ms", "while loop", "alert"], "Matches the refresh rate.", ["Wasteful.", "Freezes.", "Blocks."]]
  ],
  outputs: [["Does this cause layout or only paint?", `el.style.color = "red";`, "Only paint."], ["And this?", `el.style.width = "50%";`, "Layout, then paint."]],
  exercise: { task: "Write a requestAnimationFrame loop function named animate.", start: `// your code`, checks: [[/function\s+animate|animate\s*=/, "animate"], [/requestAnimationFrame\s*\(\s*animate\s*\)/, "Schedules itself"]], solution: `let x = 0;\nfunction animate() {\n  x += 2;\n  if (x < 100) requestAnimationFrame(animate);\n}\nrequestAnimationFrame(animate);` },
  scenario: ["Lighthouse shows a slow first paint. What do you try?", "Defer scripts, trim and inline critical CSS, compress images and fonts, use caching."],
  qa: { Beginner: [["★ How does a browser render a page?", "Parse HTML and CSS, build render tree, layout, paint."]], Intermediate: [["★ Reflow vs repaint?", "Geometry recalculation against redrawing pixels."]], Advanced: [["What is the critical rendering path?", "The work needed before the first paint; shorten it."]] },
  summary: ["DOM + CSSOM.", "Layout, paint, composite.", "Defer scripts.", "Animate transform."]
}]});

Object.assign(WRONG_NOTES, {
  "js-15": ["fetch rejects only on network failure.", "The page does not reload.", "There is no automatic retry."],
  "js-20": ["Throttle runs at a steady rate.", "About declarations.", "About events."]
});
