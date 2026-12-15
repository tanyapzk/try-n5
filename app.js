/* TRY! N5 — page renderer. Chapter 1 has its own layout (parts / quizzes / say game);
   chapters 2+ are a list of blocks: dialogue, grammar, review. */
let C = null;

/* ---------- small renderers ---------- */
const JP = s => `<span class="jp">${rb(s)}</span>${rj(s)}`;
const cellHas = s => /[぀-ヿ一-鿿]/.test(s);
function cell(c, tag = 'td') {
  let hl = false; c = String(c);
  if (c.startsWith('*')) { hl = true; c = c.slice(1); }
  c = c.split('・*').join('・'); // inline markers inside lists
  const inner = cellHas(c) && tag === 'td' && !/^[a-z]/i.test(c) ? JP(c) : (cellHas(c) ? rb(c) : c);
  return `<${tag}${hl ? ' class="hl"' : ''}>${inner}</${tag}>`;
}
function table(t) {
  return `<div class="tbl"><table><thead><tr>${t.head.map(h => cell(h, 'th')).join('')}</tr></thead>
    <tbody>${t.rows.map(r => `<tr>${r.map(c => cell(c)).join('')}</tr>`).join('')}</tbody></table></div>`;
}
function line(l) {
  const mark = l.bad ? `<span class="mk no">${ICON.cross}</span>` : '';
  return `<div class="line${l.bad ? ' bad' : ''}">${l.who ? `<span class="who">${l.who}</span>` : ''}${mark}<div><span class="jp">${rb(l.jp)}</span>${rj(l.jp)}${l.en ? `<span class="en">${l.en}</span>` : ''}</div></div>`;
}
const learnBtns = id => `<button class="learn" data-learn="${id}">Mark as learned</button><div class="hanko" data-learn="${id}" title="Learned — click to undo">済</div>`;

/* ---------- chapter 1 (original layout) ---------- */
function scene(s) {
  const grp = s.id === 'daily' ? `<h3 class="grp"><span class="k">3</span><span class="jp">${rb(s.jp)}</span><span class="rj in">${romaji(s.jp)}</span><span class="en">${s.en}</span></h3>` : '';
  const t = s.sub ? s.sub.split(' · ') : [s.jp, s.en];
  return grp + `<section class="scene ${prog.seen[s.id] ? 'done' : ''}" id="${s.id}">
    <div class="shead"><div class="sno">${s.no}</div>
      <div class="stitle">${JP(t[0])}<span class="en">${t[1]}</span></div>${playBtn(s.track)}</div>
    <div class="panels">${s.panels.map(p => `<div class="panel">
      <figure><img src="${IMG(p.img)}" alt=""></figure>
      ${p.tag ? `<span class="tag"><span class="jp">${rb(p.tag.jp)}</span> <span class="rj in">${romaji(p.tag.jp)}</span> · ${p.tag.en}</span>` : ''}
      ${p.lines.map(line).join('')}</div>`).join('')}</div>
    ${s.note ? `<div class="note">${JP(s.note.jp)}<span class="en">${s.note.en}</span></div>` : ''}
    ${learnBtns(s.id)}</section>`;
}
function quizBlock(q, id) {
  const items = allQuiz().filter(x => x.set === (id === 'mondai1' ? 1 : 2));
  return `<section id="${id}"><div class="part"><span class="p">やってみよう</span><span class="jp">${q.title}</span><span class="score" id="sc-${id}"></span></div>
    <p class="prac-intro">${q.help}</p>
    ${items.map(x => `<div class="q" data-ans="${x.ans}" data-set="${id}">
      <div class="qn">${x.num}</div>
      <div class="body">${playBtn(x.track, 'sm')}${x.img ? `<img src="${IMG(x.img)}" alt="">` : ''}
        <div class="opts">${[1, 2, 3].map(n => `<button class="opt" data-o="${n}">${n}</button>`).join('')}</div></div>
      <div class="script"><span class="jp">${x.q.who ? x.q.who + '：' : ''}${rb(x.q.jp)}</span>${rj(x.q.jp)}<span class="en">${x.q.en}</span>
        <ol>${x.opts.map((o, i) => `<li class="${i + 1 === x.ans ? 'right' : ''}"><span class="jp">${rb(o.jp)}</span> <span class="rj in">${romaji(o.jp)}</span><span class="en">${o.en}</span></li>`).join('')}</ol></div>
    </div>`).join('')}</section>`;
}
let round = [], ri = 0, rscore = 0;
function sayCard() {
  const el = $('#sayCard'); if (!el) return;
  if (ri >= round.length) {
    prog.best('say', rscore);
    el.innerHTML = `<div class="cnt">FINISHED</div><div class="sit">${rscore} / ${round.length} correct</div><button class="next" style="visibility:visible" id="sayAgain">Play again</button>`;
    return;
  }
  const r = round[ri];
  el.className = 'say';
  el.innerHTML = `<div class="cnt">${ri + 1} / ${round.length}</div><div class="sit">${r.sit}</div>
    <div class="ch4">${r.opts.map(o => `<button data-say="${encodeURIComponent(o)}" class="jp">${rb(o)}${rj(o)}</button>`).join('')}</div>
    <button class="next" id="sayNext">Next</button>`;
}
function renderCh1() {
  return C.parts.map(p => `<div class="part"><span class="p">${p.name.toUpperCase()}</span></div>${p.scenes.map(scene).join('')}`).join('')
    + quizBlock(C.quiz1, 'mondai1') + quizBlock(C.quiz2, 'mondai2')
    + `<section id="say"><div class="part"><span class="p">EXTRA</span>What do you say?</div>
       <p class="prac-intro">Not in the book: read the situation and pick the right phrase.</p><div class="say" id="sayCard"></div></section>`;
}

