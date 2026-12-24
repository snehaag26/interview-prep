// CSS Level 2: layout and text
LEVELS.push({ subject: "css", level: 2, name: "Layout", topics: [
{
  id: "css.flex", title: "Flexbox",
  simple: ["Flexbox arranges items in one direction: a row or a column.", "The parent is the flex container; its direct children are flex items."],
  subtopics: [
    ["Axes", ["flex-direction: row (default) or column.", "Main axis follows the direction; cross axis is across it.", "In column, justify-content works vertically."], `.col { display: flex; flex-direction: column; }`],
    ["Container properties", ["justify-content: flex-start, center, space-between, space-around, space-evenly.", "align-items: stretch (default), center, flex-start, flex-end, baseline.", "flex-wrap: wrap.", "gap.", "align-content for wrapped lines."], `.bar { display:flex; justify-content:space-between; align-items:center; gap:12px; }`],
    ["Item properties", ["flex-grow: share of free space.", "flex-shrink: how much it may shrink.", "flex-basis: starting size.", "flex: 1 means grow 1, shrink 1, basis 0%.", "align-self overrides align-items.", "order changes visual order only."], `.main { flex: 1; }\n.side { flex: 0 0 200px; }`],
    ["Common patterns", ["Centre both ways.", "Logo left, links right.", "Footer at the bottom with flex:1 on main."], `body { min-height:100vh; display:flex; flex-direction:column; }\nmain { flex:1; }`]
  ],
  why: "Before flexbox, centring and equal spacing needed hacks with floats.",
  analogy: "Beads on a string: you choose the string's direction and how beads spread.",
  syntax: `.parent {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}`,
  examples: [["Navbar", `<style>nav{display:flex;justify-content:space-between;background:pink;padding:8px}ul{display:flex;gap:12px;list-style:none;margin:0}</style>\n<nav><b>Logo</b><ul><li>Home</li><li>Work</li></ul></nav>`, "Logo on the left, links on the right."], ["Sidebar and content", `<style>.r{display:flex;gap:8px}.s{flex:0 0 80px;background:pink}.m{flex:1;background:lavender}</style>\n<div class="r"><div class="s">side</div><div class="m">content takes the rest</div></div>`, "The sidebar is fixed; content grows."]],
  mistakes: ["Putting justify-content on the child.", "Expecting justify-content to be horizontal in a column.", "Items overflowing because of min-width:auto (use min-width:0).", "Using margins when gap is enough.", "Using order and confusing keyboard users."],
  oldQuiz: [9, 10],
  quiz: [
    ["Three items with flex: 1. Widths?", ["Equal", "Based on text only", "The first is widest", "All zero"], "Basis 0 and equal grow.", ["basis is 0.", "Same values, same width.", "They share the space."]],
    ["In flex-direction: column, justify-content works?", ["Vertically", "Horizontally", "Diagonally", "Not at all"], "The main axis is vertical.", ["That is align-items now.", "No.", "It works."]],
    ["Which lets items move to the next line?", ["flex-wrap: wrap", "flex-shrink: 0", "align-items: wrap", "white-space: wrap"], "Default is nowrap.", ["That stops shrinking.", "Not a value.", "For text."]],
    ["What overrides align-items for one item?", ["align-self", "justify-content", "order", "align-content"], "Set on the item.", ["Container property.", "Changes order.", "For multiple lines."]],
    ["space-between puts the free space?", ["Between items, none at the ends", "Equally including ends", "All at the end", "All at the start"], "First and last touch the edges.", ["That is space-evenly.", "That is flex-start.", "That is flex-end."]]
  ],
  outputs: [["Where is the box?", `<div style="display:flex;justify-content:center;align-items:center;height:90px;background:#fde"><b>X</b></div>`, "In the exact centre."], ["How are widths shared?", `<style>.r{display:flex}.r div{background:pink;border:1px solid}</style>\n<div class="r"><div style="flex:2">2</div><div style="flex:1">1</div></div>`, "Two thirds and one third."]],
  exercise: { task: "Make a row with the three buttons spread with space between them and vertically centred.", start: `<style>\n  .row {\n\n  }\n</style>\n<div class="row"><button>A</button><button>B</button><button>C</button></div>`, checks: [[/display\s*:\s*flex/i, "Flex container"], [/justify-content\s*:\s*space-between/i, "space-between"], [/align-items\s*:\s*center/i, "Centred"]], solution: `<style>\n  .row { display: flex; justify-content: space-between; align-items: center; }\n</style>\n<div class="row"><button>A</button><button>B</button><button>C</button></div>` },
  scenario: ["Cards in a row must have equal height and buttons at the bottom. How?", "The row is flex (items stretch by default). Make each card a column flex and give the button margin-top:auto."],
  qa: { Beginner: [["★ What is flexbox?", "A one-dimensional layout for arranging items in a row or column."], ["★ How do you centre a div?", "display:flex; justify-content:center; align-items:center on the parent."]], Intermediate: [["★ Explain flex-grow, shrink and basis.", "Share of extra space, share of shrinking, and starting size."]], Advanced: [["Why does long text overflow a flex item?", "Items have min-width:auto. Set min-width:0 and handle overflow."]] },
  oldWritten: [5],
  summary: ["Parent is the container.", "justify: main axis; align: cross axis.", "flex:1 takes free space.", "gap for spacing."]
},
{
  id: "css.grid", title: "Grid",
  simple: ["Grid arranges items in rows and columns at the same time.", "You describe the tracks on the parent and, if needed, place items into them."],
  subtopics: [
    ["Columns and rows", ["grid-template-columns and rows.", "fr is a share of free space.", "repeat(3, 1fr) means three equal columns."], `.g { display:grid; grid-template-columns: 200px 1fr 1fr; gap: 16px; }`],
    ["Responsive grid", ["minmax(min, max) limits a track.", "auto-fit and auto-fill create as many columns as fit.", "auto-fit stretches items into empty space."], `grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));`],
    ["Placing items", ["grid-column: 1 / 3 or span 2.", "grid-row works the same.", "-1 means the last line."], `.wide { grid-column: 1 / -1; }`],
    ["Areas", ["grid-template-areas names regions.", "grid-area assigns an element."], `grid-template-areas: "head head" "side main";`],
    ["Alignment", ["place-items: center aligns inside cells.", "justify-content aligns the whole grid."], `.c { display:grid; place-items:center; }`]
  ],
  why: "Page layouts have two dimensions. Grid states them directly.",
  analogy: "Graph paper: draw the lines, then put things into squares.",
  syntax: `.parent {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 16px;\n}`,
  examples: [["Gallery", `<style>.g{display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:8px}.g div{background:pink;padding:16px}</style>\n<div class="g"><div>1</div><div>2</div><div>3</div><div>4</div></div>`, "Columns adjust to the width without media queries."], ["Page layout", `<style>.p{display:grid;grid-template-areas:"h h" "s m";grid-template-columns:90px 1fr;gap:6px}header{grid-area:h;background:pink}aside{grid-area:s;background:lavender}main{grid-area:m;background:#fde}</style>\n<div class="p"><header>Header</header><aside>Side</aside><main>Main</main></div>`, "Areas read like a drawing of the page."]],
  mistakes: ["Using fixed px columns that overflow on phones.", "Confusing line numbers with column numbers.", "Using grid for a simple single row (flex is enough).", "Area rows with different numbers of cells."],
  oldQuiz: [11, 12],
  quiz: [
    ["grid-template-columns: 1fr 3fr. The second column is?", ["Three times the first", "Three pixels wider", "A third of the first", "Equal"], "fr are shares.", ["fr is not pixels.", "Reversed.", "Shares differ."]],
    ["What does grid-column: 1 / -1 do?", ["Spans all columns", "Hides the item", "Moves it left by one", "Spans one column"], "From the first line to the last.", ["It stays visible.", "Not an offset.", "It spans every one."]],
    ["What does repeat(auto-fit, minmax(150px,1fr)) give?", ["As many columns as fit, at least 150px", "Exactly 150 columns", "One 150px column", "Columns of at most 150px"], "Responsive without queries.", ["auto-fit computes the count.", "It fills the row.", "150px is the minimum."]],
    ["Which centres content inside every cell?", ["place-items: center", "text-align: middle", "float: center", "vertical-align: center"], "Short for align and justify items.", ["Not a valid value.", "No such value.", "Not for grid cells."]],
    ["Which names layout regions?", ["grid-template-areas", "grid-gap", "grid-auto-flow", "place-self"], "Then use grid-area.", ["Spacing.", "Auto placement.", "Aligns one item."]]
  ],
  outputs: [["How many rows?", `<style>.g{display:grid;grid-template-columns:repeat(3,1fr);gap:4px}.g div{background:pink}</style>\n<div class="g"><div>1</div><div>2</div><div>3</div><div>4</div></div>`, "Two rows: 1 2 3 and then 4."], ["What is wide?", `<style>.g{display:grid;grid-template-columns:1fr 1fr;gap:4px}.g div{background:pink}</style>\n<div class="g"><div style="grid-column:span 2">A</div><div>B</div><div>C</div></div>`, "A covers the full first row."]],
  exercise: { task: "Make three equal columns with a 12px gap, and let .hero span all of them.", start: `<style>\n  .g { }\n  .hero { }\n</style>\n<div class="g"><div class="hero">Hero</div><div>1</div><div>2</div><div>3</div></div>`, checks: [[/display\s*:\s*grid/i, "Grid"], [/grid-template-columns\s*:\s*(repeat\(\s*3\s*,\s*1fr\s*\)|1fr\s+1fr\s+1fr)/i, "Three equal columns"], [/gap\s*:\s*12px/i, "12px gap"], [/grid-column\s*:\s*(1\s*\/\s*-1|span\s+3|1\s*\/\s*4)/i, "Hero spans all"]], solution: `<style>\n  .g { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }\n  .hero { grid-column: 1 / -1; background: pink; }\n</style>\n<div class="g"><div class="hero">Hero</div><div>1</div><div>2</div><div>3</div></div>` },
  scenario: ["A dashboard has a sidebar, header and cards that reflow. Which layout?", "Grid areas for the page, auto-fit grid for the cards, flex inside each card."],
  qa: { Beginner: [["★ What is CSS grid?", "A two-dimensional layout system of rows and columns."]], Intermediate: [["★ Grid vs flexbox?", "Grid for rows and columns together; flexbox for one direction."]], Advanced: [["auto-fit vs auto-fill?", "Both create tracks; auto-fit collapses empty ones so items stretch."]] },
  oldWritten: [2],
  summary: ["Define tracks on the parent.", "fr shares space.", "auto-fit + minmax is responsive.", "span and areas place items."]
},
{
  id: "css.units", title: "CSS units",
  simple: ["Sizes need units. Some are fixed (px), others depend on something else (parent, font or screen)."],
  subtopics: [
    ["Absolute and relative", ["px: fixed CSS pixel.", "%: relative to the parent's size.", "em: relative to the current font size.", "rem: relative to the root font size."], `html { font-size: 16px }\nh1 { font-size: 2rem }   /* 32px */\nbutton { padding: .5em 1em }`],
    ["Viewport units", ["vw and vh: 1% of the window width or height.", "vmin and vmax: smaller or larger side.", "dvh follows mobile browser bars."], `.hero { min-height: 100dvh; }`],
    ["Functions", ["calc() mixes units.", "min(), max().", "clamp(min, preferred, max) for fluid type."], `width: min(100% - 32px, 700px);\nfont-size: clamp(1rem, 2.5vw, 1.5rem);\nheight: calc(100vh - 60px);`],
    ["Others", ["ch: width of '0', good for line length.", "fr: grid only."], `p { max-width: 65ch; }`]
  ],
  why: "Relative units let a design adapt to screens and to user font settings.",
  analogy: "px is a ruler; % is 'half of this table'; rem is 'two of my standard steps'.",
  syntax: `font-size: 1.25rem;\nwidth: 50%;\nheight: 100vh;`,
  examples: [["em compounds", `<style>div{font-size:1.3em}</style>\n<div>one<div>two<div>three</div></div></div>`, "Each level grows again."], ["rem does not", `<style>div{font-size:1.3rem}</style>\n<div>one<div>two<div>three</div></div></div>`, "All levels are the same size."]],
  mistakes: ["Fixed px widths on containers.", "em font sizes compounding in nested lists.", "100vw causing horizontal scroll (scrollbar width).", "Missing spaces in calc(100% - 10px).", "Percentage height with no parent height."],
  oldQuiz: [13],
  quiz: [
    ["Root is 16px. What is 1.5rem?", ["24px", "17.5px", "15px", "32px"], "1.5 × 16.", ["Multiply, not add.", "Too small.", "That is 2rem."]],
    ["Element font-size is 20px. padding: 2em is?", ["40px", "32px", "20px", "2px"], "em uses the element's font size.", ["That would be rem.", "That is 1em.", "em is not pixels."]],
    ["clamp(1rem, 5vw, 2rem) means?", ["Fluid 5vw but never below 1rem or above 2rem", "Always 5vw", "Average of the three", "Only 1rem"], "Bounded value.", ["It is limited.", "No averaging.", "It can grow."]],
    ["width: 50% is relative to?", ["The containing block's width", "The window", "The font size", "The element's own width"], "Percent uses the parent box.", ["That is vw.", "That is em.", "Self reference is impossible."]],
    ["Which unit suits comfortable line length?", ["ch", "vh", "fr", "deg"], "About 45–75ch.", ["Height based.", "Grid only.", "Angle."]]
  ],
  outputs: [["Which is bigger?", `<style>html{font-size:20px}</style>\n<p style="font-size:2rem">rem</p><p style="font-size:30px">px</p>`, "2rem is 40px, bigger than 30px."], ["How wide is the box?", `<div style="width:calc(100% - 100px);background:pink">box</div>`, "The full width minus 100px."]],
  exercise: { task: "Give .wrap a width that is never more than 600px and leaves space on phones, and centre it. Use rem for the h1.", start: `<style>\n  .wrap { }\n  h1 { }\n</style>\n<div class="wrap"><h1>Hello</h1></div>`, checks: [[/(max-width\s*:\s*600px|min\([^)]*600px)/i, "Capped at 600px"], [/margin[^;}]*auto/i, "Centred"], [/font-size\s*:\s*[\d.]+rem/i, "rem font size"]], solution: `<style>\n  .wrap { width: min(100% - 32px, 600px); margin: 0 auto; }\n  h1 { font-size: 2rem; }\n</style>\n<div class="wrap"><h1>Hello</h1></div>` },
  scenario: ["A user raises the browser font size but your text does not change. Why?", "Font sizes are in px. Use rem so they follow the user's setting."],
  qa: { Beginner: [["★ px vs %?", "px is fixed; % depends on the parent."]], Intermediate: [["★ em vs rem?", "em uses the element's font size and compounds; rem uses the root."]], Advanced: [["What problem does dvh solve?", "On mobile, 100vh can be taller than the visible area because of browser bars; dvh updates with them."]] },
  oldWritten: [6],
  summary: ["rem for text.", "% and max-width for layout.", "clamp for fluid sizes.", "em compounds."]
},
{
  id: "css.responsive", title: "Responsive design",
  simple: ["A responsive page works well on phones, tablets and desktops using one codebase."],
  subtopics: [
    ["Foundation", ["The viewport meta tag.", "Fluid widths instead of fixed ones.", "Images that cannot overflow."], `<meta name="viewport" content="width=device-width, initial-scale=1">\nimg { max-width: 100%; height: auto; }`],
    ["Mobile-first", ["Write phone styles first.", "Add bigger-screen changes with min-width.", "Less CSS to override."], `.cards { display: grid; }\n@media (min-width: 700px) { .cards { grid-template-columns: 1fr 1fr; } }`],
    ["Without breakpoints", ["flex-wrap.", "auto-fit grid.", "clamp() type."], `.row { display:flex; flex-wrap:wrap; }\n.row > * { flex: 1 1 220px; }`],
    ["Testing", ["Dev tools device mode.", "Real phones.", "Zoom 200%.", "Touch targets about 44px."], `button { min-height: 44px; }`]
  ],
  why: "Much web traffic is mobile, and recruiters often open your portfolio on a phone.",
  analogy: "Water takes the shape of its glass.",
  syntax: `img { max-width: 100%; }\n@media (min-width: 768px) { }`,
  examples: [["Wrapping cards", `<style>.r{display:flex;flex-wrap:wrap;gap:8px}.r div{flex:1 1 140px;background:pink;padding:14px}</style>\n<div class="r"><div>A</div><div>B</div><div>C</div></div>`, "Cards drop to new lines when narrow."], ["Fluid heading", `<h1 style="font-size:clamp(1.4rem,7vw,3rem)">Responsive</h1>`, "Grows with the width, within limits."]],
  mistakes: ["No viewport tag.", "Fixed widths like 1200px.", "Designing only for your own laptop.", "Hover-only actions on touch devices.", "Tiny touch targets."],
  quiz: [
    ["What does max-width: 100% on images do?", ["Stops them being wider than their container", "Stretches small images", "Removes height", "Compresses the file"], "They can shrink, not grow past.", ["It does not force growth.", "Height follows with auto.", "File size is unchanged."]],
    ["Mobile-first means?", ["Base styles for small screens, then enhance", "Building an app first", "Only supporting phones", "Desktop styles with max-width overrides"], "min-width queries add features.", ["Not about apps.", "All screens are supported.", "That is desktop-first."]],
    ["Without the viewport tag a phone usually?", ["Shows a shrunk desktop page", "Shows an error", "Uses mobile styles anyway", "Rotates the page"], "It assumes a wide page.", ["No error.", "Queries see a wide viewport.", "Unrelated."]],
    ["Which works without media queries?", ["auto-fit with minmax", "Fixed 3 columns of 400px", "position: absolute", "float with px widths"], "Columns adapt.", ["Overflows.", "Does not adapt.", "Breaks."]],
    ["Why avoid hover-only menus?", ["Touch devices have no real hover", "They are slow", "CSS forbids them", "They break HTML"], "Provide click or focus too.", ["Speed is not the issue.", "They are allowed.", "HTML is fine."]]
  ],
  outputs: [["Narrow preview: side by side or stacked?", `<style>.r{display:flex;flex-wrap:wrap}.r div{flex:1 1 400px;background:pink;border:1px solid}</style>\n<div class="r"><div>A</div><div>B</div></div>`, "Stacked if the preview is narrower than about 800px."], ["Does the box overflow?", `<div style="max-width:2000px;background:pink">box</div>`, "No. max-width only limits; a block is as wide as its container."]],
  exercise: { task: "Cards: one column on phones, two columns from 700px.", start: `<style>\n  .cards { display: grid; gap: 8px; }\n\n</style>\n<div class="cards"><div>A</div><div>B</div></div>`, checks: [[/@media[^{]*min-width\s*:\s*700px/i, "min-width 700px query"], [/grid-template-columns\s*:\s*(1fr\s+1fr|repeat\(\s*2)/i, "Two columns inside"]], solution: `<style>\n  .cards { display: grid; gap: 8px; }\n  @media (min-width: 700px) { .cards { grid-template-columns: 1fr 1fr; } }\n</style>\n<div class="cards"><div>A</div><div>B</div></div>` },
  scenario: ["A client says the site is broken on their phone. What is your approach?", "Ask for the device and a screenshot, reproduce in device mode, check viewport tag, overflow and fixed widths, fix and test on a real phone."],
  qa: { Beginner: [["★ What is responsive design?", "A design that adapts to different screen sizes."]], Intermediate: [["★ How do you make a site responsive?", "Viewport tag, fluid layout with flex/grid, relative units, responsive images and media queries."]], Advanced: [["Responsive vs adaptive?", "Responsive flows continuously; adaptive serves a few fixed layouts."], ["What are container queries?", "Styles based on a parent container's width (@container) instead of the window."]] },
  oldWritten: [4],
  summary: ["Viewport tag.", "Fluid first.", "Mobile-first min-width.", "Test on real sizes."]
},
{
  id: "css.media", title: "Media queries",
  simple: ["A media query applies CSS only when a condition is true, such as a screen width, printing, or a user preference."],
  subtopics: [
    ["Width queries", ["min-width: this size and up.", "max-width: this size and down.", "Combine with and; comma means or.", "New syntax: (width >= 768px)."], `@media (min-width: 600px) and (max-width: 899px) { }`],
    ["Preferences", ["prefers-color-scheme: dark.", "prefers-reduced-motion: reduce.", "hover: hover for real pointers."], `@media (prefers-color-scheme: dark) { body { background:#222; color:#eee } }\n@media (prefers-reduced-motion: reduce) { * { animation: none } }`],
    ["Other", ["orientation: portrait or landscape.", "print for printing.", "Breakpoints should follow the content, not devices."], `@media print { nav { display: none } }`]
  ],
  why: "Some layouts must change at certain widths, and users have preferences worth respecting.",
  analogy: "'If it rains, take an umbrella': a rule with a condition.",
  syntax: `@media (min-width: 768px) {\n  .nav { flex-direction: row; }\n}`,
  examples: [["Change colour by width", `<style>p{background:pink}@media (min-width:500px){p{background:lavender}}</style>\n<p>Resize me</p>`, "The colour depends on the preview width."], ["Print style", `<style>@media print{button{display:none}}</style>\n<button>Buy</button>`, "The button is hidden only on paper."]],
  mistakes: ["Writing queries before the base rule so the base overrides them.", "Overlapping min and max at the same number.", "Too many device-specific breakpoints.", "Missing 'and' or parentheses.", "Forgetting queries add no specificity."],
  oldQuiz: [14],
  quiz: [
    ["Do media queries add specificity?", ["No", "Yes, one class", "Yes, one id", "Only min-width"], "Order and selectors still decide.", ["No bonus.", "No bonus.", "No bonus."]],
    ["(max-width: 600px) applies when?", ["Width is 600px or less", "Width is over 600px", "Exactly 600px", "Never on phones"], "Up to and including.", ["That is min-width 601.", "A range.", "Phones usually match."]],
    ["Which detects a dark mode preference?", ["prefers-color-scheme", "color-mode", "dark-theme", "prefers-contrast-dark"], "Values light and dark.", ["Not a feature.", "Not a feature.", "Not a feature."]],
    ["A comma between two queries means?", ["Either one", "Both", "Neither", "The first only"], "Comma is 'or'.", ["'and' means both.", "That is 'not'.", "Both are checked."]],
    ["A base rule written AFTER the query with the same selector?", ["Overrides the query", "Is ignored", "Loses to the query", "Errors"], "Later wins at equal specificity.", ["It applies.", "Order favours it.", "No error."]]
  ],
  outputs: [["What colour?", `<style>@media (min-width:1px){p{color:green}} p{color:red}</style>\n<p>Hi</p>`, "Red, because the plain rule comes later."], ["What colour?", `<style>p{color:red} @media (min-width:1px){p{color:green}}</style>\n<p>Hi</p>`, "Green."]],
  exercise: { task: "Hide .side below 800px using a mobile-first approach: hidden by default, shown from 800px.", start: `<style>\n  .side { }\n\n</style>\n<aside class="side">Sidebar</aside>`, checks: [[/\.side\s*\{[^}]*display\s*:\s*none/i, "Hidden by default"], [/@media[^{]*min-width\s*:\s*800px[\s\S]*display\s*:\s*block/i, "Shown from 800px"]], solution: `<style>\n  .side { display: none; }\n  @media (min-width: 800px) { .side { display: block; } }\n</style>\n<aside class="side">Sidebar</aside>` },
  scenario: ["Your media query seems to do nothing. What do you check?", "The viewport tag, syntax, the order compared with the base rule, specificity, and the actual width in dev tools."],
  qa: { Beginner: [["★ What is a media query?", "CSS that applies only when a condition such as width is true."]], Intermediate: [["★ min-width vs max-width approach?", "min-width suits mobile-first; max-width suits desktop-first."]], Advanced: [["How do you pick breakpoints?", "Where the content starts to look wrong, not from a device list."]] },
  summary: ["@media (condition).", "min-width for mobile-first.", "Order matters.", "Respect user preferences."]
},
{
  id: "css.typography", title: "Colours, fonts and typography",
  simple: ["Typography is how text looks and reads. Good text settings make a page feel professional."],
  subtopics: [
    ["Fonts", ["font-family with fallbacks.", "font-size, font-weight, font-style.", "@font-face or a font link for web fonts.", "font-display: swap shows text while loading."], `body { font-family: "Inter", system-ui, sans-serif; }`],
    ["Readability", ["line-height about 1.5, unitless.", "Line length 45–75 characters.", "letter-spacing and text-align."], `p { line-height: 1.6; max-width: 65ch; }`],
    ["Text behaviour", ["text-transform, text-decoration.", "white-space: nowrap.", "Ellipsis needs three properties."], `.cut { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }`],
    ["Colours", ["Names, hex, rgb(), hsl().", "Alpha for transparency.", "Contrast 4.5:1 for normal text.", "Gradients are images."], `color: #a8465f;\nbackground: linear-gradient(90deg, #f8cbd6, #ece0f4);\nborder-color: rgb(0 0 0 / .2);`]
  ],
  why: "Most of a web page is text.",
  analogy: "Handwriting: the same words are easy or tiring to read depending on size and spacing.",
  syntax: `font: italic 700 1rem/1.5 Georgia, serif;`,
  examples: [["Ellipsis", `<p style="width:140px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">A very long product name here</p>`, "Cut with three dots."], ["Line height", `<p style="line-height:1;width:200px">tight tight tight tight tight tight tight</p><p style="line-height:1.8;width:200px">airy airy airy airy airy airy airy airy</p>`, "The second is easier to read."]],
  mistakes: ["No fallback font.", "Light grey text on white.", "Fixed line-height in px.", "Loading many font weights.", "Long justified lines."],
  quiz: [
    ["Why is unitless line-height preferred?", ["It scales with each element's font size", "It is faster", "px is invalid", "It adds margin"], "The multiplier is inherited.", ["Speed is not the point.", "px is valid.", "No margin is added."]],
    ["Ellipsis needs overflow hidden, text-overflow and?", ["white-space: nowrap", "display: none", "word-break: all", "float: left"], "Text must stay on one line.", ["Hides everything.", "Wraps instead.", "Unrelated."]],
    ["What is the last value in a font-family list usually?", ["A generic family", "A file path", "A weight", "A size"], "Such as serif or sans-serif.", ["That is @font-face.", "Separate property.", "Separate property."]],
    ["What does font-display: swap do?", ["Shows fallback text until the font loads", "Hides text until loaded", "Swaps bold and italic", "Deletes fallbacks"], "Text is visible immediately.", ["That is block.", "No.", "Fallbacks are used."]],
    ["In hsl(), what is the first number?", ["Hue angle", "Lightness", "Saturation", "Opacity"], "Hue, saturation, lightness.", ["Third.", "Second.", "Alpha comes last."]]
  ],
  outputs: [["What do you see?", `<p style="text-transform:uppercase">hello</p>`, "HELLO. The HTML text is unchanged."], ["One line or two?", `<div style="width:60px;white-space:nowrap;background:pink">very long text</div>`, "One line that sticks out of the box."]],
  exercise: { task: "Style the paragraph: line-height 1.6, max width 60ch and a sans-serif fallback.", start: `<style>\n  p { }\n</style>\n<p>Reading should be comfortable on every screen.</p>`, checks: [[/line-height\s*:\s*1\.6/i, "line-height 1.6"], [/max-width\s*:\s*60ch/i, "60ch"], [/font-family\s*:[^;}]*sans-serif/i, "Fallback family"]], solution: `<style>\n  p { font-family: system-ui, sans-serif; line-height: 1.6; max-width: 60ch; }\n</style>\n<p>Reading should be comfortable on every screen.</p>` },
  scenario: ["Text flashes or stays invisible while the page loads. What happens?", "The web font is loading. Use font-display: swap, preload key fonts and limit weights."],
  qa: { Beginner: [["★ Ways to write a colour?", "Name, hex, rgb, hsl."]], Intermediate: [["★ How do you add a custom font?", "@font-face or a font service link, then font-family with fallbacks."]], Advanced: [["How do you reduce font loading cost?", "WOFF2, subsetting, few weights, preload and font-display."]] },
  summary: ["Fallback fonts.", "line-height unitless.", "Good contrast.", "Limit line length."]
}]});

Object.assign(WRONG_NOTES, {
  "css-9": ["That is align-items.", "It affects all items, not fonts only.", "That is order or z-index."],
  "css-10": ["That is justify-content.", "That is order.", "That is gap."],
  "css-11": ["Mainly one direction.", "Old text-wrapping technique.", "Text level only."],
  "css-12": ["That is 1px.", "That is 1vw.", "That is 1em."],
  "css-13": ["That is %.", "That is em.", "That is vh."],
  "css-14": ["max-height does not express mobile-first.", "print is for paper.", "Orientation is not about width."]
});
