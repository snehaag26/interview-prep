// Project questions, resume and HR
LEVELS.push({ subject: "project", level: 1, name: "Projects", topics: [
{
  id: "project.pitch", title: "Explaining your project in one minute",
  simple: ["Say what it is, who it is for, what you built, what you used and one thing you learned."],
  subtopics: [
    ["The five lines", ["Problem.", "User.", "Main features.", "Tech stack.", "Your result or learning."], `"I built X for Y. It lets them Z. I used A, B, C. The hardest part was D."`],
    ["Demo", ["Open the live link first.", "Show one full flow, not every page."], `login → add item → see it saved`],
    ["Your part", ["In team work say 'I' for your work, 'we' for the team's."], `"I built the form and its API."`]
  ],
  why: "This is usually the first technical question and sets the direction of the interview.",
  analogy: "A film trailer: enough to make them ask more.",
  syntax: `problem → user → features → stack → learning`,
  examples: [["Weak", `"It is a website made in React."`, "Says nothing about use or your work."], ["Strong", `"A study diary for interview revision. You pick a topic, read, answer MCQs and see mistakes. I used HTML, CSS and JavaScript; progress stays in the browser."`, "Clear problem, features and choice."]],
  mistakes: ["Listing technologies only.", "Claiming work you did not do.", "Speaking for five minutes.", "No live link or screenshot."],
  quiz: [
    ["What should a project pitch start with?", ["The problem it solves", "The npm packages", "The folder names", "The colour palette"], "Context first.", ["Too detailed.", "Not useful.", "Minor."]],
    ["You did not build the login in a team project. You should?", ["Say so and describe your part", "Claim it", "Skip the project", "Blame the teammate"], "Honesty survives follow-ups.", ["Follow-ups expose it.", "Unnecessary.", "Unprofessional."]],
    ["A good length for the first pitch?", ["About one minute", "Ten minutes", "Five seconds", "As long as possible"], "Let them ask.", ["Too long.", "Too short.", "Loses them."]],
    ["Best thing to show in a demo?", ["One complete user flow", "Every settings page", "Only the code editor", "A blank home page"], "Shows it works.", ["Wastes time.", "No result shown.", "Nothing to see."]],
    ["Which sentence shows ownership?", ["I designed the data model and built the API", "Stuff was done", "It is a full stack app", "My friend knows it"], "Concrete action.", ["No owner.", "No action.", "No."]]
  ],
  outputs: [["Interviewer asks 'Why did you build it?' Good direction?", `"because a tutorial had it"`, "Better: name a real problem and who has it."], ["'Is it live?' and it is not. You say?", `"yes" (not true)`, "Say it runs locally, show screenshots, and say when you will deploy."]],
  exercise: { task: "Write your pitch using the words: problem, users, built, used, learned.", start: ``, checks: [[/problem/i, "Problem"], [/users?/i, "Users"], [/built/i, "What you built"], [/used/i, "Stack"], [/learn/i, "Learning"]], solution: `The problem: students revise from too many places.\nUsers: students preparing for interviews.\nI built a diary with lessons, MCQs and mistake revision.\nI used HTML, CSS and JavaScript.\nI learned to keep data and UI separate.` },
  scenario: ["The interviewer says 'Tell me about any project' and you have three.", "Pick the one most like the job, and mention the others in one line."],
  qa: { Beginner: [["★ Explain your project.", "Problem, user, features, stack, learning."]], Intermediate: [["★ What was your role?", "Name the parts you designed and coded."]], Advanced: [["Who else solves this and how is yours different?", "Name one alternative and one honest difference."]] },
  summary: ["Problem first.", "Say your part.", "Show one flow.", "Stay honest."]
},
{
  id: "project.deep", title: "Stack, data flow and decisions",
  simple: ["Be able to draw how a click becomes saved data, and say why you chose each tool."],
  subtopics: [
    ["Data flow", ["User action.", "Frontend state.", "Request.", "Server checks.", "Database.", "Response and UI update."], `button → fetch → route → model → DB → response → re-render`],
    ["Why each tool", ["A reason and an alternative."], `"React for reusable UI; plain JS would repeat DOM code."`],
    ["Data model", ["Name the collections or tables and their links."], `users 1 → many notes`]
  ],
  why: "It proves you understand it and did not only copy.",
  analogy: "Explaining a recipe step by step, and why each ingredient.",
  syntax: `action → request → check → store → respond → update`,
  examples: [["Add a note", `POST /notes {title}\n→ auth → validate → Note.create\n→ 201 note → add to list`, "Every step is named."], ["Decision", `"MongoDB because notes have varying fields. With payments I would pick SQL."`, "Shows trade-off thinking."]],
  mistakes: ["'Because it is popular.'", "Not knowing your own database fields.", "Skipping validation in the story.", "Using a word you cannot explain."],
  quiz: [
    ["The best reason for choosing a tool?", ["It fits a need of this project", "It is trending", "A video used it", "No reason"], "Need based.", ["Weak.", "Weak.", "Weak."]],
    ["In a data flow, where is input trusted?", ["Only after server validation", "In the form", "In the button", "In the URL"], "Server decides.", ["Editable.", "No.", "Editable."]],
    ["You should be able to draw?", ["The path from click to database and back", "Every CSS rule", "npm's source", "The browser engine"], "Core architecture.", ["Not needed.", "No.", "No."]],
    ["If asked about an unknown library you listed?", ["Admit what you used it for and what you don't know", "Invent details", "Change topic angrily", "Say nothing"], "Honest and useful.", ["Risky.", "No.", "No."]],
    ["One user has many notes. This is?", ["A one-to-many relationship", "Many-to-many", "One-to-one", "No relationship"], "One side many.", ["Notes have one owner.", "No.", "They are linked."]]
  ],
  outputs: [["The list does not update after saving until refresh. Which step is missing?", `await fetch("/notes", {method:"POST"}); // nothing else`, "Updating the UI state with the response."], ["The API returns 401 on save. Where is the problem?", `POST /notes → 401`, "Authentication: the token or cookie is missing or expired."]],
  exercise: { task: "Write the data flow of one feature with arrows.", start: ``, checks: [[/(->|→)[\s\S]*(->|→)[\s\S]*(->|→)/, "At least three steps"], [/(valid|check|auth)/i, "Includes a check"], [/(database|db|storage|model)/i, "Includes storage"]], solution: `click Save → fetch POST /notes → check login and validate → database insert → 201 response → update list` },
  scenario: ["'What happens if two users edit the same item?'", "Say what your app does now (likely last write wins) and how you would add versioning."],
  qa: { Beginner: [["★ What is your tech stack and why?", "Each tool with its reason."]], Intermediate: [["★ Walk me through one request.", "Action to response and UI update."]], Advanced: [["★ How would it handle 10,000 users?", "Indexes, pagination, caching, stateless servers, and measure first."]] },
  summary: ["Know the flow.", "Reason and alternative.", "Know your data."]
},
{
  id: "project.challenge", title: "Challenges, security and improvements",
  simple: ["Prepare one bug story, how you protected the app, and what you would improve."],
  subtopics: [
    ["STAR for bugs", ["Situation, task, action, result."], `"Save failed → found CORS error → set origin → fixed"`],
    ["Security", ["Login, permissions, validation, secrets."], `.env, hashed passwords`],
    ["Improvements", ["One limitation and a plan."], `"No offline mode yet; I would add caching."`]
  ],
  why: "Shows how you behave when things break.",
  analogy: "A doctor describing symptoms, tests, cause and cure.",
  syntax: `what I saw → how I checked → cause → fix → lesson`,
  examples: [["Bug story", `Saw: blank page after deploy.\nChecked: console → API URL was localhost.\nFix: environment variable.\nLesson: never hardcode URLs.`, "Short and concrete."], ["Improvement", `"Lists load everything; I will add pagination."`, "Honest and specific."]],
  mistakes: ["'I had no bugs.'", "A story without your actions.", "Claiming perfect security.", "Improvements like 'make it better'."],
  quiz: [
    ["Which answer to 'hardest bug' is strongest?", ["A specific cause, fix and lesson", "I never had bugs", "Everything was hard", "I copied a fix"], "Shows method.", ["Not believable.", "Vague.", "No understanding."]],
    ["STAR stands for?", ["Situation, Task, Action, Result", "Start, Test, Add, Run", "Stack, Tool, API, React", "Simple, True, Active, Ready"], "Story structure.", ["No.", "No.", "No."]],
    ["API keys in your project should be?", ["In environment variables, outside git", "In the frontend file", "In the README", "In the commit message"], "Secrets stay private.", ["Public.", "Public.", "Public."]],
    ["A good improvement answer names?", ["A real limitation and how to fix it", "Nothing", "Rewrite everything", "Only colours"], "Self awareness.", ["Looks unaware.", "Unrealistic.", "Too small."]],
    ["The most important part of the story?", ["What you did", "What others did wrong", "The weather", "The tool's history"], "They hire you.", ["Blame.", "Irrelevant.", "Irrelevant."]]
  ],
  outputs: [["Weak or strong: 'It didn't work and then it worked'?", `story`, "Weak: no cause, action or lesson."], ["'Is your app secure?' Good opening?", `"100% secure"`, "Better: list what you did and one thing still missing."]],
  exercise: { task: "Write one bug story with Saw, Checked, Fix and Lesson.", start: ``, checks: [[/saw/i, "Saw"], [/checked/i, "Checked"], [/fix/i, "Fix"], [/lesson/i, "Lesson"]], solution: `Saw: clicking Save did nothing.\nChecked: console showed a 400 error; request body was empty.\nFix: added the JSON header and body parser.\nLesson: read the network tab first.` },
  scenario: ["You used AI help while building. They ask about a part of the code.", "Be honest that you used help, and explain what the code does; learn every part before the interview."],
  qa: { Beginner: [["★ What challenges did you face?", "One real bug with STAR."]], Intermediate: [["★ How did you secure it?", "Auth, validation, secrets, permissions."]], Advanced: [["What would you do differently?", "A design decision you would change and why."]] },
  summary: ["One bug story.", "Your actions.", "Honest limits."]
}]});