/* ---------- chapters 2+ : blocks ---------- */
function dialogue(b) {
  return `<div class="part"><span class="p">会話 · DIALOGUE</span><span class="jp">${rb(b.part)}</span></div>
  <section class="scene ${prog.seen[b.id] ? 'done' : ''}" id="${b.id}">
    <div class="shead"><div class="sno">${ICON.ear}</div>
      <div class="stitle">${JP(b.jp)}<span class="en">${b.en}</span></div>${playBtn(b.track)}</div>
    <div class="dlg"><div>${b.lines.map(line).join('')}</div><figure><img src="${IMG(b.img)}" alt=""></figure></div>
    ${b.note ? `<div class="note">${JP(b.note.jp)}<span class="en">${b.note.en}</span></div>` : ''}
    ${learnBtns(b.id)}</section>`;
}
function examples(ex) {
  return `<span class="lbl">例文 · Examples</span>` + ex.map((e, i) => {
    const img = e.find(l => l.img);
    const body = e.map(line).join('');
    return `<div class="ex"><span class="exn">${i + 1}</span>${img ? `<div class="ex-img"><img src="${IMG(img.img)}" alt=""><div>${body}</div></div>` : `<div>${body}</div>`}</div>`;
  }).join('');
}
function notes(ns) {
  return ns.map(n => `<div class="n2 ${n.kind}"><span class="lbl">${n.kind === 'warn' ? '注意 · Watch out' : 'くらべてみよう · Compare'}</span>
    <p>${rb(n.en)}</p>${(n.lines || []).map(l => line(l)).join('')}</div>`).join('');
}

