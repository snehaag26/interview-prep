// Questions that keep coming up across interview prep guides. Not company hiring data.
const ASKED = [
  { name: "HTML", icon: "🌷", topics: ["Semantic tags", "Forms", "Block vs inline", "Doctype", "Accessibility"], qa: [
    ["What is HTML?", "A markup language that describes the structure and meaning of a web page."],
    ["Tag vs element vs attribute?", "A tag is <p>. An element is the opening tag, content and closing tag. An attribute adds information, like href."],
    ["What is semantic HTML?", "Tags that say what content means (nav, main, article). Helps accessibility and SEO."],
    ["What is the doctype for?", "It switches the browser to standards mode."],
    ["Block vs inline?", "Block starts a new line and takes the width; inline flows inside text."],
    ["What are void elements?", "Elements with no closing tag: img, br, input, meta, link."],
    ["Why use alt on images?", "For screen readers and when the image does not load."],
    ["GET vs POST?", "GET puts data in the URL; POST sends it in the body."]
  ]},
  { name: "CSS", icon: "🎨", topics: ["Box model", "Flexbox and grid", "Position", "Specificity", "Responsive design"], qa: [
    ["Explain the box model.", "Content, padding, border, margin."],
    ["Ways to add CSS?", "External file, style tag, inline style attribute."],
    ["Flexbox vs grid?", "Flexbox is one direction; grid is rows and columns."],
    ["Position values?", "static, relative, absolute, fixed, sticky."],
    ["What is specificity?", "Which rule wins: inline, then id, then class, then element."],
    ["How do you centre a div?", "display:flex; justify-content:center; align-items:center."],
    ["What is z-index?", "Stacking order of positioned, flex or grid items."],
    ["What are media queries?", "Styles that apply at certain screen sizes."]
  ]},
  { name: "JavaScript", icon: "✨", topics: ["Closures", "Event loop", "Promises", "this", "Hoisting", "Array methods"], qa: [
    ["var vs let vs const?", "var is function-scoped; let and const are block-scoped; const cannot be reassigned."],
    ["What is a closure?", "A function that remembers variables from where it was created."],
    ["What is hoisting?", "Declarations are processed first. var starts as undefined; let and const cannot be used early."],
    ["== vs ===?", "== converts types; === does not."],
    ["Explain the event loop.", "Synchronous code first, then promise callbacks, then timers and other tasks."],
    ["What is a promise?", "A future result: pending, fulfilled or rejected."],
    ["What is this?", "Usually the object a method is called on. Arrow functions use the surrounding this."],
    ["What is a prototype?", "An object that other objects inherit properties and methods from."],
    ["map vs forEach?", "map returns a new array; forEach returns undefined."],
    ["null vs undefined?", "undefined means not set; null is an empty value set on purpose."]
  ]},
  { name: "React", icon: "🫧", topics: ["Hooks", "Props and state", "Keys", "Virtual DOM", "Controlled inputs"], qa: [
    ["What is JSX?", "HTML-like syntax inside JavaScript."],
    ["Props vs state?", "Props come from the parent and are read-only; state belongs to the component."],
    ["What is the virtual DOM?", "A description of the UI in memory. React compares versions and updates only what changed."],
    ["Explain useState and useEffect.", "useState holds changing data; useEffect syncs with outside systems after render."],
    ["Why keys in lists?", "So React can match items between renders."],
    ["Controlled input?", "Its value comes from state and changes through onChange."],
    ["Why functional components?", "Less code, and hooks give them state and reusable logic."]
  ]},
  { name: "Backend", icon: "🧁", topics: ["Node event loop", "Express middleware", "REST", "Auth", "MongoDB vs SQL"], qa: [
    ["What is Node.js?", "A runtime that runs JavaScript outside the browser."],
    ["How is Node fast with one thread?", "Non-blocking input and output with an event loop."],
    ["What is Express?", "A small framework for routes and middleware on Node."],
    ["What is middleware?", "A function between request and response that can act, respond or call next()."],
    ["What is npm and package.json?", "The package manager, and the file listing dependencies and scripts."],
    ["What is REST?", "URLs as resources, HTTP methods as actions, stateless requests."],
    ["MongoDB vs SQL?", "Documents with flexible shape vs related tables with a fixed schema."],
    ["What is Mongoose?", "A library that adds schemas and validation to MongoDB in Node."],
    ["How do you connect login securely?", "Hash passwords, use sessions or signed tokens, HTTPS and httpOnly cookies."]
  ]},
  { name: "SQL", icon: "🍓", topics: ["Joins", "GROUP BY and HAVING", "Window functions", "Subqueries and CTEs", "NULLs"], qa: [
    ["WHERE vs HAVING?", "WHERE filters rows; HAVING filters groups."],
    ["Types of joins?", "Inner, left, right, full, cross and self."],
    ["Second highest salary?", "SELECT MAX(salary) FROM emp WHERE salary < (SELECT MAX(salary) FROM emp);"],
    ["Find duplicates?", "SELECT email FROM users GROUP BY email HAVING COUNT(*) > 1;"],
    ["DELETE vs TRUNCATE vs DROP?", "Remove chosen rows, empty the table, remove the table."],
    ["Primary key vs foreign key?", "Identifies a row vs points to a row in another table."],
    ["RANK vs DENSE_RANK?", "RANK leaves gaps after ties; DENSE_RANK does not."],
    ["What is an index?", "A structure that speeds up reads and adds cost to writes."]
  ]},
  { name: "DSA", icon: "🧩", topics: ["Arrays", "Strings", "Hash maps", "Stacks", "Big O"], qa: [
    ["What is Big O?", "How time or memory grows as the input grows."],
    ["Reverse a string.", "Loop from the end, or swap with two pointers. O(n)."],
    ["Two Sum.", "Store seen numbers in a map and look for target minus the current number. O(n)."],
    ["Check a palindrome.", "Compare both ends moving inward."],
    ["Find duplicates in an array.", "Keep a Set of seen values. O(n)."],
    ["Valid brackets.", "Push openers on a stack and match each closer."],
    ["Stack vs queue?", "Last in first out vs first in first out."],
    ["Binary search?", "Check the middle of sorted data and discard half. O(log n)."]
  ]}
];

function mostAsked() {
  const stage = el("div"), tabs = el("div", { className: "row" });
  const open = s => {
    tabs.replaceChildren(...ASKED.map(x => btn(`${x.icon} ${x.name}`, () => open(x), x === s ? "on" : "")));
    stage.replaceChildren(h2(`${s.name}: hot topics`), card(el("p", { className: "center", textContent: s.topics.join(" · ") })),
      h2("Repeated questions"), ...s.qa.map(([q, a]) =>
        el("details", { className: "card" }, el("summary", { textContent: q }), el("p", { textContent: a }))));
  };
  open(ASKED[0]);
  return [tabs, stage, el("p", { className: "note center", textContent: "Based on common interview prep guides. Say your answer first, then tap the question to check." })];
}
