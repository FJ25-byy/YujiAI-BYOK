module.exports = async (req, res) => {
  const fail = (code, message) => res.status(code).json({ error: { message } });
  if (req.method !== 'POST') return fail(405, 'Hanya POST.');
  const key = process.env.OPENROUTER_API_KEY;
  if (!key) return fail(500, 'API Key OpenRouter belum diatur.');
  const { model, messages, max_tokens } = req.body || {};
  if (typeof model !== 'string' || !Array.isArray(messages)) return fail(400, 'Body tidak valid.');
  // kunci Default dipakai semua pengunjung, jadi dibatasi ke model gratis
  if (model !== 'openrouter/free' && !model.endsWith(':free'))
    return fail(403, 'Kunci Default hanya untuk model gratis (:free). Isi API key sendiri untuk model lain.');
  try {
    const r = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + key },
      body: JSON.stringify({ model, messages, max_tokens: Math.min(Number(max_tokens) || 4096, 4096) }),
    });
    res.status(r.status).setHeader('Content-Type', 'application/json').send(await r.text());
  } catch {
    fail(502, 'Gagal menghubungi OpenRouter.');
  }
};