/* practice sets: pick / order / ox / free */
let PS = []; // practice sets of the current chapter, by index
function blanks(jp) { // turn ＿ into numbered blank spans, in both Japanese and romaji
  let k = 0, r = 0;
  const j = rb(jp).replace(/＿/g, () => `<span class="blank" data-b="${k++}">&nbsp;</span>`);
  const ro = romaji(jp).replace(/___/g, () => `<span class="blank" data-rb="${r++}">&nbsp;</span>`);
  return { j, ro };
}
function pickItem(set, it, i, si) {
  let lines = it.lines.map(l => ({ ...l }));
  if (!lines.some(l => l.jp.includes('＿'))) lines.push({ jp: '＿' });
  let bi = 0;
  const html = lines.map(l => {
    let k0 = bi; const n = (l.jp.match(/＿/g) || []).length; bi += n;
    const b = blanks(l.jp);
    const fix = s => s.replace(/data-b="(\d+)"/g, (m, d) => `data-b="${+d + k0}"`).replace(/data-rb="(\d+)"/g, (m, d) => `data-rb="${+d + k0}"`);
    return `<div class="line">${l.who ? `<span class="who">${l.who}</span>` : ''}<div><span class="jp">${fix(b.j)}</span><span class="rj">${fix(b.ro)}</span>${l.en ? `<span class="en">${l.en}</span>` : ''}</div></div>`;
  }).join('');
  const opts = it.opts || set.opts;
  return `<div class="pi" data-si="${si}" data-i="${i}"><span class="pn">${i + 1}</span><div class="pbody${it.img ? ' hasimg' : ''}">
    ${it.img ? `<div class="pimg"><img src="${IMG(it.img)}" alt=""></div>` : ''}<div class="plines">${html}</div>
    <div class="chips">${opts.map(o => `<button class="chip" data-pick="${encodeURIComponent(o)}"><span class="jp">${rb(o)}</span>${cellHas(o) ? rj(o) : ''}</button>`).join('')}</div>
    <div class="res"></div></div></div>`;
}
function orderItem(set, it, i, si) {
  const tiles = shuffle(it.ans.map((t, k) => ({ t, k })));
  return `<div class="pi" data-si="${si}" data-i="${i}"><span class="pn">${i + 1}</span><div class="pbody">
    <div class="build">${it.pre ? `<span class="pre">${rb(it.pre)}</span>` : ''}<span class="slots"><span class="ph">tap the words below</span></span>${it.post ? `<span class="post">${rb(it.post)}</span>` : ''}</div>
    <div class="chips">${tiles.map(x => `<button class="chip" data-tile="${x.k}"><span class="jp">${rb(x.t)}</span>${rj(x.t)}</button>`).join('')}</div>
    <div class="res"></div></div></div>`;
}
function oxItem(set, it, i, si) {
  return `<div class="pi" data-si="${si}" data-i="${i}"><span class="pn">${i + 1}</span><div class="pbody">
    ${it.lines.map(line).join('')}
    <div class="oxb"><button data-ox="1" aria-label="Right">○</button><button data-ox="0" aria-label="Wrong">${ICON.cross}</button></div>
    <div class="res"></div></div></div>`;
}
function freeItem(set, it, i, si) {
  return `<div class="pi" data-si="${si}" data-i="${i}"><span class="pn">${i + 1}</span><div class="pbody">
    ${line({ who: 'Q', ...it.q })}
    <button class="reveal" data-free>${ICON.eye} Show model answer</button>
    <div class="res model">${it.a.map(a => line({ who: 'A', jp: a })).join('')}</div></div></div>`;
}
function practice(p) {
  const si = PS.length; PS.push(p);
  const f = { pick: pickItem, order: orderItem, ox: oxItem, free: freeItem }[p.kind];
  return `<div class="prac" data-si="${si}"><div class="phead"><span class="lbl">やってみよう！ · Try it</span><span class="score" id="ps-${si}"></span></div>
    <p class="help">${rb(p.help)}</p>${p.items.map((it, i) => f(p, it, i, si)).join('')}</div>`;
}
function grammar(b) {
  const pat = b.pattern ? `<div class="pattern">${b.pattern.map(x => `<span class="pt">${rb(x)}</span>`).join('')}</div>` : '';
  return `<section class="scene gram ${prog.seen[b.id] ? 'done' : ''}" id="${b.id}">
    <div class="shead"><div class="sno">${b.no}</div>
      <div class="stitle">${JP(b.jp)}<span class="en">${b.en}</span></div><span class="pg">p. ${b.pages}</span></div>
    ${b.how ? `<div class="how"><span class="lbl">どう使う？ · How to use it</span>${b.how.jp ? JP(b.how.jp) : ''}<span class="en">${b.how.en}</span>${pat}</div>` : pat}
    ${b.img ? `<figure class="gfig"><img src="${IMG(b.img)}" alt=""><figcaption>${b.imgCap || ''}</figcaption></figure>` : ''}
    ${b.table ? table(b.table) : ''}${b.table2 ? table(b.table2) : ''}${b.tableNote ? `<p class="tnote">${b.tableNote}</p>` : ''}
    ${b.ex ? examples(b.ex) : ''}${b.notes ? notes(b.notes) : ''}
    ${(b.prac || []).map(practice).join('')}
    <div style="height:30px"></div>${learnBtns(b.id)}</section>`;
}
function review(b) {
  let gi = 0;
  const g = b.gaps;
  const text = rb(g.text).replace(/\[(\d)\]/g, (m, n) => `<span class="gap" data-gap="${n}">${n}</span>`);
  const rows = g.items.map((it, i) => `<div class="grow" data-row="${i + 1}" data-a="${it.a}"><span class="gn">${i + 1}</span><div class="chips">${it.opts.map((o, k) =>
    `<button class="chip" data-gopt="${k + 1}"><span class="num">${k + 1}</span><span class="jp">${rb(o)}</span>${rj(o)}</button>`).join('')}</div></div>`).join('');
  const listen = b.listen.map(L => `<span class="lbl">${L.label || '聴解 · Listening'}${L.title ? ' — ' + plain(L.title) : ''}</span><p class="help">${L.help}</p>` + L.items.map(x => {
    const reply = !!x.q.who && !x.imgs; // reply-type: options are not printed
    const optsHtml = x.imgs ? x.imgs.map((im, k) => `<button class="o4" data-o4="${k + 1}"><b>${k + 1}</b><img src="${IMG(im)}" alt=""${x.tall ? ' class="tall"' : ''}></button>`).join('')
      : !x.opts ? [...Array(x.n || 4)].map((_, k) => `<button class="o4" data-o4="${k + 1}"><b>${k + 1}</b></button>`).join('')
      : x.opts.map((o, k) => `<button class="o4" data-o4="${k + 1}"><b>${k + 1}</b>${reply ? '' : `<span><span class="jp">${rb(o.jp)}</span>${rj(o.jp)}</span>`}</button>`).join('');
    const script = !x.script && !reply ? (x.explain ? `<p class="help">${x.explain}</p>` : '') : reply
      ? `${line(x.q)}<ol>${x.opts.map((o, k) => `<li class="${k + 1 === x.a ? 'right' : ''}"><span class="jp">${rb(o.jp)}</span> <span class="rj in">${romaji(o.jp)}</span> <span class="en">${o.en || ''}</span></li>`).join('')}</ol>`
      : `<div class="qtext">${line({ who: 'Q', ...x.q })}</div>${x.script.map(line).join('')}`;
    return `<div class="lq" data-a="${x.a}"><div class="top">${x.track ? `${playBtn(x.track, 'sm')}<span class="pg">CD ${x.track}</span>` : ''}
      ${reply ? '' : `<span class="qtext">${JP(x.q.jp)}<span class="en">${x.q.en}</span></span>`}</div>
      ${x.pic ? `<figure class="gfig"><img src="${IMG(x.pic)}" alt=""></figure>` : ''}<div class="opts4">${optsHtml}</div><div class="script">${script}</div></div>`;
  }).join('')).join('');
  return `<section id="${b.id}"><div class="part"><span class="p">まとめの問題</span>Review<span class="score" id="sc-rev"></span></div>
    <p class="prac-intro">The review test from the book, p. ${b.pages}.</p>
    <span class="lbl">文章の文法 · Grammar in a text</span><p class="help">${g.help}</p>
    <div class="rtext" id="rtext">${text}</div><p class="rtext-en">${g.en}</p>${rows}${listen}</section>`;
}
function renderBlocks() {
  PS = [];
  return C.blocks.map(b => ({ dialogue, grammar, review })[b.type](b)).join('');
}

