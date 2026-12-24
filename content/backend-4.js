// Backend Level 4: authentication and security
LEVELS.push({ subject: "backend", level: 4, name: "Auth and security", topics: [
{
  id: "backend.auth", title: "Authentication and authorization",
  simple: ["Authentication checks who you are. Authorization checks what you may do."],
  subtopics: [
    ["Order", ["Authenticate first, then authorise."], `request → who? (401) → allowed? (403) → action`],
    ["Methods", ["Sessions with cookies.", "Tokens such as JWT.", "OAuth: sign in with Google."], `Authorization: Bearer <token>`],
    ["Roles and ownership", ["Role checks: admin.", "Ownership: is this yours?"], `const can = req.user.role === "admin" || post.author.equals(req.user.id);`]
  ],
  why: "Data must be reachable only by the right people.",
  analogy: "ID card at the gate (authentication); which rooms it opens (authorisation).",
  syntax: `requireAuth, requireRole("admin")`,
  examples: [["Role middleware", `const requireRole = role => (req, res, next) =>\n  req.user?.role === role ? next() : res.sendStatus(403);`, "Reusable."], ["Ownership", `if (order.userId !== req.user.id) return res.sendStatus(403);`, "Checks the record."]],
  mistakes: ["Only hiding buttons in the UI.", "Trusting a role sent by the client.", "No ownership check.", "Vague mix of 401 and 403."],
  oldQuiz: [10], oldWritten: [4],
  quiz: [
    ["Checking a password is?", ["Authentication", "Authorization", "Encryption", "Validation only"], "Identity.", ["Permission.", "Hashing differs.", "More than that."]],
    ["Hiding the delete button is enough?", ["No, the server must check", "Yes", "Yes on mobile", "Only with HTTPS"], "Requests can be crafted.", ["No.", "No.", "No."]],
    ["IDOR means?", ["Accessing another user's object by changing an id", "A database type", "A login method", "A CSS bug"], "Missing ownership check.", ["No.", "No.", "No."]],
    ["OAuth lets?", ["Users sign in through another provider", "You store their password", "Skip authorisation", "Disable sessions"], "Delegated access.", ["You never see it.", "No.", "No."]],
    ["Where should the user's role come from?", ["Server data or a verified token", "Request body", "Query string", "localStorage flag"], "Trusted source.", ["Forgeable.", "Forgeable.", "Forgeable."]]
  ],
  outputs: [["No token on a protected route?", `GET /me`, "401."], ["User token on admin route?", `GET /admin`, "403."]],
  exercise: { task: "Write requireAdmin middleware.", start: ``, checks: [[/role\s*!?==\s*["']admin["']/, "Checks role"], [/403/, "403"], [/next\(\)/, "next"]], solution: `function requireAdmin(req, res, next) {\n  if (req.user?.role !== "admin") return res.sendStatus(403);\n  next();\n}` },
  scenario: ["A user sees another's invoice by changing the URL number. Fix?", "Query by id and owner together and return 404/403 otherwise."],
  qa: { Beginner: [["★ Authentication vs authorization?", "Identity against permissions."]], Intermediate: [["★ Session vs token auth?", "Server stores session state against a self-contained signed token."]], Advanced: [["What is RBAC?", "Role-based access control: permissions attached to roles."]] },
  summary: ["Who, then what.", "401 vs 403.", "Check ownership.", "Server decides."]
},
{
  id: "backend.hashing", title: "Password hashing and bcrypt",
  simple: ["Never store passwords. Store a slow, salted hash. At login, hash and compare."],
  subtopics: [
    ["Hashing vs encryption", ["Hashing is one way.", "Encryption can be reversed with a key."], `password → hash (cannot go back)`],
    ["Salt and cost", ["Salt makes equal passwords differ.", "Cost makes guessing slow."], `bcrypt.hash(password, 12)`],
    ["Login", ["Compare with bcrypt.compare.", "Same message for wrong email or password."], `const ok = user && await bcrypt.compare(password, user.hash);\nif (!ok) return res.status(401).json({ error: "Invalid credentials" });`]
  ],
  why: "If the database leaks, users' passwords should not be readable.",
  analogy: "A smoothie: you can compare recipes' results but not get the fruit back.",
  syntax: `await bcrypt.hash(pw, 12); await bcrypt.compare(pw, hash);`,
  examples: [["Signup", `const hash = await bcrypt.hash(password, 12);\nawait User.create({ email, passwordHash: hash });`, "Only the hash is saved."], ["Login", `const match = await bcrypt.compare(password, user.passwordHash);`, "true or false."]],
  mistakes: ["Plain text or MD5/SHA-1.", "Comparing by re-hashing and ===.", "Forgetting await (a promise is truthy).", "Logging passwords."],
  oldQuiz: [9],
  quiz: [
    ["Why a salt?", ["Same passwords get different hashes", "To make hashes reversible", "To shorten them", "To encrypt the database"], "Stops precomputed tables.", ["Never reversible.", "No.", "No."]],
    ["Two bcrypt hashes of one password are?", ["Different", "Identical", "Empty", "Reversed"], "Random salt.", ["Salted.", "No.", "No."]],
    ["Higher cost factor means?", ["Slower to compute and to attack", "Faster login", "Shorter hash", "No salt"], "Deliberate slowness.", ["Opposite.", "Same length.", "Salt remains."]],
    ["if (bcrypt.compare(a, h)) without await?", ["Always passes", "Always fails", "Throws", "Works"], "A promise is truthy.", ["Security hole.", "No error.", "Broken."]],
    ["On wrong email, the message should be?", ["Same as for wrong password", "'Email not found'", "The stored hash", "200 OK"], "Do not reveal accounts.", ["Leaks users.", "Leaks data.", "Wrong."]]
  ],
  outputs: [["Result?", `await bcrypt.compare("abc", await bcrypt.hash("abc", 10))`, "true"], ["Result?", `(await bcrypt.hash("abc",10)) === (await bcrypt.hash("abc",10))`, "false"]],
  exercise: { task: "Write signup hashing with bcrypt.", start: ``, checks: [[/await\s+bcrypt\.hash\(\s*password\s*,\s*1\d\)/, "Hash with cost 10+"], [/User\.create\(/, "Saves user"]], solution: `const passwordHash = await bcrypt.hash(password, 12);\nawait User.create({ email, passwordHash });` },
  scenario: ["A teammate stores passwords encrypted so support can read them. What do you say?", "Store salted hashes; support should reset passwords, never read them."],
  qa: { Beginner: [["★ Why hash passwords?", "So a leak does not reveal them."]], Intermediate: [["★ Hashing vs encryption?", "One way against reversible."]], Advanced: [["Why not SHA-256?", "It is too fast to resist guessing; use bcrypt, scrypt or argon2."]] },
  summary: ["Salted, slow hashes.", "compare with await.", "Generic error.", "Never log passwords."]
},
{
  id: "backend.jwt", title: "JWT and refresh tokens",
  simple: ["A JWT is a signed token holding claims. The server can verify it was not changed."],
  subtopics: [
    ["Parts", ["header.payload.signature.", "Payload is only encoded, not secret."], `xxxxx.yyyyy.zzzzz`],
    ["Sign and verify", ["Secret in env.", "Set expiry."], `const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "15m" });\nconst data = jwt.verify(token, process.env.JWT_SECRET);`],
    ["Refresh tokens", ["Short access token, longer refresh token.", "Refresh stored in an HttpOnly cookie and revocable."], `access 15m · refresh 7d`],
    ["Logout", ["A JWT stays valid until expiry unless you keep a blocklist or rotate refresh tokens."], `delete cookie + revoke refresh`]
  ],
  why: "The server can authenticate requests without keeping a session for each.",
  analogy: "A stamped event wristband: anyone can read it, only the organiser can make it.",
  syntax: `jwt.sign(payload, secret, options)\njwt.verify(token, secret)`,
  examples: [["Auth middleware", `const token = req.headers.authorization?.split(" ")[1];\ntry { req.user = jwt.verify(token, process.env.JWT_SECRET); next(); }\ncatch { res.sendStatus(401); }`, "Rejects bad or expired tokens."], ["Payload", `{ "id": "u1", "role": "user", "exp": 1767225600 }`, "No passwords here."]],
  mistakes: ["Secrets in the payload.", "No expiry.", "Weak or committed secret.", "Using decode instead of verify."],
  oldQuiz: [11], oldWritten: [3],
  quiz: [
    ["Which part proves it was not changed?", ["Signature", "Header", "Payload", "The dot"], "Made with the secret.", ["Describes algorithm.", "Claims only.", "Separator."]],
    ["jwt.decode vs verify?", ["decode does not check the signature", "Same", "verify does not check expiry", "decode is safer"], "Never trust decode.", ["Different.", "verify does check.", "Unsafe."]],
    ["Why short access tokens?", ["Limit damage if stolen", "Save storage", "Faster verify", "Avoid HTTPS"], "Expire soon.", ["No.", "No.", "No."]],
    ["Where to keep a refresh token in a browser?", ["HttpOnly Secure cookie", "localStorage", "URL", "HTML"], "Scripts cannot read it.", ["Readable.", "Leaks.", "Exposed."]],
    ["An expired token in verify?", ["Throws", "Returns null", "Is renewed", "Is accepted"], "Catch and send 401.", ["It errors.", "No.", "No."]]
  ],
  outputs: [["Can a user read the payload?", `atob(token.split(".")[1])`, "Yes."], ["User edits the role in the payload and sends it?", `verify(edited, secret)`, "Fails: the signature no longer matches."]],
  exercise: { task: "Sign a token with user id that expires in 1 hour.", start: ``, checks: [[/jwt\.sign\(/, "sign"], [/process\.env\./, "Secret from env"], [/expiresIn\s*:\s*["']1h["']/, "1h expiry"]], solution: `const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: "1h" });` },
  scenario: ["A user's account is banned but their token still works. How do you handle that?", "Short expiry plus a status check or blocklist, and revoke refresh tokens."],
  qa: { Beginner: [["★ What is JWT?", "A signed JSON token used for authentication."]], Intermediate: [["★ Explain the login flow.", "Verify password, sign token, client sends it, middleware verifies."]], Advanced: [["What is refresh token rotation?", "Each use issues a new one and invalidates the old, detecting theft."]] },
  summary: ["Signed, not encrypted.", "Verify, with expiry.", "Refresh for longevity.", "Secret in env."]
},
{
  id: "backend.cookies", title: "Cookies and sessions",
  simple: ["A session keeps login state on the server; a cookie holds the session id in the browser."],
  subtopics: [
    ["Flow", ["Login creates a session.", "Set-Cookie sends the id.", "Browser returns it automatically."], `Set-Cookie: sid=abc; HttpOnly; Secure; SameSite=Lax`],
    ["Flags", ["HttpOnly, Secure, SameSite, Max-Age."], `res.cookie("sid", id, { httpOnly: true, secure: true, sameSite: "lax" });`],
    ["Session store", ["Database or Redis, not memory in production."], `express-session + store`]
  ],
  why: "HTTP forgets; sessions remember who you are.",
  analogy: "A cloakroom ticket: you hold the number, they hold the coat.",
  syntax: `res.cookie(name, value, options)`,
  examples: [["Express session", `app.use(session({ secret: process.env.SECRET, resave: false, saveUninitialized: false,\n  cookie: { httpOnly: true, sameSite: "lax" } }));`, "req.session persists."], ["Logout", `req.session.destroy(() => res.clearCookie("connect.sid").sendStatus(204));`, "Removes server and browser state."]],
  mistakes: ["Missing HttpOnly or Secure.", "Memory store in production.", "Not expiring sessions.", "Keeping sensitive data in the cookie."],
  oldQuiz: [12],
  quiz: [
    ["Where is session data kept?", ["On the server", "In the cookie only", "In the URL", "In HTML"], "Cookie holds the id.", ["Id only.", "No.", "No."]],
    ["Secure flag means?", ["Sent only over HTTPS", "Encrypted by JavaScript", "Unreadable to server", "Never expires"], "Transport protection.", ["No.", "No.", "No."]],
    ["Credentials with cross-origin fetch need?", ["credentials: 'include' and server permission", "Nothing", "localStorage", "GET only"], "Both sides must allow.", ["Not sent by default.", "No.", "No."]],
    ["Why not the in-memory store?", ["Lost on restart and not shared across servers", "It is slow", "It is encrypted", "It needs SQL"], "Use a shared store.", ["It is fast.", "No.", "No."]],
    ["An attack cookies need protection from?", ["CSRF", "SQL syntax errors", "Typos", "Memory leaks only"], "Cookies are sent automatically.", ["No.", "No.", "No."]]
  ],
  outputs: [["document.cookie shows an HttpOnly cookie?", `console.log(document.cookie)`, "No."], ["Server restarts with memory sessions?", `restart`, "Everyone is logged out."]],
  exercise: { task: "Set a secure login cookie.", start: ``, checks: [[/res\.cookie\(/, "res.cookie"], [/httpOnly\s*:\s*true/, "httpOnly"], [/secure\s*:\s*true/, "secure"], [/sameSite/, "sameSite"]], solution: `res.cookie("sid", sessionId, { httpOnly: true, secure: true, sameSite: "lax", maxAge: 86400000 });` },
  scenario: ["Users are logged out randomly after scaling to two servers. Why?", "Sessions are in each server's memory. Use a shared store."],
  qa: { Beginner: [["★ Cookie vs session?", "Browser-stored value against server-stored state."]], Intermediate: [["★ Session vs JWT?", "Sessions are easy to revoke; JWT avoids lookups."]], Advanced: [["What is session fixation?", "Attacker sets the id before login; regenerate the id on login."]] },
  summary: ["Cookie holds id.", "Server holds data.", "HttpOnly, Secure, SameSite.", "Shared store."]
},
{
  id: "backend.security", title: "CORS and security basics",
  simple: ["Secure the API: validate input, limit requests, use HTTPS, control origins and protect secrets."],
  subtopics: [
    ["CORS", ["Allow only your frontends."], `app.use(cors({ origin: "https://myapp.com", credentials: true }));`],
    ["Hardening", ["helmet headers.", "rate limiting.", "body size limit.", "HTTPS."], `app.use(helmet());\napp.use(express.json({ limit: "100kb" }));\napp.use(rateLimit({ windowMs: 60000, limit: 100 }));`],
    ["Secrets and input", [".env, never committed.", "Validate with a schema (zod).", "Least privilege database user."], `process.env.DB_URL`]
  ],
  why: "Public APIs are attacked constantly.",
  analogy: "Locks, a guest list and a bouncer together.",
  syntax: `helmet + cors + rate limit + validation`,
  examples: [["Validate", `const Body = z.object({ email: z.string().email(), age: z.number().int().min(18) });\nconst data = Body.parse(req.body);`, "Bad input is rejected."], ["Env", `// .env (ignored by git)\nJWT_SECRET=long-random-value`, "Load at runtime."]],
  mistakes: ["cors() open to all with credentials needs.", "Committing .env.", "Relying on frontend validation.", "Verbose errors in production."],
  oldQuiz: [5, 14, 19], oldWritten: [5],
  quiz: [
    ["A secret was pushed to GitHub. First step?", ["Rotate it", "Delete the file only", "Rename the repo", "Wait"], "History keeps it.", ["Still in history.", "Useless.", "Risky."]],
    ["Login brute force is slowed by?", ["Rate limiting", "Minification", "CORS", "Indexes"], "Cap attempts.", ["No.", "Browser rule only.", "No."]],
    ["Limiting body size prevents?", ["Huge payloads exhausting memory", "SQL joins", "CSS bugs", "Typos"], "DoS protection.", ["No.", "No.", "No."]],
    ["Least privilege means?", ["Only the permissions needed", "No password", "Admin everywhere", "Public access"], "Limits damage.", ["No.", "Opposite.", "Opposite."]],
    ["Production errors to users should be?", ["Generic, with details logged", "Full stack traces", "Database query text", "Empty 200"], "Do not leak internals.", ["Leak.", "Leak.", "Misleading."]]
  ],
  outputs: [["Origin not allowed: does the server still receive a simple GET?", `cors({ origin: "https://a.com" })`, "Yes; the browser just blocks reading the response."], ["curl affected by CORS?", `curl https://api`, "No."]],
  exercise: { task: "Add helmet, restricted cors and a JSON size limit.", start: ``, checks: [[/helmet\(\)/, "helmet"], [/cors\(\s*\{[^}]*origin/, "origin set"], [/limit\s*:/, "size limit"]], solution: `app.use(helmet());\napp.use(cors({ origin: "https://myapp.com" }));\napp.use(express.json({ limit: "100kb" }));` },
  scenario: ["Before launching your API, what security checklist do you run?", "HTTPS, validation, auth on routes, rate limit, CORS, headers, secrets, dependency audit, safe errors."],
  qa: { Beginner: [["★ How do you keep secrets?", "Environment variables, not in git."]], Intermediate: [["★ How do you secure a REST API?", "Auth, validation, HTTPS, rate limit, CORS, headers, logging."]], Advanced: [["What is a supply-chain risk?", "Malicious or vulnerable dependencies; audit and pin versions."]] },
  summary: ["Validate everything.", "Restrict origins.", "Rate limit.", "Protect secrets."]
},
{
  id: "backend.attacks", title: "XSS, CSRF and injection",
  simple: ["Three classic attacks: running attacker script in your page, making a user's browser send requests they did not intend, and turning input into commands."],
  subtopics: [
    ["XSS", ["Attacker input executed as script.", "Escape output; avoid innerHTML; CSP."], `el.textContent = userText;`],
    ["CSRF", ["Another site triggers a request with your cookies.", "SameSite cookies, CSRF tokens."], `Set-Cookie: sid=1; SameSite=Strict`],
    ["Injection", ["Never build queries from strings.", "Parameterise; validate types."], `db.query("SELECT * FROM users WHERE email = ?", [email]);`]
  ],
  why: "These are the most asked and most common web vulnerabilities.",
  analogy: "Forged notes: in your noticeboard (XSS), signed with your name (CSRF), or hidden instructions in a form (injection).",
  syntax: `escape output · token + SameSite · parameters`,
  examples: [["Injection", `// bad\n"SELECT * FROM u WHERE name='" + name + "'"\n// name = ' OR '1'='1`, "Returns everyone."], ["XSS", `comment = '<img src=x onerror=steal()>'`, "Dangerous with innerHTML, harmless with textContent."]],
  mistakes: ["innerHTML with user text.", "String-built SQL.", "Thinking HTTPS stops XSS.", "Accepting objects where strings are expected in Mongo."],
  oldQuiz: [13],
  quiz: [
    ["Script in a comment runs for other users. This is?", ["XSS", "CSRF", "SQL injection", "DDoS"], "Stored cross-site scripting.", ["Forged requests.", "Database.", "Flooding."]],
    ["CSRF relies on?", ["Cookies being sent automatically", "Weak CSS", "Open ports", "Slow servers"], "The browser adds them.", ["No.", "No.", "No."]],
    ["Best defence against XSS on output?", ["Escape or use textContent", "Use GET", "Longer passwords", "Add indexes"], "Treat as text.", ["No.", "No.", "No."]],
    ["Against NoSQL injection?", ["Check input types", "Use HTTP", "Disable _id", "Cache results"], "Reject operator objects.", ["No.", "No.", "No."]],
    ["CSP header helps by?", ["Restricting which scripts may run", "Compressing", "Hiding the URL", "Encrypting cookies"], "Second layer against XSS.", ["No.", "No.", "No."]]
  ],
  outputs: [["name = \"'; --\" in a parameterised query?", `query("... WHERE name = ?", [name])`, "Treated as plain text; nothing breaks."], ["textContent = \"<b>x</b>\" shows?", `el.textContent = "<b>x</b>"`, "The characters <b>x</b>."]],
  exercise: { task: "Make this query safe.", start: `db.query("SELECT * FROM users WHERE id = " + req.params.id);`, checks: [[/\?|\$1/, "Placeholder"], [/\[\s*req\.params\.id\s*\]/, "Value passed separately"]], solution: `db.query("SELECT * FROM users WHERE id = ?", [req.params.id]);` },
  scenario: ["Your app renders user-written HTML. What precautions?", "Sanitise with a trusted library, set CSP, and keep cookies HttpOnly."],
  qa: { Beginner: [["★ What is XSS?", "Injecting script into pages others view."], ["★ What is SQL injection?", "Input changing the meaning of a query."]], Intermediate: [["★ What is CSRF and its prevention?", "Forged requests using your login; SameSite and tokens."]], Advanced: [["Types of XSS?", "Stored, reflected and DOM-based."]] },
  summary: ["Escape output.", "SameSite/tokens.", "Parameterise.", "Validate types."]
}]});

Object.assign(WRONG_NOTES, {
  "backend-5": ["Visible to everyone.", "Public.", "Visible in source."],
  "backend-9": ["Readable after a leak.", "Encoding is reversible.", "Exposed in the browser."],
  "backend-10": ["That is authentication.", "Unrelated.", "Unrelated."],
  "backend-11": ["Payload is only encoded.", "Device does not matter.", "Method does not matter."],
  "backend-12": ["Readable by scripts.", "Readable by scripts.", "Readable by scripts."],
  "backend-13": ["Length is no defence.", "Styling is unrelated.", "Caching is unrelated."],
  "backend-14": ["The database has no role.", "npm installs packages.", "git versions code."],
  "backend-19": ["Unrelated to CSS.", "Not encryption.", "Does not create users."]
});
