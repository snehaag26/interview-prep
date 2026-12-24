// Practice page: flashcards, subject tests and a mixed test.

const shuffled = a => [...a].sort(() => Math.random() - .5);

// One card per interview question of a subject.
const deckOf = s => topicsOf(s).flatMap(t => Object.values(t.level?.qa || {}).flat()
  .map(([q, a]) => ({ key: `${t.level.id}|${q}`, q, a, topic: t.title })));

function flashcards(s, stage) {
  const deck = deckOf(s);
  // cards not yet known come first
  let queue = shuffled(deck.filter(c => !S.cards[c.key]));
  const draw = () => {
    const known = deck.filter(c => S.cards[c.key]).length;
    const progress = el("p", { className: "note center", textContent: `${s.name}: you know ${known} of ${deck.length} cards` });
    const card1 = queue[0];
    if (!card1) return stage.replaceChildren(progress, card(el("p", { className: "center", textContent: "All cards done 🎀" }),
      el("div", { className: "row" }, btn("Start this deck again", () => {
        for (const c of deck) delete S.cards[c.key];
        save(); queue = shuffled(deck); draw();
      }, "main"))));
    const answer = el("p", { className: "why", textContent: card1.a, hidden: true });
    const verdict = el("div", { className: "row", hidden: true },
      btn("I knew it", () => { S.cards[card1.key] = true; save(); queue.shift(); draw(); }, "main"),
      btn("Show me again", () => { queue.push(queue.shift()); draw(); }));
    const reveal = el("div", { className: "row" }, btn("Show answer", () => {
      answer.hidden = verdict.hidden = false; reveal.hidden = true;
    }, "main"));
    stage.replaceChildren(progress, card(el("p", { className: "note", textContent: card1.topic }),
      el("h3", { textContent: card1.q }), answer, reveal, verdict));
  };
  draw();
}

// MCQ test from the given subjects. Shows the score and the topics that need work.
function test(id, subjects, size, stage) {
  const pool = subjects.flatMap(s => topicsOf(s).flatMap(t => t.mcqs.map(q => ({ ...q, s, t }))));
  const items = shuffled(pool).slice(0, size);
  stage.replaceChildren(el("p", { className: "note center", textContent: `${items.length} questions. The result appears after the last one.` }),
    quiz(items, right => {
      const percent = Math.round(right / items.length * 100);
      S.tests[id] = { last: percent, best: Math.max(percent, S.tests[id]?.best || 0) };
      save();
      const weak = new Map();
      for (const q of items.filter(q => !S.ok[q.id])) {
        const key = `${q.s.id}:${q.t.n}`;
        weak.set(key, { s: q.s, t: q.t, missed: (weak.get(key)?.missed || 0) + 1 });
      }
      const links = [...weak.values()].sort((a, b) => b.missed - a.missed).slice(0, 8).map(({ s, t, missed }) =>
        el("a", { className: "topic", href: `subject.html?s=${s.id}&t=${t.n}` },
          el("b", { textContent: `${s.icon} ${t.title}` }), el("span", { textContent: `${s.name} · ${missed} wrong` })));
      return {
        ok: percent >= PASS * 100,
        text: `${percent}% · best ${S.tests[id].best}%. ${weak.size ? "Revise these topics:" : "Nothing wrong, lovely 🎀"}`,
        extra: [...links, btn("New test", () => test(id, subjects, size, stage), "main")]
      };
    }));
  stage.scrollIntoView();
}

function practicePage() {
  S.cards ||= {}; S.tests ||= {};
  const stage = el("div"), tabs = el("div", { className: "row" });
  let mode = "cards";
  const modes = [["cards", "Flashcards"], ["test", "Subject test"], ["mixed", "Mixed test"]];
  const choose = () => TOPICS.map(s => {
    const info = mode === "cards"
      ? `${deckOf(s).filter(c => S.cards[c.key]).length}/${deckOf(s).length} known`
      : S.tests[s.id] ? `last ${S.tests[s.id].last}% · best ${S.tests[s.id].best}%` : "not tried yet";
    return el("button", { type: "button", className: "subject",
      onclick: () => mode === "cards" ? flashcards(s, stage) : test(s.id, [s], 20, stage) },
      el("i", { textContent: s.icon }), el("b", { textContent: s.name }), el("span", { textContent: info }));
  });
  const open = key => {
    mode = key;
    tabs.replaceChildren(...modes.map(([k, label]) => btn(label, () => open(k), k === mode ? "on" : "")));
    if (mode !== "mixed") return stage.replaceChildren(el("p", { className: "note center", textContent: "Pick a subject." }),
      el("div", { className: "subjects" }, choose()));
    const best = S.tests.mixed;
    stage.replaceChildren(card(el("p", { className: "center", textContent: "30 questions from all subjects." + (best ? ` Last ${best.last}% · best ${best.best}%.` : "") }),
      el("div", { className: "row" }, btn("Start mixed test", () => test("mixed", TOPICS, 30, stage), "main"))));
  };
  open(mode);
  return [h2("Practice"), tabs, stage];
}
