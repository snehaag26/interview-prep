// Shared by every page. Progress is saved only in this browser (localStorage).
const KEY = "study-diary";
let S;
try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { S = {}; }
S.say ||= {}; S.wrong ||= {}; S.project ||= {}; S.read ||= {}; S.ok ||= {}; S.spoken ||= {};
const save = () => localStorage.setItem(KEY, JSON.stringify(S));
const main = document.getElementById("main");

function el(tag, props = {}, ...kids) {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...kids.flat().filter(k => k != null));
  return n;
}
const card = (...k) => el("div", { className: "card" }, ...k);
const h2 = text => el("h2", { textContent: text });
const btn = (text, onclick, cls = "") => el("button", { type: "button", textContent: text, onclick, className: cls });
const link = (text, href) => el("a", { className: "button", href, textContent: text });
const next = (text, href) => el("div", { className: "row" }, link(text, href));
const list = items => el("ul", {}, items.map(t => el("li", { textContent: t })));
const questions = t => t.quiz.map(([q, options, why], i) => ({ id: `${t.id}-${i}`, q, options, why }));
const mastered = t => questions(t).filter(q => S.ok[q.id]).length;
const goal = t => Math.ceil(t.quiz.length * PASS);
// Multiple choice. Calls onScore(score) and returns the result message to show.
function quiz(items, onScore) {
  const box = el("div");
  const draw = () => {
    const cards = items.map((item, i) => {
      const inputs = [...item.options].sort(() => Math.random() - .5).map(o => {
        const input = el("input", { type: "radio", name: item.id, value: o });
        return { input, label: el("label", { className: "opt" }, input, el("span", { textContent: o })) };
      });
      const explain = el("p", { className: "why", textContent: item.why, hidden: true });
      const node = card(el("fieldset", {}, el("legend", { textContent: `${i + 1}. ${item.q}` }), inputs.map(x => x.label)), explain);
      return { item, node, inputs, explain };
    });
    const message = el("p", { className: "note center", role: "status" });
    const result = el("div", { role: "status" });
    const check = btn("Check my answers", () => {
      const chosen = c => c.inputs.find(o => o.input.checked)?.input.value;
      const left = cards.filter(c => !chosen(c)).length;
      if (left) { message.textContent = `${left} question${left > 1 ? "s" : ""} still unanswered.`; return; }
      let score = 0;
      for (const c of cards) {
        const answer = c.item.options[0];
        for (const { input, label } of c.inputs) {
          input.disabled = true;
          if (input.value === answer) label.classList.add("right");
          else if (input.checked) label.classList.add("wrong");
        }
        if (chosen(c) === answer) { score++; delete S.wrong[c.item.id]; S.ok[c.item.id] = true; }
        else S.wrong[c.item.id] = true;
        c.explain.hidden = false;
      }
      const { ok, text, extra } = onScore(score); save();
      result.replaceChildren(el("div", { className: "card result" + (ok ? " passed" : "") },
        el("b", { textContent: `${score} / ${cards.length}` }), el("p", { textContent: text }),
        el("div", { className: "row" }, extra)));
      message.textContent = ""; check.hidden = true;
      result.scrollIntoView({ block: "center" });
    }, "main");
    box.replaceChildren(...cards.map(c => c.node), message, el("div", { className: "row" }, check), result);
  };
  draw();
  return box;
}

// Written/spoken answer with key points and a copy button.
function sayCard(id, item, context = "") {
  const text = el("textarea", { rows: 4, value: S.say[id] || "", placeholder: "Say it aloud first, then write it in 3 simple lines." });
  text.setAttribute("aria-label", item.q);
  text.oninput = () => { S.say[id] = text.value; save(); };
  const points = el("div", { hidden: true }, el("p", { className: "note", textContent: "A good answer mentions:" }), list(item.points));
  const copy = btn("Copy for feedback", async () => {
    if (!text.value.trim()) { copy.textContent = "Write your answer first"; return; }
    try {
      await navigator.clipboard.writeText(`Review my interview answer like an interviewer.\n${context}Question: ${item.q}\nMy answer: ${text.value}`);
      copy.textContent = "Copied";
    } catch { copy.textContent = "Copy blocked, select the text instead"; }
  });
  return card(el("h3", { textContent: item.q }), text,
    el("div", { className: "row" }, btn("Show key points", () => points.hidden = !points.hidden), copy), points);
}

