module.exports = async (req, res) => {
  const fail = (code, message) => res.status(code).json({ error: { message } });
  if (req.method !== 'POST') return fail(405, 'Hanya POST.');
  const key = process.env.GEMINI_API_KEY;
  if (!key) return fail(500, 'GEMINI_API_KEY belum diatur di Vercel.');
  const path = String(req.query.path || '');
  if (!/^models\/[\w.-]+:(generateContent|embedContent|generateAnswer|createDecision)$/.test(path))
    return fail(400, 'Path tidak diizinkan.');
  try {
    const r = await fetch('https://generativelanguage.googleapis.com/v1beta/' + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify(req.body),
    });
    res.status(r.status).setHeader('Content-Type', 'application/json').send(await r.text());
  } catch {
    fail(502, 'Gagal menghubungi Gemini.');
  }
};
