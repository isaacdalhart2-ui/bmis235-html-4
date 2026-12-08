// Shared quiz pieces used by the CS Quiz page and the Focus Session page.

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function escapeHTML(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// Draws one question into `box`. Calls onAnswer(isCorrect) once.
function renderQuestion(box, q, label, onAnswer) {
  const order = shuffle(q.options.map((text, i) => ({ text, i })));
  const mono = q.kind === "output";
  box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:.5rem;flex-wrap:wrap">
      <span class="topic-tag">${escapeHTML(q.topic)}</span>
      <span class="note">${escapeHTML(label)}</span>
    </div>
    <h3 style="margin-top:.75rem">${escapeHTML(q.prompt)}</h3>
    ${q.code ? `<pre class="code">${escapeHTML(q.code)}</pre>` : ""}
    ${q.hint ? `<button class="btn ghost hint-btn" type="button" style="padding:.35rem .9rem;font-size:.9rem">💡 Show hint</button>
    <div class="hint hidden" role="note"><strong>Hint:</strong> ${escapeHTML(q.hint)}</div>` : ""}
    <div class="options">
      ${order.map(o => `<button class="option${mono ? " mono" : ""}" data-i="${o.i}">${escapeHTML(o.text)}</button>`).join("")}
    </div>
    <div class="feedback hidden" aria-live="polite"></div>
  `;
  const buttons = box.querySelectorAll(".option");
  const fb = box.querySelector(".feedback");
  const hintBtn = box.querySelector(".hint-btn");
  let usedHint = false;
  if (hintBtn) hintBtn.addEventListener("click", () => {
    usedHint = true;
    box.querySelector(".hint").classList.remove("hidden");
    hintBtn.remove();
  });
  buttons.forEach(btn => btn.addEventListener("click", () => {
    if (hintBtn && hintBtn.isConnected) hintBtn.remove();
    const picked = Number(btn.dataset.i);
    const ok = picked === q.answer;
    buttons.forEach(b => {
      b.disabled = true;
      if (Number(b.dataset.i) === q.answer) b.classList.add("correct");
    });
    if (!ok) btn.classList.add("wrong");
    fb.innerHTML = `<strong class="${ok ? "ok" : "no"}">${ok ? "Correct." : "Not quite."}</strong> ${escapeHTML(q.why)}`;
    fb.classList.remove("hidden");
    onAnswer(ok, usedHint);
  }));
}

function saveQuizResult(results, subject = "CS 121") {
  // results: [{topic, ok, hint}]
  const topics = {};
  results.forEach(r => {
    topics[r.topic] = topics[r.topic] || [0, 0];
    topics[r.topic][1]++;
    if (r.ok) topics[r.topic][0]++;
  });
  Store.update(d => d.quizzes.push({
    date: Date.now(),
    subject,
    correct: results.filter(r => r.ok).length,
    total: results.length,
    hints: results.filter(r => r.hint).length,
    topics
  }));
}

// Pick questions, favoring topics missed most in past quizzes
function pickQuestions(n, topic, bank = QUESTIONS, subject = "CS 121") {
  let pool = topic && topic !== "All" ? bank.filter(q => q.topic === topic) : bank.slice();
  const data = Store.load();
  const miss = {};
  data.quizzes.filter(z => (z.subject || "CS 121") === subject).forEach(z => Object.entries(z.topics || {}).forEach(([t, [r, tot]]) => {
    miss[t] = (miss[t] || 0) + (tot - r);
  }));
  // weight: 1 + number of past misses in that topic
  const weighted = pool.map(q => ({ q, w: Math.random() * (1 + (miss[q.topic] || 0)) }));
  weighted.sort((a, b) => b.w - a.w);
  return weighted.slice(0, Math.min(n, pool.length)).map(x => x.q);
}
