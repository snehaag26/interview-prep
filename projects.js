// Projects page: reads a public GitHub repo and builds interview questions from its code.
// Needs internet only while reading the repo. Saved questions then work offline.

const CODE_FILE = /\.(jsx?|tsx?|py|ipynb|sql|html|css)$/i;
const SKIP = /(^|\/)(node_modules|dist|build|vendor|\.next|venv)\/|\.min\.|lock\.(json|yaml)$/i;

// [package name, question, key points]
const PACKAGES = [
  ["next", "Why did you use Next.js instead of plain React?", ["Routing", "Server rendering or static pages", "API routes"]],
  ["react", "How did you split this project into React components?", ["Which components", "What state each holds", "How data is passed"]],
  ["express", "Walk me through one Express route from request to response.", ["Route and method", "Middleware", "Database", "Status code"]],
  ["mongoose", "How did you design your MongoDB schemas?", ["Collections", "Embed or reference", "Validation and indexes"]],
  ["mongodb", "Why MongoDB for this project?", ["Data shape", "Alternative considered"]],
  ["prisma", "Why did you use Prisma, and how are your tables related?", ["Schema", "Relations", "Migrations"]],
  ["jsonwebtoken", "Explain how login with JWT works in your app.", ["Sign", "Store", "Verify", "Expiry"]],
  ["next-auth", "How does sign-in work with NextAuth here?", ["Provider", "Session", "Protected pages"]],
  ["bcrypt", "How do you protect passwords?", ["Hash and salt", "Compare at login"]],
  ["tailwindcss", "Why Tailwind CSS, and how did you keep styles consistent?", ["Utility classes", "Reuse", "Responsive prefixes"]],
  ["axios", "Why axios, and how do you handle a failed request?", ["try/catch", "Error message", "Loading state"]],
  ["pandas", "How did you clean the data with pandas?", ["Missing values", "Duplicates", "Types"]],
  ["matplotlib", "Why did you choose these charts?", ["Question answered", "Chart type", "What it showed"]],
  ["streamlit", "Why Streamlit for the dashboard?", ["Speed to build", "Limits"]]
];