/* ---------- 覚えよう · Remember this ---------- */
let LEARN = [], known = store.get('known', {}), lmode = 'list', deck = [], ci = 0, shown = false, onlyNew = true, dk = 0;
function learnBlock() {
  return `<section id="learn"><div class="part"><span class="p">覚えよう</span>Remember this<span class="score" id="lcount"></span></div>
    <p class="prac-intro">What to take away from this chapter. Tick what you know — or switch to “Check yourself” and test yourself.</p>
    <div class="lmodes"><button data-lm="list">List</button><button data-lm="cards">Check yourself</button></div>
    <div id="lbody"></div></section>`;
}
function lcount() { const n = LEARN.filter(x => known[x.k]).length; $('#lcount').textContent = `${n} / ${LEARN.length} learned`; }
function learnList() {
  return C.learn.map(g => `<div class="lg"><h5>${g.g}</h5>${g.items.map(it => { const k = plain(it.jp); return `<div class="lrow ${known[k] ? 'known' : ''}">
      <button class="kbox" data-known="${encodeURIComponent(k)}" title="I know this" aria-label="I know this">${ICON.check}</button>
      <div class="lt">${JP(it.jp)}<span class="mean">${it.en}</span><span class="when">${it.when}</span></div>
      ${it.track ? playBtn(it.track, 'sm') : '<span></span>'}</div>`; }).join('')}</div>`).join('')
    + `<div class="tips"><h5>Watch out</h5><ul>${C.tips.map(t => `<li><b class="jp">${rb(t.jp)}</b> ${rb(t.en)}</li>`).join('')}</ul></div>`;
}
function newDeck() { const left = LEARN.filter(x => !known[x.k]); deck = shuffle(onlyNew && left.length ? left : LEARN); ci = 0; shown = false; dk = 0; }
function learnCards() {
  const top = `<label class="only"><input type="checkbox" id="onlyNew" ${onlyNew ? 'checked' : ''}> only what I don't know yet</label>`;
  if (ci >= deck.length) return top + `<div class="lcard"><div class="lc-n">DONE</div><div class="lc-q">You knew ${dk} of ${deck.length}.</div>
    <div class="lc-btns"><button class="lc-go" id="lcAgain">Go again</button></div></div>`;
  const it = deck[ci];
  return top + `<div class="lcard"><div class="lc-n">${ci + 1} / ${deck.length} · ${it.g}</div>
    <div class="lc-q">${it.en}</div><div class="lc-when">${it.when}</div>
    ${shown ? `<div class="lc-a">${JP(it.jp)}<div>${it.track ? playBtn(it.track, 'sm') : ''}</div></div>
      <div class="lc-btns"><button class="lc-no" data-lc="0">Still learning</button><button class="lc-go" data-lc="1">I know it</button></div>`
    : `<div class="lc-hidden">Say it in Japanese, then check.</div><div class="lc-btns"><button class="lc-go" id="lcShow">Show Japanese</button></div>`}</div>`;
}
function learnShow() {
  $$('[data-lm]').forEach(b => b.classList.toggle('on', b.dataset.lm === lmode));
  $('#lbody').innerHTML = lmode === 'list' ? learnList() : learnCards();
  lcount();
}

