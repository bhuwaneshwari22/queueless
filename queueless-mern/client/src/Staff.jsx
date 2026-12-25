import { useState } from 'react';
import { useLive, useDoctors } from './live.js';

export default function Staff() {
  const doctors = useDoctors();
  const [doctor, setDoctor] = useState(0), [pin, setPin] = useState(''), [typed, setTyped] = useState('');
  const [q, setQ] = useState(null), [error, setError] = useState(''), [tick, setTick] = useState(0);
  const api = (path, method = 'GET') =>
    fetch(`/api/staff/${path}?doctor=${doctor}`, { method, headers: { 'x-pin': pin } });

  useLive(async () => {
    if (!pin) return;
    const res = await api('queue');
    setError(res.ok ? '' : 'Wrong PIN. Try again.');
    setQ(res.ok ? await res.json() : null);
  }, [pin, doctor, tick]);

  const act = async a => { await api(a, 'POST'); setTick(t => t + 1); };

  if (!q) return <main><form className="panel stack" onSubmit={e => { e.preventDefault(); setPin(typed); setTick(t => t + 1); }}>
    <h2>Staff sign in</h2>
    <input type="password" value={typed} onChange={e => setTyped(e.target.value)} placeholder="Staff PIN" aria-label="Staff PIN" required />
    <button>Sign in</button><p className="error" role="alert">{error}</p>
  </form></main>;

  return <main className="grid">
    <section className="stack">
      <select value={doctor} onChange={e => setDoctor(e.target.value)} aria-label="Doctor">
        {doctors.map((n, i) => <option key={n} value={i}>{n}</option>)}</select>
      <div className="ticket"><div><p>Now serving</p><div className="num">{q.current?.number ?? '–'}</div></div>
        <div className="tear"><h2>{q.current?.name ?? 'No one at the counter'}</h2><p>{q.done} seen today</p>
          {q.current?.note && <p>{q.current.ai ? 'AI summary' : 'Reason'}: {q.current.note}</p>}</div></div>
      <button disabled={!q.waiting.length} onClick={() => act('next')}>Call next</button>
      <button className="quiet" disabled={!q.current} onClick={() => act('done')}>Mark done</button>
      <button className="quiet" disabled={!q.current} onClick={() => act('noshow')}>Mark no-show</button>
    </section>
    <section className="panel">
      <h2>{q.waiting.length ? `${q.waiting.length} waiting` : 'No one is waiting'}</h2>
      <ul>{q.waiting.map(t => <li key={t.number}><b>{t.number}</b>{t.name}</li>)}</ul>
      <p>Wait model: {q.model}</p>
    </section>
  </main>;
}
