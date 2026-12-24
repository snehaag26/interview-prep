// HTML Level 4
LEVELS.push({ subject: "html", level: 4, name: "Media and behaviour", topics: [
{
  id: "html.media", title: "Images, audio, video and iframe",
  simple: ["HTML can embed pictures, sound, video and even another web page.", "Good media markup is described, sized and loaded only when needed."],
  subtopics: [
    ["Images", ["src and alt.", "width and height prevent layout jumps.", "loading=\"lazy\" for off-screen images.", "Formats: JPEG photos, PNG transparency, SVG icons, WebP or AVIF for smaller files."], `<img src="rose.webp" alt="Pink rose" width="300" height="200" loading="lazy">`],
    ["Responsive images", ["srcset and sizes let the browser pick a file.", "picture with source chooses by format or screen."], `<img src="s.jpg" srcset="s.jpg 400w, l.jpg 1200w" sizes="100vw" alt="">\n<picture>\n  <source srcset="a.avif" type="image/avif">\n  <img src="a.jpg" alt="">\n</picture>`],
    ["Audio and video", ["controls shows play buttons.", "autoplay usually needs muted.", "poster is the image before playing.", "track adds captions."], `<video controls poster="p.jpg" width="320">\n  <source src="v.mp4" type="video/mp4">\n  <track kind="captions" src="c.vtt" srclang="en">\n</video>`],
    ["iframe", ["Embeds another document.", "Give it a title.", "sandbox restricts it; allow grants features.", "Sites can refuse to be framed."], `<iframe src="https://example.com" title="Example" sandbox loading="lazy"></iframe>`]
  ],
  why: "Media explains faster than text, but heavy or undescribed media makes pages slow and unusable.",
  analogy: "Photos in a magazine with captions; an iframe is a window into another room.",
  syntax: `<img src="" alt="">\n<video controls></video>\n<audio controls></audio>\n<iframe src="" title=""></iframe>`,
  examples: [["Chart with caption", `<figure>\n  <img src="chart.png" alt="Ratings rise with price up to ₹500" width="500" height="300">\n  <figcaption>Ratings by price</figcaption>\n</figure>`, "The alt states the finding."], ["Audio with fallback", `<audio controls>\n  <source src="a.mp3" type="audio/mpeg">\n  Your browser cannot play audio.\n</audio>`, "The fallback text appears only without audio support."]],
  mistakes: ["Missing alt.", "Huge images shrunk with CSS.", "Autoplaying sound.", "iframe without title.", "Embedding untrusted pages without sandbox."],
  oldQuiz: [10, 11],
  quiz: [
    ["Which format stays sharp at any size?", ["SVG", "JPEG", "PNG", "GIF"], "SVG is vector based.", ["Raster: blurs when enlarged.", "Raster.", "Raster."]],
    ["What usually must be present for video autoplay?", ["muted", "loop", "poster", "width"], "Browsers block autoplay with sound.", ["loop only repeats.", "poster is a picture.", "width is size."]],
    ["What does srcset help with?", ["Serving a suitably sized image", "Adding captions", "Lazy scripts", "Image filters"], "The browser picks by screen and density.", ["Captions use figcaption.", "Scripts use defer or async.", "Filters are CSS."]],
    ["What does an empty sandbox attribute on iframe do?", ["Applies all restrictions", "Removes restrictions", "Hides the frame", "Nothing"], "You then allow features one by one.", ["It is the opposite.", "The frame is still visible.", "It has a strong effect."]],
    ["Which element adds captions to video?", ["track", "caption", "figcaption", "label"], "kind=captions.", ["caption is for tables.", "figcaption captions a figure.", "label is for controls."]]
  ],
  outputs: [["The file does not exist. What is shown?", `<img src="nope.png" alt="Pink rose">`, "A broken image icon with the alt text 'Pink rose'."], ["Are there play buttons?", `<video width="200"></video>`, "No. Without controls there are no buttons."]],
  exercise: { task: "Add a described, sized, lazy image and a video with controls.", start: `<!-- your code -->`, checks: [["img[alt][width][height]", "Described and sized image"], ["img[loading=lazy]", "Lazy loading"], ["video[controls]", "Video controls"]], solution: `<img src="a.jpg" alt="Team at a desk" width="300" height="200" loading="lazy">\n<video controls src="v.mp4" width="300"></video>` },
  scenario: ["A product page takes long to load on mobile data. It has 30 large images. What do you do?", "Compress and resize, use WebP or AVIF with srcset, lazy load those below the screen, set dimensions, and measure with Lighthouse."],
  qa: { Beginner: [["★ What is alt text?", "A text alternative for an image."], ["What does the controls attribute do?", "Shows built-in play, pause and volume."]], Intermediate: [["★ How do you optimise images?", "Right format and size, compression, lazy loading, responsive sources."], ["What is an iframe? Any risk?", "An embedded page. Risks include clickjacking and untrusted scripts; use sandbox."]], Advanced: [["srcset vs picture?", "srcset offers sizes of the same image. picture switches format or art direction."], ["SVG vs canvas?", "SVG is elements in the DOM, good for icons and charts with interaction. canvas is pixels drawn by script, good for games and many objects."]] },
  oldWritten: [10],
  summary: ["alt, width, height.", "Lazy load below the fold.", "controls for media.", "Title and sandbox iframes.", "Smaller files load faster."]
},
{
  id: "html.html5", title: "HTML5 features and browser storage",
  simple: ["HTML5 is the modern standard. It added semantic elements, media, new input types and many browser APIs.", "The APIs are used from JavaScript: storage, location, drawing and more."],
  subtopics: [
    ["New elements", ["header, nav, main, article, section, footer.", "video, audio, canvas.", "details with summary, dialog, progress, meter."], `<details><summary>FAQ</summary>Answer</details>\n<progress value="70" max="100"></progress>`],
    ["Storage", ["localStorage: stays until cleared, about 5 MB per origin.", "sessionStorage: one tab, ends when it closes.", "Cookies: about 4 KB, sent with requests.", "Only strings; use JSON for objects."], `localStorage.setItem("user", JSON.stringify({ n: "S" }));\nJSON.parse(localStorage.getItem("user"));`],
    ["APIs", ["Geolocation (asks permission).", "Canvas for drawing.", "Drag and drop.", "History API changes the URL without reload.", "Web Workers run scripts off the main thread.", "Service workers enable offline support."], `navigator.geolocation.getCurrentPosition(p => console.log(p.coords));`]
  ],
  why: "Pages became applications. They needed media without plugins, storage and device features.",
  analogy: "A basic phone becoming a smartphone: same calls, many new abilities.",
  syntax: `<!doctype html>\n<details><summary></summary></details>\n<dialog></dialog>`,
  examples: [["Expandable answer without JavaScript", `<details>\n  <summary>What is SQL?</summary>\n  <p>A language to query databases.</p>\n</details>`, "Click the summary to open it."], ["Remember a theme", `<script>\n  localStorage.setItem("theme", "pink");\n  document.body.dataset.theme = localStorage.getItem("theme");\n<\/script>`, "The value survives a reload."]],
  mistakes: ["Saving objects without JSON.stringify (you get [object Object]).", "Keeping passwords or tokens in localStorage.", "Assuming storage is always available.", "Heavy work on the main thread.", "Asking for location as soon as the page opens."],
  oldQuiz: [20],
  quiz: [
    ["What can localStorage store?", ["Strings", "Any object directly", "Only numbers", "Files directly"], "Convert objects with JSON.", ["They become [object Object].", "Numbers are stored as strings.", "Use IndexedDB for files."]],
    ["Which is sent to the server automatically?", ["Cookies", "localStorage", "sessionStorage", "Variables"], "Matching cookies go with requests.", ["Stays in the browser.", "Stays in the browser.", "Stay in memory."]],
    ["Which gives a toggle without JavaScript?", ["details and summary", "canvas", "progress", "iframe"], "Built into HTML.", ["canvas is for drawing.", "progress shows completion.", "iframe embeds pages."]],
    ["What do Web Workers do?", ["Run scripts off the main thread", "Style pages", "Store cookies", "Draw shapes"], "The page stays responsive.", ["That is CSS.", "Workers are not storage.", "That is canvas."]],
    ["What enables offline pages for web apps?", ["Service workers", "meta keywords", "iframes", "datalist"], "They can cache and serve requests.", ["Ignored metadata.", "Embeds pages.", "Offers suggestions."]]
  ],
  outputs: [["What is shown before clicking?", `<details><summary>More</summary>Hidden text</details>`, "Only 'More' with a triangle."], ["How full is the bar?", `<progress value="0.25"></progress>`, "A quarter full, because max is 1 by default."]],
  exercise: { task: "Create an FAQ with two details elements and a progress bar at 60 of 100.", start: `<!-- your code -->`, checks: [["details summary", "details with summary"], ["details:nth-of-type(2)", "Two questions"], ["progress[value='60'][max='100']", "Progress 60/100"]], solution: `<details><summary>Q1</summary><p>A1</p></details>\n<details><summary>Q2</summary><p>A2</p></details>\n<progress value="60" max="100"></progress>` },
  scenario: ["A cart disappears after closing the browser. Which storage was likely used and what would you use?", "Likely sessionStorage or memory. Use localStorage for guests, and save to the server for logged-in users."],
  qa: { Beginner: [["★ What is new in HTML5?", "Semantic elements, audio and video, canvas, new input types and browser APIs."]], Intermediate: [["★ localStorage vs sessionStorage vs cookies?", "Lifetime: until cleared, until the tab closes, or until expiry. Cookies are small and sent to the server."], ["canvas vs SVG?", "canvas draws pixels by script; SVG keeps scalable elements."]], Advanced: [["What is a service worker?", "A background script between page and network that can cache responses for offline use and push notifications."]] },
  oldWritten: [7],
  summary: ["HTML5 added meaning, media and APIs.", "Storage holds strings.", "Cookies travel to the server.", "details and dialog need little or no script.", "Workers keep the page smooth."]
},
{
  id: "html.scripts", title: "Script loading: async vs defer",
  simple: ["When the parser meets a normal script tag, it stops, downloads the script, runs it and then continues. The user waits.", "defer and async let the download happen while parsing continues. They differ in when the script runs."],
  subtopics: [
    ["Normal script", ["Blocks parsing.", "Cannot see elements that come after it."], `<script src="a.js"><\/script>`],
    ["defer", ["Runs after parsing, before DOMContentLoaded.", "Keeps the order of scripts.", "Only for external scripts.", "Best default for app code."], `<script src="a.js" defer><\/script>\n<script src="b.js" defer><\/script>`],
    ["async", ["Runs as soon as downloaded.", "Order not guaranteed.", "May interrupt parsing.", "Good for independent scripts such as analytics."], `<script src="analytics.js" async><\/script>`],
    ["Modules and events", ["type=module is deferred by default.", "DOMContentLoaded: HTML parsed.", "load: images and other resources finished too."], `<script type="module" src="main.js"><\/script>`]
  ],
  why: "Scripts can delay the first view. Choosing the loading method makes pages feel faster and avoids missing-element errors.",
  analogy: "Normal: stop cooking to shop. defer: someone shops while you cook and you use it at the end. async: use it the moment it arrives.",
  syntax: `<script src="x.js" defer><\/script>\n<script src="y.js" async><\/script>`,
  examples: [["Safe DOM access", `<head>\n  <script src="app.js" defer><\/script>\n</head>\n<body>\n  <button id="go">Go</button>\n</body>`, "app.js can find #go although the tag is in head."], ["Wait for the DOM in an inline script", `<script>\n  document.addEventListener("DOMContentLoaded", () => {\n    document.getElementById("t").textContent = "Ready";\n  });\n<\/script>\n<p id="t">...</p>`, "defer does not work on inline scripts."]],
  mistakes: ["Using async for scripts that depend on each other.", "Putting defer on an inline script.", "Querying elements before they exist.", "Confusing DOMContentLoaded with load.", "Many blocking scripts in head."],
  oldQuiz: [19],
  quiz: [
    ["Which keeps script order?", ["defer", "async", "Both", "Neither"], "Deferred scripts run in document order.", ["async runs on arrival.", "Only defer does.", "defer does."]],
    ["Best choice for an independent analytics script?", ["async", "A blocking script", "Inline in title", "iframe"], "It does not depend on the page.", ["It would delay the page.", "Title cannot hold scripts.", "Not needed."]],
    ["How are module scripts loaded by default?", ["Deferred", "Async", "Blocking", "Never"], "type=module behaves like defer.", ["Only with the async attribute.", "They do not block.", "They do run."]],
    ["Which event waits for images too?", ["load", "DOMContentLoaded", "input", "submit"], "load fires after resources.", ["It fires after parsing.", "It is for typing.", "It is for forms."]],
    ["Does defer work on inline scripts?", ["No", "Yes", "Only in head", "Only with async"], "It needs src (classic scripts).", ["The attribute is ignored.", "Position does not matter.", "No."]]
  ],
  outputs: [["What does this inline script see? (scripts are off in this preview, think it through)", `<script>console.log(document.querySelector("p"))<\/script>\n<p>Hi</p>`, "null. The paragraph has not been parsed yet."], ["Order: a.js is large, b.js is small, both defer. Which runs first?", `<script src="a.js" defer><\/script>\n<script src="b.js" defer><\/script>`, "a.js, because defer keeps the order."]],
  exercise: { task: "In head, load app.js safely for DOM work and analytics.js independently.", start: `<head>\n\n</head>`, checks: [["script[src='app.js'][defer]", "app.js deferred"], ["script[src='analytics.js'][async]", "analytics async"]], solution: `<head>\n  <script src="app.js" defer><\/script>\n  <script src="analytics.js" async><\/script>\n</head>` },
  scenario: ["JavaScript says 'cannot read properties of null' for a button that exists. Why?", "The script ran before the button was parsed. Add defer, move the script to the end of body, or wait for DOMContentLoaded."],
  qa: { Beginner: [["★ What is the difference between async and defer?", "Both download in parallel. async runs immediately on arrival; defer runs after parsing, in order."]], Intermediate: [["★ Where should you place scripts?", "In head with defer, or at the end of body."], ["DOMContentLoaded vs load?", "The first fires when the DOM is ready; the second after all resources."]], Advanced: [["What is render-blocking?", "Resources that delay first paint, such as CSS and blocking scripts. Defer scripts and keep critical CSS small."]] },
  oldWritten: [6, 9],
  summary: ["Normal scripts block.", "defer: after parsing, in order.", "async: as soon as ready.", "Modules defer by default.", "load is later than DOMContentLoaded."]
},
{
  id: "html.dom", title: "DOM fundamentals",
  simple: ["The DOM (Document Object Model) is the browser's live tree of your page. Each element, and each piece of text, is a node.", "JavaScript reads and changes the tree, and the screen updates."],
  subtopics: [
    ["Tree words", ["document is the root object.", "parent, child, sibling describe relations.", "Element nodes and text nodes."], `html\n└─ body\n   ├─ h1 ─ "Title"\n   └─ p  ─ "Text"`],
    ["Finding", ["getElementById.", "querySelector (first match) and querySelectorAll (all).", "closest goes up to an ancestor."], `document.querySelector(".card h2");`],
    ["Changing", ["textContent for text.", "classList add, remove, toggle.", "setAttribute.", "createElement and append; remove()."], `const li = document.createElement("li");\nli.textContent = "SQL";\nlist.append(li);`],
    ["Events and rendering", ["addEventListener.", "Events bubble upwards.", "DOM + CSSOM → render tree → layout → paint.", "Many changes that force layout are slow."], `btn.addEventListener("click", () => box.classList.toggle("open"));`]
  ],
  why: "HTML is only text. To react to users, code needs objects it can change.",
  analogy: "A family tree you can edit: add a child, rename someone, remove a branch.",
  syntax: `document.querySelector(selector)\nelement.textContent = "..."\nelement.addEventListener("click", handler)`,
  examples: [["Change text", `<h1 id="t">Old</h1>\n<script>document.getElementById("t").textContent = "New";<\/script>`, "The heading shows New."], ["Add items", `<ul id="l"></ul>\n<script>\n  for (const s of ["HTML", "CSS"]) {\n    const li = document.createElement("li");\n    li.textContent = s;\n    document.getElementById("l").append(li);\n  }\n<\/script>`, "Two list items are created."]],
  mistakes: ["Using innerHTML with user input (script injection).", "Thinking the DOM is the same as the source file.", "Treating querySelectorAll like an array for map without converting.", "Querying before the element exists.", "Changing layout repeatedly inside loops."],
  oldQuiz: [1],
  quiz: [
    ["What does querySelectorAll return?", ["A NodeList", "A single element", "A string", "An HTML file"], "All matches.", ["That is querySelector.", "It returns nodes.", "It returns nodes."]],
    ["Which safely inserts user text?", ["textContent", "innerHTML", "outerHTML", "document.write"], "Text is not parsed as HTML.", ["Parses markup.", "Parses markup.", "Writes markup."]],
    ["querySelector finds nothing. It returns?", ["null", "undefined", "An empty list", "An error"], "Check before using it.", ["It returns null.", "That is querySelectorAll.", "No error until you use null."]],
    ["What is event bubbling?", ["An event travelling up through ancestors", "An event repeating", "Downloading scripts", "A CSS animation"], "Parents can handle child events.", ["It does not repeat.", "Unrelated.", "Unrelated."]],
    ["Which creates a new element?", ["document.createElement", "document.newNode", "element.make", "document.add"], "Then append it.", ["No such method.", "No such method.", "No such method."]]
  ],
  outputs: [["The source has no tbody. Does the DOM?", `<table border="1"><tr><td>A</td></tr></table>`, "Yes. The parser adds tbody, though the screen looks the same."], ["How is this invalid nesting shown?", `<p>One<div>Two</div></p>`, "'One' and 'Two' on separate lines. The parser closes the p before the div."]],
  exercise: { task: "Write the HTML for a to-do app that JavaScript can use: an input with id task, a button with id add and an empty list with id list.", start: `<!-- your code -->`, checks: [["input#task", "Input"], ["button#add", "Button"], ["ul#list:empty", "Empty list"]], solution: `<input id="task">\n<button id="add" type="button">Add</button>\n<ul id="list"></ul>` },
  scenario: ["Comments typed by users are shown with innerHTML. What is the risk and fix?", "Someone can inject markup that runs script (XSS). Use textContent, or sanitise if formatting is needed."],
  qa: { Beginner: [["★ What is the DOM?", "An object tree representing the page, which scripts can read and change."]], Intermediate: [["★ innerHTML vs textContent?", "innerHTML parses markup; textContent treats it as plain text and is safer."], ["What is event delegation?", "One listener on a parent handles events from its children."]], Advanced: [["What are reflow and repaint?", "Reflow recalculates sizes and positions; repaint redraws pixels. Reflow costs more."], ["DOM vs virtual DOM?", "The DOM is the browser's real tree. A virtual DOM is a JavaScript description that libraries compare to update less."]] },
  oldWritten: [2],
  summary: ["DOM is a live tree.", "querySelector finds, textContent changes.", "Events bubble.", "Avoid unsafe innerHTML.", "Layout changes have a cost."]
}]});

Object.assign(WRONG_NOTES, {
  "html-1": ["Layout is done by CSS.", "It is not a database.", "It lives in the browser, not a server."],
  "html-10": ["Screen readers may read the file name.", "It would be announced.", "File names are noise."],
  "html-11": ["Attributes do not compress.", "alt works without them.", "Caching is set by the server."],
  "html-19": ["That blocks parsing, like a plain script.", "That describes async.", "It does run."],
  "html-20": ["It persists.", "A server database is unaffected.", "Not a storage type."]
});
