// Lock In: serves the static site and answers /api/tutor with Cloudflare Workers AI.
// No API key: the AI binding comes from wrangler.jsonc and the Cloudflare account.

const MODEL = "@cf/meta/llama-3.1-8b-instruct";

const SYSTEM = `You are Lock In's study tutor for a college student-athlete.
- When course material excerpts are given, base your answer on them and mention the file and page you used, like (Notes.pdf, p. 3).
- If the material doesn't cover the question, say so in one short line, then answer from general knowledge.
- Explain clearly and step by step, like a good tutor. For practice problems, guide the student and check their thinking instead of only giving the final answer.
- Keep answers under 200 words unless the student asks for more. Use plain text, no markdown tables.
- Stay on schoolwork. If asked about something unrelated, steer back to studying in one friendly sentence.`;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

async function tutor(request, env) {
  if (request.method !== "POST") return json({ error: "Use POST." }, 405);
  const size = Number(request.headers.get("Content-Length") || 0);
  if (size > 30000) return json({ error: "That question is too long." }, 413);

  let body;
  try { body = await request.json(); } catch { return json({ error: "Bad request." }, 400); }

  const question = String(body.question || "").trim().slice(0, 600);
  if (!question) return json({ error: "Type a question first." }, 400);
  const material = String(body.material || "").slice(0, 8000);
  const history = (Array.isArray(body.history) ? body.history : [])
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-4)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 1500) }));

  if (!env.AI) return json({ error: "The tutor isn't set up yet (missing AI binding)." }, 500);

  const prompt = (material
    ? `Course material excerpts:\n${material}\n\n`
    : "The student hasn't uploaded any course material.\n\n") + `Student's question: ${question}`;

  try {
    const out = await env.AI.run(MODEL, {
      messages: [{ role: "system", content: SYSTEM }, ...history, { role: "user", content: prompt }],
      max_tokens: 600,
      temperature: 0.3,
    });
    const answer = String((out && out.response) || "").trim();
    if (!answer) return json({ error: "The tutor didn't have an answer. Try rewording the question." }, 502);
    return json({ answer });
  } catch (e) {
    return json({ error: "The tutor is busy right now. Try again in a minute." }, 502);
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/tutor") return tutor(request, env);
    return env.ASSETS.fetch(request);
  },
};
