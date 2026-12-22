// HTML Level 1. Question ids are built from topic ids, so never rename a topic id.
// quiz item: [question, [correct, wrong1, wrong2, wrong3], why it is correct, [why each wrong one is wrong]]
// oldQuiz / oldWritten reuse earlier questions, so saved progress carries over and nothing repeats.
LEVELS.push({ subject: "html", level: 1, name: "Basics", topics: [
{
  id: "html.document", title: "HTML fundamentals and document structure",
  simple: [
    "HTML stands for HyperText Markup Language. It is how you tell a browser what is on a page: this is a heading, this is a paragraph, this is a picture. 'HyperText' means text that links to other text. 'Markup' means you mark parts of the content with tags.",
    "Every page has one outer structure. The doctype line comes first. The html element wraps everything. Inside it are two parts: head, which holds information about the page, and body, which holds what people see.",
    "The browser reads the file from top to bottom and builds a tree of objects from it, called the DOM. What you see on screen is drawn from that tree."
  ],
  why: "Computers cannot guess what plain text means. Without HTML a browser would not know which line is a title, what should be clickable, or what an image is.",
  analogy: "Think of a newspaper. The head is the editor's note that readers do not see on the page: the edition and the language. The body is the printed page. The headline, columns and photos each have a marked role.",
  syntax: `<!doctype html>\n<html lang="en">\n  <head>\n    <meta charset="utf-8">\n    <title>Page name</title>\n  </head>\n  <body>\n    <!-- visible content -->\n  </body>\n</html>`,
  examples: [
    ["A complete small page", `<!doctype html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>Sneha's portfolio</title>\n</head>\n<body>\n  <h1>Sneha Agrawal</h1>\n  <p>I build web apps and analyse data.</p>\n</body>\n</html>`, "charset makes symbols and emoji show correctly. viewport makes the page fit a phone."],
    ["Connecting CSS and JavaScript", `<head>\n  <meta charset="utf-8">\n  <title>Shop</title>\n  <link rel="stylesheet" href="style.css">\n  <script src="app.js" defer><\/script>\n</head>`, "CSS is linked in the head so the page is styled from the start. defer lets the HTML load before the script runs."]
  ],
  mistakes: ["Leaving out the doctype, so the browser falls back to old quirks mode.", "Putting visible content inside head.", "Confusing head with header: head is page information; header is a visible section inside body.", "Forgetting the viewport tag, so the page looks tiny on a phone.", "Using more than one html, head or body element."],
  oldQuiz: [0, 3, 4],
  quiz: [
    ["What does HTML mainly describe?", ["The structure and meaning of content", "The colours and layout", "The data stored on a server", "The speed of the network"], "HTML marks what each piece of content is.", ["Colours and layout are CSS.", "Server data lives in a database.", "HTML has no control over network speed."]],
    ["Which part holds the content users see?", ["body", "head", "title", "doctype"], "Everything visible goes in body.", ["head holds information about the page.", "title only names the browser tab.", "doctype only sets the parsing mode."]],
    ["Why add <meta charset=\"utf-8\">?", ["So characters such as ₹ and emoji display correctly", "To make the page responsive", "To load a font", "To improve image quality"], "It tells the browser how to decode the text.", ["Responsiveness needs the viewport tag and CSS.", "Fonts are loaded by CSS.", "Charset has nothing to do with images."]],
    ["A page looks zoomed out on a phone. What is most likely missing?", ["The viewport meta tag", "The doctype", "The title", "The charset"], "Without it, phones pretend to be a wide desktop screen.", ["A missing doctype causes quirks mode, not this zoom.", "title only affects the tab.", "charset affects characters only."]],
    ["In what order does a browser normally read HTML?", ["From top to bottom", "From bottom to top", "body first, then head", "Randomly"], "The parser works through the file as it arrives.", ["It never starts from the end.", "head comes first in the file and is read first.", "Order is predictable."]]
  ],
  outputs: [
    ["What text appears on the page itself?", `<html>\n<head><title>My Shop</title></head>\n<body><p>Welcome</p></body>\n</html>`, "Only 'Welcome'. 'My Shop' appears in the browser tab, not on the page."],
    ["How will this appear?", `<p>Hello      world\nagain</p>`, "'Hello world again' on one line. HTML collapses several spaces and line breaks into one space."]
  ],
  exercise: { task: "Write a full page with a title, a UTF-8 charset, a viewport tag, one main heading with your name and one paragraph.", start: `<!doctype html>\n<html lang="en">\n\n</html>`,
    checks: [["meta[charset]", "Has a charset tag"], ["meta[name=viewport]", "Has a viewport tag"], ["title:not(:empty)", "Has a title"], ["h1:not(:empty)", "Has a main heading"], ["body p:not(:empty)", "Has a paragraph"]],
    solution: `<!doctype html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>About me</title>\n</head>\n<body>\n  <h1>Sneha Agrawal</h1>\n  <p>I am learning web development.</p>\n</body>\n</html>` },
  scenario: ["A teammate says: 'The ₹ symbol shows as strange characters on our page.' What do you check?", "I would check that the head has <meta charset=\"utf-8\">, that the file is actually saved as UTF-8, and that the server does not send a different charset in its headers."],
  qa: {
    Beginner: [["★ What is HTML? Is it a programming language?", "HTML is a markup language that describes the structure and meaning of a page. It is not a programming language because it has no logic such as conditions or loops."], ["★ What is the difference between head and body?", "head holds information about the page (title, charset, CSS links). body holds the content the user sees."]],
    Intermediate: [["★ What happens if you remove the doctype?", "The browser may use quirks mode, which copies old browser behaviour. Sizes and layout can then differ from what the CSS standard says."]],
    Advanced: [["What happens between receiving HTML and showing the page?", "The browser parses HTML into the DOM and CSS into the CSSOM, combines them into a render tree, calculates layout, then paints. Scripts without defer or async can pause parsing."]]
  },
  oldWritten: [0],
  summary: ["HTML = structure and meaning.", "doctype → html → head + body.", "head: information. body: visible content.", "Always include charset and viewport.", "The browser turns HTML into the DOM."]
},
{
  id: "html.elements", title: "Elements, tags and attributes",
  simple: [
    "A tag is the name in angle brackets, such as <p>. An element is the whole thing: opening tag, content and closing tag.",
    "Attributes add extra information to an element. They are written inside the opening tag as name=\"value\". For example, href tells a link where to go.",
    "A few elements have no content and no closing tag. They are called void elements: img, br, hr, input, meta and link are common ones."
  ],
  why: "A tag name says what something is, but often the browser needs details: where a link goes, which file an image uses, or what a button is called. Attributes carry those details.",
  analogy: "An element is a labelled parcel. The tag is the type of parcel, the content is what is inside, and attributes are the sticker with the address and handling notes.",
  syntax: `<tagname attribute="value">content</tagname>\n<voidtag attribute="value">`,
  examples: [
    ["A link with attributes", `<a href="https://github.com" target="_blank" rel="noopener">My GitHub</a>`, "a is the tag; href, target and rel are attributes; 'My GitHub' is the content."],
    ["Nesting and a boolean attribute", `<p>I know <strong>SQL</strong> and <em>enjoy</em> data.</p>\n<button disabled>Save</button>`, "Elements can sit inside others, and must close in reverse order. disabled is a boolean attribute: being present makes it true."]
  ],
  mistakes: ["Closing tags in the wrong order: <b><i>text</b></i>.", "Forgetting quotes around values that contain spaces.", "Writing disabled=\"false\" and expecting the button to work. It is still disabled.", "Using the same id on two elements.", "Using a link for an action, or a button to move to another page."],
  oldQuiz: [2, 21],
  quiz: [
    ["In <p class=\"a\">Hi</p>, what is the element?", ["The whole line, from <p to </p>", "Only <p>", "Only class=\"a\"", "Only Hi"], "An element includes both tags and the content.", ["<p> alone is the opening tag.", "class=\"a\" is an attribute.", "Hi is the content."]],
    ["Which attribute gives a link its destination?", ["href", "src", "link", "target"], "href holds the URL.", ["src loads resources such as images and scripts.", "There is no link attribute for this.", "target says where to open it, not where to go."]],
    ["<button disabled=\"false\">. Is the button usable?", ["No, it is still disabled", "Yes, false enables it", "Only on phones", "It causes a page error"], "A boolean attribute is true whenever it is present.", ["The text 'false' is ignored.", "Behaviour is the same on all devices.", "HTML does not throw errors for this."]],
    ["Which nesting is correct?", ["<p><strong>Hi</strong></p>", "<p><strong>Hi</p></strong>", "<strong><p>Hi</strong></p>", "<p><strong>Hi</p>"], "Close the inner element first.", ["The tags cross over.", "The tags cross over, and a p should not be inside strong.", "strong is never closed."]],
    ["Which attribute is global (allowed on any element)?", ["title", "href", "src", "alt"], "title, id, class, lang and data-* work on any element.", ["href belongs to links and a few elements.", "src belongs to media and scripts.", "alt belongs to images and image inputs."]]
  ],
  outputs: [
    ["What do you see?", `<p>One<br>Two</p>\n<p title="Tip">Three</p>`, "'One' and 'Two' on separate lines, then 'Three'. 'Tip' appears only as a tooltip on hover."],
    ["What happens to this unknown tag?", `<sneha>Hello</sneha> <p>world</p>`, "'Hello' still appears. The browser treats an unknown tag as a plain inline element with no special meaning."]
  ],
  exercise: { task: "Create a link to https://github.com that opens in a new tab safely, and an image of a flower with a description and a width.", start: `<!-- your code -->`,
    checks: [["a[href^='https://github.com']", "Link points to GitHub"], ["a[target=_blank]", "Opens in a new tab"], ["a[rel~=noopener]", "Has rel=noopener"], ["img[src]", "Image has a source"], ["img[alt]:not([alt=''])", "Image is described"], ["img[width]", "Image has a width"]],
    solution: `<a href="https://github.com" target="_blank" rel="noopener">GitHub</a>\n<img src="flower.jpg" alt="Pink rose in a glass jar" width="200">` },
  scenario: ["A 'Save' control was built as <a href=\"#\">Save</a> and keyboard users report odd behaviour. What do you change?", "I would use <button type=\"button\">Save</button>. It performs an action, so it should be a button: it responds to Enter and Space, is announced correctly and does not change the URL."],
  qa: {
    Beginner: [["★ Difference between a tag, an element and an attribute?", "A tag is the markup such as <p>. An element is the opening tag, content and closing tag together. An attribute is extra information inside the opening tag, such as class=\"note\"."], ["★ What are void elements? Name three.", "Elements that cannot have content and have no closing tag, for example img, input and br."]],
    Intermediate: [["What is a boolean attribute?", "An attribute whose presence means true, such as required, disabled or checked. To make it false you remove it."]],
    Advanced: [["What is the difference between an HTML attribute and a DOM property?", "The attribute is what is written in the HTML. The property is the current value on the DOM object. For an input, getAttribute('value') keeps the initial value while input.value changes as the user types."]]
  },
  summary: ["Tag = the markup. Element = tags plus content.", "Attributes go in the opening tag.", "Void elements have no closing tag.", "Close nested tags in reverse order.", "Boolean attributes are true when present."]
},
{
  id: "html.display", title: "Block and inline elements",
  simple: [
    "By default, elements behave in one of two main ways. A block element starts on a new line and takes the full width available. An inline element sits inside a line of text and takes only the width it needs.",
    "Block examples: div, p, h1 to h6, ul, li, section. Inline examples: span, a, strong, em. img and button flow inline too, but unlike span you can set their width and height.",
    "This is only the default look. CSS can change it with the display property: block, inline or inline-block."
  ],
  why: "Pages need both behaviours: paragraphs and sections should stack, while a bold word or a link should stay inside its sentence.",
  analogy: "Block elements are like paragraphs in a notebook: each starts on a fresh line. Inline elements are like highlighted words: they stay where they are in the sentence.",
  syntax: `<div>block</div>\n<span>inline</span>\n\n/* CSS can change the behaviour */\n.tag { display: inline-block; }`,
  examples: [
    ["Block and inline together", `<div style="background:#fdeaee">I am a block</div>\n<span style="background:#ece0f4">inline one</span>\n<span style="background:#fbe3c9">inline two</span>`, "The div fills the whole row. The two spans sit side by side."],
    ["Making menu links sizeable", `<style>\n  nav a { display: inline-block; width: 90px; padding: 8px; background: #f8cbd6; }\n</style>\n<nav><a href="#">Home</a> <a href="#">About</a></nav>`, "inline-block keeps the links on one line and lets width and padding shape them like buttons."]
  ],
  mistakes: ["Setting width or height on a span and expecting it to change.", "Putting a div inside a p. The browser closes the p early.", "Choosing an element for how it looks instead of what it means.", "Thinking display:inline-block and inline are the same."],
  oldQuiz: [8],
  quiz: [
    ["Which is a block element by default?", ["p", "span", "a", "em"], "A paragraph starts on a new line.", ["span is inline.", "a is inline.", "em is inline."]],
    ["What happens to width on a normal span?", ["It is ignored", "It is applied", "The span becomes a block", "The text is deleted"], "Inline boxes size themselves to their content.", ["Width does not apply to inline non-replaced elements.", "Setting width does not change display.", "Content is never removed."]],
    ["Which display value stays in the line and also accepts width?", ["inline-block", "inline", "block", "none"], "inline-block mixes both behaviours.", ["inline ignores width.", "block moves to a new line.", "none hides the element."]],
    ["What is the difference between div and span?", ["div is a generic block, span is a generic inline", "span is semantic, div is not", "div is only for layout files", "There is none"], "Neither has meaning; they differ in default display.", ["Both are non-semantic.", "div is used in any HTML page.", "Their default display differs."]],
    ["Three short <div> elements are written on one line of code. How do they show?", ["On three separate lines", "Side by side", "On top of each other", "Only the first shows"], "Each block starts a new line, whatever the source layout.", ["Side by side needs inline or flex.", "They do not overlap by default.", "All are displayed."]]
  ],
  outputs: [
    ["How many lines will you see?", `<span>A</span><span>B</span>\n<div>C</div>\n<span>D</span>`, "Three lines: 'AB', then 'C', then 'D'."],
    ["Does the span become 200px wide?", `<span style="width:200px; background:#f8cbd6">Hi</span>`, "No. The background is only as wide as 'Hi', because width is ignored on inline elements."]
  ],
  exercise: { task: "Make a small profile: a block container with a heading, then a sentence where one word is important and one is a link.", start: `<!-- your code -->`,
    checks: [["div, section, article", "Has a block container"], ["h1, h2, h3", "Has a heading"], ["p strong", "Important word inside a paragraph"], ["p a[href]", "Link inside a paragraph"]],
    solution: `<section>\n  <h2>About me</h2>\n  <p>I <strong>love</strong> data. See my <a href="https://github.com">work</a>.</p>\n</section>` },
  scenario: ["You set height: 40px on a link to make it look like a button, but nothing changes. Why, and what do you do?", "A link is inline, so height does not apply. I would set display: inline-block (or flex) and then size it, usually with padding."],
  qa: {
    Beginner: [["★ Difference between block and inline elements? Give examples.", "Block elements start on a new line and fill the available width (div, p, h1). Inline elements flow within text and are only as wide as their content (span, a, strong)."]],
    Intermediate: [["★ inline vs inline-block vs block?", "inline: stays in the line, ignores width and height. inline-block: stays in the line, accepts width and height. block: new line, accepts width and height."]],
    Advanced: [["Why can you set width on an img although it flows inline?", "img is a replaced element: its content comes from an external file with its own size, so width and height apply even though it is laid out inline."]]
  },
  oldWritten: [4],
  summary: ["Block: new line, full width.", "Inline: within the line, content width.", "inline-block: in the line but sizeable.", "div and span are meaningless containers.", "CSS display can change the default."]
},
{
  id: "html.lists-tables", title: "Lists and tables",
  simple: [
    "Lists group related items. ul is a list where order does not matter, ol is for steps or rankings, and dl pairs terms with descriptions. Items in ul and ol are li.",
    "Tables show data that has rows and columns. tr is a row, th is a heading cell and td is a data cell. thead, tbody and tfoot group rows, and caption gives the table a title.",
    "colspan makes a cell stretch across columns and rowspan down rows. Use tables for data only, never to arrange the layout of a page."
  ],
  why: "Screen readers can announce 'list of 5 items' or read the column heading with each cell. Plain text with dashes or spaces cannot do that.",
  analogy: "An ordered list is a recipe's steps; an unordered list is your shopping list. A table is a school timetable: you find a value where a row and a column meet.",
  syntax: `<ul><li>Item</li></ul>\n<ol><li>Step</li></ol>\n<table>\n  <caption>Title</caption>\n  <thead><tr><th scope="col">Heading</th></tr></thead>\n  <tbody><tr><td>Value</td></tr></tbody>\n</table>`,
  examples: [
    ["Nested and ordered lists", `<ol>\n  <li>Learn HTML</li>\n  <li>Build a project\n    <ul>\n      <li>Portfolio</li>\n      <li>Dashboard</li>\n    </ul>\n  </li>\n</ol>`, "A nested list goes inside an li, not directly inside the outer list."],
    ["A sales table", `<table border="1">\n  <caption>Sales</caption>\n  <thead>\n    <tr><th scope="col">Month</th><th scope="col">Orders</th></tr>\n  </thead>\n  <tbody>\n    <tr><th scope="row">January</th><td>120</td></tr>\n    <tr><th scope="row">February</th><td>150</td></tr>\n  </tbody>\n</table>`, "scope tells assistive tools whether a heading belongs to a column or a row."]
  ],
  mistakes: ["Putting text or a div directly inside ul instead of li.", "Using tables for page layout.", "Using td for headings instead of th.", "Forgetting that colspan changes how many cells the row needs.", "Using an ol only because you want numbers where order means nothing."],
  oldQuiz: [18],
  quiz: [
    ["Which list fits installation steps?", ["ol", "ul", "dl", "table"], "Steps have an order.", ["ul suggests order does not matter.", "dl pairs terms and descriptions.", "Steps are not two-dimensional data."]],
    ["What may be a direct child of ul?", ["li", "p", "div", "h2"], "List items are the content of a list.", ["Put the p inside an li.", "Put the div inside an li.", "A heading goes before the list."]],
    ["What does colspan=\"2\" do?", ["Makes the cell span two columns", "Makes the cell span two rows", "Adds two columns", "Doubles the border"], "It merges across columns.", ["That is rowspan.", "It widens one cell; it does not add data columns.", "Borders are not affected."]],
    ["Which element titles a table accessibly?", ["caption", "h1", "title", "thead"], "caption is tied to its table.", ["A heading nearby is not linked to the table.", "title names the page.", "thead groups heading rows."]],
    ["When should you use a table?", ["For data with rows and columns", "To build the page layout", "To centre a div", "For navigation menus"], "Tables express relationships between data.", ["Use flexbox or grid for layout.", "Centering is a CSS job.", "Menus are lists of links inside nav."]],
    ["Which list pairs terms with their meanings?", ["dl", "ol", "ul", "menu"], "dl uses dt for terms and dd for descriptions.", ["ol is a numbered list.", "ul is a bulleted list.", "menu is a list of commands."]]
  ],
  outputs: [
    ["What numbers will be shown?", `<ol start="3">\n  <li>Tea</li>\n  <li>Cake</li>\n</ol>`, "3. Tea and 4. Cake, because start sets the first number."],
    ["How does the second row look?", `<table border="1">\n  <tr><td>A</td><td>B</td></tr>\n  <tr><td colspan="2">C</td></tr>\n</table>`, "One cell 'C' stretching across both columns."]
  ],
  exercise: { task: "Make a table of two subjects and your scores with a caption and column headings, then a numbered list of your next two goals.", start: `<!-- your code -->`,
    checks: [["table caption:not(:empty)", "Table has a caption"], ["table th", "Uses heading cells"], ["table tr:nth-of-type(2) td", "Has data rows"], ["ol li:nth-child(2)", "Numbered list with two goals"]],
    solution: `<table>\n  <caption>My scores</caption>\n  <thead><tr><th scope="col">Subject</th><th scope="col">Score</th></tr></thead>\n  <tbody>\n    <tr><td>HTML</td><td>9</td></tr>\n    <tr><td>SQL</td><td>8</td></tr>\n  </tbody>\n</table>\n<ol>\n  <li>Finish CSS</li>\n  <li>Apply to internships</li>\n</ol>` },
  scenario: ["A dashboard shows monthly sales built with many divs. A screen reader user cannot tell which number belongs to which month. What do you do?", "I would use a real table with a caption, th cells with scope for the month and measure, and td for values, so each number is announced with its headings."],
  qa: {
    Beginner: [["★ Difference between ol, ul and dl?", "ol is ordered (numbered), ul is unordered (bulleted), dl is a list of terms (dt) and descriptions (dd)."]],
    Intermediate: [["★ th vs td?", "th is a header cell that describes a row or column; td holds data. th is announced as a heading."], ["rowspan vs colspan?", "rowspan stretches a cell down several rows; colspan stretches it across several columns."]],
    Advanced: [["Why does the DOM show a tbody you never wrote?", "The HTML parser adds tbody around rows placed directly in a table. A selector such as table > tr therefore matches nothing."]]
  },
  summary: ["ul: no order. ol: order matters. dl: term and meaning.", "Only li inside ul and ol.", "th for headings, td for data.", "caption and scope help accessibility.", "Tables are for data, not layout."]
}]});

// Why each wrong option is wrong, for the reused questions.
Object.assign(WRONG_NOTES, {
  "html-0": ["The stylesheet is linked with a link tag.", "The title tag sets the title.", "Scripts are loaded with a script tag."],
  "html-2": ["p has a closing tag.", "div has a closing tag.", "span has a closing tag."],
  "html-3": ["HTML does not translate anything.", "lang does not load fonts.", "CSS works without it."],
  "html-4": ["body holds visible content.", "header is a visible section.", "Only the doctype comes before html."],
  "html-8": ["div is a block.", "p is a block.", "ul is a block."],
  "html-18": ["td is a data cell.", "tr is a row.", "thead is a group of rows."],
  "html-21": ["It does not change loading speed.", "It has no effect on colours.", "It does not block cookies."]
});
