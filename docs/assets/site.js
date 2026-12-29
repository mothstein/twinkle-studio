(() => {
  const d = document, $ = (s, r = d) => r.querySelector(s), $$ = (s, r = d) => [...r.querySelectorAll(s)];
  const track = $('#track'), dock = $('#dock'), hub = $('#hub'), menu = $('#menu'), band = $('#band');
  const calm = matchMedia('(prefers-reduced-motion:reduce)');
  const secs = $$('.sec').map(el => ({ el, word: $('.word', el), link: $(`#menu a[href="#${el.id}"]`) }));
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  let vw = 0, now = -1;

  // ---- The word strip. Every section owns the part of the window it covers, and its word
  // always fills exactly that part. Letters fold up at the edge they leave by.
  for (const s of secs) {
    s.box = band.appendChild(d.createElement('div'));
    s.box.style.color = getComputedStyle(s.el).color;
    s.ls = [...s.word.textContent.trim().toUpperCase()].map(c => {
      const el = s.box.appendChild(d.createElement('i')); el.textContent = c === ' ' ? '\u00a0' : c; return { el };
    });
  }
  function measure() {
    vw = track.clientWidth;
    for (const s of secs) {
      s.x = s.el.offsetLeft; s.w = s.el.offsetWidth;
      const px = parseFloat(getComputedStyle(s.word).fontSize), top = parseFloat(getComputedStyle(s.word).top);
      s.pad = parseFloat(getComputedStyle(s.el).paddingLeft);
      s.box.style.fontSize = px + 'px'; s.y = top - px * .0645; s.last = null;
      for (const l of s.ls) l.a = l.el.offsetWidth * (l.el.textContent === '\u00a0' ? .6 : 1);
    }
    menu.style.setProperty('--mw', Math.min(menu.scrollWidth, innerWidth - 32 - 60 - (innerWidth > 640 ? 142 : 0)) + 'px');
    draw();
  }
  function word(s, a, b, out) {
    const n = s.ls.length, full = vw - 2 * s.pad, t = clamp((b - a) / vw);
    const l = a + (a > 0 ? Math.min(s.pad, (b - a) / 4) : s.pad), r = b - (b < vw ? Math.min(s.pad, (b - a) / 4) : s.pad);
    let sum = 0;
    s.ls.forEach((q, i) => {
      const k = n < 2 ? 0 : (out ? n - 1 - i : i) / (n - 1);
      const e = clamp(t * 1.9 - k * .9), v = e * e * (3 - 2 * e);
      sum += q.v = q.a * (.035 + .965 * v);
    });
    const f = Math.max(0, r - l) / sum; let x = l;
    for (const q of s.ls) {
      const w = q.v * f;
      q.el.style.transform = `translate(${x.toFixed(2)}px,${s.y.toFixed(2)}px) scaleX(${(w / (q.el.offsetW ||= q.el.offsetWidth)).toFixed(4)})`;
      x += w;
    }
  }
  function draw() {
    const x = track.scrollLeft; let cur = 0;
    secs.forEach((s, i) => {
      const a = clamp(s.x - x, 0, vw), b = clamp(s.x + s.w - x, 0, vw), key = a + ':' + b;
      if (s.x - x <= vw * .5) cur = i;
      if (key === s.last) return; s.last = key;
      const on = b - a > 1; s.box.style.visibility = on ? 'visible' : 'hidden';
      if (on) word(s, a, b, s.x < x);
    });
    if (cur !== now) {
      now = cur;
      secs.forEach((s, i) => i === cur ? s.link.setAttribute('aria-current', 'true') : s.link.removeAttribute('aria-current'));
      $('use', hub).setAttribute('href', '#i-' + secs[cur].el.dataset.icon);
      $('#step span').textContent = `${cur + 1}/${secs.length}`;
      $('#prev').disabled = cur === 0; $('#next').disabled = cur === secs.length - 1;
    }
  }
  let queued = false;
  track.addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; draw(); }); } }, { passive: true });

  // ---- Moving. A wheel, a vertical swipe and the keys all push the strip sideways.
  let goal = null, raf = 0;
  const end = () => track.scrollWidth - vw;
  function glide(to, soft = .16) {
    goal = clamp(to, 0, end());
    if (calm.matches) { track.scrollLeft = goal; goal = null; return; }
    if (raf) { glide.soft = soft; return; }
    glide.soft = soft; let pos = track.scrollLeft, t0 = performance.now();
    raf = requestAnimationFrame(function go(t) {
      if (goal === null) { raf = 0; return; }
      const k = 1 - Math.pow(1 - glide.soft, Math.min(4, (t - t0) / 16.7)); t0 = t;
      pos += (goal - pos) * k;
      if (Math.abs(goal - pos) < .6) { track.scrollLeft = goal; goal = null; raf = 0; return; }
      track.scrollLeft = pos; raf = requestAnimationFrame(go);
    });
  }
  const halt = () => { goal = null; };
  const inner = (el, dy) => { // a box that can still scroll by itself keeps its wheel
    for (; el && el !== track; el = el.parentElement)
      if (el.scrollHeight > el.clientHeight + 2 && /auto|scroll/.test(getComputedStyle(el).overflowY) && (dy > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0)) return true;
  };
  addEventListener('wheel', e => {
    if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) { halt(); return; }
    if (inner(e.target, e.deltaY)) return;
    e.preventDefault();
    const unit = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? vw : 1;
    glide((goal ?? track.scrollLeft) + e.deltaY * unit * 1.25, .2);
  }, { passive: false });

  let drag = null;
  track.addEventListener('pointerdown', e => {
    halt();
    if (e.pointerType !== 'mouse') drag = { y: e.clientY, t: e.timeStamp, v: 0, box: e.target.closest('.txt') };
  });
  track.addEventListener('pointermove', e => {
    if (!drag) return;
    const dy = drag.y - e.clientY, dt = Math.max(1, e.timeStamp - drag.t);
    drag.y = e.clientY; drag.t = e.timeStamp; drag.v = .7 * drag.v + .3 * dy / dt;
    if (drag.box && drag.box.scrollHeight > drag.box.clientHeight + 2) drag.box.scrollTop += dy;
    else track.scrollLeft += dy * 1.5;
  });
  addEventListener('pointerup', () => { if (drag && !drag.box && Math.abs(drag.v) > .15) glide(track.scrollLeft + drag.v * 520, .09); drag = null; });
  addEventListener('pointercancel', () => { drag = null; });

  const go = i => { const s = secs[clamp(i, 0, secs.length - 1)]; glide(s.x, .13); history.replaceState(null, '', now === i ? location.hash || '#' + s.el.id : '#' + s.el.id); };
  addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'Escape' && dock.classList.contains('open')) { open(false); hub.focus(); return; }
    const on = e.target.closest?.('button,a'), base = goal ?? track.scrollLeft;
    const to = { ArrowRight: base + vw * .3, ArrowDown: base + vw * .3, ArrowLeft: base - vw * .3, ArrowUp: base - vw * .3, PageDown: base + vw * .85, PageUp: base - vw * .85, Home: 0, End: end() }[e.key]
      ?? (e.key === ' ' && !on ? base + vw * (e.shiftKey ? -.85 : .85) : undefined);
    if (to === undefined) return;
    e.preventDefault(); glide(to);
  });
  d.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const i = secs.findIndex(s => '#' + s.el.id === a.getAttribute('href')); if (i < 0) return;
    e.preventDefault(); go(i); if (menu.contains(a)) { open(false); hub.focus({ preventScroll: true }); }
  });
  $('#prev').onclick = () => go(track.scrollLeft > secs[now].x + 8 ? now : now - 1);
  $('#next').onclick = () => go(now + 1);
  addEventListener('hashchange', () => { const i = secs.findIndex(s => '#' + s.el.id === location.hash); if (i >= 0) glide(secs[i].x); });

  // ---- Drawers
  function open(v) { dock.classList.toggle('open', v); hub.setAttribute('aria-expanded', v); if (v && now >= 0) { const a = secs[now].link; menu.scrollLeft = a.offsetLeft - menu.offsetLeft - (parseFloat(menu.style.getPropertyValue('--mw')) - a.offsetWidth) / 2; } }
  hub.onclick = () => open(!dock.classList.contains('open'));
  d.addEventListener('pointerdown', e => { if (!dock.contains(e.target)) open(false); });
  for (const rail of $$('.rail')) rail.addEventListener('click', e => {
    const b = e.target.closest('.sp>button'); if (!b) return;
    const sp = b.parentElement, was = $('.sp.on', rail), v = sp !== was;
    const all = $$('.sp', rail), wide = $('.in', sp).offsetWidth;
    let left = sp.getBoundingClientRect().left;
    if (was && v && all.indexOf(was) < all.indexOf(sp)) left -= $('.fold', was).offsetWidth;
    if (was) { was.classList.remove('on'); $('button', was).setAttribute('aria-expanded', false); }
    if (v) {
      sp.classList.add('on'); b.setAttribute('aria-expanded', true);
      const right = left + b.offsetWidth + wide, m = 16;
      if (left < m) shift(left - m); else if (right > vw - m) shift(Math.min(right - vw + m, left - m));
    }
    films();
    setTimeout(measure, 450);
  });
  function shift(by) { // follow the drawer while it unrolls: the strip is still growing
    const from = track.scrollLeft, t0 = performance.now(), ms = calm.matches ? 0 : 420; halt();
    requestAnimationFrame(function go(t) { const k = ms ? clamp((t - t0) / ms) : 1; track.scrollLeft = from + by * (1 - (1 - k) ** 3); if (k < 1) requestAnimationFrame(go); });
  }
  const grow = new ResizeObserver(() => { for (const s of secs) { s.x = s.el.offsetLeft; s.w = s.el.offsetWidth; } draw(); });
  secs.forEach(s => grow.observe(s.el));

  // ---- Films play only while they are on screen
  const seen = new Set();
  const films = () => $$('video').forEach(v => { const ok = seen.has(v) && !calm.matches && (!v.closest('.sp') || v.closest('.sp.on')); ok ? v.play().catch(() => {}) : v.pause(); });
  const io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)); films(); });
  $$('video').forEach(v => io.observe(v));

  let size; addEventListener('resize', () => { const s = secs[Math.max(0, now)], f = (track.scrollLeft - s.x) / s.w; clearTimeout(size); size = setTimeout(() => { for (const q of secs) for (const l of q.ls) l.el.offsetW = 0; measure(); track.scrollLeft = s.x + f * s.w; }, 80); });
  Promise.race([d.fonts.load('100px Anton', 'A'), new Promise(r => setTimeout(r, 2500))]).then(() => {
    measure();
    const i = secs.findIndex(s => '#' + s.el.id === location.hash); if (i > 0) track.scrollLeft = secs[i].x;
    d.fonts.ready.then(() => { for (const q of secs) for (const l of q.ls) l.el.offsetW = 0; measure(); });
  });
  addEventListener('load', measure);
})();
