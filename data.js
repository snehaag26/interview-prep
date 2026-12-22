// Study content. Add new items at the END of a list so saved progress stays correct.
// In a quiz item, the FIRST option is the correct one (the app shuffles them).
const TOPICS = [
{
  id: "html", name: "HTML", icon: "🌷", about: "Structure of every web page",
  lesson: [
    { title: "What HTML is and how a page loads",
      text: "HTML (HyperText Markup Language) describes the structure and meaning of a page. CSS styles it and JavaScript makes it behave. The browser reads HTML from top to bottom and builds a tree of objects called the DOM.",
      points: ["An element is usually an opening tag, content and a closing tag.", "Some elements are void and have no closing tag: img, input, br, meta, link.", "Attributes give extra information, like href on a link.", "The DOM is the live version of the page that JavaScript can change."],
      code: `<a href="https://example.com" target="_blank">Visit</a>\n<!-- tag: a   attributes: href, target   content: Visit -->`,
      tip: "If asked 'Is HTML a programming language?', say it is a markup language: it describes structure and has no logic such as loops." },
    { title: "The document skeleton",
      text: "Every page has the same outer shape.",
      points: ["<!doctype html> switches on standards mode.", "<html lang=\"en\"> tells the page language, which helps screen readers.", "<head> holds information: title, charset, viewport, CSS links.", "<body> holds everything the user sees."],
      code: `<!doctype html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>My page</title>\n</head>\n<body>\n  <h1>Hello</h1>\n</body>\n</html>`,
      tip: "Without the viewport tag, a phone shows a zoomed-out desktop page." },
    { title: "Text, links and lists",
      text: "Choose tags by meaning, not by how they look.",
      points: ["h1 to h6 make the heading outline. Do not skip levels for size.", "p is a paragraph. br is only a line break, not for spacing.", "strong means important and em means stressed; b and i are mainly visual.", "ul is unordered, ol is ordered, li is each item.", "A link that opens a new tab uses target=\"_blank\", with rel=\"noopener\" for safety."],
      code: `<h2>Skills</h2>\n<ul>\n  <li><strong>SQL</strong></li>\n  <li>HTML</li>\n</ul>`,
      tip: "Links go somewhere (a). Buttons do something (button). Interviewers like this difference." },
    { title: "Semantic HTML",
      text: "Semantic tags say what a part of the page is. A div says nothing.",
      points: ["header: introduction of a page or section.", "nav: main navigation links.", "main: the unique content, one visible main per page.", "article: content that makes sense on its own, like a blog post.", "section: a themed group, usually with a heading.", "aside: related side content. footer: closing information."],
      code: `<header><nav>...</nav></header>\n<main>\n  <article>\n    <h1>My Amazon analysis</h1>\n    <section><h2>Findings</h2></section>\n  </article>\n</main>\n<footer>...</footer>`,
      tip: "Give three benefits: accessibility, SEO and easier maintenance." },
    { title: "id, class and data attributes",
      text: "These basics decide how elements sit and how you select them.",
      points: ["Block elements start on a new line and take the available width: div, p, h1, ul.", "Inline elements flow inside text: span, a, strong, em.", "div is a generic block box; span is a generic inline box.", "id must be unique; class can be reused on many elements.", "data-* attributes store custom values that JavaScript reads with element.dataset."],
      code: `<button class="btn" id="save" data-user-id="42">Save</button>\n<!-- in JavaScript: button.dataset.userId  →  "42" -->`,
      tip: "data-user-id becomes dataset.userId: dashes turn into camelCase." },
    { title: "Images and media",
      text: "Images need a description and a size.",
      points: ["alt describes the image for screen readers and shows if it fails to load.", "Use alt=\"\" for decoration so screen readers skip it.", "width and height reserve space and stop the page from jumping.", "loading=\"lazy\" delays off-screen images.", "srcset or picture serve different sizes or formats.", "video and audio have a controls attribute. SVG stays sharp at any size; canvas is drawn with JavaScript.", "iframe embeds another page, such as a map. Give it a title; sandbox limits what it can do."],
      code: `<img src="chart.png" alt="Sales by month, highest in October"\n     width="600" height="400" loading="lazy">`,
      tip: "Write alt as what the image tells the user, not 'image of chart'." },
    { title: "Forms",
      text: "Forms collect data. This is asked very often.",
      points: ["action is where data goes; method is GET or POST.", "name is the key sent to the server. No name, no value sent.", "label for=\"id\" connects text to an input and makes it clickable.", "GET puts data in the URL (good for search). POST sends it in the body (logins, changes).", "A button inside a form submits it unless type=\"button\".", "fieldset and legend group related inputs, such as radio buttons."],
      code: `<form action="/login" method="post">\n  <label for="email">Email</label>\n  <input id="email" name="email" type="email" required>\n  <label for="pw">Password</label>\n  <input id="pw" name="password" type="password" minlength="8" required>\n  <button type="submit">Log in</button>\n</form>`,
      tip: "POST is not encryption. HTTPS is what protects the data on the way." },
    { title: "Input types and validation",
      text: "The right input type gives the right keyboard and free checks.",
      points: ["Types: text, email, password, number, date, tel, url, search, checkbox, radio, file.", "Radio buttons with the same name allow only one choice.", "required, min, max, minlength, pattern validate in the browser.", "placeholder is a hint, not a label.", "disabled inputs are not submitted; readonly ones are.", "File uploads need method=\"post\" and enctype=\"multipart/form-data\"."],
      code: `<input type="radio" name="plan" value="free"> Free\n<input type="radio" name="plan" value="pro"> Pro`,
      tip: "Browser validation is for user comfort. The server must validate again." },
    { title: "Tables and iframes",
      text: "Tables are for data, not for page layout.",
      points: ["table, thead, tbody, tr (row), th (header cell), td (data cell).", "caption names the table; scope=\"col\" or \"row\" helps screen readers.", "colspan and rowspan merge cells.", "iframe embeds another page, such as a map or video. Give it a title; sandbox limits what it can do."],
      code: `<table>\n  <caption>Sales</caption>\n  <thead><tr><th scope="col">Month</th><th scope="col">Total</th></tr></thead>\n  <tbody><tr><td>Jan</td><td>120</td></tr></tbody>\n</table>`,
      tip: "If asked about table layouts, say Flexbox and Grid replaced them." },
    { title: "Script loading and browser storage",
      text: "Where and how scripts load changes how fast a page appears.",
      points: ["A plain script stops HTML parsing while it downloads and runs.", "defer downloads alongside parsing and runs after it, in order.", "async runs as soon as it arrives, in any order.", "localStorage stays until cleared; sessionStorage ends with the tab.", "Cookies are small and can be sent to the server with requests."],
      code: `<script src="app.js" defer></script>\n<script src="analytics.js" async></script>`,
      tip: "Do not keep passwords or sensitive tokens in localStorage, because any script on the page can read it." },
    { title: "Accessibility and SEO",
      text: "A good page works for everyone and can be found.",
      points: ["Use real elements (button, a, label) so the keyboard works for free.", "Every input needs a label; every meaningful image needs alt.", "ARIA adds meaning only when HTML cannot. No ARIA is better than wrong ARIA.", "tabindex=\"0\" adds an element to the tab order; avoid positive values.", "SEO basics: a clear title, meta description, one main heading, semantic tags."],
      code: `<button aria-label="Close">×</button>\n<meta name="description" content="Sneha's data and web projects">`,
      tip: "Say how you would test it: use only the keyboard, then try a screen reader." }
  ],
  quiz: [
    ["What does <!doctype html> do?", ["Turns on standards mode", "Links the stylesheet", "Sets the page title", "Loads JavaScript"], "Without it the browser may use quirks mode."],
    ["What is the DOM?", ["The browser's tree of objects for the page", "A CSS layout method", "A database for HTML", "A type of server"], "JavaScript reads and changes the page through it."],
    ["Which element is void (no closing tag)?", ["img", "p", "div", "span"], "img, input, br, meta and link are void."],
    ["Why add lang=\"en\" to the html tag?", ["Screen readers and tools know the language", "It translates the page", "It loads English fonts only", "It is needed for CSS to work"], "It helps pronunciation and translation tools."],
    ["Where does the page title tag go?", ["Inside head", "Inside body", "Inside header", "Before doctype"], "head holds information about the page. header is a visible section."],
    ["Which is best for navigation links?", ["nav", "div", "aside", "section"], "nav has that meaning built in."],
    ["Which element fits a standalone blog post?", ["article", "aside", "span", "nav"], "An article makes sense on its own."],
    ["How many visible main elements should a page have?", ["One", "Two", "One per section", "Any number"], "main is the unique content of the page."],
    ["Which of these is inline by default?", ["span", "div", "p", "ul"], "Inline elements flow with text."],
    ["How is data-user-id read in JavaScript?", ["el.dataset.userId", "el.data.user-id", "el.dataset.user-id", "el.userId"], "Dashes become camelCase."],
    ["What alt should a purely decorative image have?", ["An empty alt: alt=\"\"", "No alt attribute", "alt=\"decoration\"", "alt set to the file name"], "Empty alt tells screen readers to skip it."],
    ["Why set width and height on an image?", ["To reserve space and stop layout jumps", "To compress the file", "To make alt work", "To cache it"], "The browser knows the shape before the image loads."],
    ["An input has no name attribute. What happens on submit?", ["Its value is not sent", "The form cannot submit", "It is sent as 'input'", "The id is used instead"], "name is the key in the submitted data."],
    ["Which method suits a search form whose URL can be shared?", ["GET", "POST", "PUT", "DELETE"], "GET puts the query in the URL."],
    ["What is the default type of a button inside a form?", ["submit", "button", "reset", "none"], "Use type=\"button\" if it should not submit."],
    ["How do you let only one radio option be chosen?", ["Give them the same name", "Give them the same id", "Give them the same class", "Put them in one div"], "The shared name makes them a group."],
    ["Which input is NOT submitted with the form?", ["A disabled one", "A readonly one", "A required one", "A hidden one"], "readonly and hidden values are sent."],
    ["What does a file upload form need?", ["method post and enctype multipart/form-data", "method get only", "type text", "The async attribute"], "That encoding can carry file contents."],
    ["Which tag is a header cell in a table?", ["th", "td", "tr", "thead"], "thead groups header rows; th is the cell."],
    ["What does defer do on a script?", ["Runs it after HTML is parsed, keeping order", "Runs it before parsing", "Runs it in any order as soon as it loads", "Stops it from running"], "The third option describes async."],
    ["Which storage is cleared when the tab closes?", ["sessionStorage", "localStorage", "A database", "The DOM attribute store"], "localStorage stays until cleared."],
    ["Why add rel=\"noopener\" to a new-tab link?", ["So the new page cannot control the original tab", "To open it faster", "To improve colours", "To block cookies"], "Modern browsers do this by default for _blank, and writing it is still clear."],
    ["What is the best first choice for a clickable action?", ["A button element", "A div with onclick", "A span with a role", "A link with href=\"#\""], "button works with keyboard and screen readers."],
    ["When should you use ARIA?", ["Only when HTML has no element for the meaning", "On every element", "Instead of labels", "Only for images"], "Native elements come first."],
    ["Is browser form validation enough for security?", ["No, the server must validate too", "Yes, if required is set", "Yes, with pattern", "Only for emails"], "Anyone can bypass the browser."]
  ],
  written: [
    { q: "Explain the difference between HTML, CSS and JavaScript.", points: ["Structure and meaning", "Style and layout", "Behaviour", "One example of each"] },
    { q: "What is semantic HTML and why does it matter?", points: ["Tags describe meaning", "Accessibility", "SEO", "Maintainability"] },
    { q: "What is the DOM?", points: ["Tree of objects made from HTML", "JavaScript can read and change it", "It can differ from the source file"] },
    { q: "GET vs POST in a form?", points: ["Where the data goes", "Sharing and bookmarking", "When to use each", "HTTPS is still needed"] },
    { q: "Block vs inline elements?", points: ["New line and width", "Examples of both", "CSS display can change it"] },
    { q: "id vs class?", points: ["Unique vs reusable", "CSS selectors # and .", "id wins in specificity"] },
    { q: "What is the difference between defer and async?", points: ["Both download alongside parsing", "When each runs", "Order", "Which to use for your app code"] },
    { q: "localStorage vs sessionStorage vs cookies?", points: ["Lifetime", "Size", "Sent to server or not", "Security caution"] },
    { q: "How would you make a sign-up form accessible?", points: ["Labels", "Right input types", "Keyboard use", "Errors explained in text"] },
    { q: "A page loads slowly. What would you check in the HTML?", points: ["Large images and lazy loading", "Blocking scripts, use defer", "Too many elements or files", "Measure with browser tools"] },
    { q: 'How do you use images and media well on a page?', points: ["Meaningful alt", "Width and height", "Lazy loading", "Right format"] },
    { q: 'Which input types and validation would you use in a sign-up form?', points: ["email, password, tel", "required, minlength, pattern", "Server validation too"] }
  ]
}
];

