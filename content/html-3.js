// HTML Level 3
LEVELS.push({ subject: "html", level: 3, name: "Forms", topics: [
{
  id: "html.forms", title: "Forms and input types",
  simple: ["A form collects what the user types or chooses and sends it somewhere. Login, signup, search and checkout are all forms.", "Each control has a name. On submit the browser sends name=value pairs to the address in action, using the method you choose."],
  subtopics: [
    ["The form element", ["action: where to send. Without it the current URL is used.", "method: get (default) or post.", "enctype=\"multipart/form-data\" for files.", "novalidate turns off browser validation."], `<form action="/signup" method="post">...</form>`],
    ["Input types", ["text, email, password, number, tel, url, search.", "date, time, color, range, file.", "checkbox (many), radio (one of a group), hidden.", "The type decides the keyboard and checks."], `<input type="email" name="email">\n<input type="range" name="level" min="1" max="10">`],
    ["Other controls", ["textarea: several lines.", "select with option and optgroup.", "datalist: suggestions while typing.", "button types: submit (default), button, reset."], `<select name="role">\n  <option value="fs">Full-stack</option>\n  <option value="da">Data analyst</option>\n</select>\n<input list="cities" name="city">\n<datalist id="cities"><option value="Pune"></datalist>`],
    ["Labels and grouping", ["label for matches the input id.", "fieldset and legend group related controls."], `<fieldset>\n  <legend>Plan</legend>\n  <label><input type="radio" name="plan" value="a" checked> A</label>\n  <label><input type="radio" name="plan" value="b"> B</label>\n</fieldset>`],
    ["What gets submitted", ["Only controls with a name.", "Disabled controls are skipped.", "Unchecked checkboxes and radios send nothing.", "A checked box without value sends 'on'."], `?email=a%40b.com&news=on`]
  ],
  why: "Without forms a page can only show information. Forms let users send it.",
  analogy: "A paper application: each box has a printed question (label), a field code (name) and an office address (action).",
  syntax: `<form action="/path" method="post">\n  <label for="x">X</label>\n  <input id="x" name="x">\n  <button>Send</button>\n</form>`,
  examples: [["Search (GET)", `<form action="/search" method="get">\n  <label for="q">Search</label>\n  <input id="q" name="q" type="search">\n  <button>Go</button>\n</form>`, "The URL becomes /search?q=..., which can be shared."], ["File upload (POST)", `<form action="/upload" method="post" enctype="multipart/form-data">\n  <label for="cv">Resume</label>\n  <input id="cv" name="cv" type="file" accept=".pdf">\n  <button>Upload</button>\n</form>`, "accept is only a hint; the server must check the file."]],
  mistakes: ["No name on inputs.", "Radios with different names.", "Sending passwords with GET.", "A helper button that accidentally submits.", "Using number for phone numbers or PINs."],
  oldQuiz: [12, 13, 14, 15, 16, 17],
  quiz: [
    ["What is the default form method?", ["GET", "POST", "PUT", "PATCH"], "Without method the form uses GET.", ["You must write method=post.", "HTML forms do not support PUT.", "HTML forms do not support PATCH."]],
    ["An unchecked checkbox is submitted as?", ["Nothing at all", "false", "off", "An empty string"], "It is left out.", ["No false is sent.", "No off is sent.", "The key is absent."]],
    ["Best input for a mobile number?", ["type=\"tel\"", "type=\"number\"", "type=\"date\"", "type=\"range\""], "Shows a phone keypad and keeps leading zeros and +.", ["number is for quantities.", "date is for dates.", "range is a slider."]],
    ["What does datalist give?", ["Suggestions while still allowing free text", "A forced choice", "A data table", "Hidden fields"], "The user may type anything.", ["select forces a choice.", "Tables use table.", "Hidden uses type=hidden."]],
    ["How do you add a heading to a group of controls?", ["fieldset with legend", "div with title", "form with caption", "label with for"], "legend names the group.", ["title is only a tooltip.", "caption belongs to tables.", "A label names one control."]]
  ],
  outputs: [["Which option is selected at first?", `<select><option>A</option><option selected>B</option></select>`, "B, because it has the selected attribute."], ["How many radios can you select?", `<input type="radio" name="x"> <input type="radio" name="y">`, "Both, because different names make two separate groups."]],
  exercise: { task: "Build an internship application form: name, email, role (select), a message (textarea) and a submit button, all labelled.", start: `<!-- your code -->`, checks: [["form[method=post]", "Uses post"], ["input[name][type=email]", "Email field"], ["select[name] option", "Role select"], ["textarea[name]", "Message"], ["label[for]", "Labels"], ["button", "Button"]], solution: `<form action="/apply" method="post">\n  <label for="n">Name</label> <input id="n" name="name">\n  <label for="e">Email</label> <input id="e" name="email" type="email">\n  <label for="r">Role</label>\n  <select id="r" name="role"><option>Full-stack</option></select>\n  <label for="m">Message</label> <textarea id="m" name="message"></textarea>\n  <button>Apply</button>\n</form>` },
  scenario: ["A form submits but the server receives no email value. What do you check?", "The input has a name matching what the server reads, is not disabled, is inside the form, and the request method and body parsing on the server match."],
  qa: { Beginner: [["★ What do action and method do?", "action is the destination URL; method is how data is sent."], ["★ Checkbox vs radio?", "Checkboxes allow many choices; radios with one name allow one."]], Intermediate: [["★ GET vs POST?", "GET puts data in the URL and should only read. POST puts it in the body and is used to create or change."], ["disabled vs readonly?", "readonly cannot be edited but is submitted; disabled is not submitted and not focusable."]], Advanced: [["How do you submit a form without reloading?", "Listen for submit, call preventDefault, build FormData and send it with fetch."], ["What is enctype?", "How the body is encoded: urlencoded by default, multipart/form-data for files."]] },
  oldWritten: [3],
  summary: ["name decides what is sent.", "label every control.", "GET to read, POST to change.", "Same name groups radios.", "Files need multipart."]
},
{
  id: "html.validation", title: "Form validation",
  simple: ["Validation checks that input is acceptable before it is used. HTML can check many things without JavaScript.", "Browser validation helps the user. The server must still check everything, because requests can be made without your page."],
  subtopics: [
    ["Built-in attributes", ["required", "minlength and maxlength for text length.", "min, max and step for numbers and dates.", "pattern: a regular expression for the whole value.", "type=email and type=url check the format."], `<input required minlength="3">\n<input pattern="[0-9]{6}" title="6 digit PIN">`],
    ["CSS states", [":valid and :invalid style by result.", ":user-invalid applies after the user has interacted.", ":required selects required fields."], `input:user-invalid { border-color: crimson; }`],
    ["JavaScript API", ["checkValidity() returns true or false.", "reportValidity() also shows messages.", "setCustomValidity(text) sets your own error; empty text clears it.", "input.validity tells which rule failed."], `pw2.setCustomValidity(pw2.value === pw.value ? "" : "Passwords differ");`],
    ["Client vs server", ["Client: fast feedback.", "Server: real protection.", "Always do both."], `if (!email.includes("@")) return res.status(400).send("Invalid email");`]
  ],
  why: "Bad data breaks features and can attack systems. Early messages also save users time.",
  analogy: "A receptionist checks your form for blanks; the office still verifies it before approval.",
  syntax: `<input type="text" required minlength="2" maxlength="20" pattern="[A-Za-z ]+">`,
  examples: [["Signup rules", `<form>\n  <input type="email" name="e" required placeholder="email">\n  <input type="password" name="p" required minlength="8" placeholder="password">\n  <button>Sign up</button>\n</form>`, "Submit is blocked with a message until the rules pass."], ["Age limit", `<form>\n  <label>Age <input type="number" min="18" max="60" required></label>\n  <button>OK</button>\n</form>`, "17 or 61 are rejected."]],
  mistakes: ["Trusting only browser validation.", "Forgetting required: pattern and minlength do not reject an empty field.", "Never clearing setCustomValidity, so the form stays invalid.", "Vague messages such as 'Error'.", "Blocking valid names with a strict pattern."],
  oldQuiz: [24],
  quiz: [
    ["A field has pattern but no required and is left empty. Result?", ["It is valid", "It is invalid", "The page errors", "Pattern is applied to spaces"], "pattern is checked only when there is a value.", ["Emptiness is checked by required.", "No error occurs.", "Nothing is added to the value."]],
    ["How do you clear a custom error?", ["setCustomValidity(\"\")", "setCustomValidity(null) only", "Reload the page", "Remove the form"], "An empty string means valid.", ["Use an empty string.", "Not needed.", "Not needed."]],
    ["Which attribute limits text length?", ["maxlength", "max", "size", "step"], "maxlength caps characters.", ["max is for numbers and dates.", "size only changes visible width.", "step sets increments."]],
    ["Which turns browser validation off for a form?", ["novalidate", "disabled", "readonly", "invalid"], "Useful with custom validation.", ["It disables a control.", "It blocks editing.", "Not a form attribute."]],
    ["pattern=\"[0-9]{4}\". Which passes?", ["1234", "12a4", "12345", "123"], "Exactly four digits.", ["Contains a letter.", "Five digits.", "Three digits."]]
  ],
  outputs: [["You press OK with the box empty. What happens?", `<form><input required><button>OK</button></form>`, "The browser shows a 'fill out this field' message and does not submit. (Submission is disabled inside this preview.)"], ["How many characters can you type?", `<input maxlength="5" placeholder="type here">`, "Five. Further typing is ignored."]],
  exercise: { task: "Make a form with a required username (3 to 15 characters), a required email and a 6 digit PIN pattern.", start: `<!-- your code -->`, checks: [["input[required][minlength='3'][maxlength='15']", "Username rules"], ["input[type=email][required]", "Required email"], ["input[pattern]", "PIN pattern"], ["form button", "Button"]], solution: `<form>\n  <input name="u" required minlength="3" maxlength="15" placeholder="username">\n  <input name="e" type="email" required placeholder="email">\n  <input name="pin" inputmode="numeric" pattern="[0-9]{6}" required placeholder="PIN">\n  <button>Save</button>\n</form>` },
  scenario: ["Your form blocks invalid emails, yet the database has broken ones. How?", "Requests can skip the browser or JavaScript can submit directly. Validate and sanitise on the server and add database constraints."],
  qa: { Beginner: [["★ How can you validate without JavaScript?", "With required, type, minlength, maxlength, min, max and pattern."]], Intermediate: [["★ Why validate on both client and server?", "Client for quick feedback; server because the client can be bypassed."], ["checkValidity vs reportValidity?", "Both test validity; reportValidity also shows the message."]], Advanced: [["How do you make errors accessible?", "Text messages linked with aria-describedby, aria-invalid on the field, and focus moved to the first error."]] },
  oldWritten: [11],
  summary: ["HTML rules cover common checks.", "pattern does not imply required.", "Custom errors: setCustomValidity.", "Clear error messages.", "Server validation is compulsory."]
}]});

Object.assign(WRONG_NOTES, {
  "html-12": ["Other fields still submit.", "It is not given a default name.", "id is never used as the key."],
  "html-13": ["POST does not put data in the URL.", "HTML forms cannot send PUT.", "HTML forms cannot send DELETE."],
  "html-14": ["button must be set explicitly.", "reset must be set explicitly.", "There is a default."],
  "html-15": ["ids must be different.", "Classes do not group radios.", "A container does not group them."],
  "html-16": ["readonly values are sent.", "required fields are sent.", "hidden values are sent."],
  "html-17": ["GET cannot carry file contents.", "A file needs type=file.", "async is for scripts."],
  "html-24": ["required can be removed by anyone.", "pattern can be bypassed.", "No field type is safe without server checks."]
});
