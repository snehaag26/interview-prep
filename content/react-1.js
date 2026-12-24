// React Level 1: fundamentals
LEVELS.push({ subject: "react", level: 1, name: "Fundamentals", topics: [
{
  id: "react.intro", title: "React, SPA and MPA",
  simple: ["React is a JavaScript library for building user interfaces from small reusable pieces called components.", "You describe what the screen should look like for the current data, and React updates the page."],
  subtopics: [
    ["Why React", ["Components are reusable.", "Declarative: describe the result, not each DOM step.", "Large ecosystem."], `function App() {\n  return <h1>Hello</h1>;\n}`],
    ["SPA vs MPA", ["SPA: one HTML page; JavaScript swaps views.", "MPA: each link loads a new page from the server.", "SPA: smooth navigation, but SEO and first load need care."], `SPA: /about  → React Router renders About\nMPA: /about  → server sends about.html`],
    ["Starting an app", ["Vite for a client app.", "Next.js for routing and server rendering.", "createRoot mounts the app."], `import { createRoot } from "react-dom/client";\ncreateRoot(document.getElementById("root")).render(<App />);`]
  ],
  why: "Updating the DOM by hand becomes messy as data grows.",
  analogy: "Lego: build small blocks once and assemble many screens.",
  syntax: `function Name() { return <div>...</div>; }`,
  examples: [["A first component", `function Welcome() {\n  return <h1>Welcome to my diary</h1>;\n}`, "A function returning JSX."], ["Declarative vs manual", `// manual: el.textContent = count\n// React:\n<p>{count}</p>`, "The screen follows the data."]],
  mistakes: ["Calling React a full framework.", "Changing the DOM directly inside components.", "Thinking SPAs need no server.", "Ignoring first-load size."],
  oldQuiz: [0],
  quiz: [
    ["React is mainly?", ["A library for building UIs", "A database", "A web server", "A CSS framework"], "It handles the view layer.", ["No.", "No.", "No."]],
    ["In an SPA, navigating usually?", ["Swaps components without a full reload", "Requests a new HTML document", "Restarts the browser", "Needs a new tab"], "JavaScript handles routes.", ["That is MPA.", "No.", "No."]],
    ["Declarative means?", ["Describing the desired UI for the data", "Writing each DOM step", "Using only classes", "No JavaScript"], "React works out the changes.", ["That is imperative.", "No.", "No."]],
    ["Which mounts a React app?", ["createRoot(...).render", "document.write", "new App()", "React.start"], "React 18+ API.", ["No.", "No.", "No."]],
    ["A common SPA challenge?", ["SEO and initial load", "No JavaScript", "Cannot use APIs", "No routing possible"], "Content arrives after JS.", ["It is all JS.", "They can.", "Routers exist."]]
  ],
  outputs: [["What appears on screen?", `function App() { return <h1>{2 + 3}</h1>; }`, "5, inside a heading."], ["What appears?", `function App() { return <p>Total: {10 * 2}</p>; }`, "Total: 20"]],
  exercise: { task: "Write a component Profile that returns an h2 with your name.", start: ``, checks: [[/function\s+Profile|const\s+Profile/, "Component Profile"], [/return[\s\S]*<h2>/, "Returns an h2"]], solution: `function Profile() {\n  return <h2>Sneha</h2>;\n}` },
  scenario: ["A marketing site needs fast first load and SEO. Plain client SPA or something else?", "Use server rendering or static generation, for example with Next.js."],
  qa: { Beginner: [["★ What is React?", "A JavaScript library for component-based UIs."], ["★ SPA vs MPA?", "One page updated by JavaScript against many server pages."]], Intermediate: [["Why is React declarative?", "You state the UI for a state; React handles DOM updates."]], Advanced: [["When would you not use React?", "Small static pages where plain HTML is enough."]] },
  summary: ["UI from components.", "Declarative.", "SPA swaps views.", "Next.js for server rendering."]
},
{
  id: "react.vdom", title: "Virtual DOM and reconciliation",
  simple: ["The virtual DOM is a lightweight JavaScript description of the UI. When state changes, React builds a new description, compares it with the previous one and updates only what differs."],
  subtopics: [
    ["Render and commit", ["Render: call components to get the description.", "Reconcile: compare with the last one.", "Commit: change the real DOM."], `state change → render → diff → commit`],
    ["Diffing rules", ["Different element type: rebuild that subtree.", "Same type: update changed props.", "Keys match list items."], `<div>..</div> → <span>..</span>  // rebuilt`],
    ["What triggers a render", ["Its state changes.", "Its parent re-renders.", "A context it uses changes."], `setCount(c => c + 1);`]
  ],
  why: "Touching only changed parts keeps code simple and reasonably fast.",
  analogy: "Comparing two drafts of a letter and correcting only the changed words.",
  syntax: `UI = f(state)`,
  examples: [["Only the number changes", `<div>\n  <h1>Counter</h1>\n  <p>{count}</p>\n</div>`, "When count changes, only the text in p is updated."], ["State keeps by position", `{isA ? <Input label="A" /> : <Input label="B" />}`, "Same type at the same spot keeps its state; add a key to reset it."]],
  mistakes: ["Saying the virtual DOM is always faster than hand-written DOM.", "Thinking a re-render means the whole DOM is rebuilt.", "Defining components inside components (remounts every time).", "Random keys."],
  quiz: [
    ["What does reconciliation do?", ["Compares the new UI description with the old", "Fetches data", "Compiles CSS", "Stores state on disk"], "It finds the changes.", ["No.", "No.", "No."]],
    ["If an element type changes from div to span?", ["The subtree is remounted", "Only the tag name is patched", "Nothing", "An error"], "State inside is lost.", ["React does not rename nodes.", "It changes.", "Valid."]],
    ["Does a re-render always change the DOM?", ["No", "Yes", "Only the first time", "Only with keys"], "Only differences are committed.", ["No difference, no change.", "No.", "No."]],
    ["When a parent re-renders, children by default?", ["Re-render too", "Never re-render", "Unmount", "Reload"], "Unless memoised.", ["They do.", "They stay mounted.", "No."]],
    ["How can you force a component to reset its state?", ["Change its key", "Change its class", "Call render()", "Reload CSS"], "A new key is a new instance.", ["No effect.", "No such call.", "No."]]
  ],
  outputs: [["Count goes 1 → 2. What is updated in the DOM?", `<h1>Score</h1><p>{count}</p>`, "Only the paragraph's text."], ["Items get key={Math.random()}. Effect?", `items.map(i => <li key={Math.random()}>{i}</li>)`, "Every item is recreated on each render."]],
  exercise: { task: "Render UserForm so that it resets whenever userId changes.", start: `function Page({ userId }) {\n  return <UserForm />;\n}`, checks: [[/<UserForm[^>]*key=\{userId\}/, "Uses key={userId}"]], solution: `function Page({ userId }) {\n  return <UserForm key={userId} userId={userId} />;\n}` },
  scenario: ["An input loses focus after every keystroke. Why might that be?", "A component is defined inside another, or a key changes each render, so it remounts."],
  qa: { Beginner: [["★ What is the virtual DOM?", "An in-memory description of the UI that React compares to update the real DOM."]], Intermediate: [["★ What is reconciliation?", "The comparison that decides what to change."]], Advanced: [["What is Fiber?", "React's internal engine that can split and prioritise rendering work."]] },
  oldWritten: [3],
  summary: ["Render, diff, commit.", "Type change remounts.", "Keys identify items.", "Re-render is not DOM rewrite."]
},
{
  id: "react.jsx", title: "JSX",
  simple: ["JSX lets you write markup inside JavaScript. It is turned into function calls that create elements."],
  subtopics: [
    ["Rules", ["Return one parent (or a fragment <>).", "Close every tag.", "className and htmlFor.", "camelCase attributes: onClick, tabIndex."], `return (\n  <>\n    <label htmlFor="a">A</label>\n    <input id="a" />\n  </>\n);`],
    ["JavaScript inside", ["{ } holds expressions.", "Statements such as if or for cannot go inside.", "style takes an object."], `<p style={{ color: "plum" }}>{user.name}</p>`],
    ["Safety", ["Values are escaped automatically.", "dangerouslySetInnerHTML skips that."], `<div>{userInput}</div> // shown as text`]
  ],
  why: "Markup and logic for a component stay together.",
  analogy: "A form letter with blanks filled by variables.",
  syntax: `const el = <h1 className="title">{title}</h1>;`,
  examples: [["Expression in JSX", `const price = 50;\nreturn <p>₹{price * 2}</p>;`, "Shows ₹100."], ["Attributes from data", `return <img src={user.photo} alt={user.name} />;`, "Braces instead of quotes."]],
  mistakes: ["class instead of className.", "Returning two siblings without a wrapper.", "if statements inside braces.", "style as a string.", "Rendering an object directly."],
  oldQuiz: [14],
  quiz: [
    ["Which is correct JSX?", ["<input />", "<input>", "<br>", "<img src=a>"], "Tags must be closed.", ["Unclosed.", "Unclosed.", "Unclosed and unquoted."]],
    ["How do you set a CSS class?", ["className", "class only", "cssClass", "styleName"], "class is reserved in JS.", ["Warns in React.", "Not a prop.", "Not in React DOM."]],
    ["Inline style is given as?", ["An object", "A CSS string", "An array", "A file"], "style={{ ... }}", ["Not accepted.", "No.", "No."]],
    ["What is <>...</>?", ["A fragment with no extra DOM node", "A comment", "A div", "An error"], "Groups children.", ["Comments use {/* */}.", "No node is added.", "Valid."]],
    ["Rendering {user} where user is an object?", ["Throws an error", "Shows JSON", "Shows [object]", "Shows nothing"], "Objects are not valid children.", ["Not automatic.", "It throws.", "It throws."]]
  ],
  outputs: [["What shows?", `<p>{"<b>Hi</b>"}</p>`, "The literal text <b>Hi</b>, because values are escaped."], ["What shows?", `<p>{true}{null}{0}</p>`, "0. true and null render nothing."]],
  exercise: { task: "Write JSX: a div with class card containing a label for input id q.", start: ``, checks: [[/<div\s+className=["']card["']/, "className card"], [/htmlFor=["']q["']/, "htmlFor q"], [/<input[^>]*id=["']q["'][^>]*\/>/, "Self-closed input"]], solution: `<div className="card">\n  <label htmlFor="q">Search</label>\n  <input id="q" />\n</div>` },
  scenario: ["You need three sibling table cells from a component. A wrapper div breaks the table. What do you use?", "A fragment."],
  qa: { Beginner: [["★ What is JSX?", "A syntax extension to write UI in JavaScript."]], Intermediate: [["★ Why one parent element?", "A function returns one value; fragments group without DOM nodes."]], Advanced: [["What does JSX compile to?", "Calls that create element objects (jsx() / React.createElement)."]] },
  summary: ["One parent.", "className, htmlFor.", "{ } for expressions.", "Escaped by default."]
},
{
  id: "react.components", title: "Components and composition",
  simple: ["A component is a function that returns UI. Composition means building bigger components from smaller ones."],
  subtopics: [
    ["Components", ["Name starts with a capital.", "One responsibility.", "Export and import."], `export default function Card() { return <div />; }`],
    ["Composition", ["children passes content inside.", "Slots as props.", "Preferred over inheritance."], `function Box({ children }) { return <div className="box">{children}</div>; }\n<Box><h2>Title</h2></Box>`],
    ["Purity", ["Same props and state give the same UI.", "No side effects during render."], `// avoid: document.title = x inside render`]
  ],
  why: "Small pieces are easier to read, reuse and test.",
  analogy: "A thali made of small bowls.",
  syntax: `<Parent><Child prop="x" /></Parent>`,
  examples: [["Reusing", `function Btn({ label }) { return <button>{label}</button>; }\n<><Btn label="Save" /><Btn label="Cancel" /></>`, "One component, two buttons."], ["Wrapper", `function Card({ title, children }) {\n  return <section><h3>{title}</h3>{children}</section>;\n}`, "Any content fits inside."]],
  mistakes: ["Lowercase component names.", "Huge components.", "Declaring components inside another component.", "Side effects in render."],
  oldQuiz: [1],
  quiz: [
    ["Content between <Card> tags arrives as?", ["props.children", "props.content", "state", "ref"], "Built-in prop.", ["Not automatic.", "No.", "No."]],
    ["React recommends reuse through?", ["Composition", "Inheritance", "Copy paste", "Global variables"], "Combine components.", ["Rarely needed.", "No.", "No."]],
    ["A pure component render should?", ["Not cause side effects", "Fetch data directly", "Change global values", "Modify props"], "Keeps rendering predictable.", ["Use effects or libraries.", "No.", "No."]],
    ["<card /> (lowercase) is treated as?", ["An HTML tag", "Your component", "A fragment", "An error always"], "Capital letters mark components.", ["Needs capital.", "No.", "It tries an unknown tag."]],
    ["export default allows?", ["Importing with any name", "Only named import", "No import", "Multiple defaults"], "One default per file.", ["That is named export.", "No.", "Only one."]]
  ],
  outputs: [["What is rendered?", `function B({ children }) { return <b>{children}</b>; }\n<B>Hi</B>`, "Hi in bold."], ["What is rendered?", `function B() { return <b>x</b>; }\n<B>Hi</B>`, "Only x. children is ignored unless used."]],
  exercise: { task: "Write a Panel component that shows a title prop and its children.", start: ``, checks: [[/Panel\s*\(\s*\{[^}]*title[^}]*children|Panel\s*\(\s*\{[^}]*children[^}]*title/, "Takes title and children"], [/\{title\}/, "Shows title"], [/\{children\}/, "Shows children"]], solution: `function Panel({ title, children }) {\n  return (\n    <section>\n      <h2>{title}</h2>\n      {children}\n    </section>\n  );\n}` },
  scenario: ["One component is 500 lines. How do you split it?", "By UI region and responsibility; move logic into custom hooks; pass data with props."],
  qa: { Beginner: [["★ What is a component?", "A reusable function returning UI."]], Intermediate: [["★ What is composition?", "Combining components, often with children."]], Advanced: [["Functional vs class components?", "Functions with hooks are standard; classes are older and still used for error boundaries."]] },
  oldWritten: [8],
  summary: ["Capital names.", "children for nesting.", "Composition over inheritance.", "Pure render."]
},
{
  id: "react.props", title: "Props and prop drilling",
  simple: ["Props are inputs from a parent to a child. The child reads them but does not change them."],
  subtopics: [
    ["Passing and reading", ["Strings in quotes, other values in braces.", "Destructure in parameters.", "Default values."], `<User name="S" age={20} />\nfunction User({ name, age = 18 }) {}`],
    ["Callbacks", ["A parent passes a function; the child calls it.", "This is how data goes up."], `<Child onSave={value => setName(value)} />`],
    ["Prop drilling", ["Passing through layers that do not need it.", "Fix with composition or context."], `App → Layout → Header → Avatar(user)`]
  ],
  why: "Props make components reusable with different data.",
  analogy: "Function arguments, or an order slip to the kitchen.",
  syntax: `<Component key1="text" key2={value} />`,
  examples: [["Two users, one component", `function Hi({ name }) { return <p>Hi {name}</p>; }\n<><Hi name="A" /><Hi name="B" /></>`, "Different data, same UI."], ["Child to parent", `function Child({ onPick }) {\n  return <button onClick={() => onPick("pink")}>Pick</button>;\n}`, "The parent receives 'pink'."]],
  mistakes: ["Mutating props.", "Passing numbers as strings.", "Calling the callback during render.", "Copying props into state unnecessarily.", "Drilling through many levels."],
  oldQuiz: [2],
  quiz: [
    ["age={20} passes?", ["A number", "A string", "An object", "A boolean"], "Braces keep the type.", ["Quotes give strings.", "No.", "No."]],
    ["<Modal open /> means open is?", ["true", "\"open\"", "undefined", "false"], "Boolean shorthand.", ["No.", "It is set.", "No."]],
    ["How does a child send data up?", ["Calling a function prop", "Changing its props", "Using CSS", "Returning a value from JSX"], "Parent owns the state.", ["Read-only.", "No.", "No."]],
    ["Prop drilling is?", ["Passing props through layers that do not use them", "Deleting props", "Validating props", "Looping over props"], "Noisy code.", ["No.", "No.", "No."]],
    ["{...user} in JSX does?", ["Passes each property as a prop", "Copies the DOM", "Creates state", "Nothing"], "Spread attributes.", ["No.", "No.", "No."]]
  ],
  outputs: [["What shows?", `function A({ n = 5 }) { return <p>{n}</p>; }\n<A n={0} />`, "0. Defaults apply only for undefined."], ["What shows?", `function A({ a, b }) { return <p>{a + b}</p>; }\n<A a="1" b={2} />`, "12"]],
  exercise: { task: "Write Price with props amount and currency (default \"₹\").", start: ``, checks: [[/Price\s*\(\s*\{[^}]*amount/, "amount prop"], [/currency\s*=\s*["']₹["']/, "Default currency"], [/\{currency\}[\s\S]*\{amount\}/, "Shows both"]], solution: `function Price({ amount, currency = "₹" }) {\n  return <p>{currency}{amount}</p>;\n}` },
  scenario: ["The logged-in user is needed by a deeply nested avatar. Options?", "Context, or compose the avatar at the top and pass it down as an element."],
  qa: { Beginner: [["★ What are props?", "Read-only inputs to a component."]], Intermediate: [["★ Props vs state?", "Props come from the parent; state is owned by the component."]], Advanced: [["How do you avoid prop drilling?", "Composition, context or a state library."]] },
  oldWritten: [0],
  summary: ["Read-only.", "Functions send data up.", "Destructure with defaults.", "Avoid deep drilling."]
},
{
  id: "react.state", title: "State and useState",
  simple: ["State is data a component remembers between renders. Changing it with the setter makes React render again."],
  subtopics: [
    ["useState", ["Returns the value and a setter.", "The initial value is used on the first render.", "Pass a function for costly initial values."], `const [count, setCount] = useState(0);`],
    ["Updates are scheduled", ["The variable does not change immediately.", "Use the updater form when based on the previous value.", "Several updates are batched."], `setCount(c => c + 1);\nsetCount(c => c + 1); // +2`],
    ["Objects and arrays", ["Never mutate; create new ones.", "add: [...a, x]; remove: filter; change: map."], `setUser(u => ({ ...u, age: 21 }));\nsetItems(items.filter(i => i.id !== id));`],
    ["Choosing state", ["Keep the minimum.", "Calculate derived values during render."], `const total = items.reduce((s, i) => s + i.price, 0);`]
  ],
  why: "Ordinary variables are reset on every render and do not update the screen.",
  analogy: "A scoreboard: change the score through the official button and the display refreshes.",
  syntax: `const [value, setValue] = useState(initial);`,
  examples: [["Counter", `function Counter() {\n  const [n, setN] = useState(0);\n  return <button onClick={() => setN(n + 1)}>{n}</button>;\n}`, "Each click re-renders with a new n."], ["Todo list", `const [todos, setTodos] = useState([]);\nconst add = text => setTodos(t => [...t, { id: crypto.randomUUID(), text }]);`, "A new array each time."]],
  mistakes: ["count++ on state.", "push on a state array.", "Reading the value right after setting it.", "Storing derived data.", "Calling a setter during render."],
  oldQuiz: [3, 4],
  quiz: [
    ["n is 0. setN(n+1); setN(n+1); gives?", ["1", "2", "0", "3"], "Both use the same n.", ["Needs the updater form.", "It updates.", "Only two calls."]],
    ["And with setN(x => x+1) twice?", ["2", "1", "0", "An error"], "Each gets the latest.", ["No.", "No.", "Valid."]],
    ["How do you update one object field?", ["setUser({ ...user, age: 3 })", "user.age = 3", "setUser.age = 3", "useState(3)"], "New object.", ["Mutation.", "Invalid.", "Not an update."]],
    ["The initial value of useState is used?", ["On the first render only", "Every render", "Never", "On unmount"], "Later renders keep state.", ["It is ignored later.", "It is used once.", "No."]],
    ["Which should be computed rather than stored?", ["A total from the item list", "The items", "The typed text", "The open tab"], "Derived data.", ["Source data.", "User input.", "UI state."]]
  ],
  outputs: [["What is logged on the first click (n=0)?", `setN(n + 1);\nconsole.log(n);`, "0. The new value arrives on the next render."], ["Does the screen update?", `items.push("x");\nsetItems(items);`, "No. Same array reference, so React skips."]],
  exercise: { task: "Write a like button that counts likes.", start: ``, checks: [[/const\s*\[\s*\w+\s*,\s*set\w+\s*\]\s*=\s*useState\(\s*0\s*\)/, "useState(0)"], [/onClick=\{/, "Click handler"], [/set\w+\(/, "Updates state"]], solution: `function Like() {\n  const [likes, setLikes] = useState(0);\n  return <button onClick={() => setLikes(l => l + 1)}>♥ {likes}</button>;\n}` },
  scenario: ["The list does not update after deleting an item. What do you check?", "Whether the array was mutated (splice). Create a new one with filter."],
  qa: { Beginner: [["★ What is state?", "Data a component keeps that affects rendering."]], Intermediate: [["★ Why not mutate state?", "React compares references; mutation is missed and causes bugs."], ["When use the updater function?", "When the new value depends on the previous one."]], Advanced: [["useState vs useReducer?", "useReducer suits complex related updates described as actions."]] },
  summary: ["Setter triggers render.", "Updates are scheduled.", "No mutation.", "Derive, do not duplicate."]
}]});

Object.assign(WRONG_NOTES, {
  "react-0": ["CSS is styling.", "Not data storage.", "Not a server."],
  "react-1": ["use is for hooks.", "A dot is for member access.", "That means an HTML tag."],
  "react-2": ["Props are read-only for it.", "CSS cannot.", "The browser does not."],
  "react-3": ["No page reload.", "The variable is not changed at once.", "Saving needs a request."],
  "react-4": ["Mutates.", "Mutates.", "Mutates."],
  "react-14": ["It is used on the client too.", "Not a CSS tool.", "Not a test library."]
});