function home() {
  const ready = TOPICS.map(t => {
    const read = t.lesson.filter((_, i) => S.read[`${t.id}-${i}`]).length;
    const got = mastered(t) >= goal(t);
    return el("a", { className: "subject", href: `subject.html?s=${t.id}` },
      el("i", { textContent: got ? "🎀" : t.icon }), el("b", { textContent: t.name }), el("span", { textContent: t.about }),
      el("span", { textContent: `Lesson ${read}/${t.lesson.length} · MCQ ${mastered(t)}/${t.quiz.length}` }));
  });
  const soon = SOON.filter(([n]) => !TOPICS.some(t => t.name === n)).map(([name, icon]) => el("div", { className: "subject soon" },
    el("i", { textContent: icon }), el("b", { textContent: name }), el("span", { textContent: "coming soon" })));
  return [h2("What will you study today?"), el("div", { className: "subjects" }, ready, soon)];
}

// One tick box that remembers it was done and folds the card away.
function foldable(store, id, title, label, body, onChange) {
  const d = el("details", { className: "card", open: !store[id] });
  const sum = el("summary", {});
  const paint = () => sum.textContent = (store[id] ? "✓ " : "") + title;
  const box = el("input", { type: "checkbox", checked: !!store[id] });
  box.onchange = () => { store[id] = box.checked; save(); paint(); if (box.checked) d.open = false; onChange?.(); };
  paint();
  d.append(sum, ...body, el("label", { className: "done" }, box, label));
  return d;
}

function subject() {
  const t = TOPICS.find(x => x.id === new URLSearchParams(location.search).get("s")) || TOPICS[0];
  const practice = el("div");
  const progress = el("p", { className: "note center" });
  let unlocked;
  const update = () => {
    const read = t.lesson.filter((_, i) => S.read[`${t.id}-${i}`]).length;
    progress.textContent = `Lesson: ${read} of ${t.lesson.length} parts done. Finished parts stay folded.`;
    const open = read === t.lesson.length;
    if (open === unlocked) return;
    unlocked = open;
    practice.replaceChildren(...(open ? practiceFor(t) : [h2("🔒 Practice"),
      card(el("p", { className: "center", textContent: `Tick all ${t.lesson.length} lesson parts to open ${t.quiz.length} MCQs and ${t.written.length} written questions.` }))]));
  };
  const parts = t.lesson.map((p, i) => foldable(S.read, `${t.id}-${i}`, `${i + 1}. ${p.title}`, "I understood this",
    [el("p", { textContent: p.text }), list(p.points), el("pre", { textContent: p.code }),
     el("p", { className: "tip", textContent: "Interview tip: " + p.tip })], update));
  update();
  return [h2(`${t.icon} ${t.name}`), progress, parts, practice];
}

function practiceFor(t) {
  const mcq = el("div");
  const draw = () => {
    const left = questions(t).filter(q => !S.ok[q.id]);
    const status = el("p", { className: "note center",
      textContent: `${mastered(t)} of ${t.quiz.length} correct so far. ${goal(t)} earns the stamp. Correct ones do not come again.` });
    if (!left.length) return mcq.replaceChildren(status, card(el("p", { className: "center", textContent: "All MCQs done 🎀" })));
    mcq.replaceChildren(status, quiz(left, () => {
      const ok = mastered(t) >= goal(t);
      status.textContent = `${mastered(t)} of ${t.quiz.length} correct so far.`;
      return { ok, text: ok ? `Stamp earned ${t.icon}` : "Read the explanations. Only the missed ones will come back.",
        extra: btn("Next round", () => { draw(); mcq.scrollIntoView(); }) };
    }));
  };
  draw();
  const written = t.written.map((q, i) => {
    const id = `${t.id}-w${i}`;
    const answer = sayCard(id, q);
    answer.classList.replace("card", "inner");
    answer.querySelector("h3").remove();
    return foldable(S.spoken, id, q.q, "I can answer this confidently", [answer]);
  });
  return [h2("MCQ practice"), mcq, h2("Explain in your own words"), ...written];
}