/* ---------- table of contents ---------- */
function subItems() {
  if (C.parts) return C.parts.map(p => `<h4>${p.name.toUpperCase()}</h4>` + p.scenes.map(s =>
      `<a data-go="${s.id}" class="${prog.seen[s.id] ? 'done' : ''}"><span class="dot"></span>${s.en.replace(/^“|”.*$/g, '')}</a>`).join('')).join('')
    + `<h4>PRACTICE</h4><a data-go="mondai1"><span class="dot"></span>Listening 1 · pictures</a><a data-go="mondai2"><span class="dot"></span>Listening 2 · replies</a><a data-go="say"><span class="dot"></span>What do you say?</a>`
    + `<h4>REMEMBER</h4><a data-go="learn"><span class="dot"></span>覚えよう · Remember this</a>`;
  return C.blocks.map(b => {
    if (b.type === 'dialogue') return `<h4>${b.partEn.toUpperCase()}</h4><a data-go="${b.id}" class="${prog.seen[b.id] ? 'done' : ''}"><span class="dot"></span>Dialogue · CD ${b.track}</a>`;
    if (b.type === 'grammar') return `<a data-go="${b.id}" class="${prog.seen[b.id] ? 'done' : ''}"><span class="dot"></span>${typeof b.no === 'number' ? b.no + ' · ' : ''}${b.en}</a>`;
    return `<h4>REVIEW</h4><a data-go="${b.id}"><span class="dot"></span>まとめの問題 · Review test</a>`;
  }).join('') + `<h4>REMEMBER</h4><a data-go="learn"><span class="dot"></span>覚えよう · Remember this</a>`;
}
function toc() {
  $('#toc').innerHTML = `<h4>CONTENTS</h4>` + TOC.map(t =>
    `<a class="ch ${t.ready ? 'on' : 'soon'} ${t.n === CUR ? 'cur' : ''}" ${t.ready ? `data-ch="${t.n}"` : ''}><span class="k">${t.n}</span><span>${t.en}</span></a>${t.n === CUR ? `<div class="sub">${subItems()}</div>` : ''}`).join('');
}

