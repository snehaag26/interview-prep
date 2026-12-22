// Levels, topic pages and honest progress tracking.
const LEVELS = [];
const WRONG_NOTES = {};

// Planned levels that are not written yet.
const PLANNED = {
  html: [["Meaning and accessibility", ["Semantic HTML", "Meta tags and SEO", "Accessibility and ARIA", "Data attributes"]],
         ["Forms", ["Forms and input types", "Form validation"]],
         ["Media and behaviour", ["Images, audio, video, iframe", "HTML5 features", "Async vs defer", "DOM fundamentals"]]]
};

const levelsFor = id => LEVELS.filter(l => l.subject === id).sort((a, b) => a.level - b.level);
const movedQuiz = id => new Set(levelsFor(id).flatMap(l => l.topics).flatMap(t => (t.oldQuiz || []).map(i => `${id}-${i}`)));
const movedWritten = id => new Set(levelsFor(id).flatMap(l => l.topics).flatMap(t => t.oldWritten || []));

function topicQuestions(t) {
  const subject = t.id.split(".")[0];
  const base = TOPICS.find(x => x.id === subject);
  const old = (t.oldQuiz || []).map(i => {
    const [q, options, why] = base.quiz[i];
    return { id: `${subject}-${i}`, q, options, why, wrong: WRONG_NOTES[`${subject}-${i}`] };
  });
  return [...old, ...t.quiz.map(([q, options, why, wrong], i) => ({ id: `${t.id}.q${i}`, q, options, why, wrong }))];
}

// Attempts and correct answers. Older answers are counted once.
function stat(id) {
  if (S.stats[id]) return S.stats[id];
  return S.ok[id] ? { a: 1, c: 1 } : S.wrong[id] ? { a: 1, c: 0 } : { a: 0, c: 0 };
}

function topicProgress(t) {
  const qs = topicQuestions(t);
  const stats = qs.map(q => stat(q.id));
  const attempts = stats.reduce((n, s) => n + s.a, 0);
  const correct = stats.reduce((n, s) => n + s.c, 0);
  const mastered = qs.filter(q => S.ok[q.id]).length;
  const goal = Math.ceil(qs.length * PASS);
  const read = !!S.read[t.id];
  const complete = read && mastered >= goal;
  const accuracy = attempts ? Math.round(correct / attempts * 100) : null;
  const weak = attempts >= 3 && accuracy < 70;
  const last = S.revised[t.id];
  const due = complete && last && Date.now() - last > 3 * 864e5;
  const status = !read && !attempts ? "Not started" : weak ? "Weak" : due ? "Revision due" : complete ? "Complete" : "In progress";
  return { qs, attempted: stats.filter(s => s.a).length, attempts, correct, mastered, goal, read, complete, accuracy, weak, due, status };
}

function subjectSummary(id) {
  const topics = levelsFor(id).flatMap(l => l.topics);
  const planned = (PLANNED[id] || []).reduce((n, [, list]) => n + list.length, 0);
  const all = topics.map(t => ({ t, p: topicProgress(t) }));
  const attempts = all.reduce((n, x) => n + x.p.attempts, 0);
  const correct = all.reduce((n, x) => n + x.p.correct, 0);
  const done = all.filter(x => x.p.complete).length;
  const total = topics.length + planned;
  return {
    total, done, lessons: all.filter(x => x.p.read).length,
    attempted: all.reduce((n, x) => n + x.p.attempted, 0),
    accuracy: attempts ? Math.round(correct / attempts * 100) + "%" : "no answers yet",
    weak: all.filter(x => x.p.weak).map(x => x.t.title),
    due: all.filter(x => x.p.due).map(x => x.t.title),
    mastery: total ? Math.round(done / total * 100) : 0
  };
}

const preview = code => {
  const f = el("iframe", { className: "preview", title: "Result of the code" });
  f.setAttribute("sandbox", ""); // runs no scripts
  f.srcdoc = code;
  return f;
};

function exerciseCard(id, x) {
  const code = el("textarea", { rows: 9, value: S.say[id] ?? x.start, spellcheck: false });
  code.setAttribute("aria-label", x.task);
  code.oninput = () => { S.say[id] = code.value; save(); };
  const out = el("div");
  const check = btn("Run and check", () => {
    const doc = new DOMParser().parseFromString(code.value, "text/html");
    out.replaceChildren(preview(code.value), ...x.checks.map(([sel, label]) => {
      const ok = !!doc.querySelector(sel);
      return el("div", { className: ok ? "pass" : "fail", textContent: `${ok ? "✓" : "✗"} ${label}` });
    }));
  }, "main");
  const solution = el("pre", { textContent: x.solution, hidden: true });
  return card(el("p", { textContent: x.task }), code,
    el("div", { className: "row" }, check, btn("Show solution", () => solution.hidden = !solution.hidden)), out, solution);
}

const answerBox = (question, answer) => el("details", { className: "card" }, el("summary", { textContent: question }), el("p", { textContent: answer }));

