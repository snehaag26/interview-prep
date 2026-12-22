// Content checks. Run with: node tests/check.js
const fs = require("fs"), path = require("path"), root = path.join(__dirname, "..");
const read = f => fs.readFileSync(path.join(root, f), "utf8");
const files = ["data.js", "css.js", "javascript.js", "react.js", "backend.js", "sql.js", "dsa.js"];
const levels = fs.readdirSync(path.join(root, "content")).map(f => "content/" + f);
const code = files.map(read).join("\n") + "\nconst LEVELS = [], WRONG_NOTES = {};\n" + levels.map(read).join("\n") + "\nreturn { TOPICS, LEVELS, WRONG_NOTES };";
const { TOPICS, LEVELS, WRONG_NOTES } = new Function(code)();
const errors = [], seen = new Set(), ids = new Set();
const unique = q => { const k = q.toLowerCase(); if (seen.has(k)) errors.push("Repeated question: " + q); seen.add(k); };
TOPICS.forEach(t => t.quiz.forEach(([q, o]) => { unique(q); if (new Set(o).size !== 4) errors.push("Needs 4 different options: " + q); }));
for (const l of LEVELS) for (const t of l.topics) {
  if (ids.has(t.id)) errors.push("Repeated topic id " + t.id); ids.add(t.id);
  for (const key of ["simple", "why", "analogy", "syntax", "examples", "mistakes", "quiz", "outputs", "exercise", "scenario", "qa", "summary"])
    if (!t[key]) errors.push(`${t.id} is missing ${key}`);
  if (t.examples.length < 2) errors.push(t.id + " needs 2 examples");
  for (const [q, o, why, wrong] of t.quiz) { unique(q); if (new Set(o).size !== 4 || !why || wrong?.length !== 3) errors.push("Incomplete MCQ: " + q); }
  for (const i of t.oldQuiz || []) if (WRONG_NOTES[`${l.subject}-${i}`]?.length !== 3) errors.push(`Missing wrong notes for ${l.subject}-${i}`);
  console.log(t.id, "MCQs:", t.quiz.length + (t.oldQuiz || []).length);
}
console.log(errors.length ? errors.join("\n") : "All checks passed");
process.exit(errors.length ? 1 : 0);