function projects() {
  const about = () => `Project: ${S.project.name || "(no name)"}\nAbout it: ${S.project.about || "(not written)"}\n`;
  const field = (key, tag, props) => {
    const f = el(tag, { ...props, value: S.project[key] || "" });
    f.setAttribute("aria-label", props.placeholder);
    f.oninput = () => { S.project[key] = f.value; save(); };
    return f;
  };
  const copy = btn("Copy my project details", async () => {
    if (!S.project.name || !S.project.about) { copy.textContent = "Fill both boxes first"; return; }
    try {
      await navigator.clipboard.writeText(`${about()}Ask me the interview questions a company may ask about it.`);
      copy.textContent = "Copied";
    } catch { copy.textContent = "Copy blocked, select the text instead"; }
  }, "main");
  return [h2("Your project"),
    card(field("name", "input", { type: "text", placeholder: "Project name" }),
      field("about", "textarea", { rows: 3, placeholder: "What it does and what you built it with" }),
      el("div", { className: "row" }, copy)),
    h2("Questions asked about any project"),
    PROJECT_QUESTIONS.map((q, i) => sayCard(`project-${i}`, q, about()))];
}

function revision() {
  const wrong = TOPICS.flatMap(questions).filter(q => S.wrong[q.id]);
  if (!wrong.length) return [h2("Revision"),
    card(el("p", { className: "center", textContent: "Nothing to revise. Questions you get wrong in a quiz come here." }), next("Go to a subject", "index.html"))];
  return [h2(`Revision (${wrong.length})`), quiz(wrong, score => ({
    ok: score === wrong.length,
    text: score === wrong.length ? "All fixed 🎀" : "The ones you missed will stay here.",
    extra: link("Back to home", "index.html")
  }))];
}

function mock() {
  const stage = el("div");
  let clock;
  const pick = (items, n, prefix) => items.map((q, i) => ({ q, id: `${prefix}-${i}` })).sort(() => Math.random() - .5).slice(0, n);
  const start = () => {
    const set = [{ q: HR[0], id: "hr-0" }, ...pick(TOPICS.flatMap(t => t.written), 2, "mock-tech"),
      ...pick(PROJECT_QUESTIONS, 2, "project"), ...pick(HR.slice(1), 1, "mock-hr")];
    let i = 0;
    const step = () => {
      clearInterval(clock);
      if (i === set.length) return stage.replaceChildren(card(el("p", { className: "center", textContent: "Mock finished. Well done for practising 🎀" }), next("Back to home", "index.html")));
      const { q, id } = set[i++];
      let left = 120;
      const time = el("div", { className: "timer" });
      const tick = () => {
        time.textContent = left ? `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}` : "Time. Finish your sentence.";
        if (left) left--; else clearInterval(clock);
      };
      tick(); clock = setInterval(tick, 1000);
      stage.replaceChildren(el("p", { className: "note center", textContent: `Question ${i} of ${set.length}` }), time,
        sayCard(id, q), el("div", { className: "row" }, btn(i === set.length ? "Finish" : "Next question", step, "main")));
    };
    step();
  };
  stage.append(card(el("p", { className: "center", textContent: "6 questions, 2 minutes each. Answer out loud, like a real interview." }),
    el("div", { className: "row" }, btn("Start mock interview", start, "main"))));
  return [h2("Mock interview"), stage];
}

// key: [file, nav label, what to do on this page, page content]
const PAGES = {
  home: ["index.html", "Home", "Pick a subject and start.", home],
  subject: [null, null, "Read, tick each part, then practise below.", subject],
  projects: ["projects.html", "Projects", "Practise explaining what you built.", projects],
  revision: ["revision.html", "Revision", "Redo only the questions you got wrong.", revision],
  mock: ["mock.html", "Mock interview", "A practice interview with a timer.", mock]
};

const page = document.body.dataset.page;
document.getElementById("nav").append(...Object.entries(PAGES).filter(([, p]) => p[0]).map(([key, [href, label]]) => {
  const a = el("a", { href, textContent: label });
  if (key === page) a.setAttribute("aria-current", "page");
  return a;
}));
document.getElementById("header").append(
  el("div", { className: "bow", textContent: "🎀" }),
  el("h1", { textContent: "Sneha's study diary" }),
  el("p", { textContent: PAGES[page][2] }));
main.replaceChildren(...PAGES[page][3]().flat(2));
