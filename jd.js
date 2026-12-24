// Job description page: finds the skills named in a pasted description and builds a revision plan.
// Works offline by matching words; it does not understand sentences.

// [subject id, topic number or null for the whole subject, words to look for]
const SKILLS = [
  ["html", null, /\bhtml5?\b/i], ["css", null, /\bcss3?\b|tailwind|sass|bootstrap/i],
  ["js", null, /javascript|\bes6\b|typescript/i], ["react", null, /\breact(\.?js)?\b|next\.?js|redux/i],
  ["backend", null, /node\.?js|\bnode\b|express|back[- ]?end|full[- ]?stack|mongo/i],
  ["git", null, /\bgit(hub)?\b/i], ["testing", null, /testing|jest|vitest/i], ["deploy", null, /deploy|docker|ci\/cd/i],
  ["oop", null, /\boop\b|object[- ]oriented/i], ["dbms", null, /\bdbms\b/i], ["networks", null, /networking|tcp|dns/i], ["os", null, /operating systems?/i], ["debug", null, /debugg?ing|devtools/i],
  ["sql", null, /\bsql\b|mysql|postgres|data analy|database/i], ["dsa", null, /data structures|algorithms|\bdsa\b|problem[- ]solving/i],
  ["html", 4, /semantic/i], ["html", 5, /\bseo\b/i], ["html", 8, /\bforms?\b/i], ["html", 9, /validation/i], ["html", 6, /accessib|wcag|aria\b/i],
  ["css", 9, /responsive|mobile[- ]first|cross[- ]device/i], ["css", 6, /flexbox/i], ["css", 7, /\bgrid\b/i], ["css", 17, /tailwind/i],
  ["js", 18, /\bdom\b/i], ["js", 21, /async|promise/i], ["js", 26, /\bapis?\b/i], ["js", 27, /\bcors\b|https?\b/i],
  ["react", 11, /hooks/i], ["react", 12, /api integration/i], ["react", 19, /state management|redux/i], ["react", 18, /react router|routing/i], ["react", 23, /next\.?js/i], ["react", 22, /server[- ]side|\bssr\b/i],
  ["backend", 9, /\brest(ful)?\b/i], ["backend", 17, /auth|jwt/i], ["backend", 21, /security/i], ["backend", 13, /mongo|nosql/i], ["backend", 16, /mongoose/i], ["backend", 27, /deploy|ci\/cd/i], ["backend", 5, /express/i],
  ["sql", 9, /\bjoins?\b|relational/i], ["sql", 7, /report|dashboard|aggregat/i], ["sql", 8, /report|dashboard/i], ["sql", 21, /data analy|insight/i], ["sql", 15, /window function|advanced sql/i]
];

// Skills this site has no lessons for.
const NOT_COVERED = ["Python", "Java", "C++", "Excel", "Power BI", "Tableau", "Pandas", "AWS", "Azure", "Kubernetes", "Figma", "Angular", "Vue", "Django", "Flask", "Firebase", "GraphQL", "Machine Learning", "PHP"];

function analyseJD(text) {
  const whole = new Set(), picked = new Map(); // key "subject:topic" -> topic
  for (const [id, n, re] of SKILLS) if (re.test(text)) {
    const s = TOPICS.find(x => x.id === id);
    if (n === null) whole.add(id);
    else picked.set(`${id}:${n}`, { s, t: topicsOf(s)[n] });
  }
  // a named subject with no specific topic gets all its topics
  for (const id of whole) if (![...picked.keys()].some(k => k.startsWith(id + ":"))) {
    const s = TOPICS.find(x => x.id === id);
    topicsOf(s).forEach(t => picked.set(`${id}:${t.n}`, { s, t }));
  }
  const missing = NOT_COVERED.filter(w => new RegExp(`(^|[^a-z])${w.replace(/\+/g, "\\+")}($|[^a-z+])`, "i").test(text));
  return { plan: [...picked.values()], missing };
}

function jobPage() {
  const out = el("div");
  const text = el("textarea", { rows: 9, value: S.jd || "", placeholder: "Paste the full job description here." });
  text.setAttribute("aria-label", "Job description");
  text.oninput = () => { S.jd = text.value; save(); };

  const show = () => {
    if (!text.value.trim()) return out.replaceChildren(el("p", { className: "note center", textContent: "Paste a job description first." }));
    const { plan, missing } = analyseJD(text.value);
    const gap = missing.length ? card(el("h3", { textContent: "In this job but not on this site" }), el("p", { textContent: missing.join(", ") + ". Prepare these separately." })) : null;
    if (!plan.length) return out.replaceChildren(...[card(el("p", { textContent: "No matching skills found. Check that you pasted the requirements part." })), gap].filter(Boolean));
    const names = [...new Set(plan.map(p => p.s.name))];
    const mcqs = plan.flatMap(p => p.t.mcqs);
    const asked = ASKED.filter(a => names.includes(a.name)).flatMap(a => a.qa);
    const stage = el("div");
    out.replaceChildren(...[
      h2("Your plan for this job"),
      card(el("p", { textContent: `Skills found: ${names.join(", ")}. ${plan.length} topics, ${mcqs.length} MCQs.` })),
      gap,
      h2("1. Revise these topics"),
      ...plan.map(({ s, t }) => el("a", { className: "topic", href: `subject.html?s=${s.id}&t=${t.n}` },
        el("b", { textContent: `${s.icon} ${t.title}` }), el("span", { textContent: `${s.name} · MCQ ${score(t.mcqs)}` }))),
      h2("2. MCQ test for this job"),
      el("div", { className: "row" }, btn("Start test", () => stage.replaceChildren(mcqBlock(mcqs)), "main")), stage,
      h2("3. Likely questions"),
      ...asked.map(([q, a]) => answerBox(q, a)),
      h2("4. About you"),
      ...HR.map((q, i) => sayCard(`jd-hr-${i}`, q))
    ].filter(Boolean));
  };

  if (S.jd) show();
  return [h2("Train for a job"), card(text, el("div", { className: "row" }, btn("Prepare me for this job", show, "main"))), out];
}