// [pattern in code, question (%f is the file name), key points]
const PATTERNS = [
  [/useEffect\s*\(/, "In %f you use useEffect. When does it run there, and why is it needed?", ["Dependency array", "Cleanup"]],
  [/useState\s*\(/, "In %f, what do you keep in state and why?", ["What changes", "What could be calculated instead"]],
  [/\.map\s*\([^)]*\)?\s*=>/, "In %f you use map. What does it do there?", ["Input", "Output", "Why not a loop"]],
  [/\.(filter|reduce)\s*\(/, "Explain the filter or reduce logic in %f.", ["What goes in", "What comes out"]],
  [/\bawait\b|\.then\s*\(/, "%f has async code. What happens if it fails?", ["try/catch", "What the user sees"]],
  [/\bfetch\s*\(|axios\./, "Which request does %f make, and what comes back?", ["URL and method", "Response", "Errors"]],
  [/localStorage/, "Why did you use localStorage in %f?", ["What is stored", "Limits", "Why not a database"]],
  [/\b(app|router)\.(get|post|put|patch|delete)\s*\(/, "Explain the API endpoints in %f.", ["Method and URL", "Input checks", "Status codes"]],
  [/process\.env/, "%f reads environment variables. Why?", ["Secrets out of code", "Different per environment"]],
  [/\bSELECT\b[\s\S]{0,300}\bFROM\b/, "Explain one SQL query in %f.", ["Tables", "Filters and joins", "Output"]],
  [/\.groupby\s*\(/, "In %f you use groupby. What question does it answer?", ["Grouped by what", "Which measure", "Finding"]],
  [/\.(merge|join)\s*\(\s*\w+_?df|pd\.merge/, "How did you combine data in %f?", ["Keys", "Join type"]],
  [/\.(dropna|fillna)\s*\(/, "How did you handle missing values in %f?", ["Why missing", "Drop or fill", "Effect"]],
  [/<form[\s>]/i, "How does the form in %f validate input?", ["Browser checks", "Server checks", "Error messages"]],
  [/display\s*:\s*(flex|grid)/, "Why did you choose flexbox or grid in %f?", ["One or two dimensions"]],
  [/@media/, "How did you make the layout in %f responsive?", ["Breakpoints", "What changes on a phone"]],
  [/addEventListener|onclick|onchange/i, "Explain one event handler in %f.", ["Event", "What changes on screen"]]
];

function parseRepo(link) {
  const m = link.trim().match(/github\.com[/:]([\w.-]+)\/([\w.-]+?)(\.git)?([/?#].*)?$/i);
  return m ? { owner: m[1], repo: m[2] } : null;
}

async function getJSON(url) {
  const res = await fetch(url);
  if (res.status === 404) throw new Error("Repo not found. Check the link and make sure the repo is public.");
  if (res.status === 403 || res.status === 429) throw new Error("GitHub limit reached. Try again in an hour.");
  if (!res.ok) throw new Error(`GitHub error ${res.status}. Try again.`);
  return res.json();
}

async function readProject({ owner, repo }) {
  const api = `https://api.github.com/repos/${owner}/${repo}`;
  const info = await getJSON(api);
  const tree = await getJSON(`${api}/git/trees/${encodeURIComponent(info.default_branch)}?recursive=1`);
  const paths = tree.tree.filter(f => f.type === "blob" && !SKIP.test(f.path) && f.size < 300000).map(f => f.path);
  const raw = async p => {
    const res = await fetch(`https://raw.githubusercontent.com/${owner}/${repo}/${encodeURIComponent(info.default_branch)}/${p.split("/").map(encodeURIComponent).join("/")}`);
    return res.ok ? res.text() : "";
  };
  const manifests = paths.filter(p => /(^|\/)(package\.json|requirements\.txt)$/.test(p)).slice(0, 4);
  const sources = paths.filter(p => CODE_FILE.test(p)).slice(0, 25);
  const read = async list => Promise.all(list.map(async p => ({ path: p, text: await raw(p) })));
  return { info, paths, manifests: await read(manifests), sources: await read(sources) };
}

function packageNames({ manifests, sources }) {
  const names = new Set();
  for (const m of manifests) {
    if (m.path.endsWith("package.json")) {
      try { const j = JSON.parse(m.text); Object.keys({ ...j.dependencies, ...j.devDependencies }).forEach(n => names.add(n)); } catch {}
    } else m.text.split("\n").forEach(l => names.add(l.split(/[=<>~ [#]/)[0].trim().toLowerCase()));
  }
  // notebooks and scripts often have no requirements file
  const code = sources.map(s => s.text).join("\n");
  for (const lib of ["pandas", "matplotlib", "streamlit"]) if (new RegExp(`import ${lib}|from ${lib}`).test(code)) names.add(lib);
  return names;
}

function buildQuestions(name, data, mine) {
  const out = PROJECT_QUESTIONS.map(q => ({ q: q.q.replace("this project", name), points: q.points }));
  if (mine) out.push({ q: `You said you built: "${mine}". Explain that part in detail.`, points: ["Your exact work", "One decision", "One problem solved"] });
  const names = packageNames(data);
  for (const [pkg, q, points] of PACKAGES) if (names.has(pkg)) out.push({ q, points });
  const used = {}; // spread questions across different files
  for (const [re, q, points] of PATTERNS) {
    const hits = data.sources.filter(s => re.test(s.text));
    if (!hits.length) continue;
    const file = hits.sort((a, b) => (used[a.path] || 0) - (used[b.path] || 0))[0].path;
    used[file] = (used[file] || 0) + 1;
    out.push({ q: q.replace("%f", file), points });
  }
  const has = re => data.paths.some(p => re.test(p));
  if (!has(/test|spec/i)) out.push({ q: "There are no test files. How did you check that it works?", points: ["What you tested by hand", "What you would automate first"] });
  if (!has(/readme/i)) out.push({ q: "Your repo has no README. How would a new developer run it?", points: ["Setup steps", "Add a README before applying"] });
  if (has(/(^|\/)\.env(\.local|\.production)?$/)) out.push({ q: "WARNING: an .env file is in your public repo. What would you do about leaked keys?", points: ["Change the keys now", "Remove the file", "Add it to .gitignore"] });
  return out;
}

function projects() {
  S.projects ||= [];
  const shown = el("div");
  const saved = el("div", { className: "row" });
  const status = el("p", { className: "note center", role: "status" });
  const input = (placeholder, type = "text") => {
    const f = el("input", { type, placeholder });
    f.setAttribute("aria-label", placeholder);
    return f;
  };
  const gh = input("GitHub repo link"), live = input("Live link, like Vercel (optional)"), mine = input("What did you build in it? (optional)");

  const open = p => {
    saved.replaceChildren(...S.projects.map(x => btn(x.name, () => open(x), x === p ? "on" : "")));
    if (!p) return shown.replaceChildren();
    const safe = url => /^https?:\/\//i.test(url);
    const a = (text, href) => el("a", { href, textContent: text, target: "_blank", rel: "noopener" });
    shown.replaceChildren(
      h2(`${p.name}: ${p.questions.length} questions`),
      card(el("p", { className: "center" }, a("Code", p.github), safe(p.live) ? [" · ", a("Live app", p.live)] : null),
        el("p", { className: "note center", textContent: p.stack ? `Found: ${p.stack}` : "" }),
        el("div", { className: "row" }, btn("Remove this project", () => {
          if (!confirm(`Remove ${p.name} and its questions?`)) return;
          S.projects = S.projects.filter(x => x !== p); save(); open(S.projects[0]);
        }))),
      ...p.questions.map((q, i) => sayCard(`repo-${p.name}-${i}-${q.q.slice(0, 24)}`, q, `Project: ${p.name}\n`)));
  };

  const make = btn("Make my questions", async () => {
    const ref = parseRepo(gh.value);
    if (!ref) { status.textContent = "Paste a link like https://github.com/name/project"; return; }
    make.disabled = true; status.textContent = "Reading your code...";
    try {
      const data = await readProject(ref);
      const langs = [...new Set(data.sources.map(s => s.path.split(".").pop().toLowerCase()))].join(", ");
      const libs = PACKAGES.map(p => p[0]).filter(n => packageNames(data).has(n));
      const p = { name: ref.repo, github: `https://github.com/${ref.owner}/${ref.repo}`, live: live.value.trim(),
        stack: [...libs, langs && `${langs} files`].filter(Boolean).join(", "),
        questions: buildQuestions(ref.repo, data, mine.value.trim()) };
      S.projects = [p, ...S.projects.filter(x => x.github !== p.github)]; save();
      gh.value = live.value = mine.value = ""; status.textContent = "Done 🎀";
      open(p);
    } catch (err) {
      status.textContent = err instanceof TypeError ? "No internet. Connect once to read the repo." : err.message;
    }
    make.disabled = false;
  }, "main");

  open(S.projects[0]);
  return [h2("Add a project"),
    card(gh, live, mine, el("div", { className: "row" }, make), status,
      el("p", { className: "note center", textContent: "The repo must be public. Internet is needed only while reading it." })),
    saved, shown];
}