LEVELS.push({ subject: "resume", level: 1, name: "Resume", topics: [
{
  id: "resume.structure", title: "One-page resume structure",
  simple: ["One clear page: contact and links, summary, skills, projects, experience, education."],
  subtopics: [
    ["Order for a fresher developer", ["Projects above experience when they match the job better."], `Name · Links · Skills · Projects · Experience · Education`],
    ["Links", ["GitHub, LinkedIn, live demos that open."], `github.com/yourname`],
    ["Format", ["PDF, simple single column, readable font."], `Name_Resume.pdf`]
  ],
  why: "Recruiters scan it in seconds.",
  analogy: "A shop window: best items in front.",
  syntax: `heading → short bullet points`,
  examples: [["Summary line", `Second-year CSE (AI) student building web apps with React and Node; previously UI/UX intern.`, "Who you are and what you do."], ["Skills", `Languages: JavaScript, SQL · Web: React, Node, Express · Tools: Git, Figma`, "Grouped, easy to scan."]],
  mistakes: ["Two or three pages.", "Skill bars or percentages.", "Broken links.", "Listing skills you cannot answer on."],
  quiz: [
    ["Ideal length for a student resume?", ["One page", "Four pages", "A paragraph", "No limit"], "Scanned quickly.", ["Too long.", "Too little.", "No."]],
    ["Skill percentage bars are?", ["Best avoided", "Required", "More accurate", "Preferred by screening software"], "Meaningless scale.", ["No.", "No.", "Often unreadable."]],
    ["Safest file format?", ["PDF", "PNG photo", "ZIP", "PPT"], "Keeps layout.", ["Hard to parse.", "No.", "No."]],
    ["For a developer role, what should be high up?", ["Skills and projects", "Hobbies", "School marks from class 5", "Address"], "Most relevant.", ["Low value.", "Irrelevant.", "Not needed."]],
    ["Listing a skill you barely know?", ["Risky: you may be asked", "Smart", "Required", "Harmless"], "Every item is fair game.", ["No.", "No.", "No."]]
  ],
  outputs: [["Good or bad: 'Objective: to get a job and grow'?", `objective line`, "Bad: says nothing about you."], ["Link opens a 404. Effect?", `demo link`, "Looks careless; test every link."]],
  exercise: { task: "Write your section headings in order.", start: ``, checks: [[/skills/i, "Skills"], [/projects/i, "Projects"], [/experience/i, "Experience"], [/education/i, "Education"]], solution: `Contact and links\nSummary\nSkills\nProjects\nExperience\nEducation` },
  scenario: ["You have design internships but want a developer role.", "Keep them short, highlighting UI work, and put coding projects first."],
  qa: { Beginner: [["★ Walk me through your resume.", "Now, past experience, projects, and why this role."]], Intermediate: [["★ Why development after design internships?", "Say what design taught you and what made you want to build."]], Advanced: [["How do you tailor it?", "Reorder skills and projects to match the job description."]] },
  summary: ["One page.", "Projects visible.", "Working links.", "Only real skills."]
},
{
  id: "resume.bullets", title: "Writing strong bullet points",
  simple: ["Start with an action verb, say what you did, with what, and the result."],
  subtopics: [
    ["Formula", ["Verb + what + how + result."], `Built a task app with React and Express, with login and search.`],
    ["Numbers", ["Only true ones."], `18 topics, 3 user roles`],
    ["Keywords", ["Use the job's words where true."], `REST API, responsive`]
  ],
  why: "Specific lines are believable and searchable.",
  analogy: "A headline that tells the story, not 'Some news'.",
  syntax: `Built / Designed / Improved + X + using Y + so that Z`,
  examples: [["Weak → strong", `"Responsible for website"\n→ "Built 5 responsive pages in HTML and CSS"`, "Action and detail."], ["Design role", `"Designed social posts in Figma following the brand guide"`, "Real and clear."]],
  mistakes: ["Invented numbers.", "'Worked on' and 'helped with' only.", "Long paragraphs.", "Spelling errors."],
  quiz: [
    ["Which bullet is best?", ["Built a REST API with Express for a notes app", "Worked on backend things", "Responsible for stuff", "Did coding"], "Verb, object, tool.", ["Vague.", "Vague.", "Vague."]],
    ["If you do not know the exact improvement number?", ["Do not invent it", "Guess big", "Write 90%", "Copy a friend's"], "It must be defensible.", ["Dishonest.", "Dishonest.", "Dishonest."]],
    ["A bullet should start with?", ["An action verb", "I think", "A date range", "An emoji"], "Direct.", ["Weak.", "Belongs to the header.", "Unprofessional."]],
    ["Why use words from the job description?", ["Screeners search for them", "To lie", "To fill space", "Required by law"], "Only where true.", ["No.", "No.", "No."]],
    ["A good bullet length?", ["One or two lines", "A full paragraph", "One word", "Half a page"], "Scannable.", ["Too long.", "Too little.", "Too long."]]
  ],
  outputs: [["Rewrite direction for 'Made a website'?", `bullet`, "Name the purpose, tech and one feature."], ["'Increased sales 300%' from a student project with no users?", `bullet`, "Remove it; it cannot be defended."]],
  exercise: { task: "Write two bullets for a project, each starting with a verb.", start: ``, checks: [[/^\s*[-•]?\s*(Built|Designed|Created|Developed|Added|Improved)/im, "Action verb"], [/(Built|Designed|Created|Developed|Added|Improved)[\s\S]*\n[\s\S]*(Built|Designed|Created|Developed|Added|Improved)/i, "Two bullets"], [/(React|HTML|CSS|JavaScript|Node|Express|SQL|MongoDB|Figma|Python)/i, "Names a tool"]], solution: `- Built a study site with HTML, CSS and JavaScript, with lessons and MCQs.\n- Added progress saving so wrong answers can be revised.` },
  scenario: ["An interviewer picks one bullet and digs in.", "Prepare a short story for every bullet: what, how, problem, result."],
  qa: { Beginner: [["★ What did you do in this internship?", "Two concrete tasks and one result."]], Intermediate: [["What are you most proud of on your resume?", "One item, why it mattered, your part."]], Advanced: [["Explain a gap or a change of field.", "State it simply and connect to what you learned."]] },
  summary: ["Verb first.", "Specific.", "True numbers.", "Know each line."]
}]});

