const $ = (s, e = document) => [...e.querySelectorAll(s)];
const dlg = document.querySelector('dialog');
const show = (p, n) => {
  const s = $('.slide', p), i = (n + s.length) % s.length;
  s.forEach((x, j) => (x.hidden = j !== i));
  $('.dots button', p).forEach((x, j) => x.setAttribute('aria-current', j === i));
  p.dataset.i = i;
};
let fx;
const burst = (from, final) => {
  fx?.remove();
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const r = from.getBoundingClientRect();
  fx = document.body.appendChild(document.createElement('div'));
  fx.style.cssText = `position:fixed;left:${r.x + r.width / 2}px;top:${r.y}px;pointer-events:none;z-index:50`;
  for (let i = 0; i < (final ? 36 : 1); i++) {
    const b = fx.appendChild(document.createElement('i'));
    if (!final) b.textContent = '😟';
    else b.style.cssText = `position:absolute;width:6px;height:10px;background:${['#f2c14e', '#8fd3d0', '#f29b85', '#c44536'][i % 4]}`;
    b.animate([{ translate: '0 0' }, { translate: final ? `${Math.cos(i) * (40 + i * 4)}px ${Math.sin(i * 2) * 90 + 60}px` : '0 -36px', rotate: final ? '400deg' : '0deg', opacity: 0 }], { duration: 900, fill: 'forwards' });
  }
  const mine = fx;
  setTimeout(() => mine.remove(), 950);
};
$('.tabsec').forEach((section) => {
  const tabs = $('[role=tab]', section), panels = $('[role=tabpanel]', section);
  const pick = (i) => {
    tabs.forEach((t, j) => { t.setAttribute('aria-selected', j === i); t.tabIndex = j === i ? 0 : -1; });
    panels.forEach((p, j) => (p.hidden = j !== i));
    show(panels[i], 0);
    const effect = tabs[i].dataset.effect;
    if (effect) burst(tabs[i], effect === 'celebrate');
  };
  tabs.forEach((t, i) => {
    t.onclick = () => pick(i);
    t.onkeydown = (e) => {
      const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (n === undefined) return;
      e.preventDefault(); const k = (n + tabs.length) % tabs.length; pick(k); tabs[k].focus();
    };
  });
});
let active;
const zoom = () => {
  const c = $('.slide', active)[+active.dataset.i || 0];
  dlg.lastElementChild.innerHTML = `<div class="${c.className}">${c.innerHTML}</div>`;
  dlg.lastElementChild.firstChild.setAttribute('style', 'max-height:76vh');
  [...dlg.lastElementChild.firstChild.attributes].length;
  for (const a of c.attributes) if (a.name.startsWith('data-astro')) dlg.lastElementChild.firstChild.setAttribute(a.name, '');
};
$('[role=tabpanel]').forEach((p) => {
  const step = (d) => show(p, (+p.dataset.i || 0) + d);
  p.querySelector('.prev').onclick = () => step(-1);
  p.querySelector('.next').onclick = () => step(1);
  $('.dots button', p).forEach((b, i) => (b.onclick = () => show(p, i)));
  $('.slide', p).forEach((s) => (s.onclick = () => { active = p; zoom(); dlg.showModal(); }));
  p.querySelector('.gal').onkeydown = (e) => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); };
});
dlg.querySelector('button').onclick = () => dlg.close();
dlg.onkeydown = (e) => {
  const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
  if (d) { show(active, (+active.dataset.i || 0) + d); zoom(); }
};
