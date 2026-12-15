/* collapsible panel + slim top bar */
(() => {
  const B = document.body, small = matchMedia('(max-width:860px)'), aside = $('aside');
  const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const MENU = svg('<path d="M4 7h16M4 12h16M4 17h16"/>');
  const HIDE = svg('<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M9.5 4.5v15M16.5 9.5 14 12l2.5 2.5"/>');
  const T = [['#tFuri', 'Furi', 'Furigana'], ['#tRj', 'Romaji', 'Romaji'], ['#tEn', 'EN', 'English']];
  const set = T.map(([id, s, l]) => `<button data-px="${id}" aria-label="${l}">${s}</button>`).join('');
  $('.brand').insertAdjacentHTML('beforeend', `<button class="ib" id="bHide" aria-label="Hide the panel" title="Hide the panel">${HIDE}</button>`);
  $('.brand').after($('.toggles'));
  B.insertAdjacentHTML('beforeend', `<div id="bar"><button class="ib" id="bMenu" aria-label="Open the menu" title="Menu">${MENU}</button>
    <button class="now" id="bNow"></button><div class="qt">${set}</div></div><div id="scrim"></div>`);

  const isOpen = () => small.matches ? B.classList.contains('open') : !B.classList.contains('off');
  const aria = () => $('#bMenu').setAttribute('aria-expanded', isOpen());
  function show(v) {
    if (small.matches) B.classList.toggle('open', v);
    else { B.classList.toggle('off', !v); store.set('panel', v); }
    aria();
  }
  if (!store.get('panel', true)) B.classList.add('off');
  $('#bMenu').onclick = $('#bNow').onclick = () => show(true);
  $('#bHide').onclick = () => show(false);
  $('#scrim').onclick = () => show(false);
  small.addEventListener('change', () => { B.classList.remove('open'); aria(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (small.matches) show(false); } });
  aside.addEventListener('click', e => { if (small.matches && e.target.closest('[data-go],[data-ch]')) show(false); });

  /* switches: keep the line being read in place when the text height changes */
  const sync = () => $$('[data-px]').forEach(b => {
    const on = $(b.dataset.px).classList.contains('on');
    b.classList.toggle('on', on); b.setAttribute('aria-pressed', on);
  });
  T.forEach(([id]) => {
    const b = $(id), old = b.onclick;
    b.onclick = () => {
      const a = $$('#main .jp, #main img, #main h1').find(x => { const r = x.getBoundingClientRect(); return r.height && r.top >= 60; });
      const y = a && a.getBoundingClientRect().top;
      old(); sync();
      if (a && scrollY > 4) scrollBy({ top: a.getBoundingClientRect().top - y, behavior: 'instant' });
      last = scrollY; /* this jump is not the reader scrolling */
    };
  });
  $$('[data-px]').forEach(b => { b.onclick = () => $(b.dataset.px).click(); });

  /* chapter name in the bar */
  const now = () => { const t = TOC.find(x => x.n === CUR); $('#bNow').innerHTML = `<b>${t.n}</b>${t.en}`; };
  new MutationObserver(now).observe($('#toc'), { childList: true });

  /* hide the bar while scrolling down, show on the way up */
  let last = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY, d = y - last;
    if (y < 80) B.classList.remove('down'); else if (Math.abs(d) > 6) B.classList.toggle('down', d > 0);
    last = y;
  }, { passive: true });
  now(); sync(); aria();
})();
