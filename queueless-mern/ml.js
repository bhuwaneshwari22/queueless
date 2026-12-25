// Linear regression (gradient descent) that predicts how long a visit takes
const FIXED = Number(process.env.MINUTES_PER_PATIENT) || 6;

function features(doctor, when, doctors) {
  const d = new Date(when);
  return [1,
    ...Array.from({ length: doctors }, (_, i) => +(i === doctor)),
    (d.getHours() - 13) / 4,
    +(d.getDay() === 1)]; // Mondays tend to be busy
}
const dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);

function fit(rows) {
  const w = rows[0].x.map(() => 0);
  for (let step = 0; step < 1500; step++) {
    const g = w.map(() => 0);
    for (const r of rows) {
      const err = dot(w, r.x) - r.y;
      r.x.forEach((v, i) => g[i] += err * v);
    }
    w.forEach((_, i) => w[i] -= 0.1 * g[i] / rows.length);
  }
  return w;
}

exports.train = (visits, doctors) => {
  const rows = visits.map(v => ({ x: features(v.doctor, v.called_at, doctors),
    y: (v.done_at - v.called_at) / 60000 })).filter(r => r.y >= 1 && r.y <= 60);
  const fixed = () => FIXED;
  if (rows.length < 30) return { predict: fixed, info: `${rows.length} visits, using ${FIXED} min` };
  // Every 5th visit is held back to check the model on data it has not seen
  const test = rows.filter((_, i) => i % 5 === 0);
  const w = fit(rows.filter((_, i) => i % 5));
  const mae = f => test.reduce((s, r) => s + Math.abs(f(r) - r.y), 0) / test.length;
  const model = mae(r => dot(w, r.x)), base = mae(fixed);
  const info = `${rows.length} visits, model error ${model.toFixed(1)} min, fixed estimate ${base.toFixed(1)} min`;
  if (model >= base) return { predict: fixed, info };
  return { info, predict: (d, t = Date.now()) =>
    Math.max(1, dot(w, features(d, t, doctors))) };
};
