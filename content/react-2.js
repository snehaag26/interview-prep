// React Level 2: everyday UI
LEVELS.push({ subject: "react", level: 2, name: "Everyday UI", topics: [
{
  id: "react.events", title: "Event handling",
  simple: ["You attach handlers with props such as onClick and onChange. Pass the function; React calls it when the event happens."],
  subtopics: [
    ["Basics", ["camelCase names.", "Pass a reference or an arrow.", "The handler receives an event object."], `<button onClick={save}>Save</button>\n<button onClick={() => remove(id)}>×</button>`],
    ["Default and bubbling", ["e.preventDefault() for forms and links.", "e.stopPropagation() stops parents from receiving it."], `<form onSubmit={e => { e.preventDefault(); send(); }}>`],
    ["Keyboard and input", ["onChange fires on each keystroke.", "onKeyDown for keys."], `onKeyDown={e => e.key === "Enter" && add()}`]
  ],
  why: "Events are how users drive the app.",
  analogy: "A doorbell wired to a chime: you connect it once; it rings when pressed.",
  syntax: `onClick={handleClick}`,
  examples: [["With an argument", `items.map(i => <button key={i.id} onClick={() => remove(i.id)}>Delete</button>)`, "The arrow delays the call until the click."], ["Reading input", `<input onChange={e => setText(e.target.value)} />`, "The typed value is stored."]],
  mistakes: ["onClick={remove(id)} runs during render.", "Forgetting preventDefault.", "Using onclick in lowercase.", "Clickable divs instead of buttons."],
  oldQuiz: [6],
  quiz: [
    ["How do you pass an argument to a handler?", ["onClick={() => f(1)}", "onClick={f(1)}", "onClick=\"f(1)\"", "onClick={f.1}"], "Wrap in an arrow.", ["Runs at render.", "A string is not a handler.", "Invalid."]],
    ["Which prevents a form reload?", ["e.preventDefault()", "e.stopPropagation()", "return 0", "e.cancel()"], "Stops the default submit.", ["Bubbling only.", "No effect.", "No such method."]],
    ["In React, onChange on a text input fires?", ["On every change", "Only on blur", "Only on Enter", "Once"], "Unlike the native change event.", ["That is onBlur.", "That is onKeyDown.", "Every change."]],
    ["Child click also triggers the parent's onClick. To stop it?", ["e.stopPropagation()", "e.preventDefault()", "Remove the parent", "Use a key"], "Stops bubbling.", ["Does not stop bubbling.", "Not needed.", "Unrelated."]],
    ["Which element suits a clickable action?", ["button", "div", "span", "p"], "Keyboard accessible.", ["No keyboard support.", "Same.", "Same."]]
  ],
  outputs: [["When is 'hi' logged?", `<button onClick={console.log("hi")}>x</button>`, "During every render, not on click."], ["On clicking the button, what is logged?", `<div onClick={() => console.log("div")}>\n  <button onClick={() => console.log("btn")}>x</button>\n</div>`, "btn, then div."]],
  exercise: { task: "Make a form that prevents reload and calls onAdd on submit.", start: ``, checks: [[/<form[^>]*onSubmit=\{/, "onSubmit"], [/preventDefault\(\)/, "preventDefault"], [/onAdd\(/, "Calls onAdd"]], solution: `function Add({ onAdd }) {\n  const submit = e => {\n    e.preventDefault();\n    onAdd();\n  };\n  return <form onSubmit={submit}><button>Add</button></form>;\n}` },
  scenario: ["A delete button inside a clickable card also opens the card. Fix?", "Call e.stopPropagation() in the delete handler."],
  qa: { Beginner: [["★ How are events handled in React?", "With camelCase props that take functions."]], Intermediate: [["★ Why wrap in an arrow function?", "To pass arguments without calling it during render."]], Advanced: [["What is a synthetic event?", "React's wrapper giving a consistent event interface across browsers."]] },
  summary: ["Pass, do not call.", "preventDefault for forms.", "onChange per keystroke.", "Use buttons."]
},
{
  id: "react.conditional", title: "Conditional rendering",
  simple: ["Show different UI depending on data, using ordinary JavaScript."],
  subtopics: [
    ["Ways", ["if with early return.", "Ternary inside JSX.", "&& to show or hide."], `if (loading) return <Spinner />;\n{user ? <Profile /> : <Login />}\n{count > 0 && <Badge />}`],
    ["Traps", ["0 && x renders 0.", "Return null to render nothing."], `{items.length > 0 && <List />}`],
    ["Three states of data", ["Loading, error, empty, then data."], `if (error) return <p role="alert">{error}</p>;\nif (!items.length) return <p>No items yet.</p>;`]
  ],
  why: "Screens change with login state, loading and results.",
  analogy: "Choosing what to wear after checking the weather.",
  syntax: `{condition ? <A /> : <B />}`,
  examples: [["Login switch", `return isLoggedIn ? <Dashboard /> : <Login />;`, "One of two screens."], ["Optional badge", `{unread > 0 && <span>{unread}</span>}`, "Nothing when zero."]],
  mistakes: ["{list.length && ...}.", "Deeply nested ternaries.", "No empty state.", "Hooks placed after an early return."],
  oldQuiz: [18],
  quiz: [
    ["Which renders nothing?", ["return null", "return 0", "return \"0\"", "return NaN"], "null is empty.", ["Shows 0.", "Shows 0.", "Shows NaN."]],
    ["{isOpen && <Menu />} when isOpen is false?", ["Nothing", "false", "An empty Menu", "An error"], "Booleans are not drawn.", ["Not shown.", "Not mounted.", "Valid."]],
    ["Best for two alternatives in JSX?", ["Ternary", "for loop", "switch inside braces", "try"], "An expression.", ["Statement.", "Statement.", "Statement."]],
    ["Why check empty state?", ["So users are not left with a blank area", "React requires it", "For speed", "For keys"], "Clear feedback.", ["Not required.", "No.", "No."]],
    ["Hooks after an early return are?", ["A bug: order can change", "Fine", "Faster", "Required"], "Call hooks before returns.", ["Breaks rules.", "No.", "No."]]
  ],
  outputs: [["What shows when n is 0?", `{n && <p>Items</p>}`, "0"], ["What shows when name is \"\"?", `<p>{name || "Guest"}</p>`, "Guest"]],
  exercise: { task: "Show \"Loading...\" when loading, else the list component <List />.", start: ``, checks: [[/loading\s*(\?|\))/, "Checks loading"], [/Loading\.\.\./, "Loading text"], [/<List\s*\/>/, "Renders List"]], solution: `function View({ loading }) {\n  if (loading) return <p>Loading...</p>;\n  return <List />;\n}` },
  scenario: ["The page flashes 'No results' before data arrives. Why?", "The empty check runs while loading. Check loading first."],
  qa: { Beginner: [["★ How do you render conditionally?", "if, ternary or &&."]], Intermediate: [["★ Why does 0 appear with &&?", "&& returns the left value, and 0 is rendered."]], Advanced: [["Hiding with CSS vs not rendering?", "CSS keeps state and DOM; not rendering unmounts and resets."]] },
  summary: ["Early return.", "Ternary for either.", "Beware 0 &&.", "Handle loading, error, empty."]
},
{
  id: "react.lists", title: "Lists and keys",
  simple: ["Render arrays with map. Each item needs a stable, unique key so React can match it between renders."],
  subtopics: [
    ["map", ["Return an element per item.", "key goes on the outermost element."], `{users.map(u => <li key={u.id}>{u.name}</li>)}`],
    ["Good keys", ["Database id.", "Unique among siblings.", "Not random; index only for static lists."], `key={product.id}`],
    ["Filter and sort", ["Derive the shown list; do not mutate state."], `const shown = [...items].filter(match).sort(byName);`]
  ],
  why: "Without keys React may keep state on the wrong row.",
  analogy: "Roll numbers: students can change seats and still be recognised.",
  syntax: `array.map(item => <Item key={item.id} />)`,
  examples: [["Filtered list", `items.filter(i => i.done).map(i => <li key={i.id}>{i.title}</li>)`, "Only done items."], ["Fragment with key", `<Fragment key={row.id}><dt>{row.k}</dt><dd>{row.v}</dd></Fragment>`, "Short <> cannot take a key."]],
  mistakes: ["Index keys in reorderable lists.", "Math.random keys.", "key on an inner element.", "Missing return in map with braces.", "Sorting state in place."],
  oldQuiz: [5],
  quiz: [
    ["Which key is best?", ["A stable item id", "Array index in a sortable list", "Math.random()", "The list length"], "Identity survives changes.", ["Shifts on reorder.", "New every time.", "Same for all."]],
    ["Is key available as props.key inside the child?", ["No", "Yes", "Only in lists", "Only strings"], "Pass it separately if needed.", ["React keeps it.", "No.", "No."]],
    ["Keys must be unique?", ["Among siblings", "Across the whole app", "Per browser", "Per day"], "Local scope.", ["Not needed.", "No.", "No."]],
    ["When is an index key acceptable?", ["A list that never reorders or changes", "Sortable tables", "Editable forms with delete", "Drag and drop"], "Positions are stable.", ["Bugs.", "Bugs.", "Bugs."]],
    ["map(x => { <li/> }) renders?", ["Nothing", "The items", "An error", "One item"], "No return inside braces.", ["Returns undefined.", "Valid JS.", "None."]]
  ],
  outputs: [["Items with inputs, index keys; first item deleted. Effect?", `items.map((i, n) => <Row key={n} />)`, "The typed text stays with the position and appears on the wrong item."], ["What warning appears?", `[1,2].map(n => <li>{n}</li>)`, "Each child in a list should have a unique key."]],
  exercise: { task: "Render products (id, name) as list items with keys.", start: ``, checks: [[/products\.map\s*\(/, "map"], [/key=\{\s*\w+\.id\s*\}/, "key from id"], [/<li/, "li elements"]], solution: `<ul>\n  {products.map(p => <li key={p.id}>{p.name}</li>)}\n</ul>` },
  scenario: ["Checkboxes jump to other rows after sorting. Why?", "Index keys. Use ids."],
  qa: { Beginner: [["★ How do you render a list?", "map the array to elements with keys."]], Intermediate: [["★ Why are keys important?", "They identify items so React updates correctly."]], Advanced: [["How do you render 10,000 rows?", "Pagination or virtualisation."]] },
  oldWritten: [2],
  summary: ["map with key.", "Stable ids.", "Avoid index when order changes.", "Do not mutate to sort."]
},
{
  id: "react.forms", title: "Forms: controlled and uncontrolled",
  simple: ["A controlled input takes its value from state. An uncontrolled input keeps its own value in the DOM and you read it when needed."],
  subtopics: [
    ["Controlled", ["value plus onChange.", "Easy validation and live preview."], `const [email, setEmail] = useState("");\n<input value={email} onChange={e => setEmail(e.target.value)} />`],
    ["Uncontrolled", ["defaultValue.", "Read with a ref or FormData."], `const submit = e => {\n  e.preventDefault();\n  const data = new FormData(e.target);\n  data.get("email");\n};`],
    ["Many fields and validation", ["One object state with name.", "Show errors; disable while submitting."], `setForm(f => ({ ...f, [e.target.name]: e.target.value }));`]
  ],
  why: "Apps need to validate and send user input reliably.",
  analogy: "Controlled: you write on the whiteboard for the user as they speak. Uncontrolled: they keep their own notebook and hand it over.",
  syntax: `<input value={v} onChange={e => setV(e.target.value)} />`,
  examples: [["Checkbox", `<input type="checkbox" checked={agree} onChange={e => setAgree(e.target.checked)} />`, "Use checked, not value."], ["Simple validation", `const error = email && !email.includes("@") ? "Invalid email" : "";`, "Derived from state."]],
  mistakes: ["value without onChange (read-only).", "Starting value as undefined then a string.", "Forgetting preventDefault.", "value instead of checked for checkboxes."],
  oldQuiz: [7],
  quiz: [
    ["value={x} with no onChange gives?", ["An input you cannot type in", "A normal input", "An error crash", "An empty input always"], "React warns.", ["It is locked.", "No crash.", "It shows x."]],
    ["Uncontrolled initial value prop?", ["defaultValue", "value", "initial", "startValue"], "DOM owns it after.", ["That controls it.", "No.", "No."]],
    ["Checkbox state uses?", ["checked", "value", "selected", "on"], "Read e.target.checked.", ["value is the submitted text.", "For options.", "No."]],
    ["One handler for many fields uses?", ["e.target.name as the key", "The element order", "A new state per keypress", "CSS classes"], "Computed property.", ["Fragile.", "No.", "No."]],
    ["A select in React is controlled with?", ["value on select", "selected on option", "checked", "key"], "React style.", ["HTML style, warns.", "For checkboxes.", "No."]]
  ],
  outputs: [["Typing 'a' shows?", `const [t] = useState("");\n<input value={t} />`, "Nothing changes; the field stays empty."], ["Warning cause?", `const [name, setName] = useState();\n<input value={name} onChange={e => setName(e.target.value)} />`, "It starts uncontrolled (undefined) then becomes controlled. Start with \"\"."]],
  exercise: { task: "Write a controlled name input.", start: ``, checks: [[/useState\(\s*["']["']\s*\)/, "Starts with empty string"], [/value=\{/, "value from state"], [/e(vent)?\.target\.value/, "Reads typed value"]], solution: `function Name() {\n  const [name, setName] = useState("");\n  return <input value={name} onChange={e => setName(e.target.value)} />;\n}` },
  scenario: ["A large form lags while typing. Options?", "Keep field state local, split components, use uncontrolled inputs or a form library."],
  qa: { Beginner: [["★ What is a controlled component?", "An input whose value is held in React state."]], Intermediate: [["★ Controlled vs uncontrolled?", "State-driven against DOM-held and read by ref or FormData."]], Advanced: [["Why use a form library?", "Validation, errors and performance with less code."]] },
  oldWritten: [9],
  summary: ["value + onChange.", "checked for checkbox.", "defaultValue when uncontrolled.", "preventDefault on submit."]
},
{
  id: "react.lifting", title: "Lifting state up",
  simple: ["When two components need the same data, move the state to their nearest common parent and pass it down."],
  subtopics: [
    ["The pattern", ["Parent holds state.", "Children receive value and a change function."], `const [q, setQ] = useState("");\n<Search value={q} onChange={setQ} />\n<Results query={q} />`],
    ["Single source of truth", ["Do not keep two copies of the same data."], `// one state, many readers`],
    ["When too far", ["Context or a store when many distant parts need it.", "Keep state as low as possible otherwise."], `// local first, lift only when shared`]
  ],
  why: "Siblings cannot read each other's state.",
  analogy: "Two children sharing one TV remote kept by a parent.",
  syntax: `<Parent> state → <A/> <B/> </Parent>`,
  examples: [["Temperature pair", `const [c, setC] = useState(0);\n<Celsius value={c} onChange={setC} />\n<Fahrenheit value={c * 9/5 + 32} />`, "One value, two views."], ["Selected tab", `const [tab, setTab] = useState("html");\n<Tabs active={tab} onSelect={setTab} />\n<Panel name={tab} />`, "Both stay in sync."]],
  mistakes: ["Duplicating state in both siblings.", "Syncing copies with effects.", "Putting all state at the top of the app.", "Passing the state variable but not a way to change it."],
  oldQuiz: [13],
  quiz: [
    ["Where should shared state live?", ["Nearest common parent", "In each sibling", "Always in App", "In the DOM"], "As low as possible but shared.", ["Gets out of sync.", "Too high often.", "Not React state."]],
    ["How do children change it?", ["Via functions passed as props", "By editing props", "With document.querySelector", "They cannot"], "The parent sets state.", ["Read-only.", "No.", "They can."]],
    ["A problem with two copies of the same data?", ["They can disagree", "Faster renders", "No problem", "Syntax error"], "Single source of truth.", ["No.", "It is.", "No."]],
    ["If only one component uses a value, put state?", ["In that component", "In App", "In context", "In localStorage"], "Keep it local.", ["Unneeded renders.", "Overkill.", "Not state."]],
    ["Fahrenheit derived from Celsius should be?", ["Calculated in render", "A second state", "A ref", "Fetched"], "Derived value.", ["Can desync.", "Will not re-render.", "No."]]
  ],
  outputs: [["Search and Results have separate query state. Typing updates Results?", `<Search /><Results />`, "No. They do not share state."], ["With state in the parent?", `<Search onChange={setQ} /><Results query={q} />`, "Yes, the parent re-renders and passes the new query."]],
  exercise: { task: "Lift count into Parent and give it to Display and Button.", start: `function Parent() {\n\n}`, checks: [[/useState/, "State in Parent"], [/<Display[^>]*=\{count\}/, "Display gets count"], [/<Button[^>]*onClick=\{/, "Button gets a handler"]], solution: `function Parent() {\n  const [count, setCount] = useState(0);\n  return (\n    <>\n      <Display value={count} />\n      <Button onClick={() => setCount(c => c + 1)} />\n    </>\n  );\n}` },
  scenario: ["A cart icon and product list show different counts. Why?", "Separate state copies. Keep the cart in one shared place."],
  qa: { Beginner: [["★ What is lifting state up?", "Moving state to a common parent so siblings share it."]], Intermediate: [["What is single source of truth?", "Each piece of data is owned in one place."]], Advanced: [["When use context or Redux instead?", "When many distant components need the data and passing props becomes noisy."]] },
  summary: ["Common parent owns.", "Pass value and setter.", "No duplicates.", "Keep local when possible."]
},
{
  id: "react.effect", title: "useEffect",
  simple: ["useEffect synchronises a component with something outside React, such as a timer, a subscription or a server. It runs after rendering."],
  subtopics: [
    ["Dependency array", ["No array: after every render.", "[]: after the first mount.", "[a, b]: when a or b changes."], `useEffect(() => { document.title = name; }, [name]);`],
    ["Cleanup", ["Return a function.", "Runs before the next effect and on unmount."], `useEffect(() => {\n  const t = setInterval(tick, 1000);\n  return () => clearInterval(t);\n}, []);`],
    ["When not to use it", ["Deriving data: compute in render.", "Reacting to a click: do it in the handler."], `const full = first + " " + last;`],
    ["Common issues", ["Missing dependencies give stale values.", "New object dependencies cause loops.", "Strict Mode runs effects twice in development."], `useEffect(() => setN(n + 1), [n]); // loop`]
  ],
  why: "Rendering must stay pure, so outside work needs its own place.",
  analogy: "After moving into a room: switch things on; before leaving, switch them off.",
  syntax: `useEffect(() => {\n  // effect\n  return () => { /* cleanup */ };\n}, [deps]);`,
  examples: [["Event listener", `useEffect(() => {\n  const onResize = () => setW(window.innerWidth);\n  window.addEventListener("resize", onResize);\n  return () => window.removeEventListener("resize", onResize);\n}, []);`, "Added once, removed on unmount."], ["Save to storage", `useEffect(() => {\n  localStorage.setItem("todos", JSON.stringify(todos));\n}, [todos]);`, "Runs when todos change."]],
  mistakes: ["Setting state that the effect depends on, without a guard.", "No cleanup for timers.", "async directly as the effect function.", "Lying about dependencies.", "Using effects for derived values."],
  oldQuiz: [8, 9],
  quiz: [
    ["With no dependency array an effect runs?", ["After every render", "Once", "Never", "Only on unmount"], "No restriction.", ["That is [].", "No.", "That is cleanup."]],
    ["[userId] means run?", ["On mount and when userId changes", "Every second", "Only on unmount", "Before render"], "Dependency driven.", ["No.", "No.", "After render."]],
    ["Why not useEffect(async () => ...)?", ["It returns a promise instead of a cleanup", "async is banned", "It is slower", "It runs twice"], "Define an async function inside.", ["Allowed inside.", "No.", "Unrelated."]],
    ["In development Strict Mode, effects?", ["Mount, clean up, mount again", "Never run", "Run ten times", "Skip cleanup"], "Finds missing cleanup.", ["They run.", "No.", "No."]],
    ["An object created in render used as a dependency?", ["Makes the effect run every render", "Is ignored", "Throws", "Runs once"], "New reference each time.", ["Compared by reference.", "No.", "No."]]
  ],
  outputs: [["How often is 'run' logged over 3 renders?", `useEffect(() => console.log("run"), []);`, "Once (twice in development Strict Mode)."], ["What happens?", `useEffect(() => { setCount(count + 1); });`, "An endless render loop."]],
  exercise: { task: "Start an interval on mount and clear it on unmount.", start: ``, checks: [[/useEffect/, "useEffect"], [/setInterval/, "Starts interval"], [/return\s*\(\)\s*=>\s*clearInterval/, "Cleans up"], [/\[\s*\]\s*\)/, "Runs once"]], solution: `useEffect(() => {\n  const id = setInterval(() => setSec(s => s + 1), 1000);\n  return () => clearInterval(id);\n}, []);` },
  scenario: ["The API is called again and again. What do you check?", "The dependency array and whether a dependency is a new object or function on each render."],
  qa: { Beginner: [["★ What is useEffect for?", "Side effects such as fetching, timers and subscriptions."]], Intermediate: [["★ Explain the dependency array.", "It controls when the effect re-runs."], ["When does cleanup run?", "Before the next run and on unmount."]], Advanced: [["useEffect vs useLayoutEffect?", "useLayoutEffect runs before paint, for measuring layout; useEffect runs after."]] },
  oldWritten: [1],
  summary: ["Runs after render.", "Deps control re-runs.", "Clean up.", "Not for derived data."]
}]});

Object.assign(WRONG_NOTES, {
  "react-5": ["Keys are not styling.", "Not security.", "They do not sort."],
  "react-6": ["It runs during render.", "Lowercase HTML style.", "There is no click prop."],
  "react-7": ["An id does not control value.", "required is validation.", "A ref means uncontrolled."],
  "react-8": ["Effects run after render.", "[] limits it.", "It does run."],
  "react-9": ["Cleanup returns no UI.", "Not styling.", "Not routing."],
  "react-13": ["Copies drift apart.", "CSS holds no data.", "Globals do not re-render."],
  "react-18": ["0 is rendered.", "The p is not rendered.", "false is never drawn."]
});
