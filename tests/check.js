// Content checks. Run with: node tests/check.js
const fs = require("fs"), path = require("path"), root = path.join(__dirname, "..");
const read = f => fs.readFileSync(path.join(root, f), "utf8");
const files = ["data.js", "css.js", "javascript.js", "react.js", "backend.js", "sql.js", "dsa.js", "modules.js"];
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
  // every solution must pass its own checks, and the starter must not
  const passes = src => t.exercise.checks.every(([s]) => s instanceof RegExp ? s.test(src) : true);
  if (!passes(t.exercise.solution)) errors.push(t.id + " solution fails its own check");
  if (t.exercise.checks.every(([s]) => s instanceof RegExp) && passes(t.exercise.start)) errors.push(t.id + " starter already passes");
}
const MAP = new Function(read("topics.js").split("function topicsOf")[0] + "return MAP;")();
for (const s of TOPICS) {
  const lv = LEVELS.filter(l => l.subject === s.id).flatMap(l => l.topics);
  const q = [...MAP[s.id].flatMap(r => r[1]), ...lv.flatMap(x => x.oldQuiz || [])], w = [...MAP[s.id].flatMap(r => r[2]), ...lv.flatMap(x => x.oldWritten || [])];
  for (const [list, all, name] of [[q, s.quiz, "MCQ"], [w, s.written, "written"]])
    all.forEach((_, i) => { const n = list.filter(x => x === i).length; if (n !== 1) errors.push(`${s.id} ${name} ${i} is in ${n} topics`); });
}
console.log(errors.length ? errors.join("\n") : "All checks passed");
process.exit(errors.length ? 1 : 0);
