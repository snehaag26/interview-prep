// CSS Level 3: states, motion and tools
LEVELS.push({ subject: "css", level: 3, name: "Advanced and tools", topics: [
{
  id: "css.pseudo", title: "Pseudo-classes and pseudo-elements",
  simple: ["A pseudo-class (:) selects an element in a state or position. A pseudo-element (::) styles a part of an element or adds a virtual one."],
  subtopics: [
    ["State classes", [":hover, :active, :focus, :focus-visible.", ":checked, :disabled, :required, :valid.", ":focus-within: something inside has focus."], `button:hover { }\ninput:checked + label { }`],
    ["Position classes", [":first-child, :last-child.", ":nth-child(2), (odd), (2n+1).", ":nth-of-type counts only that tag.", ":not(), :is(), :has()."], `li:nth-child(odd) { background: #fde; }\np:not(.intro) { }`],
    ["Pseudo-elements", ["::before and ::after need content.", "::placeholder, ::selection, ::first-line, ::first-letter, ::marker."], `.req::after { content: " *"; color: crimson; }`]
  ],
  why: "Style states and decorations without extra classes or HTML.",
  analogy: "Pseudo-class: 'the student who is raising a hand'. Pseudo-element: 'the first letter of their name'.",
  syntax: `a:hover { }\np::first-line { }`,
  examples: [["Zebra list", `<style>li:nth-child(odd){background:pink}</style>\n<ul><li>a</li><li>b</li><li>c</li></ul>`, "First and third are pink."], ["Decorative icon", `<style>h3::before{content:"🎀 "}</style>\n<h3>Title</h3>`, "A bow appears before the title."]],
  mistakes: ["::before without content.", "Using :focus removal without replacement.", "Confusing nth-child with nth-of-type.", "Putting important text in content, which may not be read or copied.", "::before on img or input (not supported)."],
  oldQuiz: [15],
  quiz: [
    ["What is required for ::after to appear?", ["The content property", "A width", "position: absolute", "A class"], "Even content: \"\" counts.", ["Not needed.", "Not needed.", "Not needed."]],
    ["li:nth-child(2) selects?", ["An li that is the second child of its parent", "Every second li", "The second class", "The last two"], "Position among all siblings.", ["That is 2n.", "Not about classes.", "That is nth-last-child."]],
    ["When is :focus-visible useful?", ["To show outlines for keyboard users", "To hide elements", "For printing", "For hover"], "Mouse clicks often do not trigger it.", ["It styles focus.", "Unrelated.", "That is :hover."]],
    ["What does p:not(.intro) select?", ["Paragraphs without class intro", "Only .intro", "Non-paragraphs", "Nothing"], "Exclusion.", ["The opposite.", "Still paragraphs only.", "It matches others."]],
    ["What does .card:has(img) select?", ["Cards that contain an img", "Images inside cards", "Cards without img", "All images"], "A parent selector.", ["That is .card img.", "That is :not(:has).", "It selects cards."]]
  ],
  outputs: [["Which is bold?", `<style>p:first-child{font-weight:bold}</style>\n<div><h4>T</h4><p>one</p><p>two</p></div>`, "Neither: the first child is the h4."], ["And now?", `<style>p:first-of-type{font-weight:bold}</style>\n<div><h4>T</h4><p>one</p><p>two</p></div>`, "'one', the first p."]],
  exercise: { task: "Give list items a pink background on hover and add ✓ before each.", start: `<style>\n\n</style>\n<ul><li>HTML</li><li>CSS</li></ul>`, checks: [[/li:hover\s*\{[^}]*background/i, "Hover background"], [/li::?before\s*\{[^}]*content/i, "::before with content"]], solution: `<style>\n  li:hover { background: pink; }\n  li::before { content: "✓ "; }\n</style>\n<ul><li>HTML</li><li>CSS</li></ul>` },
  scenario: ["The designer wants no blue outline on buttons. What do you say?", "Do not remove it without a replacement. Style :focus-visible so keyboard users still see focus and mouse users are not bothered."],
  qa: { Beginner: [["★ Pseudo-class vs pseudo-element?", "State or position (:) against a part or virtual element (::)."]], Intermediate: [["★ nth-child vs nth-of-type?", "nth-child counts all siblings; nth-of-type counts siblings of the same tag."]], Advanced: [["Difference between :is() and :where()?", "Same matching; :where has zero specificity."]] },
  oldWritten: [8],
  summary: [": state, :: part.", "content is required.", "nth-child counts everything.", ":has styles parents."]
},
{
  id: "css.transitions", title: "Transitions and animations",
  simple: ["A transition smooths a change between two states. An animation uses keyframes and can run by itself, repeat and have many steps."],
  subtopics: [
    ["Transition", ["property, duration, timing function, delay.", "Put it on the normal state.", "Needs a trigger such as hover or a class."], `button { transition: background .3s ease, transform .2s; }`],
    ["Animation", ["@keyframes names the steps.", "animation: name duration timing delay count direction fill-mode.", "infinite repeats; forwards keeps the end state."], `@keyframes pop { from { transform: scale(.8) } to { transform: scale(1) } }\n.x { animation: pop .4s ease-out forwards; }`],
    ["Performance", ["transform and opacity are cheapest.", "Animating width, height, top or margin causes layout work.", "Respect prefers-reduced-motion.", "will-change only when measured."], `@media (prefers-reduced-motion: reduce) { * { animation: none; transition: none } }`]
  ],
  why: "Small motion shows what changed and makes the interface feel alive.",
  analogy: "Transition: a sliding door between open and closed. Animation: a ceiling fan that keeps going.",
  syntax: `transition: all .3s ease;\nanimation: spin 1s linear infinite;`,
  examples: [["Hover lift", `<style>button{transition:transform .2s;background:pink;border:0;padding:10px}button:hover{transform:translateY(-4px)}</style>\n<button>Hover me</button>`, "The button rises smoothly."], ["Loader", `<style>@keyframes spin{to{transform:rotate(360deg)}}.l{width:30px;height:30px;border:4px solid pink;border-top-color:deeppink;border-radius:50%;animation:spin 1s linear infinite}</style>\n<div class="l"></div>`, "Spins forever."]],
  mistakes: ["transition written on :hover only, so leaving is instant.", "Expecting display:none to transition.", "transition: all on large pages.", "Too long durations.", "Ignoring reduced motion."],
  oldQuiz: [17],
  quiz: [
    ["Difference of animation from transition?", ["Keyframes, can run without a trigger and repeat", "It is faster", "It only changes colour", "It needs JavaScript"], "Keyframes give full control.", ["Not about speed.", "Any animatable property.", "Pure CSS."]],
    ["What does animation-fill-mode: forwards do?", ["Keeps the final keyframe styles", "Plays forward only", "Loops", "Delays start"], "The end state stays.", ["That is direction.", "That is infinite.", "That is delay."]],
    ["Which cannot be smoothly transitioned normally?", ["display", "opacity", "color", "transform"], "There are no in-between values.", ["It can.", "It can.", "It can."]],
    ["Where should transition be declared for both directions?", ["On the base state", "Only on :hover", "On the parent", "In HTML"], "Then entering and leaving animate.", ["Leaving would snap.", "Not inherited.", "It is CSS."]],
    ["linear timing means?", ["Constant speed", "Slow start and end", "Bounce", "No motion"], "Equal progress per time.", ["That is ease-in-out.", "Needs keyframes or cubic-bezier.", "It moves."]]
  ],
  outputs: [["What happens on hover?", `<style>div{width:60px;height:30px;background:pink;transition:width 1s}div:hover{width:200px}</style>\n<div></div>`, "The width grows over one second and shrinks back the same way."], ["What do you see?", `<style>@keyframes b{50%{opacity:0}}p{animation:b 1s infinite}</style>\n<p>Blink</p>`, "The text fades out and in continuously."]],
  exercise: { task: "Make the card scale up smoothly on hover.", start: `<style>\n  .card { width: 100px; height: 60px; background: pink; }\n\n</style>\n<div class="card"></div>`, checks: [[/transition\s*:/i, "Has transition"], [/:hover\s*\{[^}]*transform\s*:\s*scale/i, "Scales on hover"]], solution: `<style>\n  .card { width: 100px; height: 60px; background: pink; transition: transform .25s; }\n  .card:hover { transform: scale(1.1); }\n</style>\n<div class="card"></div>` },
  scenario: ["An animation is jerky on low-end phones. What do you change?", "Animate transform and opacity instead of layout properties, reduce shadows and element count, and test in the performance panel."],
  qa: { Beginner: [["★ What is a CSS transition?", "A smooth change from one value to another."]], Intermediate: [["★ Transition vs animation?", "Transition needs a state change and has two ends; animation has keyframes and can repeat on its own."]], Advanced: [["Why are transform and opacity fast?", "They can be composited without recalculating layout or repainting."]] },
  summary: ["transition: state change.", "keyframes: multi-step.", "Animate transform/opacity.", "Respect reduced motion."]
},
{
  id: "css.transforms", title: "Transforms",
  simple: ["transform moves, rotates, scales or skews an element visually, without changing the space it takes in the layout."],
  subtopics: [
    ["Functions", ["translate(x, y): move.", "scale(n): resize.", "rotate(45deg).", "skew().", "Several can be chained; order matters."], `transform: translate(10px, 0) rotate(5deg) scale(1.1);`],
    ["Origin and 3D", ["transform-origin is the pivot (centre by default).", "rotateY and perspective give 3D effects."], `.door { transform-origin: left; }`],
    ["Centring trick", ["top/left 50% then translate(-50%, -50%).", "Percentages in translate refer to the element itself."], `.c { position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); }`]
  ],
  why: "Effects and animations without disturbing neighbours.",
  analogy: "Tilting a photo on a wall: the other photos do not move.",
  syntax: `transform: rotate(10deg) scale(1.2);\ntransform-origin: top left;`,
  examples: [["Tilted sticker", `<div style="display:inline-block;padding:10px;background:pink;transform:rotate(-8deg);margin:20px">New!</div>`, "Rotated around its centre."], ["Centre with translate", `<style>.w{position:relative;height:90px;background:#fde}.c{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%)}</style>\n<div class="w"><div class="c">middle</div></div>`, "Exactly centred whatever the size."]],
  mistakes: ["Two transform declarations: the second replaces the first.", "Expecting neighbours to move when scaling.", "Transforming inline elements (no effect).", "Forgetting transforms create a stacking context."],
  quiz: [
    ["Does scale(2) push neighbours away?", ["No", "Yes", "Only in flex", "Only in grid"], "Layout space is unchanged.", ["It overlaps instead.", "No.", "No."]],
    ["translate(-50%, 0) percentage refers to?", ["The element's own width", "The parent width", "The window", "The font size"], "Self-relative.", ["left: 50% uses the parent.", "That is vw.", "That is em."]],
    ["transform: scale(2); transform: rotate(10deg); in one rule gives?", ["Only the rotation", "Both", "Only the scale", "Nothing"], "The later declaration wins.", ["They must be in one value.", "It is overridden.", "Rotation applies."]],
    ["Which changes the pivot point?", ["transform-origin", "position", "perspective-origin only", "align-self"], "Default is centre.", ["Moves the element.", "3D viewpoint.", "Flex alignment."]],
    ["Do transforms work on a non-replaced inline element?", ["No", "Yes", "Only rotate", "Only translate"], "Use inline-block.", ["They are ignored.", "Ignored.", "Ignored."]]
  ],
  outputs: [["Does B move?", `<style>span{display:inline-block;background:pink;padding:8px;margin:20px}</style>\n<span style="transform:scale(1.8)">A</span><span>B</span>`, "No. A grows over the space but B stays."], ["How does it look?", `<div style="width:60px;height:60px;background:pink;margin:25px;transform:rotate(45deg)"></div>`, "A diamond."]],
  exercise: { task: "Rotate the box 10deg and move it 20px right in one declaration.", start: `<style>\n  .b { width: 60px; height: 60px; background: pink; }\n</style>\n<div class="b"></div>`, checks: [[/transform\s*:[^;}]*translate[^;}]*rotate|transform\s*:[^;}]*rotate[^;}]*translate/i, "Both in one transform"], [/10deg/i, "10deg"], [/20px/i, "20px"]], solution: `<style>\n  .b { width: 60px; height: 60px; background: pink; transform: translateX(20px) rotate(10deg); }\n</style>\n<div class="b"></div>` },
  scenario: ["Your hover scale makes the card go under its neighbour. Fix?", "Give the hovered card position:relative and a z-index."],
  qa: { Beginner: [["★ What can transform do?", "Translate, rotate, scale and skew."]], Intermediate: [["★ translate vs position offsets?", "translate does not affect layout and animates more smoothly."]], Advanced: [["Why does a fixed child break inside a transformed parent?", "The transformed parent becomes its containing block."]] },
  summary: ["Visual only.", "Order matters.", "translate % is self-relative.", "Creates stacking context."]
},
{
  id: "css.variables", title: "CSS variables",
  simple: ["Custom properties store a value once and reuse it. Change it in one place and everything using it updates."],
  subtopics: [
    ["Define and use", ["Name starts with --.", "Use var(--name, fallback).", "Names are case-sensitive."], `:root { --pink: #f8cbd6; }\n.btn { background: var(--pink, pink); }`],
    ["Scope", ["They inherit and can be overridden in a part of the page.", "Useful for themes."], `.dark { --bg: #222; --text: #eee; }`],
    ["With JavaScript", ["setProperty changes them at runtime.", "Unlike Sass variables, they exist in the browser."], `document.documentElement.style.setProperty("--pink", "#ffd");`]
  ],
  why: "Consistent themes without repeating values.",
  analogy: "A contact name: update the number once and every call uses it.",
  syntax: `--gap: 16px;\nmargin: var(--gap);`,
  examples: [["Theme", `<style>:root{--c:deeppink}h3{color:var(--c)}button{border:2px solid var(--c)}</style>\n<h3>Title</h3><button>Go</button>`, "Both use one colour."], ["Scoped override", `<style>.box{background:var(--bg,pink);padding:8px}.alt{--bg:lavender}</style>\n<div class="box">A</div><div class="alt"><div class="box">B</div></div>`, "B inherits the override."]],
  mistakes: ["Writing $name like Sass.", "Using var() inside media query conditions.", "Wrong case in the name.", "No fallback for optional values.", "Defining on a class and using outside it."],
  oldQuiz: [16],
  quiz: [
    ["var(--x, red) when --x is not defined gives?", ["red", "nothing", "an error", "black"], "Fallback value.", ["A fallback exists.", "CSS does not throw.", "Only if black was set."]],
    ["Are --Main and --main the same?", ["No", "Yes", "Only in Chrome", "Only in :root"], "Case-sensitive.", ["Case matters.", "All browsers agree.", "Everywhere."]],
    ["Where are global variables usually declared?", [":root", "head tag", "@media", "body::before"], "Available to the whole document.", ["Not a CSS place.", "Conditional only.", "A pseudo-element."]],
    ["An advantage over Sass variables?", ["They can change at runtime", "They compile faster", "They work without CSS", "They are typed"], "Browser-side and inherited.", ["No compile step.", "They are CSS.", "Untyped by default."]],
    ["Can var() be used in a media query condition?", ["No", "Yes", "Only min-width", "Only with calc"], "Conditions cannot read them.", ["Not supported.", "Not supported.", "Not supported."]]
  ],
  outputs: [["Colour of B?", `<style>:root{--c:red}.x{--c:green}p{color:var(--c)}</style>\n<p>A</p><div class="x"><p>B</p></div>`, "Green."], ["What colour?", `<p style="color:var(--nope, orange)">Hi</p>`, "Orange."]],
  exercise: { task: "Define --brand on :root and use it for the button background and border.", start: `<style>\n\n</style>\n<button>Save</button>`, checks: [[/:root\s*\{[^}]*--brand\s*:/i, "--brand on :root"], [/background[^;}]*var\(\s*--brand/i, "Used for background"], [/border[^;}]*var\(\s*--brand/i, "Used for border"]], solution: `<style>\n  :root { --brand: #a8465f; }\n  button { background: var(--brand); border: 2px solid var(--brand); color: white; }\n</style>\n<button>Save</button>` },
  scenario: ["Add dark mode to a site with colours repeated everywhere. Plan?", "Move colours to variables, override them in a .dark class or prefers-color-scheme query, and toggle the class with JavaScript."],
  qa: { Beginner: [["★ What are CSS variables?", "Custom properties reused with var()."]], Intermediate: [["★ CSS variables vs Sass variables?", "CSS ones live in the browser, cascade and can change; Sass ones are replaced at build time."]], Advanced: [["What is @property?", "It registers a custom property with a type so it can be animated."]] },
  summary: ["--name and var().", "Inherit and cascade.", "Great for themes.", "Changeable from JavaScript."]
},
{
  id: "css.bem", title: "BEM and organising CSS",
  simple: ["BEM is a class naming method: Block, Element, Modifier. It keeps CSS flat and predictable in big projects."],
  subtopics: [
    ["The naming", ["Block: a component (card).", "Element: a part of it (card__title).", "Modifier: a variation (card--featured)."], `.card { }\n.card__title { }\n.card--featured { }`],
    ["Why flat selectors", ["One class each keeps specificity low and equal.", "Styles do not depend on the HTML structure."], `/* avoid */ .card div h2 { }\n/* prefer */ .card__title { }`],
    ["Other organisation", ["CSS Modules scope classes per file.", "Utility classes (Tailwind).", "Separate files for base, components and pages."], `import styles from "./Card.module.css";`]
  ],
  why: "Large stylesheets become conflict-filled without a naming rule.",
  analogy: "Labelling: 'kitchen', 'kitchen-shelf', 'kitchen-shelf-red'.",
  syntax: `block__element--modifier`,
  examples: [["A card", `<style>.card{border:1px solid;padding:8px}.card__title{margin:0}.card--featured{background:pink}</style>\n<div class="card card--featured"><h3 class="card__title">Rose</h3></div>`, "Base class plus modifier."], ["A button", `<style>.btn{padding:6px 12px}.btn--primary{background:deeppink;color:#fff}</style>\n<button class="btn">Cancel</button> <button class="btn btn--primary">Save</button>`, "The modifier only changes what differs."]],
  mistakes: ["card__body__title chains.", "Using a modifier without the base class.", "Mixing several naming styles.", "Deeply nested selectors.", "Naming by colour (red-text) instead of purpose."],
  quiz: [
    ["In .menu__item--active, what is 'menu'?", ["The block", "The element", "The modifier", "The tag"], "The component name.", ["item is the element.", "active is the modifier.", "It is a class."]],
    ["Which is a modifier?", [".btn--large", ".btn__icon", ".btn", ".btn .icon"], "Two dashes.", ["An element.", "A block.", "A descendant selector."]],
    ["Main benefit of BEM?", ["Low, predictable specificity", "Faster rendering", "Smaller HTML", "No CSS needed"], "Single-class selectors.", ["Negligible.", "HTML gets longer.", "CSS is still written."]],
    ["What do CSS Modules solve?", ["Class name clashes between files", "Browser bugs", "Image size", "Database access"], "Names are scoped.", ["No.", "No.", "No."]],
    ["Which name is better?", [".alert--error", ".red-box", ".box1", ".abc"], "It describes purpose.", ["Colour may change.", "Meaningless.", "Meaningless."]]
  ],
  outputs: [["Which has a pink background?", `<style>.tag{border:1px solid}.tag--new{background:pink}</style>\n<span class="tag">old</span> <span class="tag tag--new">new</span>`, "Only 'new'."], ["Does the style apply?", `<style>.card__title{color:deeppink}</style>\n<p class="card__title">No card around me</p>`, "Yes. A class works wherever it is used."]],
  exercise: { task: "Name and style a profile block with a name element and an online modifier.", start: `<style>\n\n</style>\n`, checks: [[".profile", "Block .profile"], [".profile__name", "Element .profile__name"], [".profile--online", "Modifier .profile--online"]], solution: `<style>\n  .profile { padding: 8px; }\n  .profile__name { font-weight: bold; }\n  .profile--online { border: 2px solid green; }\n</style>\n<div class="profile profile--online"><span class="profile__name">Sneha</span></div>` },
  scenario: ["Changing one page's style breaks another. How do you prevent it?", "Use component-scoped names (BEM or CSS Modules), avoid element selectors in components and keep globals small."],
  qa: { Beginner: [["★ What does BEM stand for?", "Block, Element, Modifier."]], Intermediate: [["★ Why use a naming convention?", "Fewer conflicts and easier teamwork."]], Advanced: [["BEM vs CSS Modules vs utility CSS?", "Convention, build-time scoping, or composing small classes in markup."]] },
  summary: ["block__element--modifier.", "One class selectors.", "Name by purpose.", "Scope styles in large apps."]
},
{
  id: "css.tailwind", title: "Tailwind CSS basics",
  simple: ["Tailwind is a utility-first framework: you style in the HTML with small classes, each doing one thing.", "A build step generates only the CSS for classes you use."],
  subtopics: [
    ["Utilities", ["Spacing: p-4, mt-2 (1 unit = 0.25rem).", "Layout: flex, grid, items-center, justify-between, gap-4.", "Text and colour: text-lg, font-bold, text-pink-600, bg-pink-100.", "Shape: rounded-lg, shadow."], `<button class="px-4 py-2 rounded-lg bg-pink-500 text-white">Save</button>`],
    ["Variants", ["hover:, focus:, disabled:.", "Breakpoints are mobile-first: sm: md: lg: mean 'from that width up'.", "dark: for dark mode."], `<div class="grid grid-cols-1 md:grid-cols-3 hover:shadow-lg dark:bg-gray-900">`],
    ["Keeping it clean", ["Extract repeated groups into components.", "Theme values live in the configuration.", "Arbitrary values: w-[320px].", "Full class names must appear in code."], `// wrong: \`bg-\${color}-500\`\n// right: color === "red" ? "bg-red-500" : "bg-green-500"`]
  ],
  why: "Fast styling with a consistent scale and no inventing class names.",
  analogy: "Lego pieces compared with carving each part yourself.",
  syntax: `class="flex items-center gap-4 p-4 md:p-8 hover:bg-pink-50"`,
  examples: [["Centred card", `<div class="min-h-screen flex items-center justify-center">\n  <div class="p-6 rounded-xl shadow">Hi</div>\n</div>`, "Classes replace a CSS file. (The preview has no Tailwind, so it shows plain text.)"], ["Responsive grid", `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">\n  <div>1</div><div>2</div>\n</div>`, "1, then 2, then 4 columns. (Needs Tailwind to render.)"]],
  mistakes: ["Thinking md: means only medium screens.", "Building class names with string pieces.", "Copying long class lists instead of making a component.", "Learning utilities without knowing CSS.", "Conflicting utilities on one element."],
  quiz: [
    ["What does md:flex mean?", ["flex from the md breakpoint upward", "flex only on medium screens", "flex below md", "medium font flex"], "Mobile-first prefixes.", ["It continues on larger screens.", "That is max-md:.", "Unrelated."]],
    ["What is p-4 by default?", ["1rem padding", "4px padding", "4rem padding", "4% padding"], "Unit is 0.25rem.", ["p-1 is 4px.", "That is p-16.", "Not percent."]],
    ["Why does `text-${c}-500` often fail?", ["The full class is not found at build time", "Template strings are illegal", "Colours are not supported", "It is too long"], "Tailwind scans source text.", ["They are fine in JS.", "They are.", "Length is fine."]],
    ["Utility-first means?", ["Composing small single-purpose classes", "Writing one big class per page", "Only inline style attributes", "No CSS is generated"], "Styles are composed in markup.", ["The opposite.", "Classes, not style attributes.", "CSS is generated."]],
    ["How is unused CSS handled?", ["Only used classes are generated", "Everything is shipped", "The browser deletes it", "You remove it by hand"], "Build output is small.", ["Not in current versions.", "Browsers do not prune files.", "Not needed."]]
  ],
  outputs: [["Without Tailwind loaded, what is shown?", `<p class="text-4xl text-pink-600">Hi</p>`, "Plain 'Hi'. Utility classes need Tailwind's generated CSS."], ["Which wins in the generated CSS: order in class=\"\" or in the stylesheet?", `<p class="p-2 p-8">x</p>`, "The stylesheet order, not the order in the attribute, so avoid conflicting utilities."]],
  exercise: { task: "Write a button with Tailwind: horizontal and vertical padding, rounded corners, pink background and a hover style.", start: ``, checks: [["button[class*='px-'][class*='py-']", "Padding"], ["button[class*='rounded']", "Rounded"], ["button[class*='bg-pink']", "Pink background"], ["button[class*='hover:']", "Hover variant"]], solution: `<button class="px-4 py-2 rounded-lg bg-pink-500 text-white hover:bg-pink-600">Save</button>` },
  scenario: ["The same 15 utility classes repeat in 20 places. What do you do?", "Make a reusable component (or partial) so the classes live in one place."],
  qa: { Beginner: [["★ What is Tailwind?", "A utility-first CSS framework."]], Intermediate: [["★ Tailwind vs Bootstrap?", "Tailwind gives utilities to build your own design; Bootstrap gives ready components."]], Advanced: [["How do you customise the design system?", "Set theme tokens (colours, spacing, fonts) in the Tailwind configuration or CSS theme."]] },
  summary: ["Small utility classes.", "Prefixes are mobile-first.", "Write full class names.", "Components remove repetition."]
}]});

Object.assign(WRONG_NOTES, {
  "css-15": ["A pseudo-class.", "A pseudo-class.", "A pseudo-class."],
  "css-16": ["That is Sass syntax.", "That is Less syntax.", "Not a function."],
  "css-17": ["Causes layout recalculation.", "Causes layout recalculation.", "Causes layout recalculation."]
});
