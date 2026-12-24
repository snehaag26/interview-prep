// Networks, Git, debugging, testing and deployment
LEVELS.push({ subject: "networks", level: 1, name: "Networks", topics: [
{
  id: "networks.models", title: "OSI and TCP/IP layers",
  simple: ["Networking is split into layers, each with one job."],
  subtopics: [
    ["OSI seven", ["Physical, data link, network, transport, session, presentation, application."], `Please Do Not Throw Sausage Pizza Away`],
    ["TCP/IP four", ["Link, internet, transport, application."], `HTTP / TCP / IP / Ethernet`],
    ["Devices", ["Switch: data link (MAC).", "Router: network (IP)."], `LAN → router → internet`]
  ],
  why: "Helps locate where a problem is.",
  analogy: "A parcel: packed, labelled, routed, delivered.",
  syntax: `data → segment → packet → frame → bits`,
  examples: [["Web request", `HTTP inside TCP inside IP inside Wi-Fi frame`, "Encapsulation."], ["Fault finding", `cable → IP → port → app`, "Check bottom up."]],
  mistakes: ["Placing HTTP in transport.", "Switch and router swapped.", "Memorising names without jobs.", "Saying the internet uses pure OSI."],
  quiz: [
    ["IP works at which OSI layer?", ["Network", "Transport", "Application", "Physical"], "Addressing and routing.", ["TCP/UDP.", "HTTP.", "Signals."]],
    ["TCP is in the?", ["Transport layer", "Network layer", "Session layer", "Data link layer"], "End to end delivery.", ["IP.", "No.", "No."]],
    ["HTTP is an?", ["Application layer protocol", "Transport protocol", "Physical standard", "Routing protocol"], "Used by apps.", ["No.", "No.", "No."]],
    ["A router forwards using?", ["IP addresses", "MAC only", "Port numbers only", "File names"], "Between networks.", ["Switches.", "No.", "No."]],
    ["How many layers does OSI have?", ["Seven", "Four", "Five", "Ten"], "1 to 7.", ["TCP/IP.", "Some textbooks' hybrid.", "No."]]
  ],
  outputs: [["Which layer is a cable?", `ethernet cable`, "Physical."], ["Encryption with TLS sits between?", `HTTPS`, "Application and transport."]],
  exercise: { task: "List the four TCP/IP layers.", start: ``, checks: [[/application/i, "Application"], [/transport/i, "Transport"], [/internet|network/i, "Internet"], [/link|access/i, "Link"]], solution: `application, transport, internet, link` },
  scenario: ["A site does not load. How do you isolate the layer?", "Check connection, IP (ping), DNS, port, then HTTP response."],
  qa: { Beginner: [["★ What is the OSI model?", "Seven-layer reference for networking."]], Intermediate: [["★ OSI vs TCP/IP?", "Seven conceptual layers against four used in practice."]], Advanced: [["What is encapsulation in networking?", "Each layer adds its header."]] },
  summary: ["Layers, one job each.", "IP network, TCP transport, HTTP application."]
},
{
  id: "networks.tcpudp", title: "IP, ports, TCP and UDP",
  simple: ["IP finds the machine, a port finds the program. TCP is reliable; UDP is fast."],
  subtopics: [
    ["Addresses", ["IPv4 32-bit, IPv6 128-bit.", "Private vs public, NAT.", "localhost 127.0.0.1."], `192.168.1.5:3000`],
    ["Ports", ["80 HTTP, 443 HTTPS, 22 SSH, 53 DNS."], `host:port`],
    ["TCP vs UDP", ["TCP: handshake, order, retransmit.", "UDP: no connection, may lose."], `SYN → SYN-ACK → ACK`]
  ],
  why: "Explains ports, connections and why calls differ from downloads.",
  analogy: "TCP: registered post. UDP: shouting across a room.",
  syntax: `IP:port`,
  examples: [["Web", `HTTPS over TCP 443`, "Every byte matters. (HTTP/3 uses QUIC over UDP.)"], ["Video call", `UDP`, "Late data is useless."]],
  mistakes: ["Saying UDP is never used on the web.", "Confusing IP and MAC.", "Two apps on the same port.", "Thinking localhost is reachable by others."],
  quiz: [
    ["Default HTTPS port?", ["443", "80", "22", "53"], "Secure web.", ["HTTP.", "SSH.", "DNS."]],
    ["TCP's handshake is?", ["SYN, SYN-ACK, ACK", "GET, POST, END", "HELLO, BYE", "ACK only"], "Three way.", ["HTTP methods.", "No.", "No."]],
    ["UDP guarantees?", ["No delivery or order", "Delivery in order", "Encryption", "A connection"], "Best effort.", ["TCP does.", "No.", "Connectionless."]],
    ["127.0.0.1 refers to?", ["Your own machine", "The router", "Google", "Any server"], "Loopback.", ["No.", "No.", "No."]],
    ["NAT lets?", ["Many devices share one public IP", "Encrypt traffic", "Name domains", "Store cookies"], "Address translation.", ["TLS.", "DNS.", "Browser."]]
  ],
  outputs: [["Two servers on port 3000 on one machine?", `app.listen(3000) twice`, "Second fails: address in use."], ["A UDP packet is lost. Resent automatically?", `UDP`, "No."]],
  exercise: { task: "Write the ports for HTTP, HTTPS, SSH and DNS.", start: ``, checks: [[/80/, "HTTP"], [/443/, "HTTPS"], [/22/, "SSH"], [/53/, "DNS"]], solution: `HTTP 80\nHTTPS 443\nSSH 22\nDNS 53` },
  scenario: ["EADDRINUSE when starting your server.", "Something already uses the port; stop it or choose another."],
  qa: { Beginner: [["★ TCP vs UDP?", "Reliable and ordered against fast and best effort."]], Intermediate: [["★ What is a port?", "A number identifying a service on a machine."]], Advanced: [["What is congestion control?", "TCP slowing down when the network is overloaded."]] },
  summary: ["IP machine, port app.", "TCP reliable.", "UDP fast."]
},
{
  id: "networks.dns", title: "DNS and what happens when you open a URL",
  simple: ["The browser finds the IP, connects, secures the connection, requests and renders."],
  subtopics: [
    ["DNS lookup", ["Browser cache, OS, resolver, root, TLD, authoritative."], `example.com → 93.x.x.x`],
    ["Records", ["A, AAAA, CNAME, MX, TXT."], `www CNAME myapp.host.com`],
    ["The full journey", ["DNS → TCP → TLS → HTTP → render."], `HTML → CSS/JS → paint`]
  ],
  why: "A favourite interview question connecting everything.",
  analogy: "Looking up a phone number, calling, then talking.",
  syntax: `URL = scheme://host:port/path?query#fragment`,
  examples: [["Parts", `https://shop.com:443/items?q=pen#top`, "Fragment stays in the browser."], ["Own domain", `add A or CNAME record at the registrar`, "Points to your host."]],
  mistakes: ["Skipping DNS or TLS.", "Saying the fragment is sent to the server.", "Ignoring caches.", "Expecting DNS changes instantly."],
  quiz: [
    ["Which record maps a name to another name?", ["CNAME", "A", "MX", "TXT"], "Alias.", ["Name to IPv4.", "Mail.", "Text."]],
    ["An A record holds?", ["An IPv4 address", "A mail server", "An alias", "A password"], "Address.", ["MX.", "CNAME.", "No."]],
    ["Which happens first for a new URL?", ["DNS resolution", "Rendering", "Sending cookies to the page", "Running React"], "Need the IP.", ["Last.", "After connect.", "After download."]],
    ["The #fragment is?", ["Not sent to the server", "Sent as a header", "The port", "The protocol"], "Browser only.", ["No.", "No.", "No."]],
    ["Why can DNS changes take time?", ["Cached records with a TTL", "Slow CPUs", "TCP limits", "CSS"], "Caches expire later.", ["No.", "No.", "No."]]
  ],
  outputs: [["Host of https://a.b.com:8080/x?", `URL`, "a.b.com, port 8080."], ["Query of /find?q=sql&page=2?", `URL`, "q=sql and page=2."]],
  exercise: { task: "Write the steps after typing a URL, with arrows.", start: ``, checks: [[/dns/i, "DNS"], [/tcp/i, "TCP"], [/tls|https|ssl/i, "TLS"], [/http/i, "Request"], [/render|paint|display/i, "Render"]], solution: `DNS → TCP connection → TLS handshake → HTTP request and response → browser renders` },
  scenario: ["New domain shows the old site for some users.", "Cached DNS; wait for TTL."],
  qa: { Beginner: [["★ What is DNS?", "Translates names to IP addresses."]], Intermediate: [["★ What happens when you type a URL?", "DNS, TCP, TLS, HTTP, parse, render."]], Advanced: [["What does a CDN do?", "Serves copies from servers near the user."]] },
  summary: ["DNS first.", "TCP, TLS, HTTP.", "Records.", "Caching."]
},
{
  id: "networks.https", title: "HTTPS, TLS and WebSockets",
  simple: ["HTTPS is HTTP over TLS, which encrypts and verifies the server. WebSockets keep a two-way connection open."],
  subtopics: [
    ["TLS", ["Certificate proves the domain.", "Asymmetric keys to agree, symmetric key to talk."], `handshake → session key`],
    ["HTTP versions", ["1.1, 2 (multiplexing), 3 (QUIC)."], `one connection, many requests`],
    ["Real time", ["Polling, server-sent events, WebSocket."], `const ws = new WebSocket("wss://...");`]
  ],
  why: "Protects users and enables live features.",
  analogy: "A sealed envelope; a phone call that stays on.",
  syntax: `https:// · wss://`,
  examples: [["Chat", `ws.onmessage = e => show(e.data);`, "Server can push."], ["Certificate", `free from Let's Encrypt, automatic on most hosts`, "Padlock."]],
  mistakes: ["Thinking HTTPS makes a site safe from all attacks.", "WebSocket where one request suffices.", "Mixed content.", "Ignoring certificate errors."],
  quiz: [
    ["HTTPS adds?", ["Encryption and server identity", "Faster database", "Cookies", "A new language"], "TLS.", ["No.", "Exist in HTTP.", "No."]],
    ["For live chat choose?", ["WebSocket", "A single GET", "FTP", "DNS"], "Two-way.", ["No updates.", "Files.", "Names."]],
    ["A certificate is issued by?", ["A certificate authority", "The browser user", "npm", "The router"], "Trusted third party.", ["No.", "No.", "No."]],
    ["HTTP/2 improves?", ["Many requests over one connection", "Removes TLS", "Removes headers", "Only works offline"], "Multiplexing.", ["No.", "No.", "No."]],
    ["Mixed content means?", ["An HTTPS page loading HTTP resources", "Two languages", "JSON and HTML", "Two domains"], "Browsers block it.", ["No.", "No.", "No."]]
  ],
  outputs: [["Can someone on the Wi-Fi read HTTPS form data?", `POST over https`, "No, it is encrypted."], ["Polling every second with no changes?", `setInterval(fetch, 1000)`, "Many wasted requests."]],
  exercise: { task: "Open a WebSocket and log messages.", start: ``, checks: [[/new\s+WebSocket\(\s*["']wss?:\/\//, "Creates socket"], [/(onmessage|addEventListener\(\s*["']message)/, "Listens"]], solution: `const ws = new WebSocket("wss://example.com/chat");\nws.onmessage = e => console.log(e.data);` },
  scenario: ["Deployed https frontend calls http API and fails.", "Mixed content; serve the API over HTTPS."],
  qa: { Beginner: [["★ HTTP vs HTTPS?", "Plain against encrypted and authenticated."]], Intermediate: [["How does TLS work briefly?", "Verify certificate, agree a key, encrypt."]], Advanced: [["WebSocket vs HTTP?", "Persistent two-way against request-response."]] },
  summary: ["TLS encrypts.", "Certificates.", "WebSocket for live."]
}]});

LEVELS.push({ subject: "git", level: 1, name: "Git", topics: [
{
  id: "git.basics", title: "Commits and everyday commands",
  simple: ["Git saves snapshots of your project so you can see history and go back."],
  subtopics: [
    ["Three areas", ["Working folder, staging area, repository."], `edit → git add → git commit`],
    ["Commands", ["init, clone, status, add, commit, log, diff."], `git status\ngit add .\ngit commit -m "Add login form"`],
    [".gitignore", ["Keep secrets and node_modules out."], `node_modules/\n.env`]
  ],
  why: "Every team uses it.",
  analogy: "Save points in a game.",
  syntax: `git add <files> && git commit -m "message"`,
  examples: [["First repo", `git init\ngit add .\ngit commit -m "First commit"`, "Starts history."], ["Inspect", `git log --oneline\ngit diff`, "History and unsaved changes."]],
  mistakes: ["Committing .env.", "Messages like 'update'.", "One giant commit.", "Forgetting to add before commit."],
  quiz: [
    ["git add does?", ["Stages changes", "Uploads to GitHub", "Creates a branch", "Deletes files"], "Prepares the commit.", ["push.", "branch.", "No."]],
    ["Which shows changed and staged files?", ["git status", "git log", "git clone", "git init"], "Current state.", ["History.", "Copies.", "Creates."]],
    ["git clone does?", ["Copies a remote repository", "Makes a commit", "Removes history", "Merges"], "Full copy.", ["No.", "No.", "No."]],
    ["A good commit message is?", ["Fix login validation", "stuff", "asdf", "final final"], "Says what changed.", ["Vague.", "Meaningless.", "Vague."]],
    ["Git is?", ["A version control system", "A hosting website", "A language", "A database for apps"], "Runs locally.", ["That is GitHub.", "No.", "No."]]
  ],
  outputs: [["Edited a file, committed without add. Result?", `git commit -m "x"`, "Nothing to commit for that change."], ["A file listed in .gitignore before it was ever added?", `echo ".env" >> .gitignore`, "It is not tracked."]],
  exercise: { task: "Write the commands to stage everything and commit.", start: ``, checks: [[/git add/, "add"], [/git commit -m\s+["'][^"']{5,}/, "Commit with message"]], solution: `git add .\ngit commit -m "Add contact form"` },
  scenario: ["You committed an API key.", "Rotate the key first, then remove it from history."],
  qa: { Beginner: [["★ Git vs GitHub?", "Tool for versions against a website hosting repositories."]], Intermediate: [["★ What is the staging area?", "Changes chosen for the next commit."]], Advanced: [["What is a commit internally?", "A snapshot with a parent pointer and a hash."]] },
  summary: ["add, commit.", "status, log.", "Ignore secrets."]
},
{
  id: "git.branches", title: "Branches and merging",
  simple: ["A branch is a separate line of work; merging brings it back."],
  subtopics: [
    ["Commands", ["switch -c creates, switch moves."], `git switch -c feature/search\ngit switch main\ngit merge feature/search`],
    ["Merge vs rebase", ["Merge keeps both histories.", "Rebase replays commits for a straight line; avoid on shared branches."], `git rebase main`],
    ["Conflicts", ["Edit the marked parts, add, commit."], `<<<<<<< HEAD\nmine\n=======\ntheirs\n>>>>>>> feature`]
  ],
  why: "Work on features without breaking main.",
  analogy: "A rough copy you merge into the fair copy.",
  syntax: `git switch -c name`,
  examples: [["Feature flow", `branch → commits → merge`, "Main stays clean."], ["Conflict", `same line changed twice → choose → git add → git commit`, "Normal, not an error to fear."]],
  mistakes: ["Working on main.", "Leaving conflict markers.", "Rebasing shared history.", "Very long lived branches."],
  quiz: [
    ["Create and switch to a branch?", ["git switch -c name", "git branch -d name", "git merge name", "git push name"], "-c creates.", ["Deletes.", "Merges.", "Pushes."]],
    ["A merge conflict happens when?", ["The same lines changed differently", "Two files are added", "You commit twice", "You clone"], "Git cannot choose.", ["Usually fine.", "Fine.", "Fine."]],
    ["Rebase should be avoided on?", ["Commits others already use", "Your local unpushed work", "A new branch", "Any file"], "It rewrites history.", ["Safe there.", "Safe.", "Not about files."]],
    ["After resolving a conflict?", ["Add the file and commit", "Delete the repo", "git init again", "Nothing"], "Record the resolution.", ["No.", "No.", "Merge stays open."]],
    ["HEAD means?", ["The commit you are currently on", "The first commit", "The remote", "A file"], "Current position.", ["No.", "No.", "No."]]
  ],
  outputs: [["Which branch gets the changes?", `git switch main\ngit merge dev`, "main."], ["Markers left in the file and committed?", `<<<<<<< HEAD`, "The code is broken."]],
  exercise: { task: "Make a branch 'fix', then merge it into main.", start: ``, checks: [[/git (switch -c|checkout -b) fix/, "Create"], [/git (switch|checkout) main/, "Back to main"], [/git merge fix/, "Merge"]], solution: `git switch -c fix\ngit commit -am "Fix bug"\ngit switch main\ngit merge fix` },
  scenario: ["Two teammates edited the navbar.", "Merge, resolve together, test, commit."],
  qa: { Beginner: [["★ Why branches?", "Isolated work."]], Intermediate: [["★ Merge vs rebase?", "Keeps history against rewrites into a line."]], Advanced: [["What is a fast-forward?", "Main just moves ahead when it has no new commits."]] },
  summary: ["Branch per feature.", "Merge.", "Resolve carefully."]
},
{
  id: "git.github", title: "Remotes and pull requests",
  simple: ["A remote is the online copy. A pull request asks to merge your branch after review."],
  subtopics: [
    ["Sync", ["push sends, fetch downloads, pull = fetch + merge."], `git push -u origin feature\ngit pull`],
    ["Pull request", ["Describe, review, checks, merge."], `branch → PR → review → merge`],
    ["Open source", ["Fork, clone, branch, PR."], `fork`]
  ],
  why: "This is how teams collaborate, especially remotely.",
  analogy: "Submitting a draft for review before publishing.",
  syntax: `git push origin <branch>`,
  examples: [["Publish a repo", `git remote add origin URL\ngit push -u origin main`, "Links and uploads."], ["PR text", `What changed, why, how to test, screenshot`, "Easy to review."]],
  mistakes: ["Force pushing shared branches.", "Huge PRs.", "No description.", "Not pulling before work."],
  quiz: [
    ["git pull is?", ["Fetch and merge", "Push and delete", "Only download without merging", "Create a PR"], "Update local branch.", ["No.", "That is fetch.", "No."]],
    ["A pull request is?", ["A proposal to merge changes with review", "Downloading a repo", "A bug", "A backup"], "Collaboration step.", ["clone.", "No.", "No."]],
    ["A fork is?", ["Your own copy of someone's repo on GitHub", "A branch in your clone", "A merge", "A tag"], "Server-side copy.", ["Different.", "No.", "No."]],
    ["Push rejected because remote has new commits. Do?", ["Pull, resolve, push", "Force push immediately", "Delete remote", "Reinstall git"], "Integrate first.", ["Destroys others' work.", "No.", "No."]],
    ["origin usually names?", ["The default remote", "The first commit", "The main branch", "Your folder"], "Convention.", ["No.", "That is main.", "No."]]
  ],
  outputs: [["Committed but not pushed. Visible on GitHub?", `git commit`, "No."], ["git fetch changes your files?", `git fetch`, "No, it only downloads."]],
  exercise: { task: "Add a remote called origin and push main.", start: ``, checks: [[/git remote add origin \S+/, "Add remote"], [/git push (-u )?origin main/, "Push"]], solution: `git remote add origin https://github.com/you/app.git\ngit push -u origin main` },
  scenario: ["A reviewer requests changes.", "Make commits on the same branch and push; the PR updates."],
  qa: { Beginner: [["★ What is a pull request?", "A reviewed request to merge."]], Intermediate: [["★ fetch vs pull?", "Download only against download and merge."]], Advanced: [["revert vs reset?", "Revert adds an undoing commit; reset moves history."]] },
  summary: ["push, pull, fetch.", "PR and review.", "No careless force."]
},
{
  id: "git.undo", title: "Undoing things safely",
  simple: ["Choose the undo command by where the change is: folder, staging or history."],
  subtopics: [
    ["Not committed", ["restore discards or unstages."], `git restore file.js\ngit restore --staged file.js`],
    ["Committed", ["revert for shared history.", "reset for local only."], `git revert abc123\ngit reset --soft HEAD~1`],
    ["Rescue", ["stash shelves work; reflog finds lost commits."], `git stash\ngit stash pop`]
  ],
  why: "Mistakes are normal; losing work is avoidable.",
  analogy: "Eraser, crossing out, and a drawer for later.",
  syntax: `restore · revert · reset · stash`,
  examples: [["Amend", `git commit --amend -m "Better message"`, "Only before sharing."], ["Switch quickly", `git stash && git switch main`, "Come back with stash pop."]],
  mistakes: ["reset --hard without looking.", "Rewriting pushed commits.", "Forgetting stashes.", "Deleting the folder to start again."],
  quiz: [
    ["Undo a pushed commit safely?", ["git revert", "git reset --hard", "git init", "delete .git"], "Adds a reverse commit.", ["Rewrites history.", "No.", "Loses history."]],
    ["git reset --hard does?", ["Discards changes and moves the branch", "Only unstages", "Uploads", "Creates a stash"], "Destructive.", ["That is --mixed.", "No.", "No."]],
    ["git stash is for?", ["Temporarily shelving uncommitted work", "Publishing", "Deleting branches", "Tagging"], "Save for later.", ["No.", "No.", "No."]],
    ["Unstage a file?", ["git restore --staged file", "git rm file", "git push file", "git log file"], "Keeps the edit.", ["Removes it.", "No.", "Shows history."]],
    ["reset --soft HEAD~1 keeps?", ["The changes staged", "Nothing", "Only the message", "The commit"], "Commit undone, work kept.", ["That is hard.", "No.", "It is removed."]]
  ],
  outputs: [["After revert, is the old commit still in log?", `git revert HEAD`, "Yes, plus a new one."], ["git restore file on unsaved edits?", `git restore app.js`, "Edits are lost."]],
  exercise: { task: "Shelve your work, switch to main and bring it back.", start: ``, checks: [[/git stash\b/, "stash"], [/git (switch|checkout) main/, "switch"], [/git stash pop/, "pop"]], solution: `git stash\ngit switch main\ngit switch -\ngit stash pop` },
  scenario: ["Production broke after your last merge.", "Revert that commit, deploy, then fix calmly on a branch."],
  qa: { Beginner: [["★ How do you undo the last commit?", "reset --soft locally, or revert if pushed."]], Intermediate: [["What is stash?", "A shelf for uncommitted changes."]], Advanced: [["How do you recover after a bad reset?", "git reflog, then reset to the old hash."]] },
  summary: ["restore files.", "revert shared.", "reset local.", "stash."]
}]});

LEVELS.push({ subject: "debug", level: 1, name: "Debugging", topics: [
{
  id: "debug.method", title: "A debugging method and reading errors",
  simple: ["Reproduce, read the error, narrow down, form a guess, test it, fix, verify."],
  subtopics: [
    ["Read the message", ["Type, text, file and line."], `TypeError: Cannot read properties of undefined (reading 'name')\n  at app.js:12`],
    ["Common types", ["SyntaxError, ReferenceError, TypeError."], `x is not defined`],
    ["Narrow", ["Halve the code, log values, change one thing."], `console.log({ user });`]
  ],
  why: "Most working time is finding causes.",
  analogy: "A detective, not a lottery.",
  syntax: `reproduce → isolate → fix → verify`,
  examples: [["Undefined", `user.name  // user not loaded yet`, "Guard or wait for data."], ["Typo", `ReferenceError: nmae is not defined`, "Message names it."]],
  mistakes: ["Changing many things at once.", "Not reading the line number.", "Fixing the symptom only.", "Not testing again."],
  quiz: [
    ["First step for a bug?", ["Reproduce it", "Rewrite the file", "Reinstall everything", "Ignore it"], "You must see it.", ["Guessing.", "Rarely helps.", "No."]],
    ["Using an undeclared variable throws?", ["ReferenceError", "SyntaxError", "RangeError", "No error"], "Name not found.", ["Parsing.", "Out of range.", "It errors."]],
    ["Calling a method on undefined throws?", ["TypeError", "ReferenceError", "SyntaxError", "URIError"], "Wrong type.", ["No.", "No.", "No."]],
    ["A missing bracket causes?", ["SyntaxError", "TypeError", "404", "CORS error"], "Cannot parse.", ["Runtime.", "HTTP.", "Browser rule."]],
    ["Why change one thing at a time?", ["To know what fixed it", "It is faster to type", "Git requires it", "To avoid saving"], "Clear cause.", ["No.", "No.", "No."]]
  ],
  outputs: [["Error type?", `const a = null;\na.x;`, "TypeError."], ["Error type?", `console.log(y);`, "ReferenceError."]],
  exercise: { task: "Make this safe when user is missing.", start: `console.log(user.name);`, checks: [[/user\?\.name|user\s*&&|if\s*\(\s*user\s*\)/, "Guards user"]], solution: `console.log(user?.name ?? "Guest");` },
  scenario: ["'It works on my machine.'", "Compare versions, env variables, data and browser; reproduce their steps."],
  qa: { Beginner: [["★ How do you debug?", "Describe the method with an example."]], Intermediate: [["★ What is a stack trace?", "The chain of calls leading to the error."]], Advanced: [["How do you debug a bug you cannot reproduce?", "Logs, monitoring and gathering conditions."]] },
  summary: ["Reproduce.", "Read the error.", "Isolate.", "Verify."]
},
{
  id: "debug.devtools", title: "Browser DevTools",
  simple: ["DevTools shows the page's elements, logs, network requests, storage and performance."],
  subtopics: [
    ["Elements and Console", ["Edit styles live, see the box model, run code."], `$0.style.color = "red"`],
    ["Network", ["Status, headers, payload, response, timing."], `filter: Fetch/XHR`],
    ["Sources", ["Breakpoints, step over, watch."], `debugger;`],
    ["Application and Performance", ["localStorage, cookies; Lighthouse audit."], `localStorage.getItem("k")`]
  ],
  why: "The main tool for frontend problems.",
  analogy: "An X-ray for a web page.",
  syntax: `F12 or right click → Inspect`,
  examples: [["CSS not applying", `Elements → Styles → see crossed-out rule`, "Shows who overrides."], ["API failing", `Network → request → status and response`, "Real error text."]],
  mistakes: ["Only using console.log.", "Ignoring the Network tab.", "Forgetting cache while testing.", "Leaving debugger in code."],
  quiz: [
    ["Which tab shows an API's status code?", ["Network", "Elements", "Sources", "Memory"], "Requests.", ["DOM and CSS.", "Code.", "Heap."]],
    ["A breakpoint does?", ["Pauses execution at a line", "Stops the server forever", "Deletes the line", "Refreshes"], "Inspect state.", ["No.", "No.", "No."]],
    ["Where to view localStorage?", ["Application tab", "Network", "Elements", "Console only"], "Storage section.", ["No.", "No.", "Possible but not the viewer."]],
    ["A crossed-out CSS rule means?", ["It was overridden or invalid", "It is loading", "It is important", "It is new"], "Not applied.", ["No.", "No.", "No."]],
    ["Lighthouse checks?", ["Performance, accessibility and SEO", "Git history", "Database indexes", "Server RAM"], "Page audit.", ["No.", "No.", "No."]]
  ],
  outputs: [["Request shows (failed) with a CORS message. Whose setting?", `Access-Control-Allow-Origin missing`, "The server's."], ["Old JS still runs after change. Try?", `cached file`, "Disable cache and reload."]],
  exercise: { task: "Write a line that pauses in DevTools and one that logs a table.", start: ``, checks: [[/debugger/, "debugger"], [/console\.table\(/, "console.table"]], solution: `debugger;\nconsole.table(users);` },
  scenario: ["A button does nothing on click.", "Console for errors, check the listener, set a breakpoint, watch Network."],
  qa: { Beginner: [["★ Which DevTools tabs do you use?", "Elements, Console, Network, Application."]], Intermediate: [["★ How do you inspect a failing request?", "Network: status, payload, response."]], Advanced: [["How do you find a slow page's cause?", "Performance recording and Lighthouse."]] },
  summary: ["Elements.", "Console.", "Network.", "Sources."]
},
{
  id: "debug.fullstack", title: "Debugging across frontend and backend",
  simple: ["Follow the request: browser, network, server log, database, and see where it first goes wrong."],
  subtopics: [
    ["By status", ["4xx: check what was sent.", "5xx: read server logs."], `400 → payload; 500 → log`],
    ["Isolate", ["Call the API with curl or Postman."], `works there → frontend problem`],
    ["Data", ["Query the database directly."], `is the row there?`]
  ],
  why: "Saves hours of guessing on the wrong side.",
  analogy: "Finding a leak by checking the pipe section by section.",
  syntax: `UI → request → server → DB → response → UI`,
  examples: [["Blank list", `200 with [] → database filter wrong`, "Frontend is fine."], ["Crash", `500 → log: cannot read 'id' of undefined`, "Server bug."]],
  mistakes: ["Editing frontend for a server error.", "No server logs.", "Assuming the request was sent.", "Ignoring environment differences."],
  quiz: [
    ["API returns 500. Look first at?", ["Server logs", "CSS", "HTML validator", "Git log"], "Server fault.", ["No.", "No.", "Later perhaps."]],
    ["Request never appears in Network. Problem is likely?", ["Frontend code not sending it", "Database", "Server disk", "DNS of the database"], "It never left.", ["Not reached.", "No.", "No."]],
    ["Works in curl, fails in app. Suspect?", ["The frontend request or CORS", "The database", "The server is off", "The domain expired"], "Server answers.", ["It works.", "It is on.", "No."]],
    ["200 but empty data. Check?", ["The query and its filters", "Status codes", "Fonts", "npm version"], "Logic.", ["Already 200.", "No.", "Unlikely."]],
    ["400 response. Check?", ["The request body and validation", "Server RAM", "CDN", "CSS"], "Client sent bad data.", ["No.", "No.", "No."]]
  ],
  outputs: [["POST body is {} on server, client sent JSON string without header. Why?", `fetch(url,{method:"POST",body:JSON.stringify(x)})`, "Missing Content-Type: application/json."], ["404 on /api/user when route is /api/users?", `GET /api/user`, "Wrong path."]],
  exercise: { task: "Write a correct JSON POST with fetch and check for errors.", start: ``, checks: [[/fetch\(/, "fetch"], [/Content-Type["']?\s*:\s*["']application\/json/, "Header"], [/JSON\.stringify/, "Body"], [/res\.ok|response\.ok/, "Checks ok"]], solution: `const res = await fetch("/api/users", {\n  method: "POST",\n  headers: { "Content-Type": "application/json" },\n  body: JSON.stringify({ name: "S" })\n});\nif (!res.ok) throw new Error("Failed " + res.status);` },
  scenario: ["Login works locally but not after deploy.", "Check API URL, CORS origin, cookie Secure/SameSite and env secrets."],
  qa: { Beginner: [["★ Data is not showing. What do you do?", "Console, Network, server log, database."]], Intermediate: [["★ How do you know which side is wrong?", "Test the API alone."]], Advanced: [["How do logs with request ids help?", "Trace one request across services."]] },
  summary: ["Follow the request.", "Status guides.", "Isolate the API."]
}]});

LEVELS.push({ subject: "testing", level: 1, name: "Testing", topics: [
{
  id: "testing.types", title: "Kinds of testing",
  simple: ["Unit tests check one piece, integration tests check pieces together, end-to-end tests act like a user."],
  subtopics: [
    ["Pyramid", ["Many unit, some integration, few end-to-end."], `unit > integration > e2e`],
    ["Manual", ["Happy path, edge cases, invalid input, small screens."], `empty, very long, emoji`],
    ["Other", ["Regression, smoke, acceptance."], `retest after changes`]
  ],
  why: "Catch bugs before users and change code with confidence.",
  analogy: "Test each brick, the wall, then live in the house.",
  syntax: `arrange → act → assert`,
  examples: [["Unit", `add(2,3) should be 5`, "Fast."], ["End to end", `open page → login → see dashboard`, "Slow but realistic."]],
  mistakes: ["Testing only the happy path.", "No tests after a bug fix.", "Only slow tests.", "Testing implementation details."],
  quiz: [
    ["A test of a single function is a?", ["Unit test", "End-to-end test", "Load test", "Acceptance test"], "Smallest piece.", ["Whole app.", "Traffic.", "User criteria."]],
    ["Regression testing checks?", ["Old features still work", "Only new features", "Server cost", "Fonts"], "After changes.", ["No.", "No.", "No."]],
    ["Which are usually most numerous?", ["Unit tests", "End-to-end tests", "Manual demos", "Load tests"], "Cheap and fast.", ["Few.", "No.", "Few."]],
    ["A smoke test is?", ["A quick check that the basics work", "A security audit", "A colour test", "A full test"], "Shallow and fast.", ["No.", "No.", "No."]],
    ["An edge case example?", ["An empty list", "A normal login", "A typical name", "A common search"], "Boundary.", ["Happy path.", "Happy path.", "Happy path."]]
  ],
  outputs: [["Login form tested only with correct password. Missing?", `tests`, "Wrong password, empty fields, locked or unknown user."], ["A browser robot clicks through checkout. Type?", `Playwright`, "End-to-end."]],
  exercise: { task: "List four test cases for an age field (18 to 60).", start: ``, checks: [[/\b17\b/, "Below range"], [/\b18\b/, "Lower limit"], [/\b60\b/, "Upper limit"], [/\b61\b|empty|text/i, "Invalid"]], solution: `17 rejected\n18 accepted\n60 accepted\n61 rejected\nempty rejected` },
  scenario: ["No time for many tests. What first?", "The most important flows and anything involving money or data."],
  qa: { Beginner: [["★ Why test?", "Confidence and fewer bugs."]], Intermediate: [["★ Unit vs integration?", "Alone against together."]], Advanced: [["What is test coverage?", "Share of code run by tests; high is not the same as good."]] },
  summary: ["Unit, integration, e2e.", "Edge cases.", "Regression."]
},
{
  id: "testing.writing", title: "Writing tests",
  simple: ["A test arranges data, runs the code and asserts the result."],
  subtopics: [
    ["Node test runner", ["Built in."], `const test = require("node:test");\nconst assert = require("node:assert");\ntest("adds", () => assert.strictEqual(add(2, 3), 5));`],
    ["Jest or Vitest", ["expect style."], `expect(add(2, 3)).toBe(5);\nexpect(list).toEqual([1]);`],
    ["Mocks", ["Replace slow or external things."], `const fakeSend = () => true;`]
  ],
  why: "Automated checks run every time.",
  analogy: "A checklist a robot repeats.",
  syntax: `test(name, fn)`,
  examples: [["Error case", `assert.throws(() => divide(1, 0));`, "Expect failures too."], ["Async", `test("loads", async () => {\n  const d = await load();\n  assert.ok(d.length);\n});`, "Await the work."]],
  mistakes: ["Not awaiting.", "Tests depending on each other.", "No assertion.", "Calling real payment APIs."],
  quiz: [
    ["AAA pattern?", ["Arrange, Act, Assert", "Add, Apply, Accept", "Ask, Answer, Approve", "All Are Automated"], "Test structure.", ["No.", "No.", "No."]],
    ["toBe vs toEqual for objects?", ["toEqual compares contents", "toBe compares contents", "Same", "Neither works"], "toBe checks identity.", ["Reference only.", "Different.", "They work."]],
    ["A mock is?", ["A stand-in for a real dependency", "A failed test", "A design only", "A database backup"], "Control behaviour.", ["No.", "No.", "No."]],
    ["An async test without await may?", ["Pass wrongly", "Always fail", "Run twice", "Delete data"], "Ends before assertions.", ["Not always.", "No.", "No."]],
    ["Tests should be?", ["Independent of each other", "Run in one special order", "Random in result", "Manual only"], "Reliable.", ["Fragile.", "Flaky.", "No."]]
  ],
  outputs: [["Passes?", `assert.strictEqual(0.1 + 0.2, 0.3)`, "No, floating point."], ["Passes with toBe?", `expect({a:1}).toBe({a:1})`, "No, different objects."]],
  exercise: { task: "Write a test for isEven.", start: ``, checks: [[/test\(|it\(/, "Test"], [/isEven\(/, "Calls it"], [/assert|expect/, "Asserts"]], solution: `test("isEven", () => {\n  assert.strictEqual(isEven(4), true);\n  assert.strictEqual(isEven(5), false);\n});` },
  scenario: ["You fixed a bug. What next?", "Add a test that failed before and passes now."],
  qa: { Beginner: [["★ Have you written tests?", "Say honestly, and show one example."]], Intermediate: [["★ What is mocking?", "Replacing dependencies in tests."]], Advanced: [["What is TDD?", "Write a failing test, make it pass, refactor."]] },
  summary: ["Arrange, act, assert.", "Await.", "Mock externals."]
}]});

LEVELS.push({ subject: "deploy", level: 1, name: "Deployment", topics: [
{
  id: "deploy.hosting", title: "Hosting a frontend and domains",
  simple: ["Build the site and serve the files from a host with a public address."],
  subtopics: [
    ["Static hosts", ["GitHub Pages, Vercel, Netlify."], `repo → import → build → URL`],
    ["Build", ["Bundlers minify and produce dist/."], `npm run build`],
    ["SPA routing", ["Refresh on a deep link needs a fallback to index.html."], `rewrite /* → /index.html`],
    ["Domain", ["DNS records point to the host; HTTPS is automatic on most."], `CNAME www`]
  ],
  why: "Recruiters click live links.",
  analogy: "Publishing your notebook on a public shelf.",
  syntax: `build command + output folder`,
  examples: [["Vercel", `connect GitHub → every push deploys`, "Preview links for branches."], ["GitHub Pages", `Settings → Pages → branch`, "Good for static sites."]],
  mistakes: ["Wrong output folder.", "Absolute paths breaking under a subfolder.", "Case-sensitive file names.", "Secrets in frontend variables."],
  quiz: [
    ["Which suits a static site?", ["GitHub Pages", "A spreadsheet", "Postman", "A local file only"], "Serves files.", ["No.", "Testing tool.", "Not public."]],
    ["Refreshing /about gives 404 on a React SPA. Fix?", ["Rewrite to index.html", "Delete the route", "Add more CSS", "Use alert"], "Client routing.", ["No.", "No.", "No."]],
    ["Works locally, image missing online: likely?", ["Different letter case in file name", "Too many colours", "RAM", "Git version"], "Servers are case-sensitive.", ["No.", "No.", "No."]],
    ["VITE_ variables are?", ["Visible in the built frontend", "Secret", "Server only", "Encrypted"], "Bundled into JS.", ["No.", "No.", "No."]],
    ["What does minification do?", ["Makes files smaller", "Adds features", "Tests code", "Creates a database"], "Faster loads.", ["No.", "No.", "No."]]
  ],
  outputs: [["Site at /repo/ uses src=\"/img.png\". Result?", `<img src="/img.png">`, "Broken: it looks at the domain root."], ["Push to the connected branch?", `git push`, "A new deployment starts."]],
  exercise: { task: "Write a relative image tag that works under a subfolder.", start: ``, checks: [[/<img[^>]*src=["'](?!\/|http)[^"']+["']/, "Relative path"], [/alt=/, "Has alt"]], solution: `<img src="images/logo.png" alt="Logo">` },
  scenario: ["The deploy build fails but local works.", "Read the log; check Node version, missing dependency and file name case."],
  qa: { Beginner: [["★ How did you deploy your frontend?", "Name the host and steps."]], Intermediate: [["★ What is a build step?", "Turns source into optimised files."]], Advanced: [["What is a CDN's role in hosting?", "Cached copies near users."]] },
  summary: ["Build, serve.", "Relative paths.", "SPA rewrite.", "No secrets."]
},
{
  id: "deploy.cicd", title: "CI/CD and environments",
  simple: ["CI checks every change automatically; CD releases it. Keep separate development, staging and production."],
  subtopics: [
    ["Pipeline", ["install → test → build → deploy."], `on: push\njobs: test`],
    ["GitHub Actions", ["YAML files in .github/workflows."], `- run: npm ci\n- run: npm test`],
    ["Environments", ["Different URLs and keys; try in staging first."], `NODE_ENV=production`],
    ["Rollback", ["Return to the last good version."], `redeploy previous build`]
  ],
  why: "Releases become safe and repeatable.",
  analogy: "A quality check line before shipping.",
  syntax: `trigger → jobs → steps`,
  examples: [["Workflow", `name: test\non: [push]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm ci\n      - run: npm test`, "Runs on each push."], ["Rollback", `bad release → promote previous deployment`, "Minutes, not hours."]],
  mistakes: ["Deploying untested.", "Secrets in the YAML.", "Same database for test and production.", "No rollback plan."],
  quiz: [
    ["CI means?", ["Continuous integration", "Code inspection only", "Computer internet", "Central index"], "Merge and test often.", ["No.", "No.", "No."]],
    ["Where do pipeline secrets go?", ["The platform's secret store", "In the YAML text", "In README", "In the branch name"], "Protected.", ["Public.", "Public.", "Public."]],
    ["Staging is?", ["A production-like place to test", "The live site", "A git area", "A laptop"], "Rehearsal.", ["No.", "That is staging area in Git.", "No."]],
    ["If tests fail in CI?", ["Do not deploy", "Deploy anyway", "Delete tests", "Ignore"], "Gate.", ["Risky.", "No.", "No."]],
    ["Rollback means?", ["Returning to a previous version", "Scrolling up", "Deleting the repo", "A new feature"], "Recovery.", ["No.", "No.", "No."]]
  ],
  outputs: [["npm test exits with an error in a workflow. Next steps run?", `- run: npm test\n- run: npm run deploy`, "No, the job stops."], ["Test data written to the production database?", `same DB_URL`, "Real users see junk; separate them."]],
  exercise: { task: "Write workflow steps to install and test.", start: ``, checks: [[/on\s*:/, "Trigger"], [/runs-on\s*:/, "Runner"], [/npm ci|npm install/, "Install"], [/npm test/, "Test"]], solution: `on: [push]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm ci\n      - run: npm test` },
  scenario: ["A release broke signup.", "Roll back, check logs, fix with a test, redeploy."],
  qa: { Beginner: [["★ What is CI/CD?", "Automatic testing and release."]], Intermediate: [["★ Why separate environments?", "Test safely without harming real data."]], Advanced: [["Blue-green deployment?", "Run the new version beside the old and switch traffic."]] },
  summary: ["Test then deploy.", "Secrets safe.", "Staging.", "Rollback."]
},
{
  id: "deploy.docker", title: "Containers and Docker basics",
  simple: ["A container packs an app with what it needs, so it runs the same everywhere."],
  subtopics: [
    ["Image and container", ["Image: recipe result. Container: running copy."], `docker build -t api .\ndocker run -p 3000:3000 api`],
    ["Dockerfile", ["FROM, WORKDIR, COPY, RUN, CMD."], `FROM node:22-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nCMD ["node","server.js"]`],
    ["vs VM", ["Containers share the host kernel; lighter."], `seconds, not minutes`]
  ],
  why: "Ends 'works on my machine'.",
  analogy: "A lunch box with everything packed.",
  syntax: `docker build · docker run`,
  examples: [["Compose", `services:\n  api:\n    build: .\n  db:\n    image: mongo`, "Start app and database together."], ["Ports", `-p 8080:3000`, "Host 8080 to container 3000."]],
  mistakes: ["Copying node_modules in.", "Secrets baked into images.", "No .dockerignore.", "Claiming Docker skills you have not practised."],
  quiz: [
    ["A container is?", ["A running instance of an image", "A virtual hard disk", "A git branch", "A database"], "Running copy.", ["No.", "No.", "No."]],
    ["The build recipe file is?", ["Dockerfile", "package.json", "README", ".env"], "Instructions.", ["npm.", "Docs.", "Secrets."]],
    ["-p 8080:3000 maps?", ["Host 8080 to container 3000", "Host 3000 to container 8080", "Two hosts", "Two images"], "host:container.", ["Reversed.", "No.", "No."]],
    ["Containers differ from VMs by?", ["Sharing the host kernel", "Including a full guest OS", "Needing no host", "Being slower to start"], "Lighter.", ["VMs do.", "No.", "Faster."]],
    ["Copy package.json before the source so that?", ["Installed layers are cached", "Code runs twice", "Ports open", "Secrets hide"], "Faster rebuilds.", ["No.", "No.", "No."]]
  ],
  outputs: [["Source changes but package.json does not. npm ci re-runs?", `COPY package*.json ./\nRUN npm ci\nCOPY . .`, "No, cached layer."], ["Run without -p. Reachable from the browser?", `docker run api`, "No, the port is not published."]],
  exercise: { task: "Write a minimal Dockerfile for a Node server.", start: ``, checks: [[/FROM\s+node/, "Base image"], [/WORKDIR/, "Workdir"], [/RUN\s+npm (ci|install)/, "Install"], [/CMD/, "Start command"]], solution: `FROM node:22-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nCMD ["node", "server.js"]` },
  scenario: ["A teammate cannot run your project.", "Provide a Dockerfile or compose file and clear env example."],
  qa: { Beginner: [["★ What is Docker?", "A tool to build and run containers."]], Intermediate: [["★ Image vs container?", "Template against running instance."]], Advanced: [["What is orchestration?", "Managing many containers, for example with Kubernetes."]] },
  summary: ["Image, container.", "Dockerfile.", "Ports.", "No secrets inside."]
}]});
