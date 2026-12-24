// Backend Level 1: server and Node
LEVELS.push({ subject: "backend", level: 1, name: "Server and Node", topics: [
{
  id: "backend.clientserver", title: "Client-server architecture",
  simple: ["The client (browser or app) asks; the server answers. The server holds the logic and data that users must not control."],
  subtopics: [
    ["The journey", ["DNS finds the server.", "Request: method, URL, headers, body.", "Server: route, middleware, database.", "Response: status, headers, body."], `browser → DNS → server → database → server → browser`],
    ["Stateless HTTP", ["Each request is independent.", "Identity is sent with a cookie or token."], `Authorization: Bearer <token>`],
    ["Three tiers", ["Presentation, application, data.", "Each can scale separately."], `React → Express API → MongoDB`]
  ],
  why: "Shared data, security and business rules need a place users cannot edit.",
  analogy: "Restaurant: you order, the kitchen cooks, the waiter brings it.",
  syntax: `request → processing → response`,
  examples: [["A login call", `POST /login {email, password}\n→ 200 { token }\n→ or 401`, "The server checks the password."], ["Loading a profile", `GET /me\nAuthorization: Bearer abc`, "The token says who is asking."]],
  mistakes: ["Trusting data from the client.", "Putting secrets in frontend code.", "Assuming the server remembers you without a token or session.", "No error response."],
  oldQuiz: [3], oldWritten: [0],
  quiz: [
    ["Where must price calculation be verified?", ["On the server", "Only in the browser", "In CSS", "In the URL"], "Clients can be edited.", ["Not trustworthy.", "No.", "Editable."]],
    ["What does DNS do?", ["Turns a domain name into an IP address", "Encrypts data", "Stores users", "Runs JavaScript"], "The internet's phone book.", ["That is TLS.", "Database.", "Runtime."]],
    ["A client can be?", ["Any program making requests", "Only Chrome", "Only a phone", "Only a database"], "Browser, app, script, another server.", ["No.", "No.", "No."]],
    ["In three-tier, MongoDB is the?", ["Data tier", "Presentation tier", "Application tier", "Network tier"], "Storage.", ["That is UI.", "That is the API.", "Not one of the three."]],
    ["Who starts an HTTP exchange?", ["The client", "The server", "The database", "DNS"], "Request then response.", ["It responds.", "No.", "No."]]
  ],
  outputs: [["Request for a page that does not exist gets?", `GET /nothing`, "404."], ["User changes price in dev tools and submits. A good server?", `POST /buy {id: 1, price: 1}`, "Ignores the sent price and uses the database price."]],
  exercise: { task: "Write the request line and success status for creating an order.", start: ``, checks: [[/POST\s+\/orders/i, "POST /orders"], [/201/, "201 Created"]], solution: `POST /orders\n201 Created` },
  scenario: ["Users report others can see their data by changing an id in the URL. What is wrong?", "Missing authorisation checks: the server must verify ownership."],
  qa: { Beginner: [["★ What is client-server architecture?", "Clients request services and servers provide them."]], Intermediate: [["★ What happens when you hit an API?", "DNS, connection, request, routing, middleware, database, response."]], Advanced: [["What is horizontal scaling?", "Adding more server instances behind a load balancer."]] },
  summary: ["Client asks, server answers.", "HTTP is stateless.", "Never trust the client.", "Three tiers."]
},
{
  id: "backend.node", title: "Node.js fundamentals",
  simple: ["Node.js runs JavaScript outside the browser, so you can build servers and tools."],
  subtopics: [
    ["What it includes", ["V8 engine.", "libuv for async I/O.", "Modules: fs, path, http."], `const http = require("node:http");\nhttp.createServer((req, res) => res.end("Hi")).listen(3000);`],
    ["Globals", ["process.env, process.argv.", "__dirname in CommonJS.", "No window or document."], `console.log(process.env.PORT);`],
    ["Files", ["Prefer async versions.", "Sync blocks everything."], `const data = await fs.promises.readFile("a.txt", "utf8");`]
  ],
  why: "One language for frontend and backend, good at many simultaneous I/O tasks.",
  analogy: "Taking the car engine out of the browser and using it in a boat.",
  syntax: `node server.js`,
  examples: [["Hello server", `require("node:http")\n  .createServer((req, res) => {\n    res.writeHead(200, { "Content-Type": "text/plain" });\n    res.end("Hello");\n  }).listen(3000);`, "Visit localhost:3000."], ["Reading arguments", `// node add.js 2 3\nconst [a, b] = process.argv.slice(2).map(Number);\nconsole.log(a + b);`, "Prints 5."]],
  mistakes: ["Calling Node a language or framework.", "Using readFileSync in request handlers.", "Forgetting to end the response.", "Hardcoding the port."],
  oldQuiz: [4], oldWritten: [8],
  quiz: [
    ["Which engine does Node use?", ["V8", "SpiderMonkey", "WebKit", "Blink"], "Chrome's JavaScript engine.", ["Firefox's.", "Rendering engine.", "Rendering engine."]],
    ["Which does not exist in Node?", ["document", "process", "require", "console"], "No DOM.", ["Exists.", "Exists.", "Exists."]],
    ["Why avoid readFileSync in a server?", ["It blocks all requests", "It is deprecated", "It cannot read text", "It deletes files"], "One main thread.", ["Still supported.", "It can.", "No."]],
    ["If res.end() is never called?", ["The client waits until timeout", "Response sent automatically", "Server restarts", "404 is sent"], "Request hangs.", ["No.", "No.", "No."]],
    ["Good use of Node?", ["APIs with many I/O requests", "Heavy video encoding on the main thread", "Styling pages", "Replacing HTML"], "Non-blocking I/O.", ["Blocks.", "CSS.", "No."]]
  ],
  outputs: [["Order printed?", `console.log("A");\nrequire("fs").readFile(__filename, () => console.log("C"));\nconsole.log("B");`, "A B C"], ["node x.js hi — printed?", `console.log(process.argv[2]);`, "hi"]],
  exercise: { task: "Create a basic HTTP server responding \"ok\" on port 4000.", start: ``, checks: [[/createServer/, "createServer"], [/res\.end\(\s*["']ok["']/, "Responds ok"], [/listen\(\s*4000/, "Port 4000"]], solution: `const http = require("node:http");\nhttp.createServer((req, res) => res.end("ok")).listen(4000);` },
  scenario: ["One endpoint does a big calculation and the whole API becomes slow. Why?", "It blocks the single event loop. Move it to a worker thread or a job queue."],
  qa: { Beginner: [["★ What is Node.js?", "A JavaScript runtime built on V8."]], Intermediate: [["★ Why is Node non-blocking?", "I/O is handed to the system and callbacks run when done."]], Advanced: [["Is Node single threaded?", "JavaScript runs on one thread; libuv and worker threads use others."]] },
  summary: ["Runtime, not language.", "Async I/O.", "Do not block.", "No DOM."]
},
{
  id: "backend.eventloop", title: "Event-driven, non-blocking I/O",
  simple: ["Node starts slow work (disk, network), moves on, and runs a callback when the result is ready."],
  subtopics: [
    ["Blocking vs non-blocking", ["Blocking waits.", "Non-blocking registers a callback or promise."], `fs.readFileSync("a");           // waits\nfs.readFile("a", callback);      // continues`],
    ["Event emitters", ["emit and on.", "Streams and servers are emitters."], `const e = new (require("events"))();\ne.on("order", id => console.log(id));\ne.emit("order", 7);`],
    ["Loop phases", ["timers, I/O poll, check (setImmediate), close.", "process.nextTick and promises run between."], `process.nextTick(a);\nPromise.resolve().then(b);\nsetImmediate(c);`],
    ["Streams", ["Process data in chunks.", "Less memory for big files."], `fs.createReadStream("big.csv").pipe(res);`]
  ],
  why: "A server spends most time waiting; not blocking lets it serve others.",
  analogy: "A waiter takes the next order while the kitchen cooks.",
  syntax: `emitter.on(event, handler); emitter.emit(event, data);`,
  examples: [["Own event", `const Emitter = require("events");\nconst shop = new Emitter();\nshop.on("sold", item => console.log("Sold", item));\nshop.emit("sold", "rose");`, "Sold rose"], ["Parallel I/O", `const [a, b] = await Promise.all([\n  fs.promises.readFile("a"),\n  fs.promises.readFile("b")]);`, "Both read at once."]],
  mistakes: ["CPU loops in handlers.", "Ignoring the error argument.", "Loading huge files fully into memory.", "Unhandled 'error' events."],
  quiz: [
    ["emit calls listeners?", ["Synchronously, in order added", "Later, randomly", "Never", "In parallel threads"], "Emit is synchronous.", ["No.", "No.", "No."]],
    ["Which runs first?", ["process.nextTick", "setTimeout 0", "setImmediate", "file read callback"], "Before promises and timers.", ["Later.", "Later.", "Later."]],
    ["Why streams?", ["Handle large data with little memory", "Encrypt files", "Sort data", "Create routes"], "Chunk by chunk.", ["No.", "No.", "No."]],
    ["Node callback convention?", ["(error, data)", "(data, error)", "(data) only", "(ok)"], "Error first.", ["Reversed.", "No.", "No."]],
    ["An 'error' event with no listener?", ["Throws and can crash the process", "Ignored", "Logged only", "Retried"], "Always listen.", ["No.", "No.", "No."]]
  ],
  outputs: [["Order?", `setTimeout(() => console.log("T"));\nprocess.nextTick(() => console.log("N"));\nPromise.resolve().then(() => console.log("P"));\nconsole.log("S");`, "S N P T"], ["Order?", `const E = require("events"), e = new E();\ne.on("x", () => console.log(2));\nconsole.log(1); e.emit("x"); console.log(3);`, "1 2 3"]],
  exercise: { task: "Create an emitter that logs a message on \"signup\" and emit it.", start: ``, checks: [[/events/, "Uses events"], [/\.on\(\s*["']signup["']/, "Listens"], [/\.emit\(\s*["']signup["']/, "Emits"]], solution: `const EventEmitter = require("events");\nconst app = new EventEmitter();\napp.on("signup", name => console.log("Welcome", name));\napp.emit("signup", "Sneha");` },
  scenario: ["Downloading a 2GB file crashes the server. Fix?", "Stream it instead of reading it all into memory."],
  qa: { Beginner: [["★ What is non-blocking I/O?", "Starting I/O without waiting, and handling the result later."]], Intermediate: [["★ What is an event-driven architecture?", "Code reacts to events through listeners."]], Advanced: [["What is backpressure?", "Slowing the producer when the consumer cannot keep up; pipeline handles it."]] },
  summary: ["Do not wait.", "Error-first callbacks.", "Emitters.", "Stream large data."]
},
{
  id: "backend.npm", title: "npm and package.json",
  simple: ["npm installs libraries. package.json records your project's dependencies and commands."],
  subtopics: [
    ["Commands", ["npm init, install, uninstall.", "npm run <script>.", "-D for development dependencies.", "npm ci installs exactly from the lock file."], `npm init -y\nnpm install express\nnpm install -D nodemon\nnpm run dev`],
    ["package.json", ["name, scripts, dependencies, devDependencies, type."], `{\n  "scripts": { "dev": "node --watch server.js", "start": "node server.js" },\n  "dependencies": { "express": "^5.0.0" }\n}`],
    ["Versions", ["major.minor.patch.", "^ allows minor and patch; ~ allows patch.", "Commit package-lock.json."], `^4.18.2  → 4.x.x (≥4.18.2)\n~4.18.2  → 4.18.x`]
  ],
  why: "Reproducible installs and reuse of others' code.",
  analogy: "A shopping list plus the exact receipt (lock file).",
  syntax: `npm install <name>`,
  examples: [["Start a project", `mkdir api && cd api\nnpm init -y\nnpm i express`, "Creates package.json and node_modules."], ["Add a script", `"scripts": { "test": "node --test" }`, "Run with npm test."]],
  mistakes: ["Committing node_modules.", "Deleting the lock file.", "Installing unknown packages carelessly.", "Putting build tools in dependencies."],
  oldQuiz: [18],
  quiz: [
    ["Which file pins exact versions?", ["package-lock.json", "package.json", "README", ".env"], "The lock file.", ["Ranges only.", "Docs.", "Secrets."]],
    ["^1.2.3 allows?", ["1.9.0", "2.0.0", "0.9.0", "Only 1.2.3"], "Same major.", ["New major.", "Older.", "Newer minors allowed."]],
    ["nodemon usually goes in?", ["devDependencies", "dependencies", "scripts only", ".env"], "Only for development.", ["Not needed in production.", "No.", "No."]],
    ["What should be in .gitignore?", ["node_modules", "package.json", "source code", "package-lock.json"], "It can be reinstalled.", ["Commit it.", "Commit it.", "Commit it."]],
    ["npx does?", ["Runs a package's command", "Deletes packages", "Updates Node", "Starts a database"], "Without global install.", ["No.", "No.", "No."]]
  ],
  outputs: [["npm start runs what?", `"scripts": { "start": "node index.js" }`, "node index.js"], ["~2.3.1 installs 2.4.0?", `"x": "~2.3.1"`, "No."]],
  exercise: { task: "Write a scripts block with start and dev.", start: ``, checks: [[/"scripts"\s*:/, "scripts"], [/"start"\s*:\s*"node/, "start"], [/"dev"\s*:/, "dev"]], solution: `"scripts": {\n  "start": "node server.js",\n  "dev": "node --watch server.js"\n}` },
  scenario: ["Works on your laptop, fails on the server after install. Check?", "Lock file committed, npm ci used, Node version, and missing env variables."],
  qa: { Beginner: [["★ What is npm?", "Node's package manager and registry."]], Intermediate: [["★ dependencies vs devDependencies?", "Needed to run against needed only to develop."]], Advanced: [["What is semantic versioning?", "major: breaking, minor: features, patch: fixes."]] },
  summary: ["package.json describes.", "Lock file pins.", "Ignore node_modules.", "Scripts run tasks."]
},
{
  id: "backend.modules", title: "CommonJS and ES modules in Node",
  simple: ["Node supports two module systems: the older require and the standard import."],
  subtopics: [
    ["CommonJS", ["module.exports and require.", "Loads synchronously.", "__dirname available."], `module.exports = { add };\nconst { add } = require("./math");`],
    ["ES modules", ["export and import.", "\"type\": \"module\" or .mjs.", "Top-level await."], `export const add = (a, b) => a + b;\nimport { add } from "./math.js";`],
    ["Types of module", ["Core: fs, path.", "Local: ./file.", "Third party: from node_modules."], `require("node:path");`]
  ],
  why: "Code must be split into files with clear interfaces.",
  analogy: "Two plug types: both give power; you need the matching socket or setting.",
  syntax: `require("x")  |  import x from "x"`,
  examples: [["Router file (CJS)", `const router = require("express").Router();\nmodule.exports = router;`, "Imported with require."], ["Same in ESM", `import { Router } from "express";\nconst router = Router();\nexport default router;`, "Needs type module."]],
  mistakes: ["Mixing without knowing interop.", "Omitting the .js extension in ESM.", "Reassigning exports instead of module.exports.", "Expecting __dirname in ESM."],
  quiz: [
    ["Which enables import in .js files?", ["\"type\": \"module\"", "\"esm\": true", "npm install import", "strict mode"], "In package.json.", ["Not a field.", "Not a package.", "Not enough."]],
    ["In ESM local imports need?", ["The file extension", "No path", "require", "A global"], "./math.js", ["Path needed.", "Not ESM.", "No."]],
    ["require caches modules?", ["Yes", "No", "Only JSON", "Only core"], "Runs once.", ["It does.", "All.", "All."]],
    ["exports = { a } in CJS does?", ["Exports nothing new", "Exports a", "Throws", "Makes it default"], "It only rebinds the local name.", ["Use module.exports.", "No error.", "No."]],
    ["Which is a core module?", ["path", "express", "mongoose", "cors"], "Ships with Node.", ["npm.", "npm.", "npm."]]
  ],
  outputs: [["Printed how many times 'load'?", `require("./a"); require("./a"); // a.js logs "load"`, "Once."], ["What is n?", `// a.js: exports.n = 5\nconst { n } = require("./a");`, "5"]],
  exercise: { task: "Export an add function with CommonJS and import it.", start: ``, checks: [[/module\.exports\s*=|exports\.add\s*=/, "Exports"], [/require\(\s*["']\.\//, "Requires local file"]], solution: `// math.js\nmodule.exports = { add: (a, b) => a + b };\n// app.js\nconst { add } = require("./math");` },
  scenario: ["'require is not defined' after adding type module. Why?", "The project is now ESM. Use import."],
  qa: { Beginner: [["★ require vs import?", "CommonJS against ES modules."]], Intermediate: [["★ Which is newer and why?", "ESM: the language standard, static analysis and tree shaking."]], Advanced: [["How do you get __dirname in ESM?", "import.meta.dirname in recent Node, or fileURLToPath(import.meta.url)."]] },
  summary: ["CJS: require.", "ESM: import.", "type: module.", "Modules are cached."]
},
{
  id: "backend.express", title: "Express.js basics",
  simple: ["Express is a small framework for Node that makes routes and middleware easy."],
  subtopics: [
    ["Start", ["Create app, add routes, listen."], `const express = require("express");\nconst app = express();\napp.get("/", (req, res) => res.send("Hi"));\napp.listen(3000);`],
    ["Body and static", ["express.json() reads JSON bodies.", "express.static serves files."], `app.use(express.json());\napp.use(express.static("public"));`],
    ["Responses", ["res.send, res.json, res.status, res.redirect."], `res.status(201).json({ id: 1 });`]
  ],
  why: "Plain http needs you to parse URLs and bodies yourself.",
  analogy: "A kitchen with appliances instead of only a fire.",
  syntax: `app.METHOD(path, handler)`,
  examples: [["Mini API", `const items = [];\napp.use(express.json());\napp.get("/items", (req, res) => res.json(items));\napp.post("/items", (req, res) => {\n  items.push(req.body);\n  res.status(201).json(req.body);\n});`, "List and add."], ["404 handler", `app.use((req, res) => res.status(404).json({ error: "Not found" }));`, "Put after all routes."]],
  mistakes: ["Missing express.json() (req.body undefined).", "Sending two responses.", "No return after an error response.", "404 handler before routes."],
  quiz: [
    ["req.body is undefined. Likely cause?", ["express.json() missing", "Wrong port", "No database", "GET used on server"], "Body parser needed.", ["Would not connect.", "Unrelated.", "Vague."]],
    ["'Cannot set headers after they are sent' means?", ["Two responses for one request", "No response", "Wrong method", "Bad JSON"], "Return after sending.", ["That hangs.", "404.", "400."]],
    ["res.json does?", ["Sends JSON with the right header", "Reads JSON", "Saves a file", "Validates"], "Serialises and sends.", ["That is express.json().", "No.", "No."]],
    ["Routes are matched?", ["In the order they are defined", "Alphabetically", "Randomly", "By length"], "First match wins.", ["No.", "No.", "No."]],
    ["Serve images from a folder?", ["express.static", "express.json", "res.render only", "app.listen"], "Static middleware.", ["Parses bodies.", "Templates.", "Starts server."]]
  ],
  outputs: [["GET /x response?", `app.get("/x", (req, res) => res.status(201).send("made"));`, "201 with body made."], ["Result?", `app.get("/a", (req,res) => { res.send("1"); res.send("2"); });`, "Client gets 1; server errors on the second send."]],
  exercise: { task: "Write GET /health returning { ok: true }.", start: ``, checks: [[/app\.get\(\s*["']\/health["']/, "Route"], [/res\.json\(\s*\{\s*ok\s*:\s*true/, "JSON ok"]], solution: `app.get("/health", (req, res) => res.json({ ok: true }));` },
  scenario: ["Every route returns 404, even valid ones. What might be wrong?", "The 404 middleware is registered before the routes, or the router prefix differs."],
  qa: { Beginner: [["★ What is Express?", "A minimal web framework for Node."]], Intermediate: [["★ How do you read JSON input?", "Use express.json() and read req.body."]], Advanced: [["How do you structure a large Express app?", "Routers, controllers, services and models."]] },
  summary: ["app.METHOD routes.", "express.json().", "One response per request.", "404 last."]
}]});

Object.assign(WRONG_NOTES, {
  "backend-3": ["Databases are still used.", "Errors still happen.", "There are users."],
  "backend-4": ["It is not storage.", "Not styling.", "It runs outside browsers."],
  "backend-18": ["That is in a database.", "Markup lives in html files.", "Logs are output."]
});
