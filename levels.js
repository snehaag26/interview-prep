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

function levelsPage(subject) {
  const s = subjectSummary(subject.id);
  const bar = el("i"); bar.style.width = s.mastery + "%";
  const rows = [["Topics completed", `${s.done} of ${s.total}`], ["Topics remaining", s.total - s.done], ["Lessons studied", s.lessons],
    ["Questions attempted", s.attempted], ["Accuracy", s.accuracy], ["Weak topics", s.weak.join(", ") || "none"],
    ["Revision due", s.due.join(", ") || "none"], ["Overall mastery", s.mastery + "%"]];
  return [
    h2(`${subject.icon} ${subject.name}`),
    card(el("table", {}, rows.map(([k, v]) => el("tr", {}, el("td", { textContent: k }), el("td", { textContent: v })))),
      el("div", { className: "bar" }, bar)),
    levelsFor(subject.id).map(l => [h2(`Level ${l.level}: ${l.name}`), l.topics.map((t, i) => {
      const p = topicProgress(t);
      return el("a", { className: "topic", href: `subject.html?s=${subject.id}&t=${t.id}` },
        el("b", { textContent: `${i + 1}. ${t.title}` }),
        el("span", { textContent: `${p.status} · MCQ ${p.mastered}/${p.qs.length}` }));
    })]),
    (PLANNED[subject.id] || []).map(([name, topics], i) => [h2(`Level ${i + 2}: ${name}`),
      card(el("p", { className: "note", textContent: `Being written next: ${topics.join(" · ")}` }))])
  ];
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

function topicPage(subject, level, t) {
  const practice = el("div");
  const open = () => {
    if (!S.read[t.id]) return practice.replaceChildren(card(el("p", { className: "center", textContent: "Tick 'I studied this lesson' to open the MCQs." })));
    const status = el("p", { className: "note center", role: "status" });
    const holder = el("div");
    const paint = () => {
      const p = topicProgress(t);
      status.textContent = `${p.mastered} of ${p.qs.length} correct. ${p.goal} needed to complete. ${p.status}.`;
    };
    const draw = all => {
      const qs = topicQuestions(t);
      const left = all ? qs : qs.filter(q => !S.ok[q.id]);
      if (!left.length) holder.replaceChildren(card(el("p", { className: "center", textContent: "All MCQs answered correctly 🎀" }),
        el("div", { className: "row" }, btn("Revise all again", () => draw(true)))));
      else holder.replaceChildren(quiz(left, () => {
        S.revised[t.id] = Date.now();
        const p = topicProgress(t);
        return { ok: p.complete, text: p.complete ? "Topic complete 🎀" : "Not yet. The missed ones will come back.", extra: btn("Next round", () => draw(false)) };
      }));
      paint();
    };
    holder.onchange = paint;
    draw(topicProgress(t).due);
    practice.replaceChildren(status, holder);
  };
  const box = el("input", { type: "checkbox", checked: !!S.read[t.id] });
  box.onchange = () => { S.read[t.id] = box.checked; save(); open(); };
  open();

  const part = (title, ...body) => card(el("h3", { textContent: title }), ...body);
  const base = subject;
  const i = level.topics.indexOf(t), following = level.topics[i + 1];
  return [
    el("p", { className: "center" }, el("a", { href: `subject.html?s=${subject.id}`, textContent: `← ${subject.name} topics` })),
    h2(t.title),
    part("Simple explanation", t.simple.map(x => el("p", { textContent: x }))),
    part("Why it exists", el("p", { textContent: t.why })),
    part("Real-world analogy", el("p", { textContent: t.analogy })),
    part("Syntax", el("pre", { textContent: t.syntax })),
    part("Examples", t.examples.map(([name, code, note]) => [el("h3", { textContent: name }), el("pre", { textContent: code }), el("p", { textContent: note })]).flat()),
    part("Common mistakes", list(t.mistakes)),
    part("Real interview scenario", el("p", { textContent: t.scenario[0] }),
      el("details", {}, el("summary", { textContent: "How to answer" }), el("p", { textContent: t.scenario[1] }))),
    part("Quick revision", list(t.summary)),
    card(el("label", { className: "done" }, box, "I studied this lesson")),
    h2("MCQs"), practice,
    h2("What will you see?"),
    t.outputs.map(([q, code, answer]) => {
      const reveal = el("div", { hidden: true }, preview(code), el("p", { textContent: answer }));
      return card(el("p", { textContent: q }), el("pre", { textContent: code }),
        el("div", { className: "row" }, btn("Show output", () => reveal.hidden = !reveal.hidden)), reveal);
    }),
    h2("Coding exercise"), exerciseCard(`${t.id}.code`, t.exercise),
    h2("Interview questions (★ asked often)"),
    Object.entries(t.qa).map(([levelName, items]) => [el("p", { className: "note center", textContent: levelName }), items.map(([q, a]) => answerBox(q, a))]),
    (t.oldWritten || []).map(n => {
      const item = TOPICS.find(x => x.id === base.id).written[n];
      return sayCard(`${base.id}-w${n}`, item);
    }),
    following ? next(`Next topic: ${following.title}`, `subject.html?s=${subject.id}&t=${following.id}`)
      : next(`Back to ${subject.name}`, `subject.html?s=${subject.id}`)
  ];
}
