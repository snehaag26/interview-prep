// HTML Level 2
LEVELS.push({ subject: "html", level: 2, name: "Meaning and accessibility", topics: [
{
  id: "html.semantic", title: "Semantic HTML",
  simple: ["Semantic HTML means choosing a tag because of what the content is, not how it should look. <nav> says 'this is navigation'. <div> says nothing.", "Browsers, screen readers and search engines read these meanings. A sighted user may see no difference, but the machine does."],
  subtopics: [
    ["Page landmarks", ["header: introduction of a page or section.", "nav: a major block of navigation links.", "main: the unique content of the page, only one visible.", "aside: related but separate content.", "footer: closing information of a page or section."], `<header>...</header>\n<nav>...</nav>\n<main>...</main>\n<aside>...</aside>\n<footer>...</footer>`],
    ["article vs section vs div", ["article: makes sense on its own, like a blog post or product card.", "section: a themed part of a page, normally with a heading.", "div: only for styling or grouping, when nothing else fits."], `<article>\n  <h2>Post title</h2>\n  <section><h3>Findings</h3></section>\n</article>`],
    ["Headings and outline", ["h1 to h6 form the outline of the page.", "Do not skip levels to get a smaller size; use CSS for size.", "Screen reader users often jump from heading to heading."], `<h1>Shop</h1>\n  <h2>Flowers</h2>\n    <h3>Roses</h3>`],
    ["Other useful elements", ["figure and figcaption: an image or chart with its caption.", "time: a date or time machines can read.", "address: contact details. mark: highlighted text. blockquote: a quotation."], `<figure>\n  <img src="sales.png" alt="Sales peak in October">\n  <figcaption>Monthly sales</figcaption>\n</figure>\n<time datetime="2026-12-24">24 Dec</time>`]
  ],
  why: "Meaning gives three benefits: people using assistive technology can navigate, search engines understand the page, and developers can read the code.",
  analogy: "A library with labelled shelves against one big pile of books. The books are the same; labels let you find things.",
  syntax: `<header><nav></nav></header>\n<main>\n  <article></article>\n  <aside></aside>\n</main>\n<footer></footer>`,
  examples: [["Blog page", `<header><h1>Data diary</h1></header>\n<main>\n  <article>\n    <h2>Amazon analysis</h2>\n    <p><time datetime="2026-12-01">1 December</time></p>\n    <p>What drives high ratings?</p>\n  </article>\n</main>\n<footer>By Sneha</footer>`, "Each region has a clear role."], ["Product list", `<main>\n  <h1>Flowers</h1>\n  <article><h2>Rose</h2><p>₹50</p></article>\n  <article><h2>Lily</h2><p>₹80</p></article>\n</main>`, "Each card is an article because it makes sense on its own."]],
  mistakes: ["Using div for everything.", "Using section as a styling wrapper.", "Choosing a heading level for its size.", "More than one visible main.", "Thinking semantic tags change the design much. Style is CSS's job."],
  oldQuiz: [5, 6, 7],
  quiz: [
    ["Which element suits a sidebar of related links?", ["aside", "article", "header", "span"], "aside is for related, separate content.", ["article is for standalone content.", "header introduces a page or section.", "span is inline and has no meaning."]],
    ["When is div the right choice?", ["When you only need a styling wrapper", "For the main navigation", "For the page's main content", "For a blog post"], "div is meaningless by design.", ["Navigation has nav.", "Main content has main.", "A post has article."]],
    ["Which pair describes an image with its caption?", ["figure and figcaption", "img and title", "section and label", "div and legend"], "figcaption names the figure.", ["title is only a tooltip.", "label belongs to form controls.", "legend belongs to fieldset."]],
    ["What does the datetime attribute of time provide?", ["A machine-readable date", "A live clock", "A date picker", "A timezone converter"], "Programs can read the exact date.", ["time does not update itself.", "A picker is input type date.", "It converts nothing."]],
    ["Which is NOT a reason to use semantic HTML?", ["It makes JavaScript run faster", "Accessibility", "Search engines", "Readable code"], "Semantics do not speed up scripts.", ["This is a real benefit.", "This is a real benefit.", "This is a real benefit."]]
  ],
  outputs: [["Does header look different from div?", `<header>Hello</header>\n<div>Hello</div>`, "No. Both show as plain blocks. The difference is meaning."], ["How is the quote shown?", `<p>She said:</p>\n<blockquote>Ship it.</blockquote>`, "'Ship it.' is indented, because browsers give blockquote a default margin."]],
  exercise: { task: "Build a blog page layout with header, nav, main, one article with a heading, and footer.", start: `<!-- your code -->`, checks: [["header", "Has header"], ["nav a[href]", "nav has a link"], ["main article", "article inside main"], ["article h1, article h2", "article has a heading"], ["footer", "Has footer"]], solution: `<header><h1>My blog</h1><nav><a href="#posts">Posts</a></nav></header>\n<main id="posts">\n  <article><h2>First post</h2><p>Hello.</p></article>\n</main>\n<footer>Sneha</footer>` },
  scenario: ["A page is built only with divs and class names. You have one day. What do you change first?", "Replace the large regions with header, nav, main and footer, fix the heading levels, then turn clickable divs into buttons or links. Test with the keyboard."],
  qa: { Beginner: [["★ What is semantic HTML?", "Using elements that describe the meaning of content, such as nav, article and footer."], ["Name five semantic elements.", "header, nav, main, article, footer. Also section and aside."]], Intermediate: [["★ article vs section?", "An article is complete on its own. A section is a themed part of a larger whole, usually with a heading."], ["How does semantic HTML help SEO?", "Search engines understand which content is main and what each part is about. It helps but does not guarantee ranking."]], Advanced: [["What are landmarks?", "Regions such as banner, navigation, main and contentinfo that assistive technology can jump between. Semantic elements create them."], ["Can a page have several headers?", "Yes. Each article or section can have its own header and footer."]] },
  oldWritten: [1],
  summary: ["Pick tags by meaning.", "One visible main.", "article stands alone; section is a part.", "Headings form an outline.", "div only when nothing else fits."]
},
{
  id: "html.meta", title: "Meta tags and SEO",
  simple: ["Meta tags live in head. Visitors do not see them, but browsers, search engines and social apps read them.", "SEO (search engine optimisation) means helping search engines understand and show your page well."],
  subtopics: [
    ["Essential tags", ["charset: how to decode text.", "viewport: how to fit mobile screens.", "title: tab name and usual search headline."], `<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>Sneha | Web developer</title>`],
    ["Search tags", ["description: often used as the text under the search result.", "robots: allow or block indexing.", "canonical link: the preferred address of duplicate pages."], `<meta name="description" content="Projects in React and SQL.">\n<meta name="robots" content="noindex">\n<link rel="canonical" href="https://example.com/projects">`],
    ["Social previews", ["Open Graph tags control the card shown when a link is shared.", "og:title, og:description, og:image and og:url are the common ones."], `<meta property="og:title" content="My portfolio">\n<meta property="og:image" content="https://example.com/card.png">`],
    ["On-page SEO", ["One clear h1 and ordered headings.", "Descriptive link text, not 'click here'.", "alt text on meaningful images.", "Fast, mobile-friendly pages."], `<a href="/projects">View my data projects</a>`]
  ],
  why: "A great page nobody can find, or that looks broken when shared, loses visitors.",
  analogy: "The meta tags are a book's cover and library record: not the story, but how people find and judge it.",
  syntax: `<meta name="..." content="...">\n<meta property="og:..." content="...">`,
  examples: [["Portfolio head", `<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>Sneha Agrawal | Full-stack developer</title>\n  <meta name="description" content="CSE (AI) student building web and data projects.">\n</head>`, "A specific title and description work better than 'Home'."], ["Hide a test page", `<head>\n  <title>Staging</title>\n  <meta name="robots" content="noindex, nofollow">\n</head>`, "Asks search engines not to list it. It is not security."]],
  mistakes: ["The same title on every page.", "Relying on meta keywords, which Google ignores.", "Leaving noindex on the live site.", "Using noindex as a way to protect private data.", "Using a relative path for og:image."],
  quiz: [
    ["Which tag often supplies the text under a search result?", ["meta description", "meta charset", "h6", "meta viewport"], "Search engines may show it, or choose other page text.", ["charset is about encoding.", "h6 is a small heading.", "viewport is about screen size."]],
    ["What do Open Graph tags control?", ["The preview when a link is shared", "Page speed", "Form validation", "The database"], "Social apps read og: properties.", ["They do not affect speed.", "Validation is on form fields.", "HTML meta does not reach databases."]],
    ["What does noindex ask for?", ["Do not list this page in search", "Do not load the page", "Block all users", "Remove the title"], "It is an instruction to search engines.", ["The page still loads.", "Anyone with the link can open it.", "The title is unaffected."]],
    ["Which link text is best?", ["Read the sales analysis", "Click here", "Link", "More"], "It says where the link goes.", ["Says nothing about the target.", "Meaningless out of context.", "More of what?"]],
    ["What does a canonical link do?", ["Names the preferred URL for duplicate content", "Redirects the user", "Loads CSS", "Encrypts the page"], "It guides search engines.", ["The visitor is not redirected.", "CSS uses rel=stylesheet.", "HTTPS encrypts."]]
  ],
  outputs: [["What is visible on the page?", `<meta name="description" content="Secret"><p>Hi</p>`, "Only 'Hi'. Meta content is never drawn."], ["Where does this text show?", `<title>Shop</title><h1>Welcome</h1>`, "'Welcome' is on the page. 'Shop' is used for the tab name."]],
  exercise: { task: "Write head tags for your portfolio: charset, viewport, title, description and an Open Graph title.", start: `<head>\n\n</head>`, checks: [["meta[charset]", "charset"], ["meta[name=viewport]", "viewport"], ["title:not(:empty)", "title"], ["meta[name=description][content]", "description"], ["meta[property='og:title']", "og:title"]], solution: `<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>Sneha | Portfolio</title>\n  <meta name="description" content="Web and data projects.">\n  <meta property="og:title" content="Sneha's portfolio">\n</head>` },
  scenario: ["A shared link to your project shows no image on LinkedIn. What do you check?", "That og:image exists with a full https URL, the image is public and a sensible size, and then refresh LinkedIn's cached preview."],
  qa: { Beginner: [["★ What is a meta tag?", "Information about the page, placed in head, read by browsers and search engines."], ["★ What is SEO?", "Improving a page so search engines can understand and rank it."]], Intermediate: [["★ How would you improve a page's SEO from HTML?", "Unique title and description, semantic structure, one clear h1, alt text, descriptive links, mobile viewport."]], Advanced: [["Why can server rendering help SEO?", "The content is already in the HTML, so crawlers do not depend on running JavaScript."]] },
  summary: ["Meta lives in head.", "Unique title and description per page.", "Open Graph controls share previews.", "noindex is not security.", "Good structure helps SEO."]
},
{
  id: "html.a11y", title: "Accessibility and ARIA",
  simple: ["Accessibility (often written a11y) means people with different abilities can use your page: with a screen reader, only a keyboard, zoom, or with low vision.", "ARIA is a set of attributes that adds meaning for assistive technology when HTML alone cannot."],
  subtopics: [
    ["Keyboard", ["Links, buttons and inputs work with the keyboard for free.", "Keep a visible focus outline.", "tabindex=\"0\" adds an element to the tab order; -1 allows focus by script; avoid positive numbers."], `<button>Save</button>\n<div tabindex="0">Focusable</div>`],
    ["Names and labels", ["Every input needs a label.", "Icon-only buttons need aria-label.", "Meaningful images need alt; decorative ones alt=\"\"."], `<button aria-label="Close">×</button>`],
    ["ARIA basics", ["role says what something is.", "aria-label and aria-labelledby give a name.", "aria-expanded and aria-checked describe state.", "aria-hidden=\"true\" hides from assistive technology.", "aria-live announces changes."], `<button aria-expanded="false" aria-controls="menu">Menu</button>\n<p aria-live="polite">Saved</p>`],
    ["Visual access", ["Normal text needs a contrast of at least 4.5:1 (WCAG AA).", "Never use colour as the only signal.", "Layout should survive zooming to 200%."], `<p class="error">✗ Email is required</p>`]
  ],
  why: "Many people cannot use a mouse or see the screen. Accessible pages are also easier for everyone and are often a legal or client requirement.",
  analogy: "A ramp next to stairs: essential for some, convenient for many.",
  syntax: `<label for="q">Search</label>\n<input id="q">\n<button aria-label="Close">×</button>`,
  examples: [["Accessible field with error", `<label for="email">Email</label>\n<input id="email" type="email" aria-describedby="err" aria-invalid="true">\n<p id="err">Enter a valid email.</p>`, "The error is read together with the field."], ["Skip link", `<a href="#content">Skip to content</a>\n<nav>...</nav>\n<main id="content">...</main>`, "Keyboard users can jump past the menu."]],
  mistakes: ["A clickable div with no keyboard support.", "Removing focus outlines.", "Placeholder used instead of a label.", "aria-hidden on something focusable.", "Adding role=button to a div when a button would do."],
  oldQuiz: [22, 23],
  quiz: [
    ["What does aria-live=\"polite\" do?", ["Announces updates when the user is idle", "Keeps the page online", "Animates text", "Focuses the element"], "Good for status messages.", ["It has nothing to do with networks.", "It does not animate.", "It does not move focus."]],
    ["An image is purely decorative. What do you write?", ["alt=\"\"", "no alt", "alt=\"image\"", "aria-label=\"decor\""], "Screen readers skip it.", ["The file name may be read out.", "Adds noise.", "That gives it a name, so it is announced."]],
    ["Which tabindex should you avoid?", ["A positive number", "0", "-1", "none"], "Positive values break the natural order.", ["0 follows the normal order.", "-1 is useful for script focus.", "No tabindex is usually fine."]],
    ["An error is shown only by a red border. The problem?", ["Colour is the only signal", "Red is not allowed", "Borders are inaccessible", "Nothing"], "Some users cannot see the colour difference.", ["Red is fine together with text.", "Borders are fine.", "It fails for many users."]],
    ["Which attribute links a help text to an input?", ["aria-describedby", "aria-hidden", "for", "name"], "It points at the id of the description.", ["It hides content.", "for is used on labels.", "name is for submission."]]
  ],
  outputs: [["Can you reach this with Tab?", `<div onclick="alert(1)">Buy</div>`, "No. A div is not focusable. Use a button."], ["What happens when you click the word Name?", `<label for="n">Name</label> <input id="n">`, "The input gets focus, because the label is connected to it."]],
  exercise: { task: "Make a search area: a labelled input, a real submit button and an icon close button with a name.", start: `<!-- your code -->`, checks: [["label[for]", "Label connected"], ["input[id]", "Input has id"], ["button[type=submit]", "Submit button"], ["button[aria-label]", "Icon button has a name"]], solution: `<form>\n  <label for="q">Search</label>\n  <input id="q" name="q">\n  <button type="submit">Go</button>\n</form>\n<button type="button" aria-label="Close">×</button>` },
  scenario: ["A custom dropdown built from divs cannot be used with a keyboard. What do you do?", "Use a native select if possible. If not, use buttons, manage focus and arrow keys, set aria-expanded, close on Escape and test with a screen reader."],
  qa: { Beginner: [["★ What is web accessibility?", "Building pages that people with disabilities can perceive and use."], ["★ Why is alt important?", "It describes images to screen reader users and shows if the image fails."]], Intermediate: [["★ What is ARIA and when do you use it?", "Attributes that describe roles, names and states. Use it only when native HTML cannot express them."], ["How do you test accessibility?", "Keyboard only, a screen reader, zoom, contrast check and browser tools such as Lighthouse."]], Advanced: [["What is focus management in a modal?", "Move focus into the dialog, keep it inside, close on Escape and return focus to the opener. The native dialog element helps."]] },
  oldWritten: [8],
  summary: ["Native elements first.", "Everything usable by keyboard.", "Label every control.", "Do not rely on colour alone.", "ARIA adds meaning, not behaviour."]
},
{
  id: "html.data", title: "Data attributes, id and class",
  simple: ["data-* attributes let you store your own small pieces of information on an element.", "id names one unique element. class groups many elements for styling or selection."],
  subtopics: [
    ["id", ["Unique on the page.", "Used by CSS (#name), JavaScript, label for and in-page links."], `<section id="projects">...</section>\n<a href="#projects">Projects</a>`],
    ["class", ["Reusable; an element can have several.", "CSS selector .name; JavaScript classList."], `<div class="card featured">...</div>`],
    ["data-*", ["Name starts with data- and is lowercase.", "Read with element.dataset; dashes become camelCase.", "Values are always strings.", "CSS can select them."], `<li data-product-id="7" data-in-stock="false">Rose</li>\n// el.dataset.productId → "7"\n// [data-in-stock="false"] { opacity: .5 }`]
  ],
  why: "Scripts often need to know which item was clicked, without hiding values in class names or text.",
  analogy: "id is your roll number, class is your section, data-* is a note pinned to your file.",
  syntax: `<div id="one" class="a b" data-key="value"></div>`,
  examples: [["Which product was clicked", `<button data-id="42">Add</button>\n<script>\n  document.querySelector("button")\n    .addEventListener("click", e => console.log(e.target.dataset.id));\n<\/script>`, "The handler reads the id from the button."], ["Styling by state", `<style>[data-status="done"] { text-decoration: line-through; }</style>\n<p data-status="done">Learn HTML</p>`, "CSS reacts to the attribute."]],
  mistakes: ["Duplicate ids.", "Starting class names with a number.", "Expecting dataset values to be numbers or booleans.", "Storing secrets in data attributes. Anyone can see them.", "Writing dataset['user-id'] instead of dataset.userId."],
  oldQuiz: [9],
  quiz: [
    ["data-in-stock=\"false\". What is el.dataset.inStock?", ["The string \"false\"", "The boolean false", "undefined", "0"], "Dataset values are strings.", ["No conversion happens.", "The attribute exists.", "It is not numeric."]],
    ["In JavaScript, is the string \"false\" truthy?", ["Yes", "No", "Only in strict mode", "It throws"], "Any non-empty string is truthy.", ["Only the empty string is falsy.", "Strict mode does not change this.", "No error occurs."]],
    ["How do you select id \"menu\" in CSS?", ["#menu", ".menu", "menu", "*menu"], "# selects an id.", [". selects a class.", "That selects a menu element.", "Invalid selector."]],
    ["How many classes can an element have?", ["Any number", "One", "Two", "None with an id"], "Separate them with spaces.", ["No such limit.", "No such limit.", "id and class work together."]],
    ["What does href=\"#skills\" do?", ["Scrolls to the element with id skills", "Loads skills.html", "Selects class skills", "Sends a form"], "The fragment points at an id.", ["No new file is loaded.", "Fragments use ids.", "Links do not submit forms."]]
  ],
  outputs: [["What colour is the text?", `<style>#a{color:green} .b{color:red}</style>\n<p id="a" class="b">Hi</p>`, "Green. An id selector is more specific than a class."], ["Do data attributes show?", `<p data-note="hidden">Visible</p>`, "Only 'Visible'. Data attributes are not drawn."]],
  exercise: { task: "Make two list items with a shared class and a different data-id each, inside a list with its own id.", start: `<!-- your code -->`, checks: [["ul[id]", "List has an id"], ["li[class][data-id]", "Item with class and data-id"], ["li:nth-of-type(2)[data-id]", "Second item has data-id"]], solution: `<ul id="shop">\n  <li class="item" data-id="1">Rose</li>\n  <li class="item" data-id="2">Lily</li>\n</ul>` },
  scenario: ["A click handler on a list must delete the right record. How do you know which one?", "Put data-id on each item, use one listener on the list, find the item with closest('[data-id]') and send that id. The server still checks permission."],
  qa: { Beginner: [["★ id vs class?", "id is unique; class is reusable. CSS uses # and ."], ["What are data attributes?", "Custom data-* attributes to store information on elements."]], Intermediate: [["★ How do you read data-user-name?", "element.dataset.userName, or getAttribute('data-user-name')."]], Advanced: [["When should data not live in the DOM?", "Sensitive or large data. Keep it in JavaScript state or on the server."]] },
  oldWritten: [5],
  summary: ["id unique, class reusable.", "data-* stores custom values.", "dataset uses camelCase.", "Values are strings.", "Nothing in HTML is secret."]
}]});

Object.assign(WRONG_NOTES, {
  "html-5": ["div has no meaning.", "aside is for related content.", "section is a general themed block."],
  "html-6": ["aside is for side content.", "span has no meaning.", "nav is for navigation."],
  "html-7": ["The limit is one visible main.", "main is not per section.", "It must be a single one."],
  "html-9": ["There is no data object on elements.", "A dash is not allowed in dot notation.", "Data attributes are under dataset."],
  "html-22": ["A div has no keyboard support.", "A span needs much extra work to behave like a button.", "Links are for navigation."],
  "html-23": ["Extra ARIA can override good semantics.", "Visible labels are better.", "ARIA applies to many elements."]
});
