/* TRY! N5 — shared helpers */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
let CUR = 1; /* current chapter */
const IMG = k => `img/ch${CUR}/${k}.png`;
const MP3 = t => `audio/t${t}.mp3`;

/* 漢字（かな） → <ruby> */
function rb(s) {
  return String(s).replace(/([々一-鿿]+)（([ぁ-ゟ゠-ヿ]+)）/g,
    '<ruby>$1<rt>$2</rt></ruby>');
}
/* kana → romaji (Hepburn, spelled the way kana are written: ありがとう = arigatou).
   Kanji are replaced by their reading from 漢字（かな）. Particles は/へ/を at the end of a word → wa/e/o. */
const ROMA = (() => {
  const m = {};
  const add = (kana, ro) => [...kana].forEach((k, i) => { m[k] = ro[i]; });
  add('あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん',
    ['a','i','u','e','o','ka','ki','ku','ke','ko','sa','shi','su','se','so','ta','chi','tsu','te','to','na','ni','nu','ne','no','ha','hi','fu','he','ho','ma','mi','mu','me','mo','ya','yu','yo','ra','ri','ru','re','ro','wa','o','n']);
  add('がぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽ',
    ['ga','gi','gu','ge','go','za','ji','zu','ze','zo','da','ji','zu','de','do','ba','bi','bu','be','bo','pa','pi','pu','pe','po']);
  add('ぁぃぅぇぉ', ['a','i','u','e','o']);
  return m;
})();
const YOON = {ゃ:'ya', ゅ:'yu', ょ:'yo'};
function romaji(s) {
  let t = String(s).replace(/([々一-鿿]+)（([^）]+)）/g, '$2')
    .replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60)); // katakana → hiragana
  // particles: は / へ / を standing at the end of a word
  t = t.replace(/は(?=[\s。、！？…「」]|$)/g, '\u0001').replace(/へ(?=[\s。、！？…「」]|$)/g, '\u0002').replace(/へも(?=[\s。、！？…「」]|$)/g, '\u0003');
  let out = '', i = 0;
  while (i < t.length) {
    const c = t[i], n = t[i + 1];
    const sp = () => (out && !/\s$/.test(out) ? ' ' : '');
    if (c === '\u0001') { out += sp() + 'wa'; i++; continue; }
    if (c === '\u0002') { out += sp() + 'e'; i++; continue; }
    if (c === '\u0003') { out += sp() + 'e mo'; i++; continue; }
    if (c === 'を') { out += sp() + 'o'; i++; continue; }
    if (c === 'っ') { // double next consonant
      const nx = ROMA[n] || ''; out += nx.startsWith('ch') ? 't' : nx[0] || ''; i++; continue;
    }
    if (ROMA[c] && YOON[n]) { // きゃ, しょ, ちゅ …
      const base = ROMA[c]; const y = YOON[n];
      out += /^(shi|chi|ji)$/.test(base) ? base.slice(0, -1) + y.slice(1) : base.slice(0, -1) + y; i += 2; continue;
    }
    if (c === 'ん' && n !== 'を' && /^[aiueoy]/.test(ROMA[n] || '')) { out += "n'"; i++; continue; }
    if (c === 'ー') { const v = out.match(/[aiueo](?=[^aiueo]*$)/); out += v ? v[0] : ''; i++; continue; }
    if (ROMA[c]) { out += ROMA[c]; i++; continue; }
    out += {'。':'.', '、':',', '！':'!', '？':'?', '「':'“', '」':'”', '…':'…', '　':' ', '・':' · ', '～':'~', '〜':'~', '：':': ', '（':' (', '）':') ', '／':' / ', '＋':' + ', '＿':' ___ ', '→':' → '}[c] ?? c;
    i++;
  }
  return out
    .replace(/(\S)(desu|deshita)(?=ka|[\s.,!?…]|$)/g, '$1 $2')      // daijoubu desu
    .replace(/(desu|deshita|masu|mashita)ka(?=[\s.,!?…]|$)/g, '$1 ka') // desu ka
    .replace(/“/g, ' “').replace(/”/g, '” ')
    .replace(/([.,!?])(?=[^\s.,!?…”])/g, (m, p, o, str) => /\d/.test(str[o - 1] || '') && /\d/.test(str[o + 1] || '') ? p : p + ' ')
    .replace(/\s+/g, ' ').replace(/ ([.,!?…”])/g, '$1').replace(/“ /g, '“').replace(/…+\.?/g, '…').trim();
}
const rj = s => `<span class="rj">${romaji(s)}</span>`;

