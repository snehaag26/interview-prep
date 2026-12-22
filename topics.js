// Revision view: subject -> list of topics -> notes, MCQs and questions. Nothing is locked.
// Each row: [lesson index or level topic id, MCQ indexes, written question indexes]
const MAP = {
  html: [["html.document", [1], [2]], ["html.elements", [], []], ["html.display", [], []], ["html.lists-tables", [], []],
    [3, [5, 6, 7], [1]], [4, [9], [5]], [5, [10, 11], [10]], [6, [12, 13, 14, 15], [3]], [7, [16, 17, 24], [11]], [9, [19, 20], [6, 7, 9]], [10, [22, 23], [8]]],
  css: [[0, [6], [7]], [1, [0, 1, 2, 18], [1]], [2, [3, 4, 5], [0]], [3, [7, 8, 19], [3]], [4, [9, 10], [5]], [5, [11, 12], [2]], [6, [13, 14], [4, 6]], [7, [15, 16, 17], [8]]],
  js: [[0, [0, 1], [0]], [1, [2, 3, 4], [6]], [2, [5, 6], [1]], [3, [7], [7]], [4, [8, 9, 10, 11], [4]], [5, [12, 13, 14], [5]], [6, [15, 17, 18], [3]], [7, [16], [2]], [8, [19, 20], [8]]],
  react: [[0, [0, 1, 14], [8]], [1, [2, 3, 4], [0]], [2, [5, 18], [2]], [3, [6, 7], [9]], [4, [8, 9], [1, 6]], [5, [10, 11, 12, 13, 19], [5, 7]], [6, [15, 16, 17], [3, 4]]],
  backend: [[0, [0, 1, 2, 3], [0]], [1, [4, 5, 18], [8]], [2, [6, 7], [2]], [3, [8], [1]], [4, [9, 10, 11, 12, 13, 14], [3, 4, 5]], [5, [15, 16, 17], [6]], [6, [19], [7]]],
  sql: [[0, [5, 6, 15, 18], [8]], [1, [1, 2, 17], [9]], [2, [0, 7], [0, 3]], [3, [3, 4], [1]], [4, [12, 13], [2]], [5, [8, 9, 10, 11], [4, 5, 7]], [6, [14, 16, 19], [6]]],
  dsa: [[0, [], [0]], [1, [0, 1, 19], [8]], [2, [2, 13, 15, 18], [1]], [3, [7, 8, 16, 17], [2, 3, 5]], [4, [5, 6, 9, 14], [4, 7]], [5, [3, 4, 10, 11, 12], [6]]]
};

function topicsOf(s) {
  return MAP[s.id].map(([key, mcqs, written], n) => {
    const level = typeof key === "string" ? levelsFor(s.id).flatMap(l => l.topics).find(t => t.id === key) : null;
    const lesson = level ? null : s.lesson[key];
    const own = mcqs.map(i => {
      const [q, options, why] = s.quiz[i];
      return { id: `${s.id}-${i}`, q, options, why, wrong: WRONG_NOTES[`${s.id}-${i}`] };
    });
    const asked = [...(level?.oldWritten || []), ...written].map(i => ({ id: `${s.id}-w${i}`, item: s.written[i] }));
    return { n, level, lesson, title: (level || lesson).title, mcqs: [...(level ? topicQuestions(level) : []), ...own], asked };
  });
}

const score = list => `${list.filter(q => S.ok[q.id]).length}/${list.length}`;

function mcqBlock(list) {
  const holder = el("div");
  const draw = all => {
    const left = all ? list : list.filter(q => !S.ok[q.id]);
    if (!left.length) return holder.replaceChildren(card(el("p", { className: "center", textContent: list.length ? "All answered correctly 🎀" : "No MCQs here." }),
      list.length ? el("div", { className: "row" }, btn("Revise again", () => draw(true))) : null));
    holder.replaceChildren(quiz(left, n => ({ ok: n === left.length, text: n === left.length ? "All correct 🎀" : "Read why, then try the missed ones.",
      extra: btn("Next round", () => draw(false)) })));
  };
  draw(false);
  return holder;
}

function notes(t) {
  const part = (title, ...body) => card(el("h3", { textContent: title }), ...body);
  if (t.lesson) return [part("Revision notes", el("p", { textContent: t.lesson.text }), list(t.lesson.points),
    el("pre", { textContent: t.lesson.code }), el("p", { className: "tip", textContent: "Interview tip: " + t.lesson.tip }))];
  const x = t.level;
  return [part("Revision notes", list(x.summary), el("pre", { textContent: x.syntax })), part("Common mistakes", list(x.mistakes))];
}

function extras(t) {
  const x = t.level;
  if (!x) return null;
  return el("details", { className: "earlier" }, el("summary", { textContent: "More practice: full explanation, output and coding" }),
    card(x.simple.map(p => el("p", { textContent: p }))),
    ...x.outputs.map(([q, code, answer]) => card(el("p", { textContent: q }), el("pre", { textContent: code }),
      el("details", {}, el("summary", { textContent: "Show answer" }), preview(code), el("p", { textContent: answer })))),
    exerciseCard(`${x.id}.code`, x.exercise));
}

function subject() {
  const params = new URLSearchParams(location.search);
  const s = TOPICS.find(x => x.id === params.get("s")) || TOPICS[0];
  const topics = topicsOf(s);
  const url = n => `subject.html?s=${s.id}&t=${n}`;
  const t = params.has("t") ? topics[Number(params.get("t"))] : null;
  if (!t) return [h2(`${s.icon} ${s.name}: pick a topic`), topics.map(x => el("a", { className: "topic", href: url(x.n) },
    el("b", { textContent: `${x.n + 1}. ${x.title}` }),
    el("span", { textContent: `MCQ ${score(x.mcqs)} · Questions ${x.asked.length + Object.values(x.level?.qa || {}).flat().length}` })))];
  const qa = Object.values(t.level?.qa || {}).flat();
  return [
    el("p", { className: "center" }, el("a", { href: `subject.html?s=${s.id}`, textContent: `← All ${s.name} topics` })),
    h2(t.title), notes(t),
    h2("MCQs"), mcqBlock(t.mcqs),
    h2("Questions"), qa.map(([q, a]) => answerBox(q, a)), t.asked.map(a => sayCard(a.id, a.item)),
    extras(t),
    t.n + 1 < topics.length ? next(`Next: ${topics[t.n + 1].title}`, url(t.n + 1)) : next(`Back to ${s.name}`, `subject.html?s=${s.id}`)
  ];
}
