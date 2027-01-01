// Draws every <div class="tape"> from its data attributes. See README.md, "The tape".
// Fires a "tape" event with {from, to} when the handles move (data-filter).
(() => {
  const el = (tag, cls, parent) => { const e = document.createElement(tag); if (cls) e.className = cls; parent.append(e); return e; };
  document.querySelectorAll('.tape').forEach(t => {
    const max = +t.dataset.max, step = +(t.dataset.step || 10), major = +(t.dataset.major || 30);
    const values = JSON.parse(t.dataset.values || '[]'), top = Math.max(1, ...values.map(v => v.size || 1));
    const run = el('div', 'run', t), marks = el('div', 'marks', run), blade = el('div', 'blade', run);
    marks.setAttribute('aria-hidden', 'true');
    const bars = values.map(v => {
      const i = el('i', v.hot ? 'hot' : '', marks);
      i.style.left = v.at / max * 100 + '%';
      i.style.height = 8 + 56 * (v.size || 1) / top + 'px';
      if (v.label) i.title = v.label;
      return i;
    });
    blade.style.setProperty('--max', max); blade.style.setProperty('--step', step);
    el('div', 'ticks', blade);
    for (let n = step; n < max * .95; n += step) { // a number closer to the end would sit under the hook
      const s = el('span', n % major ? '' : 'major', blade); s.textContent = n; s.style.left = n / max * 100 + '%';
    }
    if (!('filter' in t.dataset)) return;
    const veils = [el('div', 'veil', blade), el('div', 'veil', blade)];
    const ends = ['From', 'To'].map((name, k) => {
      const r = el('input', '', blade);
      Object.assign(r, { type: 'range', min: 0, max, value: k ? max : 0 });
      r.setAttribute('aria-label', (k ? t.dataset.to : t.dataset.from) || name);
      return r;
    });
    const draw = moved => {
      if (+ends[0].value > +ends[1].value) moved.value = (moved === ends[0] ? ends[1] : ends[0]).value;
      const from = +ends[0].value, to = +ends[1].value;
      veils[0].style.cssText = `left:0;width:${from / max * 100}%`;
      veils[1].style.cssText = `right:0;width:${100 - to / max * 100}%`;
      ends[0].style.zIndex = from > max / 2 ? 3 : 2;
      bars.forEach((b, i) => b.classList.toggle('out', values[i].at < from || values[i].at > to));
      if (moved) t.dispatchEvent(new CustomEvent('tape', { bubbles: true, detail: { from, to } }));
    };
    ends.forEach(r => r.addEventListener('input', () => draw(r)));
    draw();
  });
})();
