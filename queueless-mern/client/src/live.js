import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
export const post = (url, body) => fetch(url, { method: 'POST',
  headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body || {}) });
// Runs load() now, when inputs change, and whenever the server reports a change
export function useLive(load, deps) {
  useEffect(() => {
    load();
    const socket = io();
    socket.on('connect', load).on('changed', load);
    return () => socket.disconnect();
  }, deps);
}
export function useDoctors() {
  const [list, setList] = useState([]);
  useEffect(() => { fetch('/api/doctors').then(r => r.json()).then(setList); }, []);
  return list;
}
