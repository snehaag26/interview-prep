// Revision view: subject -> list of topics -> notes, MCQs and questions. Nothing is locked.
// Each row: [lesson index or level topic id, MCQ indexes, written question indexes]
const MAP = {
  html: [["html.document", [], []], ["html.elements", [], []], ["html.display", [], []], ["html.lists-tables", [], []], ["html.semantic", [], []], ["html.meta", [], []], ["html.a11y", [], []], ["html.data", [], []], ["html.forms", [], []], ["html.validation", [], []], ["html.media", [], []], ["html.html5", [], []], ["html.scripts", [], []], ["html.dom", [], []]],
  css: [["css.selectors", [], []], ["css.cascade", [], []], ["css.box", [], []], ["css.display", [], []], ["css.position", [], []], ["css.stacking", [], []], ["css.flex", [], []], ["css.grid", [], []], ["css.units", [], []], ["css.responsive", [], []], ["css.media", [], []], ["css.typography", [], []], ["css.pseudo", [], []], ["css.transitions", [], []], ["css.transforms", [], []], ["css.variables", [], []], ["css.bem", [], []], ["css.tailwind", [], []]],
  js: [["js.variables", [], []], ["js.types", [], []], ["js.operators", [], []], ["js.loops", [], []], ["js.functions", [], []], ["js.callbacks", [], []], ["js.arrays", [], []], ["js.objects", [], []], ["js.destructuring", [], []], ["js.scope", [], []], ["js.closures", [], []], ["js.context", [], []], ["js.this", [], []], ["js.bind", [], []], ["js.prototypes", [], []], ["js.classes", [], []], ["js.modules", [], []], ["js.copy", [], []], ["js.dom", [], []], ["js.events", [], []], ["js.eventloop", [], []], ["js.promises", [], []], ["js.async", [], []], ["js.errors", [], []], ["js.debounce", [], []], ["js.storage", [], []], ["js.fetch", [], []], ["js.http", [], []], ["js.rest", [], []], ["js.rendering", [], []]],
  react: [["react.intro", [], []], ["react.vdom", [], []], ["react.jsx", [], []], ["react.components", [], []], ["react.props", [], []], ["react.state", [], []], ["react.events", [], []], ["react.conditional", [], []], ["react.lists", [], []], ["react.forms", [], []], ["react.lifting", [], []], ["react.effect", [], []], ["react.api", [], []], ["react.ref", [], []], ["react.context", [], []], ["react.memo", [], []], ["react.hookrules", [], []], ["react.custom", [], []], ["react.router", [], []], ["react.redux", [], []], ["react.performance", [], []], ["react.errors", [], []], ["react.rendering", [], []], ["react.nextjs", [], []]],
  backend: [["backend.clientserver", [], []], ["backend.node", [], []], ["backend.eventloop", [], []], ["backend.npm", [], []], ["backend.modules", [], []], ["backend.express", [], []], ["backend.routing", [], []], ["backend.middleware", [], []], ["backend.reqres", [], []], ["backend.rest", [], []], ["backend.crud", [], []], ["backend.status", [], []], ["backend.postman", [], []], ["backend.mongodb", [], []], ["backend.mongocrud", [], []], ["backend.indexes", [], []], ["backend.mongoose", [], []], ["backend.auth", [], []], ["backend.hashing", [], []], ["backend.jwt", [], []], ["backend.cookies", [], []], ["backend.security", [], []], ["backend.attacks", [], []], ["backend.mvc", [], []], ["backend.errors", [], []], ["backend.pagination", [], []], ["backend.uploads", [], []], ["backend.deploy", [], []]],
  sql: [["sql.dbms", [], []], ["sql.keys", [], []], ["sql.constraints", [], []], ["sql.commands", [], []], ["sql.select", [], []], ["sql.filters", [], []], ["sql.null", [], []], ["sql.aggregates", [], []], ["sql.groupby", [], []], ["sql.joins", [], []], ["sql.subqueries", [], []], ["sql.union", [], []], ["sql.case", [], []], ["sql.exists", [], []], ["sql.cte", [], []], ["sql.window", [], []], ["sql.ranking", [], []], ["sql.normalization", [], []], ["sql.indexing", [], []], ["sql.transactions", [], []], ["sql.nosql", [], []], ["sql.analysis", [], []]],
  dsa: [["dsa.complexity", [], []], ["dsa.bigo", [], []], ["dsa.arrays", [], []], ["dsa.strings", [], []], ["dsa.hashmaps", [], []], ["dsa.sets", [], []], ["dsa.searching", [], []], ["dsa.sorting", [], []], ["dsa.twopointers", [], []], ["dsa.window", [], []], ["dsa.prefix", [], []], ["dsa.recursion", [], []], ["dsa.stack", [], []], ["dsa.queue", [], []], ["dsa.linkedlist", [], []], ["dsa.trees", [], []], ["dsa.bst", [], []], ["dsa.traversal", [], []], ["dsa.backtracking", [], []], ["dsa.graphs", [], []], ["dsa.heaps", [], []], ["dsa.dp", [], []]],
  project: [["project.pitch", [], []], ["project.deep", [], []], ["project.challenge", [], []]],
  resume: [["resume.structure", [], []], ["resume.bullets", [], []]],
  hr: [["hr.intro", [], []], ["hr.strengths", [], []], ["hr.behaviour", [], []], ["hr.closing", [], []]],
  oop: [["oop.classes", [], []], ["oop.encapsulation", [], []], ["oop.inheritance", [], []], ["oop.solid", [], []]],
  dbms: [["dbms.er", [], []], ["dbms.concurrency", [], []], ["dbms.objects", [], []], ["dbms.recovery", [], []]],
  os: [["os.process", [], []], ["os.scheduling", [], []], ["os.sync", [], []], ["os.memory", [], []]],
  networks: [["networks.models", [], []], ["networks.tcpudp", [], []], ["networks.dns", [], []], ["networks.https", [], []]],
  git: [["git.basics", [], []], ["git.branches", [], []], ["git.github", [], []], ["git.undo", [], []]],
  debug: [["debug.method", [], []], ["debug.devtools", [], []], ["debug.fullstack", [], []]],
  testing: [["testing.types", [], []], ["testing.writing", [], []]],
  deploy: [["deploy.hosting", [], []], ["deploy.cicd", [], []], ["deploy.docker", [], []]]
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

const part = (title, ...body) => card(el("h3", { textContent: title }), ...body);
const code = c => el("pre", { textContent: c });

// Level topics are full lessons; the rest are still short revision notes.
function notes(t) {
  if (t.lesson) return [part("Revision notes", el("p", { textContent: t.lesson.text }), list(t.lesson.points),
    code(t.lesson.code), el("p", { className: "tip", textContent: "Interview tip: " + t.lesson.tip }))];
  const x = t.level;
  return [
    part("Simple explanation", ...x.simple.map(p => el("p", { textContent: p }))),
    ...(x.subtopics || []).map(([name, points, sample]) => part(name, list(points), code(sample))),
    part("Why it exists", el("p", { textContent: x.why })),
    part("Real-world analogy", el("p", { textContent: x.analogy })),
    part("Syntax", code(x.syntax)),
    part("Examples", ...x.examples.flatMap(([name, sample, note]) => [el("h3", { textContent: name }), code(sample), el("p", { textContent: note })])),
    part("Common mistakes", list(x.mistakes)),
    part("Real interview scenario", el("p", { textContent: x.scenario[0] }),
      el("details", {}, el("summary", { textContent: "How to answer" }), el("p", { textContent: x.scenario[1] }))),
    part("Quick revision", list(x.summary))
  ];
}

function practice(t) {
  const x = t.level;
  if (!x) return [];
  return [h2(/^(project|resume|hr)\./.test(x.id) ? "Quick check" : "What will you see?"),
    ...x.outputs.map(([q, sample, answer]) => card(el("p", { textContent: q }), code(sample),
      el("details", {}, el("summary", { textContent: "Show answer" }), /^(html|css|js|dsa|oop)\./.test(x.id) && hasResult(sample) ? preview(sample) : null, el("p", { textContent: answer })))),
    h2("Coding exercise"), exerciseCard(`${x.id}.code`, x.exercise)];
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
  return [
    el("p", { className: "center" }, el("a", { href: `subject.html?s=${s.id}`, textContent: `← All ${s.name} topics` })),
    h2(t.title), notes(t),
    h2("MCQs"), mcqBlock(t.mcqs),
    practice(t),
    h2("Interview questions (★ asked often)"),
    Object.entries(t.level?.qa || {}).map(([name, items]) => [el("p", { className: "note center", textContent: name }), items.map(([q, a]) => answerBox(q, a))]),
    t.asked.map(a => sayCard(a.id, a.item)),
    t.n + 1 < topics.length ? next(`Next: ${topics[t.n + 1].title}`, url(t.n + 1)) : next(`Back to ${s.name}`, `subject.html?s=${s.id}`)
  ];
}
