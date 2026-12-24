// React Level 4: routing, scale and Next.js
LEVELS.push({ subject: "react", level: 4, name: "Routing and Next.js", topics: [
{
  id: "react.router", title: "React Router",
  simple: ["React Router maps URLs to components inside a single page app."],
  subtopics: [
    ["Routes", ["BrowserRouter, Routes, Route.", "path=\"*\" for not found."], `<BrowserRouter>\n  <Routes>\n    <Route path="/" element={<Home />} />\n    <Route path="/users/:id" element={<User />} />\n    <Route path="*" element={<NotFound />} />\n  </Routes>\n</BrowserRouter>`],
    ["Navigating", ["Link and NavLink instead of a.", "useNavigate in code."], `<Link to="/about">About</Link>\nconst navigate = useNavigate();\nnavigate("/login");`],
    ["Params and nesting", ["useParams, useSearchParams.", "Outlet renders child routes."], `const { id } = useParams();\n<Route element={<Layout />}>...</Route>  // Layout uses <Outlet />`],
    ["Protected routes", ["Redirect if not logged in; still check on the server."], `return user ? <Outlet /> : <Navigate to="/login" replace />;`]
  ],
  why: "Users need addresses they can bookmark and a working back button.",
  analogy: "A receptionist sending visitors to the right room by the address.",
  syntax: `<Route path="/x/:id" element={<X />} />`,
  examples: [["Detail page", `function User() {\n  const { id } = useParams();\n  return <h1>User {id}</h1>;\n}`, "/users/7 shows User 7."], ["Query string", `const [params, setParams] = useSearchParams();\nconst page = params.get("page") ?? "1";`, "Reads ?page=2."]],
  mistakes: ["a href causing full reloads.", "No 404 route.", "Treating params as numbers.", "Only hiding routes in the client for security.", "Server not configured to serve the app for deep links."],
  quiz: [
    ["Which navigates without reloading?", ["Link", "a href", "form action", "location.reload"], "Client-side routing.", ["Full load.", "Full load.", "Reloads."]],
    ["In /posts/:id, useParams gives id as?", ["A string", "A number", "An array", "A boolean"], "URL parts are text.", ["Convert yourself.", "No.", "No."]],
    ["Where do nested child routes appear?", ["In <Outlet />", "In <Link />", "In head", "Nowhere"], "The layout's placeholder.", ["That navigates.", "No.", "They render."]],
    ["Refreshing /about gives 404 on the host. Why?", ["The server does not serve index.html for that path", "React is broken", "Link is wrong", "The key is missing"], "Configure a fallback.", ["No.", "No.", "No."]],
    ["Which hook redirects in code?", ["useNavigate", "useRoute", "useLink", "useRef"], "navigate(path).", ["Not this API.", "No.", "No."]]
  ],
  outputs: [["URL /users/42. What shows?", `<Route path="/users/:id" element={<p>{useParams().id}</p>} />`, "42"], ["URL /xyz with a * route?", `<Route path="*" element={<p>Not found</p>} />`, "Not found"]],
  exercise: { task: "Define routes for / and /products/:id.", start: ``, checks: [[/<Routes>/, "Routes"], [/path=["']\/["']/, "Home route"], [/path=["']\/products\/:id["']/, "Dynamic route"]], solution: `<Routes>\n  <Route path="/" element={<Home />} />\n  <Route path="/products/:id" element={<Product />} />\n</Routes>` },
  scenario: ["After login you want the user sent back to the page they wanted. How?", "Store the requested location when redirecting and navigate to it after login."],
  qa: { Beginner: [["★ What is React Router?", "A library for client-side routing."]], Intermediate: [["★ How do you make a protected route?", "Check auth in a wrapper and redirect; verify on the server too."]], Advanced: [["BrowserRouter vs HashRouter?", "Clean URLs needing server fallback, against # URLs that work on static hosts."]] },
  summary: ["URL → component.", "Link not a.", "useParams is strings.", "Server fallback."]
},
{
  id: "react.redux", title: "Redux basics",
  simple: ["Redux keeps shared app state in one store. Components read with selectors and change it by dispatching actions."],
  subtopics: [
    ["The flow", ["Component dispatches an action.", "Reducer returns new state.", "Subscribed components update."], `UI → dispatch(action) → reducer → store → UI`],
    ["Redux Toolkit", ["createSlice writes actions and reducers.", "Immer allows 'mutating' syntax safely."], `const cart = createSlice({\n  name: "cart",\n  initialState: [],\n  reducers: { add: (s, a) => { s.push(a.payload); } }\n});`],
    ["Using it", ["Provider, useSelector, useDispatch."], `const items = useSelector(s => s.cart);\nconst dispatch = useDispatch();\ndispatch(cart.actions.add(p));`],
    ["When", ["Large shared state with many updates.", "Small apps: state and context are enough.", "Server data: a query library."], `// do not add Redux by default`]
  ],
  why: "Predictable updates in big apps and good debugging tools.",
  analogy: "A bank: you submit a slip (action); the clerk (reducer) updates the ledger (store).",
  syntax: `reducer(state, action) => newState`,
  examples: [["Plain reducer", `function counter(state = 0, action) {\n  switch (action.type) {\n    case "inc": return state + 1;\n    default: return state;\n  }\n}`, "Pure function."], ["Async action", `const load = createAsyncThunk("users/load", async () =>\n  (await fetch("/api/users")).json());`, "Thunks handle async work."]],
  mistakes: ["Putting everything in the store.", "Side effects in reducers.", "Mutating state without Toolkit.", "Selecting the whole state."],
  quiz: [
    ["What changes Redux state?", ["A reducer handling a dispatched action", "Editing the store directly", "useState", "CSS"], "Only path.", ["Not allowed.", "Local state.", "No."]],
    ["A reducer must be?", ["Pure", "Async", "A class", "A component"], "Same input, same output.", ["No side effects.", "No.", "No."]],
    ["Which reads from the store in React?", ["useSelector", "useDispatch", "useReducer", "useStore only in CSS"], "Select data.", ["Sends actions.", "Local reducer.", "No."]],
    ["Why can Toolkit reducers write s.push?", ["Immer creates an immutable copy", "Redux allows mutation", "Arrays are immutable", "It does not work"], "Draft state.", ["Plain Redux does not.", "No.", "It works."]],
    ["When is Redux unnecessary?", ["Small app with little shared state", "Complex cart and auth across many pages", "Need action history", "Many cross-component updates"], "Simpler tools suffice.", ["Useful.", "Useful.", "Useful."]]
  ],
  outputs: [["State 0; dispatch inc twice. State?", `case "inc": return state + 1;`, "2"], ["Unknown action type?", `default: return state;`, "State is unchanged."]],
  exercise: { task: "Write a reducer handling add and clear for a list.", start: ``, checks: [[/case\s+["']add["']/, "add case"], [/\[\s*\.\.\.state\s*,/, "New array"], [/case\s+["']clear["'][\s\S]*return\s*\[\]/, "clear returns empty"], [/default\s*:\s*return\s+state/, "default"]], solution: `function list(state = [], action) {\n  switch (action.type) {\n    case "add": return [...state, action.payload];\n    case "clear": return [];\n    default: return state;\n  }\n}` },
  scenario: ["A component re-renders on every store change. Why?", "It selects too much. Select only the needed value."],
  qa: { Beginner: [["★ What is Redux?", "A predictable state container."]], Intermediate: [["★ Explain action, reducer, store.", "Description of change, pure function applying it, holder of state."]], Advanced: [["What is middleware/thunk?", "A step between dispatch and reducer for async logic and logging."]] },
  summary: ["One store.", "Actions and reducers.", "Toolkit is standard.", "Only when needed."]
},
{
  id: "react.performance", title: "Performance: memo, lazy and Suspense",
  simple: ["Make apps fast by avoiding unnecessary renders and by loading code only when needed."],
  subtopics: [
    ["React.memo", ["Skips a render if props are shallow-equal.", "New objects and functions break it."], `const Card = memo(function Card({ title }) { return <h3>{title}</h3>; });`],
    ["Code splitting", ["lazy loads a component on demand.", "Suspense shows a fallback."], `const Chart = lazy(() => import("./Chart"));\n<Suspense fallback={<p>Loading</p>}><Chart /></Suspense>`],
    ["Other techniques", ["Keep state close to where used.", "Virtualise long lists.", "Debounce input.", "useTransition for non-urgent updates."], `const [isPending, startTransition] = useTransition();`],
    ["Measure", ["React DevTools Profiler.", "Lighthouse and bundle analysis."], `Profiler → why did this render?`]
  ],
  why: "Slow screens lose users.",
  analogy: "Do not cook every dish before anyone orders.",
  syntax: `memo(Component)\nlazy(() => import("./X"))`,
  examples: [["Route splitting", `const Admin = lazy(() => import("./Admin"));\n<Route path="/admin" element={<Suspense fallback="..."><Admin /></Suspense>} />`, "Admin code downloads only when visited."], ["Stable props", `const style = useMemo(() => ({ color }), [color]);\n<Card style={style} />`, "memo can work."]],
  mistakes: ["Optimising before measuring.", "memo with inline object props.", "lazy inside a component body.", "No Suspense fallback."],
  quiz: [
    ["React.memo compares props how?", ["Shallow comparison", "Deep comparison", "Not at all", "By key only"], "References for objects.", ["No deep check.", "It does.", "No."]],
    ["lazy() is used with?", ["Suspense", "useRef", "Redux", "StrictMode only"], "Fallback while loading.", ["No.", "No.", "No."]],
    ["What breaks memo?", ["An inline object prop", "A constant string", "A number", "No props"], "New reference every render.", ["Equal.", "Equal.", "Equal."]],
    ["First step for a slow screen?", ["Profile it", "Add memo everywhere", "Rewrite in another library", "Remove state"], "Find the cause.", ["Guessing.", "Drastic.", "Breaks."]],
    ["Code splitting reduces?", ["Initial bundle size", "Database size", "HTML semantics", "Number of components"], "Load later.", ["No.", "No.", "No."]]
  ],
  outputs: [["Does the memo Child re-render when parent state changes?", `<Child label="Hi" />`, "No, its props are equal."], ["And here?", `<Child style={{ a: 1 }} />`, "Yes, a new object each time."]],
  exercise: { task: "Lazy load Dashboard with a fallback.", start: ``, checks: [[/lazy\(\s*\(\)\s*=>\s*import\(/, "lazy import"], [/<Suspense\s+fallback=\{?/, "Suspense fallback"], [/<Dashboard\s*\/>/, "Renders it"]], solution: `const Dashboard = lazy(() => import("./Dashboard"));\nfunction App() {\n  return (\n    <Suspense fallback={<p>Loading...</p>}>\n      <Dashboard />\n    </Suspense>\n  );\n}` },
  scenario: ["The app takes 8 seconds to open on mobile. Plan?", "Measure the bundle, split routes, remove heavy libraries, optimise images, consider server rendering."],
  qa: { Beginner: [["★ How do you improve React performance?", "Avoid extra renders, split code, virtualise lists, measure."]], Intermediate: [["★ What is React.memo?", "Skips re-rendering when props are unchanged."], ["What is lazy loading?", "Loading code when first needed."]], Advanced: [["What is useTransition?", "Marks updates as non-urgent so typing stays responsive."]] },
  summary: ["Measure first.", "memo needs stable props.", "lazy + Suspense.", "Virtualise long lists."]
},
{
  id: "react.errors", title: "Error boundaries",
  simple: ["An error during rendering can blank the whole app. An error boundary catches it and shows a fallback for that part."],
  subtopics: [
    ["Writing one", ["A class with getDerivedStateFromError.", "componentDidCatch for logging.", "react-error-boundary gives a ready component."], `class Boundary extends React.Component {\n  state = { failed: false };\n  static getDerivedStateFromError() { return { failed: true }; }\n  componentDidCatch(err) { log(err); }\n  render() {\n    return this.state.failed ? <p>Something went wrong.</p> : this.props.children;\n  }\n}`],
    ["What it does not catch", ["Event handlers.", "Async code.", "Server rendering.", "Its own errors."], `onClick={async () => { try { await save(); } catch { setError("x"); } }}`],
    ["Placement", ["Around routes or risky widgets."], `<Boundary><Chart /></Boundary>`]
  ],
  why: "One broken widget should not destroy the whole page.",
  analogy: "A fuse: one circuit trips and the rest of the house stays lit.",
  syntax: `<ErrorBoundary fallback={<p>Error</p>}><X /></ErrorBoundary>`,
  examples: [["With the library", `<ErrorBoundary FallbackComponent={Oops} onReset={reload}>\n  <Profile />\n</ErrorBoundary>`, "Offers a retry."], ["Handler error", `try { pay(); } catch (e) { setError(e.message); }`, "Boundaries do not cover handlers."]],
  mistakes: ["Expecting it to catch fetch errors.", "One boundary for everything.", "No logging.", "Writing it as a function component."],
  quiz: [
    ["Which error is caught by a boundary?", ["An error while rendering a child", "An error in onClick", "A rejected promise in a timer", "A server error page"], "Render phase.", ["Use try/catch.", "Use catch.", "No."]],
    ["Error boundaries are written as?", ["Class components", "Hooks", "Reducers", "CSS"], "No hook equivalent yet.", ["None exists.", "No.", "No."]],
    ["Without any boundary, a render error?", ["Unmounts the whole app", "Is ignored", "Fixes itself", "Shows the old UI"], "Blank screen.", ["No.", "No.", "No."]],
    ["Which method logs the error?", ["componentDidCatch", "render", "useEffect", "getSnapshot"], "Gets error and info.", ["Not for logging.", "Not in classes.", "No."]],
    ["Good placement?", ["Around independent sections", "Only inside buttons", "In CSS", "Nowhere"], "Limits the damage.", ["Pointless.", "No.", "Risky."]]
  ],
  outputs: [["Child throws in render inside a boundary. Shown?", `<Boundary><Broken /></Boundary>`, "The fallback; the rest of the app stays."], ["onClick throws inside the boundary?", `<button onClick={() => { throw new Error(); }}>x</button>`, "No fallback; the error appears in the console."]],
  exercise: { task: "Wrap <Chart /> in an ErrorBoundary with a fallback.", start: ``, checks: [[/<ErrorBoundary\s+fallback=/, "Boundary with fallback"], [/<Chart\s*\/>/, "Chart inside"]], solution: `<ErrorBoundary fallback={<p>Chart unavailable</p>}>\n  <Chart />\n</ErrorBoundary>` },
  scenario: ["A third-party widget crashes and users see a white page. Fix?", "Wrap it in an error boundary, show a fallback and log the error."],
  qa: { Beginner: [["★ What is an error boundary?", "A component that catches render errors below it."]], Intermediate: [["★ What can it not catch?", "Event handlers, async code, SSR and itself."]], Advanced: [["How do you recover?", "Reset its state, often by changing a key or a retry button."]] },
  summary: ["Catches render errors.", "Class based.", "Not handlers or async.", "Place per section."]
},
{
  id: "react.rendering", title: "CSR, SSR and SSG",
  simple: ["They differ in where and when the HTML is produced."],
  subtopics: [
    ["CSR", ["Browser downloads JS and builds the page.", "Good for dashboards behind login.", "Slower first content, weaker SEO."], `<div id="root"></div>  + bundle.js`],
    ["SSR", ["Server builds HTML for each request.", "Fresh data, good SEO, server cost."], `request → server renders → HTML → hydrate`],
    ["SSG and ISR", ["HTML built at build time: very fast.", "ISR rebuilds pages after a time."], `export const revalidate = 60; // Next.js ISR`],
    ["Hydration", ["React attaches events to server HTML.", "Mismatched output causes hydration errors."], `// Date.now() during render can mismatch`]
  ],
  why: "Each choice trades speed, freshness, SEO and cost.",
  analogy: "CSR: a meal kit cooked at your table. SSR: cooked when ordered. SSG: packed in advance.",
  syntax: `CSR: in browser · SSR: per request · SSG: at build`,
  examples: [["Blog", `SSG: content rarely changes`, "Fast and cheap."], ["Live account page", `SSR or CSR: data differs per user`, "Cannot be prebuilt for everyone."]],
  mistakes: ["Saying SSR is always faster.", "Using window in server code.", "Random values in render causing mismatch.", "SSG for per-user data."],
  oldQuiz: [15],
  quiz: [
    ["Which renders HTML on each request?", ["SSR", "SSG", "CSR", "Minification"], "Server side per request.", ["At build.", "In browser.", "Unrelated."]],
    ["Hydration means?", ["Making server HTML interactive", "Caching images", "Deleting state", "Compressing"], "Attach React to markup.", ["No.", "No.", "No."]],
    ["Best for a documentation site?", ["SSG", "CSR only", "SSR with no cache", "Manual DOM"], "Same content for all.", ["Weaker SEO.", "Wasteful.", "No."]],
    ["window is undefined in?", ["Server rendering", "Effects in the browser", "Click handlers", "DevTools"], "No browser on the server.", ["Available.", "Available.", "Available."]],
    ["ISR gives?", ["Static pages refreshed periodically", "No caching", "Only client rendering", "Real-time sockets"], "Middle ground.", ["It caches.", "No.", "No."]]
  ],
  outputs: [["View source of a CSR app shows?", `<div id="root"></div>`, "Mostly an empty root and script tags."], ["Server renders 'time: 1', client renders 'time: 2'?", `<p>{Date.now()}</p>`, "A hydration mismatch warning."]],
  exercise: { task: "Write which strategy (CSR, SSR or SSG) for: blog, admin dashboard, news home with fresh data and SEO.", start: ``, checks: [[/blog\s*[:\-]\s*SSG/i, "Blog: SSG"], [/(admin|dashboard)\s*[:\-]\s*CSR/i, "Dashboard: CSR"], [/news\s*[:\-]\s*SSR/i, "News: SSR"]], solution: `blog: SSG\ndashboard: CSR\nnews: SSR` },
  scenario: ["Google does not index your product pages. Why might it be?", "Content appears only after client JavaScript. Render on the server or prebuild, and add metadata."],
  qa: { Beginner: [["★ CSR vs SSR?", "Browser builds HTML against server builds it."]], Intermediate: [["★ CSR vs SSR vs SSG?", "In the browser; per request; at build time."]], Advanced: [["What are React Server Components?", "Components that run on the server and send no JavaScript for themselves."]] },
  oldWritten: [4],
  summary: ["CSR: browser.", "SSR: per request.", "SSG: build time.", "Hydration adds interactivity."]
},
{
  id: "react.nextjs", title: "Next.js and the App Router",
  simple: ["Next.js is a React framework with file-based routing, server rendering and backend routes."],
  subtopics: [
    ["Files", ["app/page.js is /.", "app/blog/[slug]/page.js is dynamic.", "layout.js wraps pages.", "loading.js, error.js, not-found.js."], `app/\n  layout.js\n  page.js\n  blog/[slug]/page.js`],
    ["Server and client components", ["Server by default: can read the database, no state.", "'use client' for state, effects, events."], `"use client";\nexport default function Like() { const [n, set] = useState(0); }`],
    ["Data and API", ["async server components fetch directly.", "Route handlers in route.js.", "Server Actions for mutations."], `export default async function Page() {\n  const posts = await getPosts();\n}\n// app/api/posts/route.js\nexport async function GET() { return Response.json([]); }`],
    ["Extras", ["Link, Image and font optimisation.", "Metadata export for SEO."], `export const metadata = { title: "Home" };`]
  ],
  why: "Routing, SEO and server code come ready to use.",
  analogy: "A furnished flat compared with an empty one (plain React).",
  syntax: `app/<route>/page.js`,
  examples: [["Dynamic page", `export default async function Post({ params }) {\n  const { slug } = await params;\n  return <h1>{slug}</h1>;\n}`, "/blog/hello shows hello."], ["Navigation", `import Link from "next/link";\n<Link href="/about">About</Link>`, "Client-side navigation."]],
  mistakes: ["useState in a server component.", "'use client' on everything.", "Secrets in client components.", "Using NEXT_PUBLIC_ for private keys."],
  oldQuiz: [16, 17],
  quiz: [
    ["app/shop/page.js serves?", ["/shop", "/page", "/shop/page.js", "/app/shop"], "Folder is the path.", ["No.", "No.", "No."]],
    ["Which folder name makes a dynamic segment?", ["[id]", "{id}", ":id", "$id"], "Square brackets.", ["No.", "React Router style.", "No."]],
    ["Components in the App Router are by default?", ["Server components", "Client components", "Class components", "Static HTML files"], "Unless 'use client'.", ["Opt in.", "No.", "No."]],
    ["Where to keep a secret API key?", ["Server-only env variable", "NEXT_PUBLIC_ variable", "A client component", "localStorage"], "Never sent to the browser.", ["Exposed.", "Exposed.", "Exposed."]],
    ["Which file defines an API endpoint?", ["route.js", "page.js", "api.html", "layout.js"], "Export GET, POST.", ["UI page.", "No.", "Wrapper."]]
  ],
  outputs: [["What happens?", `// server component\nconst [n] = useState(0);`, "An error: hooks like useState need a client component."], ["Where does this log appear?", `export default async function Page() { console.log("hi"); }`, "In the server terminal."]],
  exercise: { task: "Write a client Counter component for Next.js.", start: ``, checks: [[/^\s*["']use client["']/, "'use client' first"], [/useState\(/, "State"], [/onClick=\{/, "Click"]], solution: `"use client";\nimport { useState } from "react";\n\nexport default function Counter() {\n  const [n, setN] = useState(0);\n  return <button onClick={() => setN(n + 1)}>{n}</button>;\n}` },
  scenario: ["A page needs database data and one like button. How do you split it?", "Server component fetches and renders; a small client component handles the button."],
  qa: { Beginner: [["★ What is Next.js?", "A React framework with routing and server rendering."]], Intermediate: [["★ Server vs client components?", "Server ones run on the server without state; client ones are interactive."]], Advanced: [["What are Server Actions?", "Server functions callable from forms and components to change data."]] },
  summary: ["Folders are routes.", "Server by default.", "'use client' when interactive.", "Secrets stay server side."]
}]});

Object.assign(WRONG_NOTES, {
  "react-15": ["That is SSR.", "That is CSR.", "Nothing renders on click."],
  "react-16": ["A stylesheet.", "Not a Next.js file.", "Python file."],
  "react-17": ["Server components are the default.", "CSS does not need it.", "Database code stays on the server."]
});