LEVELS.push({ subject: "hr", level: 1, name: "HR", topics: [
{
  id: "hr.intro", title: "Introducing yourself",
  simple: ["Present, past, future: who you are now, what you have done, what you want next."],
  subtopics: [
    ["Shape", ["About 60 seconds.", "Link to the role."], `now → experience → project → why here`],
    ["Your story", ["Design and UI/UX work is a strength for frontend."], `"I design screens and now build them."`],
    ["Delivery", ["Slow down, pause, smile."], `practise aloud 5 times`]
  ],
  why: "The first impression, and usually the first question.",
  analogy: "A short map before the journey.",
  syntax: `"I am... I have... I built... I want..."`,
  examples: [["Template", `I am a second-year B.Tech CSE (AI) student at Newton School of Technology. I have interned in design, including UI/UX for a US company. I now build web apps; my recent one is [project]. I want to grow as a developer, which is why this role interests me.`, "Change the bracket to your real project."], ["Too long", `Born in..., school..., hobbies...`, "Not useful here."]],
  mistakes: ["Reciting the whole resume.", "Memorising word for word.", "No link to the role.", "Speaking very fast."],
  quiz: [
    ["A good order for an introduction?", ["Present, past, future", "Childhood to today", "Hobbies only", "Salary first"], "Clear flow.", ["Too long.", "Irrelevant.", "Wrong time."]],
    ["It should end with?", ["Why this role", "A weakness", "Silence", "A question about leave"], "Connects to them.", ["Not asked.", "Weak.", "Poor timing."]],
    ["If you blank in the middle?", ["Pause, breathe, continue", "Apologise repeatedly", "Leave", "Restart thrice"], "A short pause is normal.", ["Draws attention.", "No.", "Awkward."]],
    ["Best way to prepare?", ["Practise key points aloud", "Read silently once", "Memorise every word", "Do not prepare"], "Natural but ready.", ["Not enough.", "Sounds robotic.", "Risky."]],
    ["For your design background?", ["Present it as a strength", "Hide it", "Apologise for it", "Say it was useless"], "It helps UI work.", ["Gap appears.", "No.", "No."]]
  ],
  outputs: [["'Tell me about yourself' answered with family details. Good?", `answer`, "No: talk about study, work and goals."], ["Answer lasts 4 minutes. Fix?", `answer`, "Cut to present, past, future in about a minute."]],
  exercise: { task: "Write your introduction using: student, intern, built, want.", start: ``, checks: [[/student/i, "Now"], [/intern/i, "Experience"], [/built|build/i, "Project"], [/want|looking/i, "Goal"]], solution: `I am a CSE (AI) student. I have been a design intern. I built a study website. I want to work as a developer intern.` },
  scenario: ["The interviewer interrupts your introduction with a question.", "Answer it, then continue only if they want."],
  qa: { Beginner: [["★ Tell me about yourself.", "Present, past, future in a minute."]], Intermediate: [["Why did you choose computer science?", "A real moment or interest."]], Advanced: [["Where do you see yourself in three years?", "A realistic direction, such as a solid full-stack developer."]] },
  summary: ["Present, past, future.", "One minute.", "Link to role.", "Practise aloud."]
},
{
  id: "hr.strengths", title: "Strengths, weaknesses and motivation",
  simple: ["Give a real quality with proof; for weakness add what you are doing about it."],
  subtopics: [
    ["Strength", ["Quality + example."], `"I learn by building: I made..."`],
    ["Weakness", ["Real, not fatal, with action."], `"I get nervous speaking; I practise mock interviews."`],
    ["Why this company", ["Something specific about their product or role."], `read their site first`]
  ],
  why: "They check self awareness and interest.",
  analogy: "A product review with both sides is more believable.",
  syntax: `claim → example → impact / action`,
  examples: [["Strength", `"I notice UI details. In my design internships I fixed spacing and contrast before release."`, "Use your own true example."], ["Why them", `"Your product is used by students and I have built a study tool."`, "Specific."]],
  mistakes: ["'I am a perfectionist' cliché.", "No example.", "'I need money' as the whole answer.", "Criticising past employers."],
  quiz: [
    ["A strength answer needs?", ["An example", "Big adjectives", "A comparison with others", "Silence"], "Proof.", ["Empty.", "Unhelpful.", "No."]],
    ["A good weakness is?", ["Real, with steps to improve", "None at all", "I work too hard", "I hate teamwork"], "Honest and growing.", ["Not believable.", "Cliché.", "Damaging."]],
    ["'Why our company?' needs?", ["Research about them", "Any generic praise", "The salary", "Your commute"], "Shows interest.", ["Obvious.", "Not the point.", "Not the point."]],
    ["Asked about a bad past manager?", ["Stay neutral and say what you learned", "Criticise fully", "Invent praise wildly", "Refuse"], "Professional.", ["Risky.", "Insincere.", "Awkward."]],
    ["'Why should we hire you?' is best answered with?", ["What you can do for this role, with proof", "Because I need it", "Because others are worse", "I don't know"], "Value.", ["Weak.", "Arrogant.", "Weak."]]
  ],
  outputs: [["'My weakness is that I am too perfect.'", `answer`, "Sounds evasive."], ["'I want to learn here' and nothing else?", `answer`, "Add what you bring too."]],
  exercise: { task: "Write one weakness and what you are doing about it.", start: ``, checks: [[/weakness|sometimes|find it hard/i, "Names it"], [/so |I am (now )?(practi|working|learning)|to improve/i, "Action"]], solution: `My weakness is nervousness in interviews, so I am practising with mock questions every day.` },
  scenario: ["They ask your salary or stipend expectation.", "Give a researched range or say you are open and ask about their range."],
  qa: { Beginner: [["★ What are your strengths?", "Two, each with a short example."]], Intermediate: [["★ Why do you want this role?", "Their work, your skills, your goal."]], Advanced: [["How do you handle feedback?", "Listen, clarify, act; give an example from design reviews."]] },
  summary: ["Proof.", "Real weakness.", "Research them."]
},
{
  id: "hr.behaviour", title: "Teamwork, conflict and pressure",
  simple: ["Behaviour questions want a real story: what happened, what you did, how it ended."],
  subtopics: [
    ["STAR", ["Keep the action part longest."], `S, T, A, R`],
    ["Stories to prepare", ["Deadline, disagreement, mistake, learning something fast."], `4 stories cover most questions`],
    ["Tone", ["Own mistakes, no blaming."], `"I missed it; I added a checklist."`]
  ],
  why: "Past behaviour suggests future behaviour.",
  analogy: "Show a photo, not just a claim that you travelled.",
  syntax: `"Once, when... I... As a result..."`,
  examples: [["Deadline", `Two designs due the same day → asked which mattered first → delivered it, then the second next morning.`, "Communication shown."], ["Disagreement", `Different layout ideas → made both → tested with teammates → picked the clearer one.`, "Evidence over ego."]],
  mistakes: ["Hypothetical answers only.", "'We' for everything.", "No outcome.", "A story that blames others."],
  quiz: [
    ["Best response to disagreeing with a teammate?", ["Discuss with reasons or evidence", "Ignore them", "Do your own version secretly", "Complain at once"], "Constructive.", ["Causes problems.", "Breaks trust.", "Skips talking."]],
    ["You will miss a deadline. You should?", ["Tell early with a plan", "Stay quiet", "Submit broken work silently", "Blame the tool"], "Early notice helps.", ["Worse later.", "Damaging.", "Unhelpful."]],
    ["In STAR, which part is most important?", ["Action", "Situation", "The date", "The company name"], "Your behaviour.", ["Context only.", "Minor.", "Minor."]],
    ["When asked about a mistake?", ["Own it and show what changed", "Say you make none", "Blame someone", "Change subject"], "Maturity.", ["Not believable.", "No.", "Evasive."]],
    ["Learning a new tool quickly: good evidence?", ["What you built with it and how you learned", "I am very smart", "I watched a logo", "I will someday"], "Concrete.", ["Claim only.", "No.", "No."]]
  ],
  outputs: [["'We just managed somehow.'", `story`, "Missing your action and result."], ["A story with a lesson at the end is?", `story`, "Stronger: it shows growth."]],
  exercise: { task: "Write a STAR story (label the four parts).", start: ``, checks: [[/situation/i, "Situation"], [/task/i, "Task"], [/action/i, "Action"], [/result/i, "Result"]], solution: `Situation: a client changed the design late.\nTask: deliver by evening.\nAction: listed changes, did the important ones first and updated them.\nResult: delivered on time and the rest the next day.` },
  scenario: ["You have no team coding experience.", "Use a real design internship or college team story; say it honestly."],
  qa: { Beginner: [["★ Describe a time you worked in a team.", "STAR with your role."]], Intermediate: [["★ How do you handle pressure?", "Prioritise, break down, communicate; with an example."]], Advanced: [["Tell me about a failure.", "A real one, your part, the change."]] },
  summary: ["Real stories.", "Your actions.", "Outcome and lesson."]
},
{
  id: "hr.closing", title: "Unknown questions, your questions and remote work",
  simple: ["It is fine not to know. Explain how you would find out. Always have a question for them."],
  subtopics: [
    ["Not knowing", ["Say what you do know, then how you would check."], `"I haven't used it; I think it is..., I would verify in the docs."`],
    ["Your questions", ["About work, team, mentoring, success."], `"What would I work on in the first month?"`],
    ["Remote", ["Quiet place, updates, asking early."], `daily short status`]
  ],
  why: "The ending is remembered, and remote teams need clear communicators.",
  analogy: "A good guest thanks the host and asks to meet again.",
  syntax: `thank → ask → confirm next step`,
  examples: [["Honest answer", `"I don't know closures in that language, but in JavaScript they work like this..."`, "Shows reasoning."], ["Question", `"How do interns get code feedback here?"`, "Shows you want to grow."]],
  mistakes: ["Bluffing.", "No questions.", "Asking only about leave.", "Untested camera and mic."],
  quiz: [
    ["You do not know an answer. Best?", ["Say so and reason aloud", "Make up facts", "Stay silent", "End the call"], "Honest problem solving.", ["Caught easily.", "No signal.", "No."]],
    ["A strong question to ask them?", ["What does success look like for this intern?", "Can I skip meetings?", "Do you check attendance strictly?", "No questions"], "Goal focused.", ["Poor signal.", "Poor signal.", "Missed chance."]],
    ["When stuck on a remote task?", ["Try, then ask early with details", "Wait a week", "Hide it", "Guess and ship"], "Keeps work moving.", ["Delays.", "Worse.", "Risky."]],
    ["Before a video interview?", ["Test camera, mic and internet", "Nothing", "Join late", "Use a noisy cafe"], "Avoid surprises.", ["Risky.", "Bad.", "Bad."]],
    ["After the interview?", ["A short thank-you message is good", "Message hourly", "Post complaints", "Demand a result"], "Polite.", ["Pushy.", "Harmful.", "Pushy."]]
  ],
  outputs: [["'Any questions?' 'No.'", `ending`, "Shows low interest."], ["A good status update includes?", `"done X, doing Y, blocked on Z"`, "Progress, plan and blockers."]],
  exercise: { task: "Write two questions you would ask the interviewer.", start: ``, checks: [[/\?[\s\S]*\?/, "Two questions"], [/(team|learn|feedback|month|success|work)/i, "About the work"]], solution: `What would I work on in my first month?\nHow does the team give feedback to interns?` },
  scenario: ["Your internet drops mid interview.", "Rejoin, apologise once briefly, and continue; keep a phone hotspot ready."],
  qa: { Beginner: [["★ Do you have any questions for us?", "Ask about work and mentoring."]], Intermediate: [["★ How will you manage remote work with college?", "State real hours and a routine."]], Advanced: [["When can you start and how many hours?", "Answer exactly and truthfully."]] },
  summary: ["Don't bluff.", "Ask questions.", "Communicate early."]
}]});
