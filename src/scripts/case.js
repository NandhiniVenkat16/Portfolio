const $ = (s, e = document) => [...e.querySelectorAll(s)];
const dlg = document.querySelector('dialog');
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
// Each Decision Story keeps its own selection.
$('.decision').forEach((story) => {
  const tabs = $('[role=tab]', story), panels = $('[role=tabpanel]', story);
  const pick = (i) => {
    tabs.forEach((t, j) => { t.setAttribute('aria-selected', j === i); t.tabIndex = j === i ? 0 : -1; });
    panels.forEach((p, j) => (p.hidden = j !== i));
    burst(tabs[i], tabs[i].dataset.effect === 'celebrate');
  };
  tabs.forEach((t, i) => {
    t.onclick = () => pick(i);
    t.onkeydown = (e) => {
      const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: 2 }[e.key];
      if (n === undefined) return;
      e.preventDefault(); const k = (n + 3) % 3; pick(k); tabs[k].focus();
    };
  });
});
$('[data-zoom]').forEach((b) => (b.onclick = () => {
  const copy = b.cloneNode(true);
  copy.style.maxHeight = '80vh';
  dlg.lastElementChild.replaceChildren(copy);
  dlg.showModal();
}));
dlg.querySelector('.close').onclick = () => dlg.close();