/* ---------- page ---------- */
function render(n) {
  CUR = CH[n] ? n : 1; C = CH[CUR]; store.set('ch', CUR); player.stop();
  LEARN = C.learn.flatMap(g => g.items.map(it => ({ ...it, g: g.g, k: plain(it.jp) })));
  lmode = 'list';
  const ready = TOC.filter(t => t.ready), idx = ready.findIndex(t => t.n === CUR);
  const prev = ready[idx - 1], next = ready[idx + 1];
  const navBtn = (t, cls, label, icon) => t ? `<button class="${cls}" data-ch="${t.n}">${cls === 'pv' ? icon : ''}<span><small>${label} · Chapter ${t.n}</small><span class="jp">${rb(t.jp)}</span></span>${cls === 'nx' ? icon : ''}</button>` : '<span></span>';
  $('#main').innerHTML = `<div id="top" class="chead"><div class="num">${C.n}</div>
      <h1 class="jp">${rb(C.jp)}</h1>${rj(C.jp)}<p class="t">${C.en} <span class="pg">· book pp. ${C.pages}</span></p>
      <div class="can"><span class="can-label">できること</span>${C.can.map(c => `<div>${JP(c.jp)}<span class="en">${c.en}</span></div>`).join('')}</div></div>
    ${C.parts ? renderCh1() : renderBlocks()}
    ${learnBlock()}
    <nav class="chnav">${navBtn(prev, 'pv', 'Back', ICON.left)}${navBtn(next, 'nx', 'Next', ICON.right)}</nav>`;
  if (C.parts) { round = sayRound(); ri = 0; rscore = 0; sayCard(); }
  learnShow(); toc();
  if (location.hash !== '#ch' + CUR) history.replaceState(null, '', '#ch' + CUR);
}

