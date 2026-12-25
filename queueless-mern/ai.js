// Calls Google's Gemini API. Without GEMINI_API_KEY the rest of the app still works.
module.exports = async (system, text) => {
  const key = process.env.GEMINI_API_KEY;
  if (!key) { console.error('AI off: GEMINI_API_KEY is not set'); return null; }
  const model = process.env.AI_MODEL || 'gemini-3.5-flash-lite';
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST', signal: AbortSignal.timeout(20000),
      headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({ systemInstruction: { parts: [{ text: system }] },
        contents: [{ role: 'user', parts: [{ text }] }] })
    });
    const data = await res.json();
    if (!res.ok) { console.error('AI error', res.status, data.error?.message); return null; }
    return data.candidates?.[0]?.content?.parts
      ?.filter(p => !p.thought).map(p => p.text || '').join('').trim() || null;
  } catch (e) { console.error('AI error', e.message); return null; }
};
