// React Level 3: data and hooks
LEVELS.push({ subject: "react", level: 3, name: "Data and hooks", topics: [
{
  id: "react.api", title: "API calls, loading and errors",
  simple: ["Fetch data, show a loading state while waiting, show an error if it fails, and show the data when it arrives."],
  subtopics: [
    ["The three states", ["data, loading, error.", "Check res.ok."], `const [data, setData] = useState([]);\nconst [loading, setLoading] = useState(true);\nconst [error, setError] = useState("");`],
    ["Fetch in an effect", ["async function inside.", "Ignore or abort stale requests."], `useEffect(() => {\n  const c = new AbortController();\n  (async () => {\n    try {\n      const r = await fetch(url, { signal: c.signal });\n      if (!r.ok) throw new Error(r.status);\n      setData(await r.json());\n    } catch (e) {\n      if (e.name !== "AbortError") setError("Could not load");\n    } finally { setLoading(false); }\n  })();\n  return () => c.abort();\n}, [url]);`],
    ["Better tools", ["TanStack Query or SWR cache and retry.", "In Next.js, fetch in server components."], `const { data, error, isPending } = useQuery(...)`]
  ],
  why: "Networks are slow and unreliable.",
  analogy: "Ordering food: waiting, apology, or the meal.",
  syntax: `loading → (error | empty | data)`,
  examples: [["Render by state", `if (loading) return <p>Loading...</p>;\nif (error) return <p role="alert">{error}</p>;\nreturn <List items={data} />;`, "Each case handled."], ["POST on submit", `const save = async () => {\n  setSaving(true);\n  try { await fetch("/api", { method: "POST", body: JSON.stringify(form) }); }\n  finally { setSaving(false); }\n};`, "Done in the handler, not an effect."]],
  mistakes: ["No error state.", "Not checking res.ok.", "Race conditions when the id changes fast.", "Fetching in the render body.", "Keeping the button enabled while saving."],
  quiz: [
    ["Where should data fetched on mount be requested?", ["In an effect or a data library", "In the render body", "In CSS", "In JSX braces"], "Render must stay pure.", ["Loops.", "No.", "Not async."]],
    ["Why abort on cleanup?", ["To avoid stale responses overwriting new ones", "To save CSS", "To cache data", "To log out"], "Race condition.", ["No.", "No.", "No."]],
    ["fetch returns 500. catch runs automatically?", ["No, check res.ok", "Yes", "Only in React", "Only for POST"], "HTTP errors resolve.", ["It resolves.", "Same everywhere.", "Same for all."]],
    ["What should show while waiting?", ["A loading state", "The error", "Old user's data", "Nothing ever"], "Feedback.", ["Not yet known.", "Confusing.", "Bad UX."]],
    ["A library that caches server data?", ["TanStack Query", "Tailwind", "Vite", "Jest"], "Handles caching and retries.", ["CSS.", "Build tool.", "Testing."]]
  ],
  outputs: [["First render shows?", `const [loading] = useState(true);\nif (loading) return <p>Wait</p>;`, "Wait, before any data arrives."], ["fetch fails and there is no finally. Spinner?", `try { await load(); setLoading(false); }\ncatch (e) { setError("x"); }`, "Loading stays true: the spinner never stops."]],
  exercise: { task: "Fetch /api/users in an effect and store the result.", start: ``, checks: [[/useEffect/, "useEffect"], [/fetch\(\s*["']\/api\/users/, "Calls the API"], [/\.ok/, "Checks ok"], [/setUsers|setData/, "Stores data"]], solution: `useEffect(() => {\n  (async () => {\n    const r = await fetch("/api/users");\n    if (!r.ok) return setError("Failed");\n    setUsers(await r.json());\n  })();\n}, []);` },
  scenario: ["Switching users quickly shows the wrong profile. Why?", "An older response arrived later. Abort or ignore it in cleanup."],
  qa: { Beginner: [["★ How do you call an API in React?", "In an effect or event handler with fetch, storing the result in state."]], Intermediate: [["★ How do you handle loading and errors?", "Separate state and render each case."]], Advanced: [["What is a race condition here?", "Responses arriving out of order and overwriting newer data."]] },
  oldWritten: [6],
  summary: ["loading, error, data.", "Check res.ok.", "Abort stale requests.", "Libraries help."]
},
{
  id: "react.ref", title: "useRef",
  simple: ["useRef gives a box { current } that survives renders. Changing it does not re-render. It is also used to reach DOM elements."],
  subtopics: [
    ["DOM access", ["Attach with ref={}.", "Focus, scroll, measure."], `const inputRef = useRef(null);\n<input ref={inputRef} />\ninputRef.current.focus();`],
    ["Remembering values", ["Timer ids.", "Previous value.", "Flags that do not affect UI."], `const timer = useRef(null);\ntimer.current = setTimeout(run, 500);`],
    ["State or ref?", ["Shown on screen: state.", "Not shown: ref.", "Do not read or write it during render."], `count.current++; // no re-render`]
  ],
  why: "Some values must persist without causing renders.",
  analogy: "A private pocket note versus a public noticeboard (state).",
  syntax: `const ref = useRef(initial);\nref.current`,
  examples: [["Autofocus", `useEffect(() => { inputRef.current.focus(); }, []);`, "Focus after mount."], ["Stopwatch id", `const id = useRef();\nconst start = () => id.current = setInterval(tick, 1000);\nconst stop = () => clearInterval(id.current);`, "The id survives renders."]],
  mistakes: ["Expecting the UI to update on ref change.", "Accessing ref.current before mount.", "Using refs instead of state for displayed data.", "Manipulating DOM React manages."],
  oldQuiz: [11],
  quiz: [
    ["Changing ref.current causes?", ["No re-render", "A re-render", "Unmount", "An error"], "Silent storage.", ["That is state.", "No.", "Valid."]],
    ["ref.current for a DOM ref is available?", ["After mount", "During the first render", "Never", "Only in CSS"], "Elements exist after commit.", ["Still null.", "It is.", "No."]],
    ["Best for a timeout id?", ["useRef", "useState", "A normal let inside the component", "useContext"], "Persists without render.", ["Unneeded render.", "Reset each render.", "No."]],
    ["useRef(0) returns?", ["{ current: 0 }", "0", "[0, set]", "A function"], "An object.", ["It is wrapped.", "That is useState.", "No."]],
    ["Which belongs in state?", ["A counter shown on screen", "A DOM node", "An interval id", "A previous scroll value not shown"], "UI must update.", ["Ref.", "Ref.", "Ref."]]
  ],
  outputs: [["After 3 clicks what does the button show?", `const n = useRef(0);\n<button onClick={() => n.current++}>{n.current}</button>`, "0. No re-render happens."], ["What if something else re-renders it then?", `// same component, parent re-renders`, "It shows 3."]],
  exercise: { task: "Focus an input when a button is clicked.", start: ``, checks: [[/useRef\(\s*null\s*\)/, "useRef(null)"], [/ref=\{\w+\}/, "Attached"], [/\.current\??\.focus\(\)/, "Focuses"]], solution: `function Focus() {\n  const ref = useRef(null);\n  return (\n    <>\n      <input ref={ref} />\n      <button onClick={() => ref.current.focus()}>Focus</button>\n    </>\n  );\n}` },
  scenario: ["You need the previous price to show up or down. How?", "Keep it in a ref updated in an effect, or keep both in state when the price changes."],
  qa: { Beginner: [["★ What is useRef?", "A persistent mutable box, often for DOM access."]], Intermediate: [["★ useRef vs useState?", "Ref changes do not re-render."]], Advanced: [["What is forwardRef?", "Passing a ref through to a child's DOM node; React 19 also allows ref as a prop."]] },
  summary: ["{ current }.", "No re-render.", "DOM access.", "State for visible data."]
},
{
  id: "react.context", title: "useContext and Context",
  simple: ["Context shares a value with every component below a provider, without passing props at each level."],
  subtopics: [
    ["Three steps", ["createContext.", "Provide a value.", "useContext to read."], `const Theme = createContext("light");\n<Theme.Provider value="pink"><App /></Theme.Provider>\nconst theme = useContext(Theme);`],
    ["Good uses", ["Theme, language, logged-in user.", "Data that changes rarely."], `<AuthContext.Provider value={{ user, logout }}>`],
    ["Performance", ["All consumers re-render when the value changes.", "Split contexts and memoise the value."], `const value = useMemo(() => ({ user, logout }), [user]);`]
  ],
  why: "It removes prop drilling.",
  analogy: "A radio broadcast: anyone in range can tune in.",
  syntax: `const value = useContext(MyContext);`,
  examples: [["Theme button", `function Btn() {\n  const theme = useContext(Theme);\n  return <button className={theme}>OK</button>;\n}`, "Reads the nearest provider."], ["Custom hook wrapper", `const useAuth = () => useContext(AuthContext);`, "Cleaner usage."]],
  mistakes: ["Using context for rapidly changing values.", "New object value on every render.", "Forgetting the provider (you get the default).", "One huge context."],
  oldQuiz: [12],
  quiz: [
    ["Without a provider useContext returns?", ["The default value", "null always", "An error", "undefined always"], "From createContext.", ["Only if default is null.", "No error.", "Only if no default."]],
    ["Which provider is used?", ["The nearest one above", "The first in the app", "The last file imported", "All merged"], "Closest wins.", ["No.", "No.", "No."]],
    ["Good context data?", ["Theme", "Every keystroke of a form", "Mouse position", "Animation frames"], "Changes rarely.", ["Too frequent.", "Too frequent.", "Too frequent."]],
    ["When the value changes, who re-renders?", ["All consumers", "Only the provider's parent", "Nobody", "Only the first consumer"], "Every user of it.", ["No.", "No.", "No."]],
    ["Why memoise an object value?", ["To avoid needless consumer renders", "To encrypt it", "To persist it", "To sort it"], "Stable reference.", ["No.", "No.", "No."]]
  ],
  outputs: [["What is shown?", `const C = createContext("A");\nfunction X() { return <p>{useContext(C)}</p>; }\n<X />`, "A"], ["And here?", `<C.Provider value="B"><C.Provider value="D"><X /></C.Provider></C.Provider>`, "D"]],
  exercise: { task: "Create a UserContext, provide a name and read it.", start: ``, checks: [[/createContext/, "createContext"], [/\.Provider\s+value=|<UserContext\s+value=/, "Provider"], [/useContext\(\s*UserContext\s*\)/, "Reads it"]], solution: `const UserContext = createContext("");\nfunction Hi() {\n  const name = useContext(UserContext);\n  return <p>Hi {name}</p>;\n}\nfunction App() {\n  return <UserContext.Provider value="Sneha"><Hi /></UserContext.Provider>;\n}` },
  scenario: ["Adding context made the app slow while typing. Why?", "A frequently changing value re-renders all consumers. Keep it local or split the context."],
  qa: { Beginner: [["★ What is Context?", "A way to share values without passing props each level."]], Intermediate: [["★ Context vs Redux?", "Context passes values; Redux adds a store, predictable updates, selectors and dev tools."]], Advanced: [["How do you limit re-renders?", "Split state and dispatch contexts and memoise values."]] },
  oldWritten: [5],
  summary: ["create, provide, use.", "Nearest provider.", "For rarely changing data.", "Consumers re-render."]
},
{
  id: "react.memo", title: "useMemo and useCallback",
  simple: ["useMemo remembers a calculated value. useCallback remembers a function. Both recalculate only when dependencies change."],
  subtopics: [
    ["useMemo", ["For expensive calculations.", "For stable object references."], `const sorted = useMemo(() => [...list].sort(cmp), [list]);`],
    ["useCallback", ["Same function between renders.", "Useful with memoised children or effect dependencies."], `const remove = useCallback(id => setList(l => l.filter(x => x.id !== id)), []);`],
    ["Do not overuse", ["They have a cost and add code.", "Measure first.", "React Compiler can memoise automatically."], `// useCallback(f) === useMemo(() => f)`]
  ],
  why: "They avoid repeated heavy work and unnecessary child renders.",
  analogy: "Writing down an answer so you do not solve the sum again.",
  syntax: `useMemo(() => compute(a), [a]);\nuseCallback(() => doIt(a), [a]);`,
  examples: [["Filter a big list", `const shown = useMemo(\n  () => items.filter(i => i.name.includes(q)),\n  [items, q]);`, "Recomputes only when items or q change."], ["With memo child", `const Row = memo(function Row({ onDelete }) { ... });\nconst onDelete = useCallback(id => del(id), []);`, "The row can skip renders."]],
  mistakes: ["Memoising everything.", "Wrong dependencies.", "useCallback without a memoised child and expecting speed.", "Side effects inside useMemo."],
  oldQuiz: [19],
  quiz: [
    ["useCallback returns?", ["The same function until deps change", "The function's result", "A promise", "A ref"], "Memoises the function.", ["That is useMemo.", "No.", "No."]],
    ["Is useMemo needed for a + b?", ["No", "Yes", "Only in lists", "Only with state"], "Too cheap to matter.", ["Overhead.", "No.", "No."]],
    ["useCallback helps a child only if the child?", ["Is memoised or uses it in deps", "Is a class", "Has a key", "Uses CSS"], "Otherwise it re-renders anyway.", ["No.", "No.", "No."]],
    ["Missing dependency leads to?", ["Stale values", "Faster correct code", "Syntax error", "Double render"], "Old closure.", ["Wrong results.", "No.", "No."]],
    ["Where should side effects go?", ["useEffect", "useMemo", "useCallback body during render", "JSX"], "Effects are for that.", ["Must be pure.", "No.", "No."]]
  ],
  outputs: [["Is f the same function on the next render?", `const f = () => 1;`, "No. A new function each render."], ["And here?", `const f = useCallback(() => 1, []);`, "Yes."]],
  exercise: { task: "Memoise the total of cart prices.", start: ``, checks: [[/useMemo\(/, "useMemo"], [/reduce\(/, "Sums"], [/\[\s*cart\s*\]/, "Depends on cart"]], solution: `const total = useMemo(\n  () => cart.reduce((s, i) => s + i.price, 0),\n  [cart]\n);` },
  scenario: ["Typing in a search box re-renders a heavy chart. What do you do?", "Memoise the chart component and its data, or move the search state closer to the input."],
  qa: { Beginner: [["★ What is useMemo?", "Caches a computed value."]], Intermediate: [["★ useMemo vs useCallback?", "Value against function."]], Advanced: [["When is memoisation harmful?", "When comparisons and memory cost more than the render, and code becomes harder."]] },
  summary: ["useMemo: value.", "useCallback: function.", "Measure first.", "Correct dependencies."]
},
{
  id: "react.hookrules", title: "Rules of hooks",
  simple: ["Hooks are functions starting with use. React matches them by the order of calls, so the order must be the same on every render."],
  subtopics: [
    ["The two rules", ["Call at the top level only.", "Call only from components or custom hooks."], `// wrong\nif (x) { useState(0); }`],
    ["Conditional logic", ["Put the condition inside the hook."], `useEffect(() => { if (!id) return; load(id); }, [id]);`],
    ["Tools", ["eslint-plugin-react-hooks checks the rules and dependencies.", "The use() API is an exception that may be called conditionally (React 19)."], `"react-hooks/rules-of-hooks": "error"`]
  ],
  why: "Changing order would give a hook another hook's state.",
  analogy: "Numbered lockers assigned in order: skip one and everyone gets the wrong locker.",
  syntax: `function C() {\n  const [a] = useState();   // always 1st\n  useEffect(() => {}, []);  // always 2nd\n}`,
  examples: [["Fixing a conditional hook", `const [name, setName] = useState("");\nif (!user) return null;\n// hooks above the return`, "Hooks first, then returns."], ["Loop problem", `// one component per item, each with its own hook\nitems.map(i => <Item key={i.id} />)`, "Do not call hooks inside map."]],
  mistakes: ["Hooks inside if, for or callbacks.", "Hooks after an early return.", "Calling hooks from a plain helper.", "Disabling the lint rule."],
  oldQuiz: [10],
  quiz: [
    ["Is useState inside an event handler allowed?", ["No", "Yes", "Only onClick", "Only once"], "Not at the top level.", ["Breaks rules.", "No.", "No."]],
    ["How do you run an effect conditionally?", ["Put the if inside the effect", "Wrap useEffect in if", "Use a loop", "Return before it"], "The hook call stays.", ["Changes order.", "Changes order.", "Changes order."]],
    ["A function that uses hooks should be named?", ["useSomething", "getSomething", "SomethingHook()", "hookSomething"], "Lint and readers rely on use.", ["Not recognised.", "Not recognised.", "Not recognised."]],
    ["Why does order matter?", ["React stores hook state by call position", "Hooks are alphabetical", "For CSS", "For keys"], "No names are stored.", ["No.", "No.", "No."]],
    ["Which tool catches violations?", ["The hooks ESLint plugin", "Prettier", "Babel presets alone", "npm audit"], "Static check.", ["Formats only.", "Compiles.", "Security."]]
  ],
  outputs: [["What is wrong?", `if (open) {\n  const [t, setT] = useState("");\n}`, "A conditional hook: order changes when open changes."], ["Is this fine?", `function useToggle() { const [v, set] = useState(false); return [v, () => set(x => !x)]; }`, "Yes, a custom hook calling a hook at its top level."]],
  exercise: { task: "Fix: move the hook above the early return.", start: `function P({ user }) {\n  if (!user) return null;\n  const [tab, setTab] = useState("a");\n  return <p>{tab}</p>;\n}`, checks: [[/useState[\s\S]*if\s*\(\s*!user\s*\)/, "Hook before the return"]], solution: `function P({ user }) {\n  const [tab, setTab] = useState("a");\n  if (!user) return null;\n  return <p>{tab}</p>;\n}` },
  scenario: ["Error: 'Rendered more hooks than during the previous render'. Cause?", "A hook is called conditionally or after a return."],
  qa: { Beginner: [["★ What are the rules of hooks?", "Top level only, and only in components or custom hooks."]], Intermediate: [["★ Why those rules?", "State is matched by call order."]], Advanced: [["What is special about use()?", "It can read promises or context conditionally."]] },
  summary: ["Top level.", "Components or custom hooks.", "Same order.", "Use the lint rule."]
},
{
  id: "react.custom", title: "Custom hooks",
  simple: ["A custom hook is your own function starting with use that reuses stateful logic across components."],
  subtopics: [
    ["Writing one", ["Move state and effects into the function.", "Return what callers need."], `function useToggle(start = false) {\n  const [on, setOn] = useState(start);\n  return [on, () => setOn(o => !o)];\n}`],
    ["Shared logic, separate state", ["Each caller gets its own state."], `const [a] = useToggle();\nconst [b] = useToggle(); // independent`],
    ["Common examples", ["useFetch, useLocalStorage, useDebounce, useWindowSize."], `function useDebounce(value, ms) {\n  const [v, setV] = useState(value);\n  useEffect(() => {\n    const t = setTimeout(() => setV(value), ms);\n    return () => clearTimeout(t);\n  }, [value, ms]);\n  return v;\n}`]
  ],
  why: "Removes duplicated logic and keeps components about UI.",
  analogy: "A recipe you reuse: same steps, separate dishes.",
  syntax: `function useName(args) { /* hooks */ return value; }`,
  examples: [["useLocalStorage", `function useStored(key, start) {\n  const [v, setV] = useState(() => JSON.parse(localStorage.getItem(key)) ?? start);\n  useEffect(() => localStorage.setItem(key, JSON.stringify(v)), [key, v]);\n  return [v, setV];\n}`, "State that survives reload."], ["Using useDebounce", `const q = useDebounce(text, 300);\nuseEffect(() => search(q), [q]);`, "Searches after typing stops."]],
  mistakes: ["Expecting two callers to share state.", "Name without use.", "Returning unstable objects used as deps.", "Putting JSX in a hook."],
  quiz: [
    ["Two components use useToggle. State shared?", ["No", "Yes", "Only siblings", "Only with context"], "Logic is shared, state is not.", ["Each has its own.", "No.", "Context would be needed to share."]],
    ["A custom hook may?", ["Call other hooks", "Only return JSX", "Not use state", "Run outside React freely"], "Composable.", ["It returns values.", "It can.", "No."]],
    ["Why prefix with use?", ["So rules can be checked and readers know", "It is faster", "To export it", "To style"], "Convention React relies on.", ["No.", "No.", "No."]],
    ["Good candidate for a custom hook?", ["Repeated fetch logic", "A button's colour", "A static heading", "A constant"], "Stateful logic.", ["CSS.", "Just JSX.", "Plain module."]],
    ["In useDebounce, what cancels the old timer?", ["The effect cleanup", "useRef alone", "The key", "useMemo"], "Runs before the next effect.", ["Not used.", "No.", "No."]]
  ],
  outputs: [["Clicking toggle in A changes B?", `// A and B both call useToggle()`, "No."], ["useDebounce(\"ab\", 300) on first render returns?", `const v = useDebounce("ab", 300);`, "\"ab\", the initial state."]],
  exercise: { task: "Write useCounter returning [count, increment].", start: ``, checks: [[/function\s+useCounter/, "useCounter"], [/useState/, "State"], [/return\s*\[\s*count\s*,/, "Returns pair"]], solution: `function useCounter(start = 0) {\n  const [count, setCount] = useState(start);\n  const increment = () => setCount(c => c + 1);\n  return [count, increment];\n}` },
  scenario: ["Three components repeat the same loading and error code. What do you do?", "Extract useFetch returning data, loading and error."],
  qa: { Beginner: [["★ What is a custom hook?", "A use-prefixed function reusing hook logic."]], Intermediate: [["★ Do custom hooks share state?", "No."]], Advanced: [["Custom hook vs higher-order component?", "Hooks are simpler and avoid wrapper nesting."]] },
  oldWritten: [7],
  summary: ["use prefix.", "Reuse logic.", "Separate state per caller.", "No JSX needed."]
}]});

Object.assign(WRONG_NOTES, {
  "react-10": ["Order would change.", "Order would change.", "There are rules."],
  "react-11": ["It does not re-render.", "It does not fetch.", "Routing is separate."],
  "react-12": ["Keys identify list items.", "Fragments group.", "JSX is syntax."],
  "react-19": ["It caches in memory only.", "It sends nothing.", "Not styling."]
});
