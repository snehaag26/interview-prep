// CSS Level 1: the core rules
LEVELS.push({ subject: "css", level: 1, name: "Core rules", topics: [
{
  id: "css.selectors", title: "CSS basics and selectors",
  simple: ["CSS decides how HTML looks. A rule has a selector (which elements) and declarations (property: value).", "Learn selectors first: every style starts by choosing something."],
  subtopics: [
    ["Three ways to add CSS", ["External file with link: reusable and cached.", "style tag: one page only.", "style attribute (inline): one element, hard to override."], `<link rel="stylesheet" href="style.css">\n<style>p { color: plum }</style>\n<p style="color: plum">Hi</p>`],
    ["Basic selectors", ["Element: p", "Class: .card", "ID: #top", "Universal: *", "Group with commas: h1, h2"], `p { }\n.card { }\n#top { }\n* { }\nh1, h2 { }`],
    ["Combinators", ["a b: any descendant.", "a > b: direct child only.", "a + b: the very next sibling.", "a ~ b: all later siblings."], `nav a { }\nul > li { }\nh2 + p { }\nh2 ~ p { }`],
    ["Attribute selectors", ["[attr] has it.", "[attr=v] exact value.", "^= starts with, $= ends with, *= contains."], `input[type="email"] { }\na[href^="https"] { }\na[href$=".pdf"] { }`]
  ],
  why: "CSS separates looks from content, so one file can style a whole site.",
  analogy: "Selectors are like calling students: 'everyone', 'class A', or 'roll number 7'.",
  syntax: `selector {\n  property: value;\n}`,
  examples: [["Style a card title", `<style>.card > h2 { color: #a8465f; }</style>\n<div class="card"><h2>Pink</h2><div><h2>Not direct</h2></div></div>`, "Only the direct child h2 is coloured."], ["Style PDF links", `<style>a[href$=".pdf"]::after { content: " (PDF)"; }</style>\n<a href="cv.pdf">My resume</a>`, "The text (PDF) is added after the link."]],
  mistakes: ["Forgetting the dot for classes.", "Confusing 'a b' with 'a > b'.", "Writing .a.b (both classes) when you meant .a .b (b inside a).", "Missing semicolons.", "Styling by id everywhere, which is hard to override."],
  oldQuiz: [6],
  quiz: [
    ["What does .a.b select?", ["Elements with both classes a and b", "b inside a", "a or b", "b after a"], "No space means the same element.", ["That needs a space.", "That needs a comma.", "That needs + or ~."]],
    ["Which selects the p right after an h2?", ["h2 + p", "h2 p", "h2 > p", "h2, p"], "+ is the adjacent sibling.", ["That is a descendant.", "That is a child.", "That selects both."]],
    ["What does a[href^=\"https\"] match?", ["Links starting with https", "Links ending with https", "Links containing https anywhere", "All links"], "^= means starts with.", ["Ends with is $=.", "Contains is *=.", "The attribute filter narrows it."]],
    ["Which is the best way for a whole site?", ["External stylesheet", "Inline styles", "A style tag per page", "Deprecated font tags"], "One cached file for all pages.", ["Repeated everywhere.", "Duplicated per page.", "Obsolete."]],
    ["What does * select?", ["Every element", "Only body", "Required fields", "Comments"], "Universal selector.", ["Use body.", "Use :required.", "Comments cannot be styled."]]
  ],
  outputs: [["Which text is pink?", `<style>ul > li { color: deeppink }</style>\n<ul><li>A<ol><li>B</li></ol></li></ul>`, "A and B. B is inside a pink li and inherits its colour, although the selector does not match it."], ["Which paragraph is bold?", `<style>h3 + p { font-weight: bold }</style>\n<h3>T</h3><p>one</p><p>two</p>`, "Only 'one'."]],
  exercise: { task: "Write CSS: links inside nav are plum, and the direct children li of .menu have no bullet.", start: `<style>\n\n</style>\n<nav><a href="#">Home</a></nav>\n<ul class="menu"><li>One</li></ul>`, checks: [[/nav\s+a\s*\{[^}]*color/i, "Color on nav a"], [/\.menu\s*>\s*li\s*\{[^}]*list-style/i, "list-style on .menu > li"]], solution: `<style>\n  nav a { color: plum; }\n  .menu > li { list-style: none; }\n</style>\n<nav><a href="#">Home</a></nav>\n<ul class="menu"><li>One</li></ul>` },
  scenario: ["You must style only external links on a big site without editing the HTML. How?", "Use an attribute selector such as a[href^=\"http\"] with :not() for your own domain."],
  qa: { Beginner: [["★ What is CSS?", "Cascading Style Sheets: the language that styles HTML."], ["★ Inline, internal and external CSS?", "style attribute, style tag, and a linked file."]], Intermediate: [["★ Descendant vs child selector?", "'a b' matches at any depth; 'a > b' matches only direct children."]], Advanced: [["What is :has()?", "A selector for a parent based on its content, such as .card:has(img)."], ["Do selectors affect performance?", "Slightly. Clear, short selectors matter more for maintenance than for speed."]] },
  summary: ["Rule = selector + declarations.", "Space: descendant; >: child; +: next.", "Attribute selectors: ^= $= *=.", "Prefer external CSS and classes."]
},
{
  id: "css.cascade", title: "Cascade, specificity and inheritance",
  simple: ["Many rules can target one element. The cascade is how the browser chooses the winner.", "It compares importance first, then specificity, then which rule came last."],
  subtopics: [
    ["Order of decisions", ["Origin and !important.", "Cascade layers (@layer).", "Specificity.", "Source order."], `@layer base, theme;`],
    ["Specificity score", ["Written as (ids, classes, elements).", "Inline style beats all selectors.", "Classes, attributes and pseudo-classes count together.", ":where() counts zero; :is() and :not() take their strongest argument."], `#nav a       → (1,0,1)\n.menu li a   → (0,1,2)\na:hover      → (0,1,1)`],
    ["Inheritance", ["color, font, line-height, visibility are inherited.", "margin, padding, border, width are not.", "inherit, initial, unset control it."], `a { color: inherit; }\nbutton { font: inherit; }`]
  ],
  why: "Without clear rules, two styles for the same thing would be unpredictable.",
  analogy: "Office instructions: an urgent order beats a specific one, a specific one beats a general one, and between equals the latest counts.",
  syntax: `p { color: black }        /* (0,0,1) */\n.note { color: gray }     /* (0,1,0) */\n#intro { color: plum }    /* (1,0,0) */`,
  examples: [["Specificity wins over order", `<style>.note { color: green } p { color: red }</style>\n<p class="note">Hi</p>`, "Green: a class beats an element even though it comes first."], ["Inheritance", `<style>div { color: purple; border: 1px solid }</style>\n<div><p>child</p></div>`, "The text is purple, but the p gets no border."]],
  mistakes: ["Adding !important to every conflict.", "Thinking the last rule always wins.", "Expecting margin or border to be inherited.", "Over-long selectors that are hard to override.", "Forgetting links have their own default colour."],
  oldQuiz: [0, 1, 2, 18],
  quiz: [
    ["Which is stronger: #a or .b.c.d?", ["#a", ".b.c.d", "Equal", "Whichever is longer"], "One id outranks any number of classes.", ["Classes never add up to an id.", "They are not equal.", "Length is irrelevant."]],
    ["Specificity of :where(#main) p?", ["Only the element: (0,0,1)", "(1,0,1)", "(0,1,1)", "(2,0,0)"], ":where adds nothing.", ["That would be without :where.", "No class is involved.", "No."]],
    ["Which property is NOT inherited?", ["border", "color", "font-family", "line-height"], "Box properties stay on the element.", ["Inherited.", "Inherited.", "Inherited."]],
    ["What does color: inherit do?", ["Takes the parent's colour", "Resets to black", "Removes the colour", "Uses the browser default"], "It asks for the parent's value.", ["Not necessarily black.", "Text still has a colour.", "That is closer to revert."]],
    ["Two !important rules clash. What decides?", ["Specificity, then order", "Nothing applies", "Always the first", "File size"], "The normal comparison happens among them.", ["One still applies.", "Order favours later.", "Irrelevant."]]
  ],
  outputs: [["Colour of the text?", `<style>div p { color: blue } .x { color: red }</style>\n<div><p class="x">Hi</p></div>`, "Red. (0,1,0) beats (0,0,2)."], ["Colour of the text?", `<style>p { color: orange !important }</style>\n<p style="color: green">Hi</p>`, "Orange. !important in the stylesheet beats a normal inline style."]],
  exercise: { task: "The h1 is red because of #title. Make it pink using a rule that wins WITHOUT !important.", start: `<style>\n  #title { color: red; }\n\n</style>\n<h1 id="title">Hello</h1>`, checks: [[/(h1#title|#title#title|body\s+#title|#title\s*\{[^}]*\}[\s\S]*#title)\s*(\{[^}]*)?/i, "A rule that beats #title"], [/pink/i, "Uses pink"], [/^(?![\s\S]*!important)/i, "No !important"]], solution: `<style>\n  #title { color: red; }\n  h1#title { color: deeppink; }\n</style>\n<h1 id="title">Hello</h1>` },
  scenario: ["A library's button style keeps beating yours. What do you do?", "Inspect which rule wins, then match its specificity and load your CSS later, or use @layer to put the library in a lower layer. Avoid !important."],
  qa: { Beginner: [["★ What does 'cascading' mean?", "Rules from several sources are combined by a fixed priority."]], Intermediate: [["★ How is specificity calculated?", "Count ids, then classes/attributes/pseudo-classes, then elements. Inline beats all."], ["Why avoid !important?", "It breaks the normal order and leads to more !important."]], Advanced: [["What are cascade layers?", "@layer groups rules so that layer order decides before specificity."], ["initial vs unset vs revert?", "initial: the spec default. unset: inherit if inheritable, else initial. revert: the browser's style."]] },
  oldWritten: [1, 7],
  summary: ["Importance, specificity, order.", "id > class > element.", "Text properties inherit.", "Lower specificity is easier to maintain."]
},
{
  id: "css.box", title: "Box model",
  simple: ["Every element is a rectangle made of four layers: content, padding, border and margin.", "Most spacing bugs come from not knowing which layer you are changing."],
  subtopics: [
    ["The four layers", ["content: text or image.", "padding: space inside the border, shows the background.", "border: the edge.", "margin: space outside, always transparent."], `.box { padding: 16px; border: 2px solid; margin: 24px; }`],
    ["box-sizing", ["content-box (default): width is content only.", "border-box: width includes padding and border.", "Most projects set border-box for everything."], `*, *::before, *::after { box-sizing: border-box; }`],
    ["Shorthand", ["1 value: all sides.", "2: top/bottom, left/right.", "3: top, sides, bottom.", "4: top, right, bottom, left (clockwise)."], `margin: 10px 20px 30px 40px;`],
    ["Margin behaviour", ["Vertical margins of blocks collapse to the larger one.", "margin: 0 auto centres a block with a width.", "Negative margins pull elements.", "Padding cannot be negative."], `.page { max-width: 700px; margin: 0 auto; }`],
    ["Overflow and size", ["overflow: visible, hidden, auto, scroll.", "max-width is safer than a fixed width.", "outline and box-shadow take no space."], `.log { height: 100px; overflow: auto; }`]
  ],
  why: "Layout is boxes next to and inside boxes. Sizes must be predictable.",
  analogy: "A framed photo: photo (content), white mount (padding), frame (border), gap to the next frame (margin).",
  syntax: `width: 200px;\npadding: 20px;\nborder: 2px solid;\nmargin: 10px auto;`,
  examples: [["content-box maths", `<style>.a { width:200px; padding:20px; border:2px solid }</style>\n<div class="a">box</div>`, "Total width: 200 + 40 + 4 = 244px."], ["border-box maths", `<style>.b { box-sizing:border-box; width:200px; padding:20px; border:2px solid }</style>\n<div class="b">box</div>`, "Total width stays 200px; content gets 156px."]],
  mistakes: ["width:100% plus padding without border-box, causing overflow.", "Expecting vertical margins to add up.", "Using margin where the background should extend (needs padding).", "Fixed heights that cut text.", "Centring with margin auto on an element without a width."],
  oldQuiz: [3, 4, 5],
  quiz: [
    ["Margins 30px (bottom) and 20px (top) meet between two blocks. Gap?", ["30px", "50px", "20px", "10px"], "They collapse to the larger.", ["They do not add.", "The larger wins.", "Not the difference."]],
    ["margin: 5px 10px means?", ["5 top/bottom, 10 left/right", "5 left/right, 10 top/bottom", "5 top, 10 bottom only", "15 all round"], "First vertical, second horizontal.", ["Reversed.", "Sides are included.", "Values are not added."]],
    ["Does padding show the element's background?", ["Yes", "No", "Only with border", "Only on inline elements"], "Padding is inside the box.", ["Margin is the transparent one.", "No border needed.", "Applies to blocks too."]],
    ["Which takes no layout space?", ["outline", "border", "padding", "margin"], "It is drawn over the layout.", ["Adds size.", "Adds size.", "Adds space."]],
    ["What does overflow: auto do?", ["Adds scrollbars only when needed", "Always shows scrollbars", "Hides extra content", "Grows the box"], "Scroll appears on overflow.", ["That is scroll.", "That is hidden.", "The box stays the same."]]
  ],
  outputs: [["Which box is wider?", `<style>div{width:150px;padding:25px;background:pink;margin:5px}.b{box-sizing:border-box}</style>\n<div>content-box</div><div class="b">border-box</div>`, "The first (200px against 150px)."], ["Is the gap 40px or 20px?", `<style>p{margin:20px 0;background:pink}</style>\n<p>A</p><p>B</p>`, "20px, because the margins collapse."]],
  exercise: { task: "Make .card 300px wide in total, with 20px padding, a 2px border and centred horizontally.", start: `<style>\n  .card {\n\n  }\n</style>\n<div class="card">Hello</div>`, checks: [[/box-sizing\s*:\s*border-box/i, "border-box"], [/width\s*:\s*300px/i, "width 300px"], [/padding\s*:\s*20px/i, "padding 20px"], [/border\s*:\s*2px/i, "2px border"], [/margin[^;}]*auto/i, "Centred with auto margin"]], solution: `<style>\n  .card { box-sizing: border-box; width: 300px; padding: 20px; border: 2px solid pink; margin: 0 auto; }\n</style>\n<div class="card">Hello</div>` },
  scenario: ["A page has a horizontal scrollbar on mobile. How do you find the cause?", "Use dev tools to find the element wider than the screen: fixed widths, 100% plus padding, large images or long words. Fix with border-box, max-width:100% or overflow-wrap."],
  qa: { Beginner: [["★ padding vs margin?", "Padding is inside the border; margin is outside."]], Intermediate: [["★ content-box vs border-box?", "Whether width includes padding and border."], ["★ What is margin collapsing?", "Adjacent vertical margins combine into the larger one. It does not happen in flex or grid."]], Advanced: [["How do you stop a child's margin moving the parent?", "Give the parent padding or a border, or display:flow-root."]] },
  oldWritten: [0],
  summary: ["content, padding, border, margin.", "Use border-box.", "Vertical margins collapse.", "Prefer max-width to fixed sizes."]
},
{
  id: "css.display", title: "Display properties",
  simple: ["display decides how an element takes part in layout: on its own line, inside a line, or as a flex or grid container."],
  subtopics: [
    ["block, inline, inline-block", ["block: new line, full width, accepts all sizes.", "inline: flows with text; width, height and vertical margin are ignored.", "inline-block: flows like text but accepts sizes."], `span { display: inline-block; width: 100px; }`],
    ["Hiding", ["display:none: removed from layout and from screen readers.", "visibility:hidden: invisible but keeps space.", "opacity:0: invisible, keeps space, still clickable."], `.a { display: none }\n.b { visibility: hidden }\n.c { opacity: 0 }`],
    ["Containers", ["flex and grid arrange children.", "flow-root contains floats and margins.", "contents makes the box disappear but keeps children."], `.row { display: flex }`]
  ],
  why: "The same HTML can become a list, a row of buttons or a grid just by changing display.",
  analogy: "Blocks are stacked boxes; inline items are words in a sentence.",
  syntax: `display: block | inline | inline-block | none | flex | grid;`,
  examples: [["Menu in a row", `<style>li{display:inline-block;padding:8px 14px;background:pink}</style>\n<ul><li>Home</li><li>About</li></ul>`, "Items sit side by side and accept padding."], ["Three ways to hide", `<style>.n{display:none}.h{visibility:hidden}.o{opacity:0}</style>\nA <span class="n">1</span> B <span class="h">2</span> C <span class="o">3</span> D`, "No gap for 1; space is kept for 2 and 3."]],
  mistakes: ["Setting width on an inline element.", "Using display:none for content screen readers need.", "Invisible opacity:0 elements blocking clicks.", "Not knowing inline-block leaves small gaps between items."],
  oldQuiz: [8],
  quiz: [
    ["An inline span has width: 200px. Result?", ["The width is ignored", "It becomes 200px", "It becomes block", "An error"], "Inline boxes size to their content.", ["Needs inline-block or block.", "Display does not change.", "CSS ignores silently."]],
    ["Which hidden element can still be clicked?", ["opacity: 0", "display: none", "visibility: hidden", "All of them"], "It is only transparent.", ["Not rendered.", "Not clickable.", "Only opacity."]],
    ["Which flows in a line but accepts height?", ["inline-block", "inline", "block", "none"], "A mix of both.", ["Ignores height.", "Starts a new line.", "Not shown."]],
    ["Which removes the element from screen readers too?", ["display: none", "opacity: 0", "color: transparent", "width: 1px"], "It is not rendered.", ["Still announced.", "Still announced.", "Still announced."]],
    ["What is the default display of a div?", ["block", "inline", "flex", "inline-block"], "Divs are blocks.", ["That is span.", "Must be set.", "Buttons behave like this."]]
  ],
  outputs: [["How wide is the pink area?", `<span style="background:pink;width:300px">Hi</span>`, "Only as wide as 'Hi'."], ["What is visible?", `<p>A<span style="visibility:hidden">BB</span>C</p>`, "A, a gap the width of BB, then C."]],
  exercise: { task: "Turn the links into pink blocks in one line, each 100px wide.", start: `<style>\n  a {\n\n  }\n</style>\n<a href="#">One</a> <a href="#">Two</a>`, checks: [[/display\s*:\s*inline-block/i, "inline-block"], [/width\s*:\s*100px/i, "width 100px"], [/background/i, "background"]], solution: `<style>\n  a { display: inline-block; width: 100px; background: pink; }\n</style>\n<a href="#">One</a> <a href="#">Two</a>` },
  scenario: ["A dropdown should animate open, but display:none cannot fade. What do you use?", "Toggle opacity and visibility (with a transition) so it is hidden from clicks when closed."],
  qa: { Beginner: [["★ block vs inline vs inline-block?", "New line and full width; flows with text ignoring size; flows but accepts size."]], Intermediate: [["★ display:none vs visibility:hidden?", "none removes the box; hidden keeps its space."]], Advanced: [["What does display:flow-root do?", "Creates a new block formatting context, containing floats and child margins."]] },
  summary: ["block stacks, inline flows.", "inline ignores width/height.", "none removes; hidden keeps space.", "flex and grid for layout."]
},
{
  id: "css.position", title: "Position",
  simple: ["position lets an element move away from its normal place.", "The key question is always: measured from what?"],
  subtopics: [
    ["static and relative", ["static is the default; top and left do nothing.", "relative shifts from its own place and keeps the space.", "relative is also used to anchor absolute children."], `.parent { position: relative; }`],
    ["absolute", ["Leaves the normal flow.", "Measured from the nearest positioned ancestor.", "Others behave as if it is not there."], `.badge { position: absolute; top: -6px; right: -6px; }`],
    ["fixed and sticky", ["fixed: measured from the window, stays during scroll.", "sticky: normal until the offset, then sticks inside its parent.", "sticky needs top/bottom and fails if an ancestor has overflow hidden."], `header { position: sticky; top: 0; }`],
    ["Offsets", ["top, right, bottom, left.", "inset: 0 sets all four."], `.overlay { position: fixed; inset: 0; }`]
  ],
  why: "Badges, sticky headers, tooltips and popups cannot be built by normal flow alone.",
  analogy: "relative: stepping aside from your seat. absolute: placed anywhere inside a room. fixed: a sticker on the window glass.",
  syntax: `position: static | relative | absolute | fixed | sticky;\ntop: 0; right: 0;`,
  examples: [["Notification badge", `<style>.i{position:relative;display:inline-block;padding:12px;background:#eee}.b{position:absolute;top:-6px;right:-6px;background:deeppink;color:#fff;border-radius:9px;padding:0 6px}</style>\n<div class="i">Inbox<span class="b">3</span></div>`, "The badge is measured from .i."], ["Sticky heading", `<style>h3{position:sticky;top:0;background:pink;margin:0}p{height:80px}</style>\n<h3>Scroll</h3><p>1</p><p>2</p><p>3</p>`, "The heading stays at the top while scrolling."]],
  mistakes: ["Forgetting position:relative on the parent.", "sticky without an offset.", "Using absolute for whole page layouts.", "Fixed headers covering content.", "Expecting top to work on static elements."],
  oldQuiz: [7, 19],
  quiz: [
    ["Which keeps its original space in the flow?", ["relative", "absolute", "fixed", "None"], "Only its drawing moves.", ["Removed from flow.", "Removed from flow.", "relative does."]],
    ["What does inset: 0 mean?", ["top, right, bottom and left are 0", "No padding", "No margin", "z-index 0"], "Shorthand for the four offsets.", ["Padding is separate.", "Margin is separate.", "z-index is separate."]],
    ["fixed is measured from what, normally?", ["The viewport", "The parent", "The document start", "The nearest sibling"], "It ignores scrolling.", ["That is absolute with a positioned parent.", "It does not scroll with the document.", "Siblings do not matter."]],
    ["top: 20px on a static element does what?", ["Nothing", "Moves it down", "Adds margin", "Throws an error"], "Offsets need positioning.", ["Needs relative.", "Offsets are not margin.", "CSS ignores it."]],
    ["What can stop sticky from working?", ["An ancestor with overflow: hidden", "A z-index", "A class name", "A background colour"], "It changes the scroll container.", ["It does not stop sticking.", "Irrelevant.", "Irrelevant."]]
  ],
  outputs: [["Where is B?", `<style>div{width:60px;height:30px;background:pink;margin:2px}.r{position:relative;left:50px}</style>\n<div>A</div><div class="r">B</div><div>C</div>`, "Shifted 50px right; C stays where it was."], ["Where does C go?", `<style>div{width:60px;height:30px;background:pink;margin:2px}.a{position:absolute;opacity:.6}</style>\n<div>A</div><div class="a">B</div><div>C</div>`, "C moves up under B, because B left the flow."]],
  exercise: { task: "Place .tag in the top-right corner of .card.", start: `<style>\n  .card { width: 200px; height: 80px; background: #fde; }\n  .tag {  }\n</style>\n<div class="card"><span class="tag">New</span></div>`, checks: [[/\.card[^}]*position\s*:\s*relative/i, "Card is the anchor"], [/\.tag[^}]*position\s*:\s*absolute/i, "Tag is absolute"], [/\.tag[^}]*top\s*:/i, "top set"], [/\.tag[^}]*right\s*:/i, "right set"]], solution: `<style>\n  .card { width: 200px; height: 80px; background: #fde; position: relative; }\n  .tag { position: absolute; top: 4px; right: 4px; }\n</style>\n<div class="card"><span class="tag">New</span></div>` },
  scenario: ["A close button appears in the page corner instead of the modal corner. Why?", "The modal is not positioned, so the absolute button uses a higher ancestor. Add position:relative to the modal."],
  qa: { Beginner: [["★ What are the position values?", "static, relative, absolute, fixed, sticky."]], Intermediate: [["★ relative vs absolute?", "relative keeps its space and moves from itself; absolute leaves the flow and uses a positioned ancestor."]], Advanced: [["When is fixed not relative to the window?", "When an ancestor has transform, filter or perspective, which makes it the containing block."]] },
  oldWritten: [3],
  summary: ["static default.", "relative keeps space.", "absolute uses positioned ancestor.", "fixed uses window.", "sticky needs an offset."]
},
{
  id: "css.stacking", title: "z-index and stacking contexts",
  simple: ["When boxes overlap, something must be on top. z-index controls this, but only within the same stacking context.", "A stacking context is like a folder: its contents are sorted inside it, then the whole folder is placed."],
  subtopics: [
    ["z-index", ["Higher is in front.", "Works on positioned elements and flex or grid items.", "Without it, later elements paint above earlier ones."], `.modal { position: fixed; z-index: 100; }`],
    ["What creates a stacking context", ["The root html element.", "Positioned element with z-index other than auto.", "position fixed or sticky.", "opacity less than 1.", "transform, filter.", "isolation: isolate."], `.card { isolation: isolate; }`],
    ["The trap", ["A child cannot escape its parent's context.", "z-index: 9999 inside a low parent stays under a higher sibling of the parent."], `.parent { position: relative; z-index: 1; }\n.child  { position: absolute; z-index: 9999; }`]
  ],
  why: "Dropdowns, modals and tooltips must reliably sit above other content.",
  analogy: "Pages inside a file: however you order pages inside file 1, all of them stay below file 2.",
  syntax: `position: relative;\nz-index: 10;`,
  examples: [["Higher z-index in front", `<style>div{position:absolute;width:80px;height:50px}.a{background:pink;z-index:2}.b{background:lavender;left:40px;top:20px;z-index:1}</style>\n<div class="a">A</div><div class="b">B</div>`, "A is on top although B comes later."], ["Trapped child", `<style>.p{position:relative;z-index:1}.c{position:absolute;z-index:999;background:pink;width:120px;height:40px}.q{position:relative;z-index:2;background:lavender;width:80px;height:30px;top:10px}</style>\n<div class="p"><div class="c">999</div></div><div class="q">z 2</div>`, "The box with z-index 2 covers the 999 child."]],
  mistakes: ["z-index on a static element.", "Using bigger and bigger numbers.", "Not noticing opacity or transform creating a context.", "No z-index scale in a project."],
  quiz: [
    ["z-index has no effect on which?", ["A static block in normal flow", "A relative element", "A fixed element", "A flex item"], "It needs positioning or flex/grid.", ["It works.", "It works.", "It works."]],
    ["Which creates a stacking context?", ["opacity: 0.9", "color: red", "margin: 1px", "width: 50%"], "Any opacity below 1.", ["No effect on stacking.", "No effect.", "No effect."]],
    ["Parent z 1, child z 999, uncle z 2. Who is on top?", ["The uncle", "The child", "The parent", "Random"], "The child is ranked inside the parent's level 1.", ["It cannot escape.", "It is below 2.", "The rules are fixed."]],
    ["Two positioned siblings without z-index overlap. Which is on top?", ["The one later in the HTML", "The first one", "The bigger one", "Neither"], "Paint order follows the source.", ["Painted first.", "Size is irrelevant.", "One must be painted last."]],
    ["What does isolation: isolate do?", ["Creates a new stacking context", "Hides the element", "Blocks clicks", "Removes it from flow"], "It contains z-index inside.", ["Visible as before.", "Clicks work.", "Flow unchanged."]]
  ],
  outputs: [["Which is on top?", `<style>div{position:absolute;width:70px;height:40px}.a{background:pink}.b{background:lavender;left:30px;top:15px}</style>\n<div class="a">A</div><div class="b">B</div>`, "B, because it comes later."], ["Which is on top now?", `<style>div{position:absolute;width:70px;height:40px}.a{background:pink;z-index:1}.b{background:lavender;left:30px;top:15px}</style>\n<div class="a">A</div><div class="b">B</div>`, "A. A positive z-index beats auto."]],
  exercise: { task: "Make .top overlap above .bottom even though it comes first.", start: `<style>\n  div { width: 100px; height: 50px; }\n  .top { background: pink; }\n  .bottom { background: lavender; margin-top: -20px; }\n</style>\n<div class="top">top</div>\n<div class="bottom">bottom</div>`, checks: [[/\.top[^}]*position\s*:\s*(relative|absolute)/i, ".top is positioned"], [/\.top[^}]*z-index\s*:\s*[1-9]/i, ".top has z-index"]], solution: `<style>\n  div { width: 100px; height: 50px; }\n  .top { background: pink; position: relative; z-index: 1; }\n  .bottom { background: lavender; margin-top: -20px; }\n</style>\n<div class="top">top</div>\n<div class="bottom">bottom</div>` },
  scenario: ["A dropdown with z-index 9999 still hides behind the next section. Why?", "An ancestor creates a lower stacking context (transform, opacity or z-index). Raise or remove the ancestor's context, or render the dropdown higher in the DOM."],
  qa: { Beginner: [["★ What is z-index?", "It sets the front-to-back order of overlapping positioned elements."]], Intermediate: [["★ What is a stacking context?", "A group whose elements are layered together and cannot interleave with outside ones."]], Advanced: [["How do you manage z-index in a large app?", "A small named scale with variables, isolation on components and portals for modals."]] },
  summary: ["z-index needs positioning.", "Contexts group layers.", "opacity and transform create contexts.", "Fix the parent, not the number."]
}]});

Object.assign(WRONG_NOTES, {
  "css-0": ["A class is weaker than an id.", "An element is weakest.", "* has zero specificity."],
  "css-1": ["Later rules win ties.", "One rule always applies.", "Length does not matter."],
  "css-2": ["Box property, not inherited.", "Not inherited.", "Not inherited."],
  "css-3": ["Padding is inside the border.", "Content is the innermost.", "Margin is the outer space."],
  "css-4": ["Padding was not added.", "Only one side was added.", "Padding never shrinks content-box width."],
  "css-5": ["The border stays.", "Margin is not affected.", "Display is unchanged."],
  "css-6": ["That matches any depth.", "That is the next sibling.", "That groups two selectors."],
  "css-7": ["Only if the parent is positioned.", "Only without a positioned ancestor.", "Siblings are never the reference."],
  "css-8": ["The space is removed.", "It leaves the flow, losing its space.", "It does not hide anything."],
  "css-18": ["Lower than inline.", "Lower than inline.", "Weakest of all."],
  "css-19": ["That is fixed behaviour.", "It works with an offset.", "Hover is unrelated."]
});
