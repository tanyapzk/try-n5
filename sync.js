/* Shared progress (same file in try-n5 and japanese).
   Works only with a personal link: ?u=<code>. Without it the site stays local, as before.
   Every item is {v: value, t: time}; the newest one wins, so devices can be used in any order and offline. */
const Sync = (() => {
  const API = 'https://firestore.googleapis.com/v1/projects/vocabulary-app-50c24/databases/(default)/documents';
  const KEY = 'AIzaSyDoBRB7z4Kywfv3uZi9h0CGGQObvKbtHbo';
  const ls = { get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  let uid = null, site = '', data = {}, dirty = {}, onRemote = () => {}, onStatus = () => {}, timer = 0, busy = false, again = false;

  const lk = () => `jasync:${site}:${uid}`;
  const keep = () => ls.set(lk(), { data, dirty });
  const name = () => `projects/vocabulary-app-50c24/databases/(default)/documents/students/${uid}__${site}`;
  const quote = k => 'd.`' + k.replace(/\\/g, '\\\\').replace(/`/g, '\\`') + '`';

  function init(o) {
    site = o.site; onRemote = o.onRemote || onRemote; onStatus = o.onStatus || onStatus;
    const q = new URLSearchParams(location.search), u = q.get('u') || ls.get('jasync:u', null);
    if (!u || !/^[\w-]{6,60}$/.test(u)) return false;
    uid = u; ls.set('jasync:u', u);
    if (q.get('u') !== u) { q.set('u', u); history.replaceState(history.state, '', '?' + q + location.hash); } // so a home-screen icon keeps the code
    const l = ls.get(lk(), null);
    if (l) { data = l.data || {}; dirty = l.dirty || {}; }
    else (o.adopt ? o.adopt() : []).forEach(([k, v]) => { data[k] = { v, t: 1 }; dirty[k] = 1; }); // what was ticked before the link
    keep();
    addEventListener('online', run);
    document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' ? run() : flush());
    addEventListener('pagehide', flush);
    if (Object.keys(data).length) onRemote(Object.keys(data), data, true);
    run();
    return true;
  }

  function put(k, v) {
    if (!uid) return;
    data[k] = { v, t: Date.now() }; dirty[k] = 1; keep(); onStatus('wait');
    clearTimeout(timer); timer = setTimeout(run, 1500);
  }
  const get = k => data[k] && data[k].v;

  /* one answer: how many tries, how many misses, the last wrong choices */
  function answer(k, ok, got) {
    if (!uid) return;
    const a = { ...(get('a:' + k) || { n: 0, w: 0 }) };
    a.n++; a.ok = ok ? 1 : 0; if (!ok) { a.w++; a.miss = [...(a.miss || []), String(got == null ? '' : got)].slice(-3); }
    put('a:' + k, a);
    const now = new Date(), day = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    let dev = ls.get('jasync:dev', null); if (!dev) { dev = Math.random().toString(36).slice(2, 6); ls.set('jasync:dev', dev); }
    const dk = `day:${day}:${dev}`, d = get(dk) || { n: 0, ok: 0 };
    put(dk, { n: d.n + 1, ok: d.ok + (ok ? 1 : 0) });
  }

  function body(keys) {
    const fields = {}; keys.forEach(k => { fields[k] = { mapValue: { fields: { v: { stringValue: JSON.stringify(data[k].v) }, t: { integerValue: String(data[k].t) } } } }; });
    return JSON.stringify({ writes: [{ update: { name: name(), fields: { site: { stringValue: site }, student: { stringValue: uid }, updatedAt: { integerValue: String(Date.now()) }, d: { mapValue: { fields } } } },
      updateMask: { fieldPaths: ['site', 'student', 'updatedAt', ...keys.map(quote)] } }] });
  }
  const send = (keys, alive) => fetch(`${API}:commit?key=${KEY}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: body(keys), keepalive: !!alive });

  async function run() {
    if (!uid) return; if (busy) { again = true; return; }
    busy = true; clearTimeout(timer);
    try {
      const r = await fetch(`${API}/students/${uid}__${site}?key=${KEY}`, { cache: 'no-store' });
      if (!r.ok && r.status !== 404) throw new Error(r.status);
      const doc = r.ok ? await r.json() : {}, rem = ((((doc.fields || {}).d || {}).mapValue || {}).fields) || {}, changed = [];
      for (const k in rem) {
        const f = rem[k].mapValue.fields, t = +f.t.integerValue;
        if (!data[k] || t > data[k].t) { data[k] = { v: JSON.parse(f.v.stringValue), t }; delete dirty[k]; changed.push(k); }
        else if (t === data[k].t) delete dirty[k];
      }
      keep();
      if (changed.length) onRemote(changed, data, false);
      const keys = Object.keys(dirty);
      if (keys.length) {
        const sent = {}; keys.forEach(k => { sent[k] = data[k].t; });
        const w = await send(keys); if (!w.ok) throw new Error(w.status);
        keys.forEach(k => { if (data[k].t === sent[k]) delete dirty[k]; }); keep();
      }
      onStatus(Object.keys(dirty).length ? 'wait' : 'ok');
    } catch (e) { onStatus('off'); clearTimeout(timer); timer = setTimeout(run, 60000); }
    busy = false; if (again) { again = false; run(); }
  }
  /* page is being closed or hidden: send what is left; it stays marked until the next run confirms it */
  function flush() { const k = Object.keys(dirty); if (uid && k.length) send(k.slice(0, 150), true).catch(() => {}); }

  return { init, put, get, answer, get on() { return !!uid; } };
})();
