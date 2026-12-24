// Backend Level 2: APIs
LEVELS.push({ subject: "backend", level: 2, name: "APIs", topics: [
{
  id: "backend.routing", title: "Routing, params and queries",
  simple: ["Routing decides which code handles which method and URL."],
  subtopics: [
    ["Parts of input", ["req.params: from the path (/users/:id).", "req.query: after ? .", "req.body: sent data.", "req.headers."], `GET /users/5?tab=posts\nreq.params.id === "5"\nreq.query.tab === "posts"`],
    ["Router", ["Group related routes."], `const r = express.Router();\nr.get("/:id", getUser);\napp.use("/users", r);`],
    ["Order", ["Specific before dynamic."], `app.get("/users/me", me);\napp.get("/users/:id", one);`]
  ],
  why: "An API has many addresses; each needs its handler.",
  analogy: "A post office sorting letters by address.",
  syntax: `app.get("/path/:param", handler)`,
  examples: [["Filter", `app.get("/products", (req, res) => {\n  const { category } = req.query;\n  res.json(all.filter(p => !category || p.category === category));\n});`, "/products?category=pen"], ["One item", `app.get("/products/:id", (req, res) => {\n  const p = all.find(x => x.id === Number(req.params.id));\n  if (!p) return res.status(404).json({ error: "Not found" });\n  res.json(p);\n});`, "Convert the string id."]],
  mistakes: ["Comparing a string param to a number.", "/users/:id placed above /users/me.", "Putting secrets in query strings.", "Not handling missing items."],
  oldQuiz: [6],
  quiz: [
    ["/search?q=pen: where is q?", ["req.query.q", "req.params.q", "req.body.q", "req.url.q"], "Query string.", ["Path parts.", "Body.", "No such field."]],
    ["Type of req.params.id?", ["String", "Number", "Boolean", "Object"], "URL text.", ["Convert it.", "No.", "No."]],
    ["/users/:id defined before /users/me. GET /users/me goes to?", [":id handler", "me handler", "404", "Both"], "First match, id='me'.", ["Never reached.", "It matches.", "Only one."]],
    ["app.use(\"/api\", router) with router.get(\"/x\") serves?", ["/api/x", "/x", "/router/x", "/api"], "Prefix added.", ["Needs prefix.", "No.", "No."]],
    ["Which suits an optional page number?", ["Query string", "Path param", "Header only", "Cookie"], "Modifies the list view.", ["Identifies resources.", "Unusual.", "No."]]
  ],
  outputs: [["Printed for /a/7?x=1?", `app.get("/a/:n", (req) => console.log(req.params.n + req.query.x));`, "71"], ["params.id === 5 for /u/5?", `req.params.id === 5`, "false"]],
  exercise: { task: "Write GET /books/:id that returns 404 when missing.", start: ``, checks: [[/\/books\/:id/, "Route param"], [/req\.params\.id/, "Reads id"], [/status\(\s*404\s*\)/, "404"]], solution: `app.get("/books/:id", (req, res) => {\n  const book = books.find(b => b.id === Number(req.params.id));\n  if (!book) return res.status(404).json({ error: "Not found" });\n  res.json(book);\n});` },
  scenario: ["A lookup by id always says not found although it exists. Why?", "The param is a string and the stored id is a number."],
  qa: { Beginner: [["★ Params vs query vs body?", "Path identity, URL options, sent data."]], Intermediate: [["How do you organise routes?", "express.Router per resource."]], Advanced: [["How do you version an API?", "A path prefix such as /v1 or a header."]] },
  summary: ["params, query, body.", "Strings.", "Order matters.", "Routers group."]
},
{
  id: "backend.middleware", title: "Middleware",
  simple: ["Middleware is a function that runs between the request and the final handler. It can change req and res, end the response or call next()."],
  subtopics: [
    ["Shape", ["(req, res, next).", "Error handlers take four arguments."], `function log(req, res, next) {\n  console.log(req.method, req.url);\n  next();\n}`],
    ["Where", ["app.use for all.", "Per route.", "Order matters."], `app.use(log);\napp.get("/me", requireAuth, me);`],
    ["Common ones", ["express.json, cors, helmet, logging, auth, rate limit."], `app.use(cors());\napp.use(helmet());`]
  ],
  why: "Shared tasks are written once instead of in every route.",
  analogy: "Airport checks before boarding.",
  syntax: `(req, res, next) => { ...; next(); }`,
  examples: [["Auth check", `function requireAuth(req, res, next) {\n  if (!req.headers.authorization) return res.status(401).json({ error: "Login" });\n  next();\n}`, "Stops early when missing."], ["Error handler", `app.use((err, req, res, next) => {\n  console.error(err);\n  res.status(500).json({ error: "Something went wrong" });\n});`, "Registered last."]],
  mistakes: ["Forgetting next().", "Calling next after responding.", "Error handler with three arguments.", "Wrong order (auth after the route)."],
  oldQuiz: [7], oldWritten: [2],
  quiz: [
    ["How does Express know an error handler?", ["It has four parameters", "Its name is error", "It is first", "It uses try"], "(err, req, res, next).", ["Name is irrelevant.", "It is last.", "No."]],
    ["next(err) does?", ["Jumps to error handlers", "Runs the next normal route", "Restarts", "Sends 200"], "Passing an argument means error.", ["Skipped.", "No.", "No."]],
    ["Middleware order is?", ["The order registered", "Alphabetical", "By size", "Random"], "Sequential.", ["No.", "No.", "No."]],
    ["To protect one route only?", ["Pass it before the handler", "app.use at the end", "Put it in HTML", "Use CSS"], "Per-route middleware.", ["Too late.", "No.", "No."]],
    ["Which adds security headers?", ["helmet", "morgan", "multer", "nodemon"], "Sets safe headers.", ["Logging.", "Uploads.", "Restarting."]]
  ],
  outputs: [["Order printed?", `app.use((q,r,n)=>{console.log(1); n(); console.log(3)});\napp.get("/",(q,r)=>{console.log(2); r.end()});`, "1 2 3"], ["A request with a middleware that does nothing?", `app.use((req, res, next) => {});`, "It hangs."]],
  exercise: { task: "Write a logger middleware that logs method and url.", start: ``, checks: [[/\(\s*req\s*,\s*res\s*,\s*next\s*\)/, "Signature"], [/req\.method/, "Method"], [/req\.url|req\.originalUrl/, "URL"], [/next\(\)/, "Calls next"]], solution: `function logger(req, res, next) {\n  console.log(req.method, req.url);\n  next();\n}\napp.use(logger);` },
  scenario: ["Every request hangs after adding your middleware. Why?", "It neither responds nor calls next()."],
  qa: { Beginner: [["★ What is middleware?", "A function in the request pipeline."]], Intermediate: [["★ Types of middleware?", "Application, router, built-in, third-party, error-handling."]], Advanced: [["How are async errors handled?", "Express 5 forwards rejected promises; in Express 4 catch and call next(err)."]] },
  summary: ["next() or respond.", "Order matters.", "4 args for errors.", "Reuse shared logic."]
},
{
  id: "backend.reqres", title: "Request and response",
  simple: ["A request says what the client wants; a response says what happened."],
  subtopics: [
    ["Request", ["Method, URL, headers, body."], `POST /login\nContent-Type: application/json\n\n{"email":"a@b.com"}`],
    ["Response", ["Status, headers, body."], `201 Created\nContent-Type: application/json\nSet-Cookie: sid=1\n\n{"id":1}`],
    ["Headers to know", ["Content-Type, Authorization, Cookie, Set-Cookie, Cache-Control, Location."], `Cache-Control: max-age=60`]
  ],
  why: "Every backend task is reading a request and building a response.",
  analogy: "A letter and its reply, with envelope details.",
  syntax: `req.method, req.headers, req.body → res.status().set().json()`,
  examples: [["Reading a header", `const token = req.headers.authorization?.split(" ")[1];`, "From 'Bearer abc'."], ["Setting headers", `res.status(201).set("Location", "/items/9").json({ id: 9 });`, "Tells where the new item is."]],
  mistakes: ["Wrong Content-Type.", "200 for failures.", "Huge responses.", "Returning password hashes."],
  quiz: [
    ["Where is a bearer token sent?", ["Authorization header", "URL fragment", "Content-Type", "Status line"], "Standard header.", ["Not sent.", "Describes body.", "Response only."]],
    ["Header telling the body format?", ["Content-Type", "Accept-Encoding", "Host", "Origin"], "application/json.", ["Compression.", "Server.", "Source site."]],
    ["GET requests normally carry data in?", ["The URL", "The body", "The status", "Set-Cookie"], "Params and query.", ["Not normally.", "Response.", "Response."]],
    ["Which header sets a cookie?", ["Set-Cookie", "Cookie", "Authorization", "Location"], "Server to browser.", ["Browser to server.", "Credentials.", "Redirect."]],
    ["What must never be returned to clients?", ["Password hashes", "Ids", "Names", "Timestamps"], "Sensitive.", ["Usually fine.", "Usually fine.", "Usually fine."]]
  ],
  outputs: [["Token value?", `"Bearer xyz".split(" ")[1]`, "xyz"], ["Status after res.json() with no status set?", `res.json({ error: "bad" })`, "200, which is misleading for an error."]],
  exercise: { task: "Respond 201 with a Location header for a new note.", start: ``, checks: [[/status\(\s*201\s*\)/, "201"], [/["']Location["']|res\.location/, "Location"], [/\.json\(/, "Body"]], solution: `res.status(201).set("Location", "/notes/5").json({ id: 5 });` },
  scenario: ["The frontend treats failed logins as success. Why might that be?", "The API returns 200 with an error message. Send 401."],
  qa: { Beginner: [["★ Parts of an HTTP request?", "Method, URL, headers, body."]], Intermediate: [["What is content negotiation?", "The client's Accept header asks for a format."]], Advanced: [["What is an ETag?", "A version tag so unchanged data returns 304."]] },
  summary: ["Read req, build res.", "Right status.", "Headers carry metadata.", "Hide sensitive fields."]
},
{
  id: "backend.rest", title: "REST API design",
  simple: ["Design URLs around resources and use HTTP methods for actions, so the API is predictable."],
  subtopics: [
    ["Naming", ["Plural nouns.", "Nesting for ownership.", "Filters in query."], `/users/1/orders?status=open`],
    ["Consistency", ["Same success and error shapes.", "Versioning.", "Documentation (OpenAPI)."], `{ "data": [...], "page": 1 }\n{ "error": { "message": "..." } }`],
    ["Idempotency and safety", ["GET is safe.", "PUT and DELETE are idempotent."], `PUT /users/1`]
  ],
  why: "Other developers must understand it quickly.",
  analogy: "A well labelled filing cabinet.",
  syntax: `GET /things · POST /things · GET|PATCH|DELETE /things/:id`,
  examples: [["Notes API", `GET /notes\nPOST /notes\nPATCH /notes/:id\nDELETE /notes/:id`, "Predictable."], ["Error shape", `res.status(422).json({ error: { field: "email", message: "Invalid" } });`, "Easy to show in forms."]],
  mistakes: ["Verbs in paths.", "Everything as POST.", "No documentation.", "Breaking changes without a new version."],
  oldQuiz: [8], oldWritten: [1],
  quiz: [
    ["Which is safe (does not change data)?", ["GET", "POST", "PATCH", "DELETE"], "Read only.", ["Creates.", "Updates.", "Removes."]],
    ["Good nested path for a post's comments?", ["/posts/3/comments", "/getComments?post=3&do=1", "/comments_of_post_3", "/posts.comments"], "Shows ownership.", ["Verb.", "Not a pattern.", "No."]],
    ["OpenAPI is used for?", ["Describing and documenting APIs", "Encrypting", "Hosting", "Styling"], "Swagger tools.", ["No.", "No.", "No."]],
    ["DELETE on success often returns?", ["204", "201", "100", "301"], "No content.", ["Created.", "Continue.", "Moved."]],
    ["When add /v2?", ["When a change breaks existing clients", "Every deploy", "For each route", "Never"], "Protect old clients.", ["No.", "No.", "Sometimes needed."]]
  ],
  outputs: [["DELETE twice: second status usually?", `DELETE /notes/1 (again)`, "404 or 204; the data state is the same."], ["POST twice?", `POST /notes`, "Two notes."]],
  exercise: { task: "Design CRUD routes for /students.", start: ``, checks: [[/GET\s+\/students\b/i, "List"], [/POST\s+\/students\b/i, "Create"], [/(PUT|PATCH)\s+\/students\/:id/i, "Update"], [/DELETE\s+\/students\/:id/i, "Delete"]], solution: `GET /students\nGET /students/:id\nPOST /students\nPATCH /students/:id\nDELETE /students/:id` },
  scenario: ["An old mobile app breaks after your API change. What should you have done?", "Keep the old contract or add a new version and deprecate gradually."],
  qa: { Beginner: [["★ What makes an API RESTful?", "Resources, HTTP methods, stateless requests, status codes."]], Intermediate: [["★ What is idempotency?", "Repeating a request has the same effect as once."]], Advanced: [["How do you make POST safe to retry?", "An idempotency key stored by the server."]] },
  summary: ["Nouns, plural.", "Consistent shapes.", "Version breaking changes.", "Document."]
},
{
  id: "backend.crud", title: "CRUD operations",
  simple: ["Create, Read, Update, Delete: the four basic data actions, mapped to POST, GET, PUT/PATCH and DELETE."],
  subtopics: [
    ["In Express with a model", ["Validate input.", "Handle not found.", "Return the right status."], `app.post("/todos", async (req, res) => res.status(201).json(await Todo.create(req.body)));\napp.get("/todos", async (req, res) => res.json(await Todo.find()));\napp.patch("/todos/:id", async (req, res) => res.json(await Todo.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })));\napp.delete("/todos/:id", async (req, res) => { await Todo.findByIdAndDelete(req.params.id); res.sendStatus(204); });`],
    ["Safety", ["Pick allowed fields, do not pass req.body blindly.", "Check ownership."], `const { title, done } = req.body;`]
  ],
  why: "Most applications are CRUD with rules on top.",
  analogy: "A contacts app: add, view, edit, remove.",
  syntax: `Create→POST · Read→GET · Update→PATCH/PUT · Delete→DELETE`,
  examples: [["Ownership check", `const todo = await Todo.findOneAndDelete({ _id: req.params.id, user: req.user.id });\nif (!todo) return res.sendStatus(404);`, "Only the owner's item."], ["Allowed fields", `const user = await User.create({ name, email });`, "A client cannot set role: admin."]],
  mistakes: ["Mass assignment.", "No 404.", "No validation on update.", "Hard deleting what should be recoverable."],
  oldQuiz: [0],
  quiz: [
    ["U in CRUD maps to?", ["PUT or PATCH", "GET", "POST only", "HEAD"], "Update.", ["Read.", "Create.", "Headers only."]],
    ["Mass assignment risk?", ["Users set fields they should not", "Slow queries", "No indexes", "Bad CSS"], "Whitelist fields.", ["No.", "No.", "No."]],
    ["findByIdAndUpdate returns the new document with?", ["{ new: true }", "{ latest: true }", "No option needed", "{ upsert: true }"], "Default returns the old one.", ["Not an option.", "Returns old.", "Inserts if missing."]],
    ["Soft delete means?", ["Marking as deleted but keeping it", "Deleting slowly", "Deleting from cache only", "Clearing one field"], "Recoverable.", ["No.", "No.", "No."]],
    ["Validation on update in Mongoose needs?", ["runValidators: true", "Nothing", "A new schema", "lean()"], "Off by default for updates.", ["Skipped otherwise.", "No.", "Plain objects."]]
  ],
  outputs: [["Body {title:\"a\", role:\"admin\"} saved with create(req.body) on a schema with role?", `await User.create(req.body)`, "The role is set: a security hole."], ["Delete a missing id?", `await Todo.findByIdAndDelete(badId)`, "Returns null; send 404."]],
  exercise: { task: "Write a create route that only accepts title.", start: ``, checks: [[/\.post\(/, "POST"], [/const\s*\{\s*title\s*\}\s*=\s*req\.body/, "Picks title"], [/201/, "201"]], solution: `app.post("/todos", async (req, res) => {\n  const { title } = req.body;\n  if (!title) return res.status(400).json({ error: "Title required" });\n  res.status(201).json(await Todo.create({ title }));\n});` },
  scenario: ["A user made themselves admin by adding a field to the signup body. Fix?", "Pick allowed fields and set role on the server."],
  qa: { Beginner: [["★ What is CRUD?", "Create, read, update, delete."]], Intermediate: [["★ How do you secure update and delete?", "Authenticate, check ownership or role, validate."]], Advanced: [["How do you handle concurrent updates?", "Version fields (optimistic locking) or atomic operators."]] },
  summary: ["Map to methods.", "Validate.", "Check owner.", "Pick fields."]
},
{
  id: "backend.status", title: "HTTP status codes",
  simple: ["The status code tells the client the result in three digits."],
  subtopics: [
    ["Families", ["1xx info, 2xx success, 3xx redirect, 4xx client error, 5xx server error."], `2 = ok · 4 = you · 5 = me`],
    ["Common", ["200 OK, 201 Created, 204 No Content.", "301 moved, 302 found, 304 not modified."], `res.sendStatus(204)`],
    ["Errors", ["400 bad request, 401 unauthenticated, 403 forbidden, 404 not found, 409 conflict, 422 invalid data, 429 too many, 500 server, 503 unavailable."], `res.status(409).json({ error: "Email exists" })`]
  ],
  why: "Clients decide what to do from the code without reading the text.",
  analogy: "Traffic lights for requests.",
  syntax: `res.status(code)`,
  examples: [["Signup responses", `201 created · 400 missing field · 409 email used · 500 crash`, "Each case distinct."], ["Auth", `401: log in · 403: you may not`, "Different actions for the client."]],
  mistakes: ["200 with error text.", "401 and 403 swapped.", "500 for user mistakes.", "Leaking stack traces with 500."],
  oldQuiz: [1, 2],
  quiz: [
    ["Email already registered?", ["409", "201", "204", "302"], "Conflict.", ["Created.", "No content.", "Redirect."]],
    ["Too many requests?", ["429", "404", "401", "503 only"], "Rate limit.", ["Missing.", "Auth.", "Outage."]],
    ["Permanent redirect?", ["301", "302", "200", "400"], "Moved permanently.", ["Temporary.", "OK.", "Bad request."]],
    ["Browser cache still valid?", ["304", "204", "201", "409"], "Not modified.", ["No content.", "Created.", "Conflict."]],
    ["Logged-in normal user opens admin API?", ["403", "401", "404 always", "200"], "Known but not allowed.", ["Not identity failure.", "Sometimes to hide, but 403 is standard.", "No."]]
  ],
  outputs: [["Status family for a database crash?", `throw new Error("db")`, "5xx (500)."], ["Status for invalid JSON body?", `POST /x  "{bad"`, "400."]],
  exercise: { task: "Write codes: created, no content, bad request, unauthenticated, forbidden, not found.", start: ``, checks: [[/201/, "created"], [/204/, "no content"], [/400/, "bad request"], [/401/, "unauthenticated"], [/403/, "forbidden"], [/404/, "not found"]], solution: `201, 204, 400, 401, 403, 404` },
  scenario: ["Monitoring shows no errors, yet users fail to save. What is likely?", "Errors are returned with status 200. Use proper codes."],
  qa: { Beginner: [["★ Name common status codes.", "200, 201, 400, 401, 403, 404, 500."]], Intermediate: [["★ 401 vs 403?", "Not authenticated against not permitted."]], Advanced: [["400 vs 422?", "Malformed request against well formed but semantically invalid."]] },
  summary: ["2xx success.", "4xx client.", "5xx server.", "Be precise."]
},
{
  id: "backend.postman", title: "API testing with Postman",
  simple: ["Postman (or curl) sends requests to your API without a frontend, so you can test it."],
  subtopics: [
    ["Using it", ["Choose method and URL.", "Set headers, body and auth.", "Read status, body and time."], `curl -X POST http://localhost:3000/todos \\\n  -H "Content-Type: application/json" \\\n  -d '{"title":"a"}'`],
    ["Organising", ["Collections.", "Environment variables such as {{baseUrl}}.", "Tests in scripts."], `pm.test("status 201", () => pm.response.to.have.status(201));`],
    ["What to test", ["Success, missing fields, wrong types, no auth, not found."], `happy path + failures`]
  ],
  why: "Find backend bugs before connecting the UI.",
  analogy: "Testing a tap before connecting the washing machine.",
  syntax: `curl -i URL`,
  examples: [["GET with header", `curl -i -H "Authorization: Bearer TOKEN" http://localhost:3000/me`, "-i shows status and headers."], ["Delete", `curl -X DELETE http://localhost:3000/todos/1 -i`, "Expect 204."]],
  mistakes: ["Testing only the success case.", "Forgetting Content-Type.", "Committing real tokens in exported collections.", "Testing only through the UI."],
  quiz: [
    ["Postman is used to?", ["Send and test API requests", "Host a site", "Style pages", "Store passwords for users"], "API client.", ["No.", "No.", "No."]],
    ["curl -X sets?", ["The method", "A header", "The body", "The output file"], "Request method.", ["-H.", "-d.", "-o."]],
    ["Why environments?", ["Switch URL and tokens between local and production", "To encrypt", "To format JSON", "To deploy"], "Variables.", ["No.", "No.", "No."]],
    ["API works in Postman but not the browser. Likely?", ["CORS", "Database down", "Wrong password", "Port closed"], "Browser-only rule.", ["Would fail in both.", "Both.", "Both."]],
    ["Which case is often missed?", ["Invalid input", "A valid request", "Reading a list", "Server running"], "Failure paths.", ["Usually tested.", "Usually.", "Obvious."]]
  ],
  outputs: [["Flag that shows response headers?", `curl ___ http://localhost:3000`, "-i"], ["-d without -X uses which method?", `curl -d "a=1" URL`, "POST."]],
  exercise: { task: "Write a curl POST with a JSON body to /users.", start: ``, checks: [[/curl/, "curl"], [/(-X\s+POST|-d|--json)/, "POST"], [/(Content-Type:\s*application\/json|--json)/, "JSON header"], [/\/users/, "/users"]], solution: `curl -X POST http://localhost:3000/users -H "Content-Type: application/json" -d '{"name":"S"}'` },
  scenario: ["The frontend team says your API fails. How do you isolate it?", "Reproduce the same request in Postman, compare headers and body, check server logs."],
  qa: { Beginner: [["★ How do you test an API?", "Postman or curl, checking status and body for success and failure."]], Intermediate: [["What is a collection?", "A saved group of requests."]], Advanced: [["How do you automate API tests?", "Test runners with supertest, or Newman in CI."]] },
  summary: ["Test without UI.", "Cover failures.", "Use environments.", "Never share tokens."]
}]});

Object.assign(WRONG_NOTES, {
  "backend-0": ["GET reads.", "DELETE removes.", "HEAD reads headers."],
  "backend-1": ["Means not allowed.", "Means not found.", "Means server error."],
  "backend-2": ["Success.", "Redirect.", "Client error."],
  "backend-6": ["Query holds ?key=value.", "Body holds sent data.", "res is the response."],
  "backend-7": ["Returning does not continue the chain.", "Nothing restarts.", "Doing nothing hangs."],
  "backend-8": ["Verb and query style.", "Verb in URL.", "Meaningless."]
});