const PASS = 0.8; // share of MCQs to get right for a stamp

const HR = [
  { q: "Tell me about yourself.", points: ["Who you are now", "Your internships, including UI/UX for a US company", "The role you want and why", "Keep it to 60 seconds"] },
  { q: "Why should we hire you?", points: ["A project you built and can show", "Your design plus development mix", "You learn and ship quickly, with one example"] },
  { q: "What is your weakness?", points: ["A real one", "What you are doing about it", "A small sign of progress"] },
  { q: "What do you do when you don't know an answer?", points: ["Say so honestly", "Explain how you would think about it or find out"] }
];

// Asked about almost any project.
const PROJECT_QUESTIONS = [
  { q: "What does this project do, and who is it for?", points: ["The problem", "The user", "The main feature, in one sentence"] },
  { q: "Why did you choose this tech stack?", points: ["One reason for each tool", "One alternative you considered"] },
  { q: "How does data flow from the screen to the database?", points: ["User action", "Request and route", "Checks", "Database", "Response and screen update"] },
  { q: "What was the hardest bug, and how did you fix it?", points: ["What you saw", "How you found the cause", "The fix", "What you learned"] },
  { q: "How did you keep it secure?", points: ["Login and permissions", "Checking input on the server", "Secrets kept out of the code"] },
  { q: "What would you improve next?", points: ["One honest limitation", "How you would solve it"] }
];
