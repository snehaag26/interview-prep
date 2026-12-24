// Backend Level 5: structure and production
LEVELS.push({ subject: "backend", level: 5, name: "Production", topics: [
{
  id: "backend.mvc", title: "MVC structure",
  simple: ["MVC separates data (Model), presentation (View) and request logic (Controller). In APIs the view is usually the JSON response."],
  subtopics: [
    ["Folders", ["routes, controllers, services, models, middleware."], `routes/users.js → controllers/users.js → models/User.js`],
    ["Responsibilities", ["Route: URL mapping.", "Controller: read request, send response.", "Service: business rules.", "Model: data."], `router.post("/", createUser);`],
    ["Benefits", ["Testable and easy to find code."], `thin controllers, clear services`]
  ],
  why: "One huge server file becomes unmanageable.",
  analogy: "Restaurant: waiter (controller), kitchen (service), pantry (model).",
  syntax: `route → controller → service → model`,
  examples: [["Controller", `exports.createUser = async (req, res) => {\n  const user = await userService.create(req.body);\n  res.status(201).json(user);\n};`, "No database details here."], ["Route file", `const router = require("express").Router();\nrouter.post("/", controller.createUser);`, "Only mapping."]],
  mistakes: ["Business logic in routes.", "Models sending responses.", "Over-layering tiny apps.", "Circular imports."],
  quiz: [
    ["Which layer talks to the database?", ["Model", "View", "Route", "CSS"], "Data layer.", ["Presentation.", "Mapping.", "No."]],
    ["The controller should?", ["Handle the request and response", "Define schemas", "Style pages", "Hold all SQL"], "Coordinates.", ["Model.", "View/CSS.", "Model or repository."]],
    ["In a JSON API the view is?", ["The JSON output", "A database view", "The router", "The model"], "Representation.", ["Different meaning.", "No.", "No."]],
    ["Why a service layer?", ["Reuse and test business rules", "Make URLs", "Parse CSS", "Replace models"], "Independent of HTTP.", ["Router.", "No.", "No."]],
    ["Where does /users → handler mapping live?", ["Routes", "Models", "Views", ".env"], "Router files.", ["Data.", "Output.", "Config."]]
  ],
  outputs: [["Where should a discount rule go?", `applyDiscount(cart)`, "In a service."], ["Where is required: true declared?", `name: { type: String, required: true }`, "In the model."]],
  exercise: { task: "Write a controller getBook and its route.", start: ``, checks: [[/getBook/, "getBook"], [/async\s*\(\s*req\s*,\s*res/, "Controller signature"], [/router\.get\(\s*["']\/:id["']\s*,/, "Route wired"]], solution: `const getBook = async (req, res) => {\n  const book = await Book.findById(req.params.id);\n  if (!book) return res.sendStatus(404);\n  res.json(book);\n};\nrouter.get("/:id", getBook);` },
  scenario: ["server.js has 900 lines. How do you refactor?", "Split routers by resource, move handlers to controllers, rules to services, keep behaviour covered by tests."],
  qa: { Beginner: [["★ What is MVC?", "Model, View, Controller separation."]], Intermediate: [["How do you structure an Express project?", "Routes, controllers, services, models, middleware, config."]], Advanced: [["Monolith vs microservices?", "One deployable against many services; start monolith."]] },
  summary: ["Separate concerns.", "Thin controllers.", "Rules in services.", "Data in models."]
},
{
  id: "backend.errors", title: "Error handling and logging",
  simple: ["Catch errors, send a safe response, and record details so you can fix them."],
  subtopics: [
    ["Central handler", ["One place for 500s."], `app.use((err, req, res, next) => {\n  console.error(err);\n  res.status(err.status || 500).json({ error: err.status ? err.message : "Server error" });\n});`],
    ["Async errors", ["try/catch or a wrapper (Express 4).", "Express 5 catches rejected promises."], `const wrap = fn => (req, res, next) => fn(req, res, next).catch(next);`],
    ["Process level", ["Log unhandled rejections and restart safely."], `process.on("unhandledRejection", e => { log(e); process.exit(1); });`],
    ["Logging", ["Levels, request ids, no secrets."], `logger.info({ route, ms })`]
  ],
  why: "Unhandled errors crash servers or leak information.",
  analogy: "A hospital triage desk for every emergency.",
  syntax: `next(error) → error middleware`,
  examples: [["Custom error", `class AppError extends Error { constructor(msg, status) { super(msg); this.status = status; } }\nthrow new AppError("Not found", 404);`, "Handled centrally."], ["Catch in route", `app.get("/x", async (req, res, next) => {\n  try { res.json(await load()); } catch (e) { next(e); }\n});`, "Forwards to the handler."]],
  mistakes: ["Swallowing errors.", "Sending stack traces.", "Logging passwords or tokens.", "No handler for async errors."],
  quiz: [
    ["Express 4 async route throws without catch?", ["Unhandled rejection; request hangs", "Auto 500", "Auto 404", "Nothing happens ever"], "Wrap or try/catch.", ["Express 5 does.", "No.", "It logs a rejection."]],
    ["Where is the error handler registered?", ["After routes", "Before express()", "In package.json", "In the model"], "Last middleware.", ["Impossible.", "No.", "No."]],
    ["What should not be logged?", ["Passwords and tokens", "Route names", "Durations", "Status codes"], "Sensitive.", ["Useful.", "Useful.", "Useful."]],
    ["A 4xx vs 5xx error in logs?", ["Client mistake vs server fault", "Same", "4xx is worse", "5xx is normal"], "Alert mostly on 5xx.", ["Different.", "No.", "No."]],
    ["Why a request id?", ["Trace one request through logs", "Encrypt it", "Speed it up", "Authorise it"], "Debugging.", ["No.", "No.", "No."]]
  ],
  outputs: [["Status sent?", `next(new AppError("x", 409)) // handler uses err.status`, "409."], ["And a normal Error?", `next(new Error("db"))`, "500 with a generic message."]],
  exercise: { task: "Write an error middleware.", start: ``, checks: [[/\(\s*err\s*,\s*req\s*,\s*res\s*,\s*next\s*\)/, "Four arguments"], [/status\(/, "Sends status"], [/(console\.error|logger\.)/, "Logs"]], solution: `app.use((err, req, res, next) => {\n  console.error(err);\n  res.status(500).json({ error: "Something went wrong" });\n});` },
  scenario: ["The server restarts several times a day. How do you investigate?", "Read logs for the crash, check unhandled rejections, memory, and add monitoring."],
  qa: { Beginner: [["★ How do you handle errors in Express?", "try/catch and an error middleware."]], Intermediate: [["What is a good error response?", "Right status, clear safe message, consistent shape."]], Advanced: [["Operational vs programmer errors?", "Expected failures to handle against bugs to fix."]] },
  summary: ["Central handler.", "Catch async.", "Safe messages.", "Log usefully."]
},
{
  id: "backend.pagination", title: "Pagination and filtering",
  simple: ["Return data in small pages and let clients filter and sort."],
  subtopics: [
    ["Offset pagination", ["page and limit; skip = (page-1)*limit."], `?page=2&limit=10`],
    ["Cursor pagination", ["Use the last seen id; stable and fast."], `find({ _id: { $gt: cursor } }).limit(10)`],
    ["Filtering and sorting", ["Whitelist fields.", "Cap the limit."], `const limit = Math.min(Number(req.query.limit) || 10, 100);`]
  ],
  why: "Sending thousands of records is slow and costly.",
  analogy: "Pages of a catalogue instead of one giant scroll.",
  syntax: `.skip((page - 1) * limit).limit(limit)`,
  examples: [["Endpoint", `const page = Math.max(Number(req.query.page) || 1, 1);\nconst limit = 10;\nconst items = await Item.find().sort({ createdAt: -1 }).skip((page-1)*limit).limit(limit);\nconst total = await Item.countDocuments();\nres.json({ items, page, pages: Math.ceil(total/limit) });`, "Includes page count."], ["Search", `const q = req.query.status ? { status: req.query.status } : {};`, "Only allowed filters."]],
  mistakes: ["No maximum limit.", "Large skips.", "Unsorted pagination.", "Passing req.query directly to the database."],
  quiz: [
    ["page 3, limit 20: skip?", ["40", "60", "20", "3"], "(3-1)*20.", ["That skips page 3.", "Page 2.", "No."]],
    ["Why cap limit?", ["Stop huge requests", "Save CSS", "Increase errors", "Required by HTTP"], "Protects the server.", ["No.", "No.", "No."]],
    ["Cursor pagination is better when?", ["Data is large and changing", "There are 5 rows", "You need page 999 jumps", "Never"], "No skipping or duplicates.", ["Unneeded.", "Offset suits jumps.", "Often better."]],
    ["Why sort before paginating?", ["Stable order between pages", "Encryption", "Smaller JSON", "Required by REST"], "Otherwise items repeat.", ["No.", "No.", "No."]],
    ["101 items, 10 per page: pages?", ["11", "10", "101", "12"], "Ceil.", ["Loses one.", "No.", "No."]]
  ],
  outputs: [["skip for page=1?", `(page - 1) * limit`, "0"], ["limit=10000 with cap 100?", `Math.min(10000, 100)`, "100"]],
  exercise: { task: "Read page and limit safely and compute skip.", start: ``, checks: [[/req\.query\.page/, "page"], [/Math\.min\(/, "Caps limit"], [/\(\s*page\s*-\s*1\s*\)\s*\*\s*limit/, "skip"]], solution: `const page = Math.max(Number(req.query.page) || 1, 1);\nconst limit = Math.min(Number(req.query.limit) || 10, 100);\nconst skip = (page - 1) * limit;` },
  scenario: ["The products page takes 6 seconds with 20,000 items. Fix?", "Paginate, index sort and filter fields, select only needed fields."],
  qa: { Beginner: [["★ What is pagination?", "Splitting results into pages."]], Intermediate: [["★ How do you implement it?", "page/limit with skip and limit, plus total."]], Advanced: [["Offset vs cursor?", "Cursor is faster at depth and stable under inserts."]] },
  summary: ["page and limit.", "Cap size.", "Sort and index.", "Cursor for large data."]
},
{
  id: "backend.uploads", title: "File uploads",
  simple: ["Files are sent as multipart/form-data. Validate them and store them safely, usually in object storage."],
  subtopics: [
    ["Multer", ["Middleware for multipart.", "Limits and filters."], `const upload = multer({ dest: "tmp/", limits: { fileSize: 2e6 } });\napp.post("/avatar", upload.single("avatar"), handler);`],
    ["Safety", ["Check type and size.", "Rename files.", "Never execute uploads."], `if (!["image/png","image/jpeg"].includes(req.file.mimetype)) return res.sendStatus(415);`],
    ["Storage", ["S3, Cloudinary; save the URL in the database."], `{ avatarUrl: "https://cdn/x.jpg" }`]
  ],
  why: "Profile photos and documents are common features, and risky.",
  analogy: "A parcel counter that weighs and inspects before storing.",
  syntax: `upload.single("field")`,
  examples: [["Frontend", `const data = new FormData();\ndata.append("avatar", file);\nfetch("/avatar", { method: "POST", body: data });`, "Do not set Content-Type yourself."], ["Server", `app.post("/avatar", upload.single("avatar"), (req, res) => res.json({ size: req.file.size }));`, "req.file holds info."]],
  mistakes: ["No size limit.", "Trusting the file extension.", "Saving on an ephemeral server disk.", "Keeping the user's file name."],
  quiz: [
    ["Encoding for uploads?", ["multipart/form-data", "application/json", "text/css", "urlencoded only"], "Binary parts.", ["Text only.", "Wrong.", "Poor for files."]],
    ["Multer puts the file in?", ["req.file", "req.body.file", "req.query", "res.file"], "Single upload.", ["Text fields.", "URL.", "Response."]],
    ["Why not store on a serverless disk?", ["It is not persistent", "It is too big", "It is public", "It is encrypted"], "Files vanish.", ["No.", "No.", "No."]],
    ["With FormData, Content-Type?", ["Let the browser set it", "Set application/json", "Set text/plain", "Leave the body empty"], "It adds the boundary.", ["Breaks.", "Breaks.", "No."]],
    ["Best for the database?", ["Store the file URL", "Store huge base64 strings", "Store nothing", "Store in cookies"], "Small records.", ["Bloats.", "Lose it.", "Impossible."]]
  ],
  outputs: [["File 5MB with limit 2MB?", `limits: { fileSize: 2e6 }`, "Rejected with a multer error."], ["Field name differs from upload.single?", `append("photo")  vs  single("avatar")`, "Unexpected field error."]],
  exercise: { task: "Accept one image \"photo\" up to 1MB.", start: ``, checks: [[/multer\(/, "multer"], [/fileSize\s*:\s*(1e6|1000000|1048576|1\s*\*\s*1024\s*\*\s*1024)/, "1MB"], [/upload\.single\(\s*["']photo["']/, "Field photo"]], solution: `const upload = multer({ dest: "tmp/", limits: { fileSize: 1e6 } });\napp.post("/photo", upload.single("photo"), (req, res) => res.sendStatus(201));` },
  scenario: ["Uploaded photos disappear after redeploy. Why?", "They were on the server's temporary disk. Use object storage."],
  qa: { Beginner: [["★ How do you upload files in Express?", "multipart form data with multer."]], Intermediate: [["★ What do you validate?", "Size, type, count, and name."]], Advanced: [["What is a signed upload URL?", "A temporary permission letting the client upload straight to storage."]] },
  summary: ["multipart.", "Limit and check.", "Object storage.", "Save URLs."]
},
{
  id: "backend.deploy", title: "Deployment, environment and performance",
  simple: ["Deployment puts your app on a server others can reach, with configuration kept outside the code."],
  subtopics: [
    ["Environment", ["PORT and secrets from env.", "NODE_ENV=production."], `app.listen(process.env.PORT || 3000);`],
    ["Where", ["Frontend: Vercel, Netlify.", "API: Render, Railway, a VM.", "DB: MongoDB Atlas."], `frontend → API → Atlas`],
    ["After deploy", ["Logs, health check, CORS origin, HTTPS."], `GET /health → 200`],
    ["Speed", ["Indexes, pagination, caching, compression, fewer queries."], `app.use(compression());`]
  ],
  why: "A project only counts when others can use it.",
  analogy: "Opening your shop on a street instead of at home.",
  syntax: `git push → build → start → health check`,
  examples: [["Config", `const { PORT = 3000, DB_URL } = process.env;\nif (!DB_URL) throw new Error("DB_URL missing");`, "Fail fast."], ["Simple cache", `const cache = new Map();\nif (cache.has(key)) return res.json(cache.get(key));`, "Avoids repeat work."]],
  mistakes: ["Hardcoded localhost URLs.", "Missing env vars on the host.", "No logs.", "Database IP not allowed."],
  oldWritten: [7],
  quiz: [
    ["The port on a host should be?", ["Read from process.env.PORT", "Always 3000", "80 in code", "Random"], "The platform assigns it.", ["Fails on many hosts.", "Fragile.", "No."]],
    ["Frontend calls localhost:5000 after deploy. Result?", ["It fails for users", "It works", "It is faster", "It uses HTTPS"], "localhost is the user's machine.", ["No.", "No.", "No."]],
    ["A health check route is for?", ["Monitoring that the app is up", "Login", "Uploads", "Styling"], "Simple 200.", ["No.", "No.", "No."]],
    ["Caching helps when?", ["Data is read often and changes rarely", "Every value must be real time", "Writes only", "No traffic"], "Reuse results.", ["Stale risk.", "No.", "No."]],
    ["First step for a slow API?", ["Measure with logs or profiling", "Buy a bigger server", "Rewrite it", "Remove auth"], "Find the bottleneck.", ["Guessing.", "Drastic.", "Unsafe."]]
  ],
  outputs: [["PORT unset. Listens on?", `app.listen(process.env.PORT || 3000)`, "3000"], ["DB_URL missing with the fail-fast check?", `if (!DB_URL) throw new Error()`, "The app stops at startup with a clear error."]],
  exercise: { task: "Start the server on the env port with a fallback and a health route.", start: ``, checks: [[/process\.env\.PORT\s*(\|\||\?\?)\s*\d+/, "Port with fallback"], [/\/health/, "Health route"], [/listen\(/, "listen"]], solution: `app.get("/health", (req, res) => res.sendStatus(200));\napp.listen(process.env.PORT || 3000);` },
  scenario: ["Works locally but 500 after deploy. Steps?", "Read host logs, check env vars, database access, Node version and build output."],
  qa: { Beginner: [["★ How did you deploy your project?", "Name the hosts for frontend, API and database, and how env vars were set."]], Intermediate: [["★ How do you improve API performance?", "Indexes, pagination, caching, parallel queries, compression."]], Advanced: [["What is CI/CD?", "Automatic test and deploy on each change."]] },
  summary: ["Config from env.", "Health and logs.", "No localhost.", "Measure before tuning."]
}]});