/* ---------- interactions ---------- */
/* key of one exercise item for shared progress: chapter : block : number inside the block */
const pkey = pi => { const sc = pi.closest('.scene'); return `ch${CUR}:${sc ? sc.id : 'x'}:${$$('.pi', sc || document).indexOf(pi) + 1}`; };
function setScore(si) {
  const items = $$(`.pi[data-si="${si}"]`), done = items.filter(x => x.classList.contains('done') && x.dataset.ok != null);
  const p = PS[si]; if (p.kind === 'free') return;
  $('#ps-' + si).textContent = done.length ? `${done.filter(x => x.dataset.ok === '1').length} / ${items.length}` : '';
}
function revScore() {
  const r = $$('.grow'), l = $$('.lq'), all = [...r, ...l], d = all.filter(x => x.dataset.res != null);
  $('#sc-rev').textContent = d.length ? `${d.filter(x => x.dataset.res === '1').length} / ${all.length}` : '';
}
document.addEventListener('click', e => {
  const t = e.target;
  const ch = t.closest('[data-ch]'); if (ch) { render(+ch.dataset.ch); window.scrollTo({ top: 0, behavior: 'instant' }); return; }
  const go = t.closest('[data-go]'); if (go) { const el = $('#' + go.dataset.go); if (el) el.scrollIntoView({ behavior: 'smooth' }); return; }

  /* chapter 1 */
  const L = t.closest('[data-learn]');
  if (L) { const id = L.dataset.learn, s = $('#' + id);
    const on = s.classList.toggle('done'); if (on) prog.mark(id); else { delete prog.seen[id]; store.set('seen', prog.seen); }
    Sync.put('s:' + id, on ? 1 : 0);
    toc(); return; }
  const o = t.closest('.opt');
  if (o) { const q = o.closest('.q'); const ans = +q.dataset.ans, n = +o.dataset.o;
    q.classList.add('answered'); o.classList.add(n === ans ? 'ok' : 'bad'); q.dataset.res = n === ans ? 1 : 0;
    $$('.opt', q).find(b => +b.dataset.o === ans).classList.add('ok');
    const id = q.dataset.set, qs = $$(`.q[data-set="${id}"]`); Sync.answer(`ch1:${id}:${qs.indexOf(q) + 1}`, n === ans, n); const done = qs.filter(x => x.dataset.res != null);
    $('#sc-' + id).textContent = `${done.filter(x => x.dataset.res === '1').length} / ${qs.length}`; return; }
  const sb = t.closest('[data-say]');
  if (sb) { const r = round[ri], v = decodeURIComponent(sb.dataset.say), ok = v === r.a;
    Sync.answer('ch1:say:' + plain(r.a), ok, plain(v)); if (ok) rscore++; sb.classList.add(ok ? 'ok' : 'bad');
    $$('[data-say]').forEach(b => { if (decodeURIComponent(b.dataset.say) === r.a) b.classList.add('ok'); });
    $('#sayCard').classList.add('answered'); return; }
  if (t.id === 'sayNext') { ri++; sayCard(); return; }
  if (t.id === 'sayAgain') { round = sayRound(); ri = 0; rscore = 0; sayCard(); return; }

  /* pick */
  const pk = t.closest('[data-pick]');
  if (pk) { const pi = pk.closest('.pi'), si = +pi.dataset.si, it = PS[si].items[+pi.dataset.i];
    const v = decodeURIComponent(pk.dataset.pick), k = $$('.blank[data-b].filled', pi).length;
    const want = it.a[k], ok = plain(v) === plain(want);
    const bl = $(`.blank[data-b="${k}"]`, pi), br = $(`.blank[data-rb="${k}"]`, pi);
    bl.classList.add('filled', ok ? 'ok' : 'bad');
    bl.innerHTML = ok ? rb(v) : `<s>${rb(v)}</s><span class="fix">${rb(want)}</span>`;
    if (br) { br.classList.add(ok ? 'ok' : 'bad'); br.textContent = romaji(want); }
    if (!ok) pi.dataset.miss = (pi.dataset.miss ? pi.dataset.miss + ' ' : '') + plain(v);
    if (k + 1 >= it.a.length) { pi.classList.add('done'); pi.dataset.ok = pi.dataset.miss ? 0 : 1; Sync.answer(pkey(pi), !pi.dataset.miss, pi.dataset.miss); setScore(si); }
    return; }
  /* order */
  const tl = t.closest('[data-tile]');
  if (tl) { const pi = tl.closest('.pi'), slots = $('.slots', pi);
    if (tl.closest('.build')) { // put back
      $(`.chips [data-tile="${tl.dataset.tile}"]`, pi).classList.remove('used'); tl.remove();
      if (!$('.chip', slots)) slots.innerHTML = '<span class="ph">tap the words below</span>'; return; }
    const ph = $('.ph', slots); if (ph) ph.remove();
    tl.classList.add('used'); slots.insertAdjacentHTML('beforeend', `<button class="chip" data-tile="${tl.dataset.tile}">${$('.jp', tl).outerHTML}</button>`);
    const si = +pi.dataset.si, it = PS[si].items[+pi.dataset.i], got = $$('.chip', slots).map(c => it.ans[+c.dataset.tile]);
    if (got.length === it.ans.length) {
      const ok = plain(got.join('')) === plain(it.ans.join(''));
      pi.classList.add('done', ok ? 'good' : 'wrong'); pi.dataset.ok = ok ? 1 : 0; Sync.answer(pkey(pi), ok, plain(got.join('')));
      const full = (it.pre ? it.pre + ' ' : '') + it.ans.join(' ') + (it.post ? ' ' + it.post : '');
      $('.res', pi).innerHTML = (ok ? `<span class="good">Correct!</span>` : `<span class="wrong">Not quite.</span> The answer:`) + line({ jp: full, en: it.en });
      setScore(si);
    }
    return; }
  /* ○ × */
  const ox = t.closest('[data-ox]');
  if (ox) { const pi = ox.closest('.pi'), si = +pi.dataset.si, it = PS[si].items[+pi.dataset.i];
    const ok = (ox.dataset.ox === '1') === it.ok; ox.classList.add('pick');
    pi.classList.add('done', ok ? 'good' : 'wrong'); pi.dataset.ok = ok ? 1 : 0; Sync.answer(pkey(pi), ok, ox.dataset.ox === '1' ? 'yes' : 'no');
    $('.res', pi).innerHTML = (ok ? `<span class="good">Correct!</span> ` : `<span class="wrong">Not quite.</span> `)
      + (it.ok ? 'B’s answer is right.' : 'B’s answer is wrong. Say instead:' + line({ who: 'B', jp: it.fix }));
    setScore(si); return; }
  if (t.closest('[data-free]')) { t.closest('.pi').classList.add('done'); return; }
  /* review: gaps */
  const go4 = t.closest('[data-gopt]');
  if (go4) { const row = go4.closest('.grow'), n = +go4.dataset.gopt, a = +row.dataset.a, ok = n === a;
    row.classList.add('done'); row.dataset.res = ok ? 1 : 0; Sync.answer(`ch${CUR}:review:gap${row.dataset.row}`, ok, n);
    go4.classList.add(ok ? 'ok' : 'bad'); $$('[data-gopt]', row).find(b => +b.dataset.gopt === a).classList.add('ok');
    const g = $(`.gap[data-gap="${row.dataset.row}"]`), word = $(`[data-gopt="${a}"] .jp`, row).innerHTML;
    g.classList.add(ok ? 'ok' : 'bad'); g.innerHTML = ok ? word : `<s>${$('.jp', go4).innerHTML}</s> ${word}`;
    if ($$('.grow').every(r => r.classList.contains('done'))) $('#rtext').parentElement.classList.add('rev-done');
    revScore(); return; }
  /* review: listening */
  const q4 = t.closest('[data-o4]');
  if (q4) { const lq = q4.closest('.lq'), n = +q4.dataset.o4, a = +lq.dataset.a, ok = n === a;
    lq.classList.add('answered'); lq.dataset.res = ok ? 1 : 0; Sync.answer(`ch${CUR}:review:listen${$$('.lq').indexOf(lq) + 1}`, ok, n);
    q4.classList.add(ok ? 'ok' : 'bad'); $$('[data-o4]', lq).find(b => +b.dataset.o4 === a).classList.add('ok');
    revScore(); return; }

  /* remember this */
  const m = t.closest('[data-lm]'); if (m) { lmode = m.dataset.lm; if (lmode === 'cards') newDeck(); return learnShow(); }
  const kb = t.closest('[data-known]'); if (kb) { const k = decodeURIComponent(kb.dataset.known);
    if (known[k]) delete known[k]; else known[k] = 1; store.set('known', known); Sync.put('k:' + k, known[k] ? 1 : 0); kb.closest('.lrow').classList.toggle('known', !!known[k]); return lcount(); }
  if (t.closest('#lcShow')) { shown = true; return learnShow(); }
  const lc = t.closest('[data-lc]'); if (lc) { const it = deck[ci];
    if (lc.dataset.lc === '1') { known[it.k] = 1; dk++; } else delete known[it.k];
    store.set('known', known); Sync.put('k:' + it.k, known[it.k] ? 1 : 0); ci++; shown = false; player.stop(); return learnShow(); }
  if (t.closest('#lcAgain')) { newDeck(); return learnShow(); }
});
document.addEventListener('change', e => { if (e.target.id === 'onlyNew') { onlyNew = e.target.checked; newDeck(); learnShow(); } });