/* plain text without readings (for comparing answers) */
const plain = s => String(s).replace(/（[^）]*）/g, '').replace(/\s/g, '');

/* storage that never throws */
const store = {
  get(k, d) { try { const v = localStorage.getItem('tryn5:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('tryn5:' + k, JSON.stringify(v)); } catch (e) {} }
};

/* one audio player for the whole page */
const player = (() => {
  const a = new Audio(); let btn = null;
  const clear = () => { if (btn) { btn.classList.remove('playing'); btn.style.removeProperty('--p'); } btn = null; };
  a.addEventListener('ended', clear);
  a.addEventListener('timeupdate', () => { if (btn && a.duration) btn.style.setProperty('--p', (a.currentTime / a.duration * 100).toFixed(1)); });
  return {
    toggle(track, b, rate = 1) {
      if (btn === b && !a.paused) { a.pause(); clear(); return; }
      clear(); a.src = MP3(track); a.currentTime = 0;
      a.preservesPitch = true; a.mozPreservesPitch = true; a.webkitPreservesPitch = true;
      a.defaultPlaybackRate = rate; a.playbackRate = rate;
      a.play().then(() => { a.playbackRate = rate; }).catch(() => {});
      btn = b; if (b) b.classList.add('playing');
    },
    stop() { a.pause(); clear(); }
  };
})();
document.addEventListener('click', e => {
  const b = e.target.closest('[data-track]');
  if (b) { e.preventDefault(); player.toggle(b.dataset.track, b, +(b.dataset.rate || 1)); }
});

/* SVG icons (no emoji) */
const ICON = {
  turtle: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 14.5c0-4 3.4-7 7.5-7s7.5 3 7.5 7z" fill="currentColor"/><path d="M8.5 9.3l1.7 2.6h3.6l1.7-2.6M10.2 11.9 9 14.5M13.8 11.9l1.2 2.6" fill="none" stroke="#fff" stroke-width="1.1" stroke-linejoin="round" opacity=".75"/><circle cx="21" cy="13" r="2" fill="currentColor"/><path d="M7 14.5v2.5M17 14.5v2.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="5.5" width="4" height="13" rx="1.2" fill="currentColor"/><rect x="13.5" y="5.5" width="4" height="13" rx="1.2" fill="currentColor"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  cross: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
  left: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  right: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  eye: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',
  ear: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 9a5 5 0 0 1 10 0c0 3-3 4-3 7a3 3 0 0 1-5.5 1.6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M10 10a2 2 0 0 1 4 0" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
  redo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12a7 7 0 1 1-2.1-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M19 4v4.5h-4.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};
/* play button markup; CSS shows .i-play or .i-pause depending on .playing */
const playBtn = (track, cls = '', label = '') =>
  `<span class="pgrp"><button class="play ${cls}" data-track="${track}" aria-label="Play track ${track}" title="Play"><span class="i-play">${ICON.play}</span><span class="i-pause">${ICON.pause}</span>${label}</button>`
  + `<button class="slow" data-track="${track}" data-rate="0.7" aria-label="Play slowly" title="Play slowly (0.7×)"><span class="i-play">${ICON.turtle}</span><span class="i-pause">${ICON.pause}</span><small>slow</small></button></span>`;

/* all listening questions in one list */
const allQuiz = () => [
  ...CH[1].quiz1.items.map((x, i) => ({ ...x, num: i + 1, set: 1 })),
  ...CH[1].quiz2.items.map((x, i) => ({ ...x, num: i + 6, set: 2 }))
];

/* situation game: question with 4 options */
function shuffle(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function sayRound() {
  return shuffle(CH[1].say).map(it => {
    const others = shuffle([...new Set(CH[1].say.map(x => x.a))].filter(a => plain(a) !== plain(it.a))).slice(0, 3);
    return { sit: it.sit, a: it.a, opts: shuffle([it.a, ...others]) };
  });
}

/* progress: which scenes were opened, best scores */
const prog = {
  seen: store.get('seen', {}),
  mark(id) { this.seen[id] = 1; store.set('seen', this.seen); },
  best(k, v) { const b = store.get('best', {}); if (v != null && (b[k] == null || v > b[k])) { b[k] = v; store.set('best', b); } return b[k]; }
};