function tg(id, cls, key) {
  const b = $(id); let on = store.get(key, true);
  const apply = () => { document.body.classList.toggle(cls, !on); b.classList.toggle('on', on); };
  b.onclick = () => { on = !on; store.set(key, on); apply(); }; apply();
}
tg('#tFuri', 'nofuri', 'furi'); tg('#tRj', 'norj', 'rj'); tg('#tEn', 'noen', 'en');
function setTheme(t) { document.body.dataset.theme = t; store.set('theme', t); $$('#themes [data-th]').forEach(b => b.classList.toggle('on', b.dataset.th === t)); }
$('#themes').onclick = e => { const b = e.target.closest('[data-th]'); if (b) setTheme(b.dataset.th); };
setTheme(store.get('theme', 'snow'));

/* shared progress with a personal link (sync.js) */
$('#themes').insertAdjacentHTML('afterend', '<p class="syncline" id="syncline" hidden></p>');
Sync.init({
  site: 'tryn5',
  adopt: () => [...Object.keys(prog.seen).map(k => ['s:' + k, 1]), ...Object.keys(known).map(k => ['k:' + k, 1])],
  onStatus: st => { const e = $('#syncline'); e.hidden = false; e.textContent = { ok: 'Progress saved on all devices', wait: 'Saving progress…', off: 'No connection. Will save later' }[st]; },
  onRemote: (keys, data, first) => {
    keys.forEach(k => {
      const v = data[k].v, id = k.slice(2), m = k.startsWith('s:') ? prog.seen : k.startsWith('k:') ? known : null;
      if (m) { if (v) m[id] = 1; else delete m[id]; }
    });
    store.set('seen', prog.seen); store.set('known', known);
    if (first) return;
    $$('#main .scene[id]').forEach(x => x.classList.toggle('done', !!prog.seen[x.id]));
    $$('#main [data-known]').forEach(b => b.closest('.lrow').classList.toggle('known', !!known[decodeURIComponent(b.dataset.known)]));
    if ($('#lcount')) lcount();
    toc();
  }
});
const fromHash = () => +(location.hash.match(/^#ch(\d+)/) || [])[1];
window.addEventListener('hashchange', () => { const n = fromHash(); if (n && n !== CUR) { render(n); window.scrollTo(0, 0); } });
render(fromHash() || store.get('ch', 1));
