// ---------- nav ----------
const menuBtn = document.getElementById('menuBtn');
const siteNav = document.getElementById('siteNav');
menuBtn.addEventListener('click', () => {
  const open = siteNav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});
document.getElementById('navLinks').addEventListener('click', (e) => {
  if (!e.target.closest('a')) return;
  siteNav.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
});

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

// ---------- ONE rAF loop: cursor dot only. Nothing else idles. ----------
if (!reduce && finePointer) {
  const dot = document.getElementById('cursorDot');
  let x = -100, y = -100, tx = -100, ty = -100, shown = false;
  window.addEventListener('mousemove', (e) => {
    tx = e.clientX; ty = e.clientY;
    if (!shown) { shown = true; dot.classList.add('show'); x = tx; y = ty; }
  });
  window.addEventListener('mouseout', (e) => {
    if (!e.relatedTarget) { shown = false; dot.classList.remove('show'); }
  });
  document.addEventListener('mouseover', (e) => {
    dot.classList.toggle('big', !!e.target.closest('a, button'));
  });
  (function loop() {
    x += (tx - x) * 0.55;
    y += (ty - y) * 0.55;
    dot.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
    requestAnimationFrame(loop);
  })();
}

if (window.gsap && window.ScrollTrigger && !reduce) {
  gsap.registerPlugin(ScrollTrigger);

  // load-in: sheet settles, statement rises. Base state is visible so
  // no-JS / no-CDN / reduced-motion readers still get everything.
  gsap.from('.sheet-hero', { y: 130, opacity: 0, duration: 0.8, ease: 'power3.out' });
  gsap.from('.statement-block', { y: 60, opacity: 0, duration: 0.7, delay: 0.2, ease: 'power3.out' });
  gsap.from('.nav-tab', { y: -80, duration: 0.6, ease: 'power3.out' });

  // one day passing: morning blue → golden afternoon → dusk. The sun sinks and warms.
  const scrollLen = () => Math.max(1, document.body.scrollHeight - window.innerHeight);
  gsap.to('.sky-afternoon', {
    opacity: 1, ease: 'none',
    scrollTrigger: { start: 0, end: () => scrollLen() * 0.55, scrub: 0.6, invalidateOnRefresh: true }
  });
  gsap.to('.sky-dusk', {
    opacity: 1, ease: 'none',
    scrollTrigger: { start: () => scrollLen() * 0.45, end: () => scrollLen(), scrub: 0.6, invalidateOnRefresh: true }
  });
  gsap.to('.sun', {
    y: () => window.innerHeight * 0.22, ease: 'none',
    scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true }
  });
  gsap.to('.sun-orange', {
    opacity: 1, ease: 'none',
    scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.6 }
  });

  // hero exit: sheet lifts away, statement displaces sideways. Camera feeling.
  gsap.to('.sheet-hero', {
    y: -90, rotate: -2.5, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.6 }
  });
  gsap.to('.statement-block', {
    x: -50, y: -70, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.6 }
  });

  // cut-paper clouds and loose pages drift at their own speeds.
  [
    ['.cloud-1', -70, -22, 0.8],
    ['.cloud-2', 110, -40, 0.5],
    ['.cloud-3', -140, -30, 0.7],
    ['.cloud-4', 85, -50, 0.9]
  ].forEach(([sel, x, y, scrub]) => {
    gsap.to(sel, { x, y, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub } });
  });
  [
    ['.page-drift-1', 45, -60, 0.6],
    ['.page-drift-2', -55, -35, 0.8],
    ['.page-drift-3', 70, -75, 0.5],
    ['.page-drift-4', -40, -90, 0.7]
  ].forEach(([sel, x, y, scrub]) => {
    gsap.to(sel, { x, y, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub } });
  });

  // project discovery: each artifact enters once, each differently.
  gsap.from('.desk-sheet', {
    y: 90, opacity: 0, duration: 0.7, ease: 'power2.out',
    scrollTrigger: { trigger: '.desk', start: 'top 78%' }
  });
  gsap.from('.cat', {
    y: 100, rotation: -9, opacity: 0, duration: 0.65, ease: 'back.out(1.5)',
    scrollTrigger: { trigger: '.cat', start: 'top 86%' }
  });
  gsap.from('.win', {
    y: 60, opacity: 0, duration: 0.5, ease: 'power2.out',
    scrollTrigger: { trigger: '.win', start: 'top 86%' }
  });
  gsap.from('.oly', {
    y: 50, opacity: 0, duration: 0.7, ease: 'power1.out',
    scrollTrigger: { trigger: '.oly', start: 'top 88%' }
  });
  gsap.from('.note', {
    y: 50, rotation: -6, opacity: 0, duration: 0.65, ease: 'power2.out',
    scrollTrigger: { trigger: '.note', start: 'top 88%' }
  });
}

function deskRefresh() {
  if (!window.ScrollTrigger) return;
  window.ScrollTrigger.refresh();
  clearTimeout(deskRefresh.timer);
  deskRefresh.timer = setTimeout(() => window.ScrollTrigger.refresh(), 950);
}

// ---------- 404cat: TUG the scrap. Loose, playful, elastic. ----------
(function tug() {
  const cat = document.getElementById('projCat');
  const scrap = document.getElementById('tugScrap');
  const art = scrap.querySelector('.scrap-art');
  const more = cat.querySelector('.scrap-more');
  const pupilL = document.getElementById('catPupilL');
  const pupilR = document.getElementById('catPupilR');
  const mouthClosed = document.getElementById('catMouthClosed');
  const mouthOpen = document.getElementById('catMouthOpen');
  const meow = document.getElementById('catMeow');
  more.inert = true;
  let down = false, sx = 0, sy = 0, dx = 0, dy = 0, moved = false;
  const face = { t: 0 };

  function paintFace() {
    const t = face.t;
    mouthClosed.setAttribute('opacity', String(Math.max(0, 1 - t * 2)));
    mouthOpen.setAttribute('opacity', String(Math.max(0, (t - 0.12) / 0.88)));
    mouthOpen.setAttribute('transform', `translate(160 216) scale(${(0.4 + 0.6 * t).toFixed(3)}) translate(-160 -216)`);
    meow.setAttribute('opacity', String(Math.max(0, (t - 0.3) / 0.7)));
    meow.setAttribute('transform', `translate(0 ${((1 - t) * 10).toFixed(2)})`);
  }
  function setFace(open) {
    const target = open ? 1 : 0;
    if (window.gsap && !reduce) {
      gsap.to(face, { t: target, duration: 0.35, ease: 'back.out(1.6)', overwrite: 'auto', onUpdate: paintFace });
    } else {
      face.t = target;
      paintFace();
    }
  }

  if (finePointer && !reduce) {
    window.addEventListener('pointermove', (e) => {
      const r = art.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const px = e.clientX - (r.left + r.width / 2);
      const py = e.clientY - (r.top + r.height / 2);
      const dist = Math.hypot(px, py) || 1;
      const max = 6 * (320 / r.width);
      const pull = Math.min(1, dist / 170) * max;
      const ox = (px / dist * pull).toFixed(2);
      const oy = (py / dist * pull).toFixed(2);
      pupilL.setAttribute('transform', `translate(${ox} ${oy})`);
      pupilR.setAttribute('transform', `translate(${ox} ${oy})`);
    });
    window.addEventListener('blur', () => {
      pupilL.setAttribute('transform', 'translate(0 0)');
      pupilR.setAttribute('transform', 'translate(0 0)');
    });
  }

  function paint() {
    scrap.style.transform = `translate(${dx}px, ${dy}px) rotate(${(dx * 0.12).toFixed(2)}deg)`;
  }
  function snapBack() {
    if (window.gsap && !reduce) {
      gsap.to(scrap, {
        x: 0, y: 0, rotation: 0, duration: 0.9, ease: 'elastic.out(1, 0.35)',
        onComplete() { gsap.set(scrap, { clearProps: 'transform' }); }
      });
    } else {
      scrap.style.transform = '';
    }
  }
  function setOpen(open) {
    cat.classList.toggle('open', open);
    more.inert = !open;
    scrap.setAttribute('aria-expanded', String(open));
    setFace(open);
    deskRefresh();
  }

  scrap.addEventListener('pointerdown', (e) => {
    down = true; moved = false;
    sx = e.clientX; sy = e.clientY; dx = 0; dy = 0;
    scrap.setPointerCapture(e.pointerId);
  });
  scrap.addEventListener('pointermove', (e) => {
    if (!down) return;
    dx = Math.max(-52, Math.min(52, e.clientX - sx));
    dy = Math.max(-38, Math.min(46, e.clientY - sy));
    if (Math.hypot(dx, dy) > 10) {
      moved = true;
      if (cat.classList.contains('open')) setOpen(false); // yank it shut, then play
    }
    paint();
  });
  function release() {
    if (!down) return;
    down = false;
    const pulled = Math.hypot(dx, dy) > 40;
    snapBack();
    if (pulled || !moved) setOpen(!cat.classList.contains('open'));
    dx = 0; dy = 0;
  }
  scrap.addEventListener('pointerup', release);
  scrap.addEventListener('pointercancel', () => { down = false; snapBack(); dx = 0; dy = 0; });
  scrap.addEventListener('click', (e) => {
    if (e.detail === 0) setOpen(!cat.classList.contains('open'));
  });
})();

// ---------- Win95: mechanical. Icon → boot → minimize → restore → close. ----------
(function win95() {
  const icon = document.getElementById('winIcon');
  const win = document.getElementById('winWindow');
  const task = document.getElementById('winTask');
  const taskBtn = document.getElementById('winTaskBtn');
  const clock = document.getElementById('winClock');

  function tick() {
    clock.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
  }
  tick();
  setInterval(tick, 15000);

  function boot() {
    win.hidden = false;
    if (!reduce) { win.classList.remove('booting'); void win.offsetWidth; win.classList.add('booting'); }
    deskRefresh();
  }
  icon.addEventListener('click', () => {
    icon.hidden = true; task.hidden = true; boot();
    icon.setAttribute('aria-expanded', 'true');
  });
  document.getElementById('winMin').addEventListener('click', () => {
    win.hidden = true; task.hidden = false; taskBtn.focus(); deskRefresh();
  });
  taskBtn.addEventListener('click', () => { task.hidden = true; boot(); });
  document.getElementById('winMax').addEventListener('click', (e) => {
    if (reduce) return;
    const b = e.currentTarget.closest('.win-window');
    b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
  });
  document.getElementById('winClose').addEventListener('click', () => {
    win.hidden = true; task.hidden = true; icon.hidden = false;
    icon.setAttribute('aria-expanded', 'false'); icon.focus(); deskRefresh();
  });
})();

// ---------- Olympus: break the seal. Slow, archival. ----------
(function seal() {
  const oly = document.getElementById('projOly');
  const btn = document.getElementById('sealBtn');
  const label = btn.querySelector('.seal-label');
  const body = oly.querySelector('.slip-body');
  const halfL = document.getElementById('sealHalfL');
  const halfR = document.getElementById('sealHalfR');
  body.inert = true;
  const state = { t: 0 };

  function paint() {
    const t = state.t;
    halfL.setAttribute('transform', `translate(${(-46 * t).toFixed(2)} ${(-10 * t).toFixed(2)}) rotate(${(-16 * t).toFixed(2)} 100 174)`);
    halfR.setAttribute('transform', `translate(${(46 * t).toFixed(2)} ${(-10 * t).toFixed(2)}) rotate(${(16 * t).toFixed(2)} 140 174)`);
    halfL.setAttribute('opacity', String(Math.max(0, 1 - t * 1.25)));
    halfR.setAttribute('opacity', String(Math.max(0, 1 - t * 1.25)));
  }
  oly.querySelector('.slip-art').addEventListener('click', () => btn.click());
  function animateSeal(target, done) {
    if (!window.gsap || reduce) {
      state.t = target; paint(); done(); return;
    }
    gsap.to(state, {
      t: target, duration: target ? 0.42 : 0.4,
      ease: target ? 'power2.in' : 'power2.out',
      overwrite: 'auto', onUpdate: paint, onComplete: done
    });
  }

  btn.addEventListener('click', () => {
    const open = !oly.classList.contains('open');
    if (open) {
      animateSeal(1, () => {
        oly.classList.toggle('open', true);
        body.inert = false;
        btn.setAttribute('aria-expanded', 'true');
        btn.setAttribute('aria-label', 'Olympus Archive project — reseal the slip');
        label.textContent = 'Reseal the slip';
        deskRefresh();
      });
    } else {
      oly.classList.toggle('open', false);
      body.inert = true;
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-label', 'Olympus Archive project — break the seal');
      label.textContent = 'Break the seal';
      deskRefresh();
      animateSeal(0, deskRefresh);
    }
  });
})();

// ---------- Footer bird: unfolding paper note. Click / outside / Enter / Space. ----------
(function bird() {
  const wrap = document.getElementById('birdWrap');
  const note = document.getElementById('birdNote');
  if (!wrap || !note) return;
  const pop = window.gsap && !reduce;
  if (pop) note.style.transition = 'none'; // GSAP owns the note pop; CSS stays as fallback
  let pressT;
  let isOpen = false;
  function press() {
    wrap.classList.add('pressed');
    clearTimeout(pressT);
    pressT = setTimeout(() => wrap.classList.remove('pressed'), 240);
  }
  function setOpen(open) {
    isOpen = open;
    wrap.setAttribute('aria-expanded', String(open));
    if (!pop) {
      wrap.classList.toggle('open', open);
      return;
    }
    if (open) {
      wrap.classList.add('open');
      gsap.fromTo(note, { scale: 0.8, y: 20, rotation: -4, opacity: 0 }, {
        scale: 1, y: 0, rotation: 0, opacity: 1, transformOrigin: 'bottom left',
        duration: 0.5, ease: 'back.out(1.4)', overwrite: 'auto'
      });
    } else {
      gsap.to(note, {
        scale: 0.8, y: 20, rotation: -4, opacity: 0, transformOrigin: 'bottom left',
        duration: 0.28, ease: 'power2.in', overwrite: 'auto',
        onComplete() { if (!isOpen) wrap.classList.remove('open'); }
      });
    }
  }
  function toggle() {
    press();
    setOpen(!isOpen);
  }
  wrap.addEventListener('click', (e) => {
    if (e.target.closest('#birdNote')) return;
    toggle();
  });
  wrap.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle();
    }
  });
  document.addEventListener('click', (e) => {
    if (isOpen && !wrap.contains(e.target)) setOpen(false);
  });
})();

// ---------- Click-to-sketch: tiny doodles on empty background only. ----------
(function sketch() {
  if (reduce) return;
  const INK = '#1B3A4B';
  const MARKS = [
    '<svg viewBox="-12 -12 24 24" fill="none" stroke="' + INK + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M0 -9 L2.5 -2.5 L9 0 L2.5 2.5 L0 9 L-2.5 2.5 L-9 0 L-2.5 -2.5 Z"/></svg>',
    '<svg viewBox="-12 -12 24 24" fill="none" stroke="' + INK + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="0" cy="-4" r="3.2"/><circle cx="-3.4" cy="2" r="3.2"/><circle cx="3.4" cy="2" r="3.2"/><path d="M0 5 L0 10"/></svg>',
    '<svg viewBox="-12 -12 24 24" aria-hidden="true"><circle cx="0" cy="0" r="2.4" fill="' + INK + '"/></svg>'
  ];
  const GUARD = 'a,button,[role="button"],nav,header,input,textarea,select,.artifact,.note,.end-card,.corner-links,.sheet-hero,.desk-sheet,.statement-block,.star,.sketch-mark';
  const live = [];
  const MAX = 12;
  function drop(mark) {
    mark.remove();
    const i = live.indexOf(mark);
    if (i > -1) live.splice(i, 1);
  }
  document.addEventListener('click', (e) => {
    if (e.target.closest(GUARD)) return;
    if (!e.target.closest('main')) return;
    const mark = document.createElement('span');
    mark.className = 'sketch-mark';
    mark.setAttribute('aria-hidden', 'true');
    mark.innerHTML = MARKS[Math.floor(Math.random() * MARKS.length)];
    mark.style.left = e.clientX + 'px';
    mark.style.top = e.clientY + 'px';
    document.body.appendChild(mark);
    live.push(mark);
    if (live.length > MAX) drop(live[0]);
    if (window.gsap) {
      const rot = Math.random() * 36 - 18;
      gsap.fromTo(mark, { scale: 0, rotation: rot - 14 }, {
        scale: 1, rotation: rot, duration: 0.4, ease: 'back.out(1.8)', overwrite: 'auto',
        onComplete() {
          gsap.to(mark, {
            opacity: 0, scale: 0.92, duration: 0.4, delay: 0.7, ease: 'power1.inOut', overwrite: 'auto',
            onComplete() { drop(mark); }
          });
        }
      });
    } else {
      mark.classList.add('fallback');
      setTimeout(() => drop(mark), 1350);
    }
  });
})();

// ---------- Blooming yellow star: subtle pulse on click. ----------
(function star() {
  const star = document.querySelector('.bird-wrap .star');
  if (!star || reduce) return;
  star.addEventListener('click', (e) => {
    e.stopPropagation();
    if (window.gsap) {
      gsap.fromTo(star, { scale: 1, rotation: 0 }, {
        scale: 1.3, rotation: 15, transformOrigin: 'center',
        duration: 0.18, ease: 'power2.out', yoyo: true, repeat: 1, overwrite: 'auto'
      });
    } else {
      star.classList.remove('bloom');
      void star.getBoundingClientRect();
      star.classList.add('bloom');
      setTimeout(() => star.classList.remove('bloom'), 420);
    }
  });
})();

// ---------- RepoCompass: a folded paper road map ----------
(function repocompass() {
  const maps = window.REPO_MAPS;
  const wrap = document.getElementById('rcMapWrap');
  const svg = document.getElementById('rcMap');
  if (!maps || !wrap || !svg) return;

  const NS = 'http://www.w3.org/2000/svg';
  const hasGSAP = !!(window.gsap && window.ScrollTrigger);
  const canAnimate = hasGSAP && !reduce;
  const repoBtns = Array.from(document.querySelectorAll('.rc-repo'));
  const needle = document.getElementById('rcNeedle');
  const stopCount = document.getElementById('rcStopCount');
  const stopFile = document.getElementById('rcStopFile');
  const stopWhy = document.getElementById('rcStopWhy');
  const nextBtn = document.getElementById('rcNext');
  const sourceLine = document.getElementById('rcSource');
  const copyBtn = document.getElementById('rcCopy');

  let repoIdx = 0;
  let current = 0;
  let unfolded = !canAnimate;
  let needleAngle = 0;
  let lastW = 0, lastH = 0, lastPortrait = null;
  let stopPoints = [];
  let panelGroups = [], panelShadows = [], townGroups = [], legEls = [];
  let pinLayer = null, unfoldTrigger = null;
  let copyTimer;

  const fmt = (v) => Number(v.toFixed(2));
  const el = (tag, attrs, parent) => {
    const n = document.createElementNS(NS, tag);
    if (attrs) for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  };

  function labelsFor(stops) {
    const counts = {};
    stops.forEach((s) => {
      const base = s.file.split('/').pop();
      counts[base] = (counts[base] || 0) + 1;
    });
    return stops.map((s) => {
      const parts = s.file.split('/');
      const base = parts[parts.length - 1];
      return counts[base] > 1 ? parts[parts.length - 2] + '/' + base : base;
    });
  }

  function placeLabels(stops, points, vbW, vbH, fontSize, dotR) {
    const labels = labelsFor(stops);
    const charW = fontSize * 0.61;
    const M = 5;
    const off = dotR + 5;
    const pinExtra = fontSize * 0.25;
    const candidates = stops.map((_, i) => {
      const p = points[i];
      const w = labels[i].length * charW + 6;
      const h = fontSize * 1.25 + 4;
      return [
        { dx: off, dy: 0, anchor: 'start' },
        { dx: -off, dy: 0, anchor: 'end' },
        { dx: 0, dy: -(dotR + 3 + pinExtra), anchor: 'middle', bottom: true },
        { dx: 0, dy: dotR + 3, anchor: 'middle' },
        { dx: off * 0.78, dy: -(dotR + 3 + pinExtra), anchor: 'start', bottom: true },
        { dx: -off * 0.78, dy: -(dotR + 3 + pinExtra), anchor: 'end', bottom: true },
        { dx: off * 0.78, dy: dotR + 3, anchor: 'start' },
        { dx: -off * 0.78, dy: dotR + 3, anchor: 'end' }
      ].map((o) => {
        const x0 = o.anchor === 'start' ? p.x + o.dx : o.anchor === 'end' ? p.x + o.dx - w : p.x + o.dx - w / 2;
        const y0 = o.bottom ? p.y + o.dy - h : p.y + o.dy;
        return {
          x0, y0, w, h, anchor: o.anchor,
          baseY: o.bottom ? y0 + h - fontSize * 0.22 : y0 + fontSize * 0.92,
          valid: x0 >= M && y0 >= M && x0 + w <= vbW - M && y0 + h <= vbH - M
        };
      });
    });

    const overlap = (a, b) => {
      const ox = Math.max(0, Math.min(a.x0 + a.w, b.x0 + b.w) - Math.max(a.x0, b.x0));
      const oy = Math.max(0, Math.min(a.y0 + a.h, b.y0 + b.h) - Math.max(a.y0, b.y0));
      return ox * oy;
    };
    const obstacle = (r, cx, cy, hw, hh) => {
      const ox = Math.max(0, Math.min(r.x0 + r.w, cx + hw) - Math.max(r.x0, cx - hw));
      const oy = Math.max(0, Math.min(r.y0 + r.h, cy + hh) - Math.max(r.y0, cy - hh));
      return ox * oy;
    };
    const cost = (choices) => {
      const rects = choices.map((ci, i) => candidates[i][ci]);
      let c = 0;
      for (let i = 0; i < rects.length; i++) {
        const r = rects[i];
        if (!r.valid) c += 1e6;
        c += choices[i] * 0.5;
        for (let j = i + 1; j < rects.length; j++) c += overlap(r, rects[j]) * 20;
        for (let j = 0; j < points.length; j++) {
          const p = points[j];
          c += obstacle(r, p.x, p.y, dotR + 2, dotR + 2) * 12;
          c += obstacle(r, p.x, p.y - fontSize * 1.45, fontSize * 0.8, fontSize * 0.85) * 16;
        }
      }
      return c;
    };

    const choices = candidates.map((opts) => {
      const firstValid = opts.findIndex((o) => o.valid);
      return firstValid > -1 ? firstValid : 0;
    });
    let bestCost = cost(choices);
    for (let pass = 0; pass < 14; pass++) {
      let changed = false;
      for (let i = 0; i < choices.length; i++) {
        const keep = choices[i];
        let best = keep;
        for (let k = 0; k < candidates[i].length; k++) {
          if (k === keep) continue;
          choices[i] = k;
          const c = cost(choices);
          if (c < bestCost - 0.001) { bestCost = c; best = k; }
        }
        choices[i] = best;
        if (best !== keep) changed = true;
      }
      if (!changed) break;
    }
    return choices.map((ci, i) => candidates[i][ci]);
  }

  window.REPOCOMPASS_LAYOUT = { labelsFor, placeLabels };

  function projectFor(vbW, vbH, portrait) {
    return (u, v) => portrait
      ? { x: v / 100 * vbW, y: u / 100 * vbH }
      : { x: u / 100 * vbW, y: v / 100 * vbH };
  }

  function smoothPath(pts, closed) {
    const mid = (p, q) => ({ x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 });
    let d;
    if (closed) {
      const s = mid(pts[pts.length - 1], pts[0]);
      d = `M${fmt(s.x)} ${fmt(s.y)}`;
      for (let i = 0; i < pts.length; i++) {
        const q = pts[(i + 1) % pts.length];
        d += ` Q${fmt(pts[i].x)} ${fmt(pts[i].y)} ${fmt(mid(pts[i], q).x)} ${fmt(mid(pts[i], q).y)}`;
      }
      return d + ' Z';
    }
    d = `M${fmt(pts[0].x)} ${fmt(pts[0].y)}`;
    for (let i = 1; i < pts.length - 1; i++) {
      d += ` Q${fmt(pts[i].x)} ${fmt(pts[i].y)} ${fmt(mid(pts[i], pts[i + 1]).x)} ${fmt(mid(pts[i], pts[i + 1]).y)}`;
    }
    const last = pts[pts.length - 1];
    return d + ` L${fmt(last.x)} ${fmt(last.y)}`;
  }

  function contourPath(cx, cy, rx, ry, seed, project) {
    const N = 15, pts = [];
    for (let i = 0; i < N; i++) {
      const a = i / N * Math.PI * 2;
      const wobble = 1 + 0.13 * Math.sin(a * 2 + seed) + 0.09 * Math.cos(a * 3 - seed * 1.7)
        + 0.055 * Math.sin(a * 5 + seed * 2.3);
      const u = cx + Math.cos(a) * rx * wobble + 0.06 * ry * Math.sin(a * 2 + seed);
      const v = cy + Math.sin(a) * ry * wobble + 0.05 * rx * Math.cos(a * 3 - seed);
      pts.push(project(u, v));
    }
    return smoothPath(pts, true);
  }

  const COAST = [
    [100, 56], [96, 60], [92, 63], [94, 68], [88, 72], [85, 78],
    [79, 82], [76, 89], [68, 94], [63, 100]
  ];
  const RIVER = [
    [30, 0], [33, 7], [29, 13], [35, 19], [42, 22], [46, 29],
    [43, 36], [50, 42], [56, 45], [54, 53], [61, 58], [67, 64],
    [65, 71], [72, 76], [79, 80], [88, 76]
  ];
  const HILLS = [
    { cx: 23, cy: 36, rings: [[14, 11, 0.4], [9.5, 7.2, 1.7], [5, 3.8, 2.9]] },
    { cx: 70, cy: 34, rings: [[13, 9, 1.1], [8.5, 5.8, 2.5], [4.2, 3, 3.8]] },
    { cx: 48, cy: 70, rings: [[11, 8, 0.8], [6, 4.4, 2.2]] }
  ];

  function buildArtwork(parent, map, points, vbW, vbH, portrait, project, fontSize) {
    el('rect', { class: 'rc-land', x: 0, y: 0, width: vbW, height: vbH }, parent);

    HILLS.forEach((h, hi) => {
      h.rings.forEach(([rx, ry, seed], ri) => {
        el('path', {
          class: 'rc-contour' + (ri === 0 ? ' soft' : ''),
          d: contourPath(h.cx, h.cy, rx, ry, seed, project)
        }, parent);
      });
      const c = project(h.cx, h.cy), s = fontSize * 0.24;
      el('path', {
        class: 'rc-hill-mark',
        d: `M${fmt(c.x)} ${fmt(c.y - s)} L${fmt(c.x + s * 0.8)} ${fmt(c.y + s * 0.6)} L${fmt(c.x - s * 0.8)} ${fmt(c.y + s * 0.6)} Z`
      }, parent);
    });

    const coastPts = COAST.map(([u, v]) => project(u, v));
    const waterPts = coastPts.concat([
      project(100, 100), project(100, 56)
    ]);
    el('path', { class: 'rc-water', d: smoothPath(waterPts, true) }, parent);
    const coast2Pts = COAST.map(([u, v], i) => project(u + 1.5 + (i % 3) * 0.35, v + 1.4 + (i % 2) * 0.4));
    el('path', { class: 'rc-coast2', d: smoothPath(coast2Pts, false) }, parent);

    const riverPts = RIVER.map(([u, v]) => project(u, v));
    const riverD = smoothPath(riverPts, false);
    el('path', { class: 'rc-river-bank', d: riverD }, parent);
    el('path', { class: 'rc-river', d: riverD }, parent);

    const seen = new Set();
    map.roads.forEach(([a, b]) => {
      const key = a < b ? a + '-' + b : b + '-' + a;
      if (seen.has(key)) return;
      seen.add(key);
      el('line', {
        class: 'rc-road',
        x1: fmt(points[a].x), y1: fmt(points[a].y),
        x2: fmt(points[b].x), y2: fmt(points[b].y)
      }, parent);
    });

    for (let i = 0; i < points.length - 1; i++) {
      const a = points[i], b = points[i + 1], k = i % 2 ? -0.13 : 0.13;
      const mx = (a.x + b.x) / 2 - (b.y - a.y) * k, my = (a.y + b.y) / 2 + (b.x - a.x) * k;
      const leg = el('path', {
        class: 'rc-leg',
        d: `M${fmt(a.x)} ${fmt(a.y)} Q${fmt(mx)} ${fmt(my)} ${fmt(b.x)} ${fmt(b.y)}`
      }, parent);
      legEls.push({ leg, i });
    }

    const creases = [0.25, 0.5, 0.75];
    creases.forEach((t) => {
      if (portrait) {
        const y = vbH * t, w = fontSize * 0.35;
        el('rect', { class: 'rc-fold-light', x: 0, y: fmt(y - w), width: vbW, height: fmt(w) }, parent);
        el('rect', { class: 'rc-fold-shade', x: 0, y: fmt(y), width: vbW, height: fmt(w) }, parent);
        el('line', { class: 'rc-fold-line', x1: 0, y1: fmt(y), x2: vbW, y2: fmt(y) }, parent);
      } else {
        const x = vbW * t, w = fontSize * 0.35;
        el('rect', { class: 'rc-fold-light', x: fmt(x - w), y: 0, width: fmt(w), height: vbH }, parent);
        el('rect', { class: 'rc-fold-shade', x: fmt(x), y: 0, width: fmt(w), height: vbH }, parent);
        el('line', { class: 'rc-fold-line', x1: fmt(x), y1: 0, x2: fmt(x), y2: vbH }, parent);
      }
    });
  }

  function setupUnfold() {
    if (unfoldTrigger) { unfoldTrigger.kill(); unfoldTrigger = null; }
    if (!canAnimate || unfolded) return;
    const portrait = lastPortrait;
    const vbW = portrait ? 640 : 1000;
    const vbH = vbW * (lastH / lastW);
    const size = portrait ? vbH / 4 : vbW / 4;
    panelGroups.forEach((g, i) => {
      const origin = portrait ? `0 ${fmt(i * size)}` : `${fmt(i * size)} 0`;
      const tilt = portrait ? -1.8 : (i % 2 ? 1.4 : -1.4);
      const folded = portrait
        ? { scaleY: 0.02, rotation: tilt, svgOrigin: origin }
        : { scaleX: 0.02, rotation: tilt, svgOrigin: origin };
      gsap.set(g, folded);
    });
    gsap.set(panelShadows, { opacity: 0.55 });
    gsap.set(townGroups, { opacity: 0 });
    gsap.set(pinLayer, { opacity: 0 });

    unfoldTrigger = ScrollTrigger.create({
      trigger: wrap, start: 'top 85%', once: true,
      onEnter: () => {
        if (unfolded) return;
        unfolded = true;
        const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
        panelGroups.forEach((g, i) => {
          const origin = portrait ? `0 ${fmt(i * size)}` : `${fmt(i * size)} 0`;
          const at = i * 0.28;
          tl.to(g, portrait
            ? { scaleY: 1, rotation: 0, svgOrigin: origin, duration: 0.55 }
            : { scaleX: 1, rotation: 0, svgOrigin: origin, duration: 0.55 }, at);
          tl.to(panelShadows[i], { opacity: 0, duration: 0.55 }, at);
        });
        tl.to(townGroups, { opacity: 1, duration: 0.3, stagger: 0.08 }, 0.7);
        tl.to(pinLayer, { opacity: 1, duration: 0.3 }, 1.3);
      }
    });
  }

  const needleState = { deg: 0 };
  const drawNeedle = () => needle.setAttribute('transform', `rotate(${needleState.deg} 70 70)`);
  function setNeedle(targetDeg, animate) {
    const delta = (((targetDeg - needleAngle + 180) % 360) + 360) % 360 - 180;
    needleAngle += delta;
    if (hasGSAP) gsap.killTweensOf(needleState);
    if (animate && canAnimate) {
      gsap.to(needleState, { deg: needleAngle, duration: 0.85, ease: 'back.out(1.7)', onUpdate: drawNeedle });
    } else {
      needleState.deg = needleAngle;
      drawNeedle();
    }
  }

  function updateNeedle(animate) {
    const n = stopPoints.length;
    let target = 0;
    if (current < n - 1) {
      const a = stopPoints[current], b = stopPoints[current + 1];
      target = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI + 90;
      target = ((target + 180) % 360 + 360) % 360 - 180;
    }
    setNeedle(target, animate);
  }

  function updateState(animate) {
    const map = maps[repoIdx];
    const n = map.stops.length;
    townGroups.forEach((g, i) => {
      g.classList.toggle('current', i === current);
      g.classList.toggle('visited', i < current);
      if (i === current) g.setAttribute('aria-current', 'step');
      else g.removeAttribute('aria-current');
    });
    legEls.forEach(({ leg, i }) => leg.classList.toggle('ahead', i >= current));
    const p = stopPoints[current];
    pinLayer.setAttribute('transform', `translate(${fmt(p.x)} ${fmt(p.y)})`);
    stopCount.textContent = `Stop ${current + 1} of ${n}`;
    stopFile.textContent = map.stops[current].file;
    stopWhy.textContent = map.stops[current].why;
    nextBtn.textContent = current === n - 1 ? 'Start again' : 'Next file';
    sourceLine.textContent = `Real output from RepoCompass, saved 24 Dec 2026. ${map.pythonFiles} Python files · ${map.importLinks} import links.`;
    updateNeedle(animate);
  }

  function goTo(i) {
    current = i;
    updateState(true);
  }

  function render() {
    const map = maps[repoIdx];
    const portrait = window.matchMedia('(max-width: 700px)').matches;
    const W = wrap.clientWidth, H = wrap.clientHeight;
    lastW = W; lastH = H; lastPortrait = portrait;
    const vbW = portrait ? 640 : 1000;
    const vbH = vbW * (H / W);
    const project = projectFor(vbW, vbH, portrait);
    const scale = W / vbW;
    const fontSize = Math.max(13.5 / scale, 15.5);
    const numFont = Math.max(13 / scale, 13);
    const dotR = Math.max(numFont * 0.85, 12);

    stopPoints = map.stops.map((s) => project(s.x, s.y));
    const labels = labelsFor(map.stops);
    const placed = placeLabels(map.stops, stopPoints, vbW, vbH, fontSize, dotR);

    svg.innerHTML = '';
    svg.setAttribute('viewBox', `0 0 ${fmt(vbW)} ${fmt(vbH)}`);
    svg.setAttribute('aria-label', `Folded paper road map of ${map.repo}, showing ${map.stops.length} files in reading order`);

    const defs = el('defs', null, svg);
    const panelSize = portrait ? vbH / 4 : vbW / 4;
    for (let i = 0; i < 4; i++) {
      const clip = el('clipPath', { id: 'rcClip' + i }, defs);
      el('rect', portrait
        ? { x: 0, y: fmt(i * panelSize), width: vbW, height: fmt(panelSize) }
        : { x: fmt(i * panelSize), y: 0, width: fmt(panelSize), height: vbH }, clip);
    }

    panelGroups = [];
    panelShadows = [];
    legEls = [];
    for (let i = 0; i < 4; i++) {
      const g = el('g', { class: 'rc-panel', 'clip-path': 'url(#rcClip' + i + ')' }, svg);
      buildArtwork(g, map, stopPoints, vbW, vbH, portrait, project, fontSize);
      const shadow = el('rect', {
        class: 'rc-panel-shadow',
        x: portrait ? 0 : fmt(i * panelSize),
        y: portrait ? fmt(i * panelSize) : 0,
        width: portrait ? vbW : fmt(panelSize),
        height: portrait ? fmt(panelSize) : vbH
      }, g);
      panelGroups.push(g);
      panelShadows.push(shadow);
    }

    const R = fontSize * 0.7, cy = -1.9 * R;
    pinLayer = el('g', { class: 'rc-pin-layer' }, svg);
    el('path', {
      class: 'rc-pin',
      d: `M0 0 C${fmt(-R)} ${fmt(-R * 0.9)} ${fmt(-R * 1.1)} ${fmt(cy)} ${fmt(-R)} ${fmt(cy)} A${fmt(R)} ${fmt(R)} 0 1 1 ${fmt(R)} ${fmt(cy)} C${fmt(R * 1.1)} ${fmt(cy)} ${fmt(R)} ${fmt(-R * 0.9)} 0 0 Z`
    }, pinLayer);
    el('circle', { class: 'rc-pin-hole', cx: 0, cy: fmt(cy), r: fmt(R * 0.36) }, pinLayer);

    townGroups = [];
    map.stops.forEach((stop, i) => {
      const p = stopPoints[i], box = placed[i];
      const g = el('g', {
        class: 'rc-town', role: 'button', tabindex: '0',
        'aria-label': `Stop ${i + 1} of ${map.stops.length}: ${stop.file}. ${stop.why}`
      }, svg);
      const fx = Math.min(p.x - dotR - 4, box.x0 - 3);
      const fy = Math.min(p.y - dotR - 4, box.y0 - 3);
      const fw = Math.max(p.x + dotR + 4, box.x0 + box.w + 3) - fx;
      const fh = Math.max(p.y + dotR + 4, box.y0 + box.h + 3) - fy;
      el('rect', {
        class: 'rc-town-focus', x: fmt(fx), y: fmt(fy),
        width: fmt(fw), height: fmt(fh)
      }, g);
      el('circle', { class: 'rc-town-hit', cx: fmt(p.x), cy: fmt(p.y), r: fmt(Math.max(dotR + 6, fontSize)) }, g);
      el('circle', { class: 'rc-town-dot', cx: fmt(p.x), cy: fmt(p.y), r: fmt(dotR) }, g);
      const num = el('text', {
        class: 'rc-town-num', x: fmt(p.x), y: fmt(p.y),
        'font-size': fmt(numFont)
      }, g);
      num.textContent = String(i + 1);
      el('rect', {
        class: 'rc-label-bg', x: fmt(box.x0 - 2), y: fmt(box.y0 - 1),
        width: fmt(box.w + 4), height: fmt(box.h + 2)
      }, g);
      const txt = el('text', {
        class: 'rc-town-label', x: fmt(box.x0 + 3), y: fmt(box.baseY),
        'text-anchor': 'start', 'font-size': fmt(fontSize)
      }, g);
      txt.textContent = labels[i];
      g.addEventListener('click', () => goTo(i));
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goTo(i); }
      });
      townGroups.push(g);
    });

    updateState(false);
    setupUnfold();
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  }

  repoBtns.forEach((btn) => btn.addEventListener('click', () => {
    const idx = Number(btn.dataset.repo);
    if (idx === repoIdx) return;
    repoIdx = idx;
    current = 0;
    repoBtns.forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.repo) === idx)));
    render();
  }));

  nextBtn.addEventListener('click', () => {
    goTo(current === maps[repoIdx].stops.length - 1 ? 0 : current + 1);
  });

  const command = 'python cli.py https://github.com/pallets/flask';
  copyBtn.addEventListener('click', async () => {
    let ok = false;
    try { await navigator.clipboard.writeText(command); ok = true; } catch (_) {}
    if (!ok) {
      const ta = document.createElement('textarea');
      ta.value = command;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { ok = document.execCommand('copy'); } catch (_) {}
      ta.remove();
    }
    if (ok) {
      copyBtn.textContent = 'Copied';
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => { copyBtn.textContent = 'Copy'; }, 2200);
    }
  });

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const w = wrap.clientWidth, h = wrap.clientHeight;
      const p = window.matchMedia('(max-width: 700px)').matches;
      if (Math.abs(w - lastW) < 2 && Math.abs(h - lastH) < 2 && p === lastPortrait) return;
      render();
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    }, 180);
  });

  render();
})();

// ---------- The bird flies down the page as you scroll, then lands in the last section. ----------
(function flight() {
  const wrap = document.getElementById('birdWrap');
  const main = document.getElementById('top');
  if (!wrap || !main || reduce || !window.gsap || !window.ScrollTrigger) return;
  const bird = wrap.querySelector('.bird');
  const q = (s) => main.querySelector(s);
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  const line = document.createElementNS(NS, 'path');
  svg.setAttribute('class', 'flight-trail');
  svg.setAttribute('aria-hidden', 'true');
  svg.appendChild(line);
  main.prepend(svg);

  let pts = [], home = { x: 0, y: 0 }, max = 1, cur = 0, facing = 1, ready = false;
  const goal = () => Math.min(1, Math.max(0, window.scrollY / (max * 0.985)));

  function xAt(y) {
    let i = 0;
    while (i < pts.length - 2 && y > pts[i + 1].y) i++;
    const a = pts[i], b = pts[i + 1];
    const t = Math.min(1, Math.max(0, (y - a.y) / (b.y - a.y)));
    return a.x + (b.x - a.x) * (1 - Math.cos(Math.PI * t)) / 2;
  }

  function measure() {
    const W = main.clientWidth, hero = q('.hero'), map = q('#repocompass'), desk = q('#projects'), last = q('#contact');
    home = { x: last.offsetLeft + wrap.offsetLeft + wrap.offsetWidth / 2, y: last.offsetTop + wrap.offsetTop + wrap.offsetHeight / 2 };
    max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const narrow = W <= 700;
    pts = [
      { x: W * (narrow ? 0.8 : 0.5), y: narrow ? 118 : 100 },
      { x: W * (narrow ? 0.9 : 0.62), y: hero.offsetHeight * 0.45 },
      { x: W * 0.2, y: map.offsetTop + 20 },
      { x: W * 0.06, y: desk.offsetTop + 20 },
      { x: W * 0.07, y: desk.offsetTop + desk.offsetHeight * 0.8 },
      { x: home.x, y: home.y }
    ];
    let d = '';
    for (let y = pts[0].y; y < home.y; y += 14) d += (d ? 'L' : 'M') + xAt(y).toFixed(1) + ' ' + y.toFixed(1);
    line.setAttribute('d', d);
    svg.setAttribute('width', W);
    ready = true;
    draw();
  }

  function draw() {
    if (!ready) return;
    const y = pts[0].y + (home.y - pts[0].y) * cur, x = xAt(y);
    const slope = (xAt(y + 12) - xAt(y - 12)) / 24;
    const land = Math.min(1, Math.max(0, (cur - 0.86) / 0.14));
    const ease = land * land * (3 - 2 * land);
    if (land > 0.3) facing = 1;
    else if (Math.abs(slope) > 0.08) facing = slope > 0 ? 1 : -1;
    const small = main.clientWidth <= 700 ? 0.26 : 0.4;
    const tilt = facing * 14 * (1 - Math.min(1, Math.abs(slope))) * (1 - ease) - 3 * ease;
    wrap.style.transform = `translate(${(x - home.x).toFixed(1)}px, ${(y - home.y).toFixed(1)}px) rotate(${tilt.toFixed(2)}deg) scale(${(small + (1 - small) * ease).toFixed(3)})`;
    bird.style.scale = facing + ' 1';
    svg.style.height = Math.max(0, y - 30).toFixed(0) + 'px';
    wrap.classList.toggle('flying', cur < 0.97);
  }

  gsap.ticker.add(() => {
    const g = goal();
    if (Math.abs(g - cur) < 0.00005) return;
    cur += (g - cur) * 0.12;
    if (Math.abs(g - cur) < 0.0002) cur = g;
    draw();
  });
  ScrollTrigger.addEventListener('refresh', measure);
  window.addEventListener('load', measure);
  cur = goal();
  measure();
})();

// ---------- Say hi: the note folds into a paper plane, then the email app opens. ----------
(function planeMail() {
  const form = document.getElementById('planeForm');
  const text = document.getElementById('planeText');
  const status = document.getElementById('planeStatus');
  const plane = document.getElementById('paperPlane');
  if (!form || !text || !status || !plane) return;
  const EMAIL = 'haasinicharu@gmail.com';
  let busy = false;

  function openMail(note) {
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('A paper plane from your website')}&body=${encodeURIComponent(note)}`;
    status.textContent = `Your email app should be open. If it isn't, write to ${EMAIL}.`;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (busy) return;
    const note = text.value.trim();
    if (!note) {
      status.textContent = 'Write something first. Even just "hi" works.';
      text.focus();
      return;
    }
    status.textContent = '';
    if (!window.gsap || reduce) { openMail(note); return; }
    busy = true;
    const page = form.closest('.lastpage').getBoundingClientRect(), f = form.getBoundingClientRect();
    const x = f.left - page.left + f.width / 2 - 55, y = f.top - page.top + f.height / 2 - 40;
    gsap.timeline({ onComplete() { busy = false; } })
      .to(form, { scaleX: 0.5, scaleY: 0.7, rotation: 6, duration: 0.22, ease: 'power2.in' })
      .to(form, { scale: 0.12, rotation: -14, opacity: 0, duration: 0.22, ease: 'power2.in' })
      .set(plane, { x, y, rotation: 8, scale: 0.8, opacity: 1 })
      .to(plane, { x: x + page.width * 0.22, y: y + 26, rotation: 14, scale: 1.1, duration: 0.4, ease: 'sine.inOut' })
      .to(plane, { x: page.width + 140, y: y - 330, rotation: -16, scale: 0.6, duration: 0.95, ease: 'power1.in' })
      .add(() => openMail(note))
      .set(plane, { opacity: 0 })
      .set(form, { clearProps: 'transform' })
      .to(form, { opacity: 1, duration: 0.4 });
  });
})();

// ---------- The cat naps after 20 quiet seconds and wakes when you move. ----------
(function catNap() {
  const cat = document.getElementById('projCat');
  const art = cat && cat.querySelector('.scrap-art');
  if (!art || reduce) return;
  const NS = 'http://www.w3.org/2000/svg';
  const nap = document.createElementNS(NS, 'g');
  nap.setAttribute('id', 'catSleep');
  nap.setAttribute('opacity', '0');
  nap.innerHTML = '<circle cx="112" cy="160" r="33" fill="#1B3A4B"/><circle cx="208" cy="160" r="33" fill="#1B3A4B"/>'
    + '<path d="M88 160 Q112 180 136 160 M184 160 Q208 180 232 160" fill="none" stroke="#FBF3E3" stroke-width="5" stroke-linecap="round"/>'
    + '<text class="cat-z" x="280" y="84" text-anchor="middle" font-family="\'Bodoni Moda\',serif" font-weight="700" font-size="22" fill="#1B3A4B">z</text>'
    + '<text class="cat-z" x="288" y="56" text-anchor="middle" font-family="\'Bodoni Moda\',serif" font-weight="700" font-size="28" fill="#1B3A4B">z</text>'
    + '<text class="cat-z" x="294" y="106" text-anchor="middle" font-family="\'Bodoni Moda\',serif" font-weight="700" font-size="18" fill="#1B3A4B">z</text>';
  art.appendChild(nap);
  let timer, asleep = false;
  function sleep() {
    if (cat.classList.contains('open')) { wait(); return; }
    asleep = true;
    nap.setAttribute('opacity', '1');
  }
  function wait() { clearTimeout(timer); timer = setTimeout(sleep, 20000); }
  function wake() {
    if (asleep) {
      asleep = false;
      nap.setAttribute('opacity', '0');
      if (window.gsap) gsap.fromTo(art, { y: 0 }, { y: -12, duration: 0.12, yoyo: true, repeat: 1, ease: 'power2.out', overwrite: true });
    }
    wait();
  }
  ['pointermove', 'pointerdown', 'keydown', 'scroll'].forEach((t) => window.addEventListener(t, wake, { passive: true }));
  wait();
})();

// ---------- No scroll animation (reduced motion or GSAP missing): give the last page its own dusk. ----------
if (reduce || !window.gsap || !window.ScrollTrigger) document.documentElement.classList.add('still');

// ---------- Pet the cat: happy eyes, hearts, and an optional purr. ----------
(function petCat() {
  const cat = document.getElementById('projCat');
  const scrap = document.getElementById('tugScrap');
  const art = scrap && scrap.querySelector('.scrap-art');
  const hint = cat && cat.querySelector('.tug-hint');
  if (!art || !hint || !finePointer) return;
  const NS = 'http://www.w3.org/2000/svg';
  const happy = document.createElementNS(NS, 'g');
  happy.setAttribute('id', 'catHappy');
  happy.setAttribute('opacity', '0');
  happy.innerHTML = '<circle cx="112" cy="160" r="33" fill="#1B3A4B"/><circle cx="208" cy="160" r="33" fill="#1B3A4B"/>'
    + '<path d="M90 168 Q112 138 134 168 M186 168 Q208 138 230 168" fill="none" stroke="#FBF3E3" stroke-width="6" stroke-linecap="round"/>';
  art.appendChild(happy);
  hint.textContent = '← grab & pull, or just pet it.';

  function heart(x, y) {
    if (reduce || !window.gsap || cat.querySelectorAll('.cat-heart').length > 8) return;
    const h = document.createElement('span');
    h.className = 'cat-heart';
    h.setAttribute('aria-hidden', 'true');
    h.innerHTML = '<svg viewBox="0 0 26 24" width="26" height="24"><path d="M13 22 L3 12 C-1 7 4 0 9 3 L13 7 L17 3 C22 0 27 7 23 12Z" fill="#E8735C" stroke="#1B3A4B" stroke-width="1.8" stroke-linejoin="round"/></svg>';
    const r = cat.getBoundingClientRect();
    h.style.left = (x - r.left) + 'px';
    h.style.top = (y - r.top) + 'px';
    cat.appendChild(h);
    const side = Math.random() * 60 - 30;
    gsap.fromTo(h, { scale: 0.3, rotation: side / 2 }, { scale: 1, duration: 0.2, ease: 'back.out(2)' });
    gsap.to(h, { x: side, y: -90, opacity: 0, duration: 1.3, ease: 'power1.out', onComplete() { h.remove(); } });
  }

  let strokes = 0, lx = null, ly = null, calm;
  function stop() {
    strokes = 0; lx = ly = null;
    happy.setAttribute('opacity', '0');
  }
  scrap.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch' || e.buttons) { clearTimeout(calm); stop(); return; }
    if (lx !== null) strokes += Math.hypot(e.clientX - lx, e.clientY - ly);
    lx = e.clientX; ly = e.clientY;
    clearTimeout(calm);
    calm = setTimeout(stop, 700);
    if (strokes < 160) return;
    happy.setAttribute('opacity', '1');
    if (strokes > 270) { strokes = 180; heart(e.clientX, e.clientY); }
  });
  scrap.addEventListener('pointerleave', () => { clearTimeout(calm); calm = setTimeout(stop, 350); });
})();

// ---------- Win95: the Start button opens a menu. ----------
(function startMenu() {
  const screen = document.getElementById('winScreen');
  const old = screen && screen.querySelector('.win-start');
  if (!old) return;
  const start = document.createElement('button');
  start.type = 'button';
  start.className = 'win-start';
  start.innerHTML = old.innerHTML;
  start.setAttribute('aria-expanded', 'false');
  start.setAttribute('aria-controls', 'startMenu');
  old.replaceWith(start);

  const menu = document.createElement('div');
  menu.className = 'start-menu';
  menu.id = 'startMenu';
  menu.hidden = true;
  menu.innerHTML = '<button type="button" data-do="cat">Run cat.exe</button><button type="button" data-do="work">Do homework</button><button type="button" data-do="off">Shut down</button>';
  const off = document.createElement('button');
  off.type = 'button';
  off.className = 'win-off';
  off.hidden = true;
  off.innerHTML = 'It is now safe to go outside.<span>(click to turn it back on)</span>';
  screen.append(menu, off);
  const work = menu.querySelector('[data-do="work"]');
  let timer;

  function setMenu(open) {
    menu.hidden = !open;
    start.setAttribute('aria-expanded', String(open));
    clearTimeout(timer);
    work.textContent = 'Do homework';
  }
  function setPower(on) {
    off.hidden = on;
    Array.from(screen.children).forEach((el) => { if (el !== off) el.inert = !on; });
    (on ? start : off).focus({ preventScroll: true });
  }
  start.addEventListener('click', () => setMenu(menu.hidden));
  off.addEventListener('click', () => setPower(true));
  menu.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.do === 'work') {
      work.textContent = 'homework.exe not found';
      clearTimeout(timer);
      timer = setTimeout(() => { work.textContent = 'Do homework'; }, 2200);
      return;
    }
    setMenu(false);
    if (b.dataset.do === 'off') { setPower(false); return; }
    const cat = document.getElementById('projCat'), scrap = document.getElementById('tugScrap');
    cat.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
    if (!cat.classList.contains('open')) scrap.click();
    scrap.focus({ preventScroll: true });
  });
  document.addEventListener('click', (e) => { if (!menu.hidden && !menu.contains(e.target) && !start.contains(e.target)) setMenu(false); });
  screen.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); start.focus(); } });
})();

// ---------- Copy the email address, for visitors without an email app. ----------
(function copyEmail() {
  const link = document.querySelector('.end-links a[href^="mailto:"]');
  if (!link || !navigator.clipboard) return;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'copy-email';
  btn.textContent = 'Copy email';
  link.after(btn);
  let timer;
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(link.textContent.trim());
      btn.textContent = 'Copied';
    } catch (_) {
      btn.textContent = 'Could not copy';
    }
    clearTimeout(timer);
    timer = setTimeout(() => { btn.textContent = 'Copy email'; }, 2200);
  });
})();

// ---------- Turn the map over to read the story behind it. ----------
(function mapBack() {
  const wrap = document.getElementById('rcMapWrap');
  const map = document.getElementById('rcMap');
  const back = document.getElementById('rcBack');
  const btn = document.getElementById('rcFlip');
  if (!wrap || !map || !back || !btn) return;
  let flipped = false, busy = false;
  function show() {
    back.hidden = !flipped;
    map.inert = flipped;
    btn.textContent = flipped ? 'Back to the map' : 'Turn the map over';
    btn.setAttribute('aria-expanded', String(flipped));
  }
  function done() {
    busy = false;
    if (flipped) document.getElementById('rcBackTitle').focus({ preventScroll: true });
  }
  btn.addEventListener('click', () => {
    if (busy) return;
    flipped = !flipped;
    if (window.innerWidth <= 700) wrap.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    if (!window.gsap || reduce) { show(); done(); return; }
    busy = true;
    gsap.timeline({ onComplete: done })
      .to(wrap, { scaleX: 0, duration: 0.28, ease: 'power2.in' })
      .add(show)
      .to(wrap, { scaleX: 1, duration: 0.34, ease: 'power2.out', clearProps: 'transform' });
  });
  // Using the map controls always brings the map side back.
  document.querySelectorAll('#rcNext, .rc-repo').forEach((b) => b.addEventListener('click', () => {
    if (flipped && !busy) { flipped = false; show(); }
  }));
})();

// ---------- The cursor's little friend: a paper plane, or a paw over the cat. ----------
(function cursorFriend() {
  const dot = document.getElementById('cursorDot');
  if (!dot || reduce || !finePointer) return;
  dot.innerHTML = '<svg class="cur-plane" viewBox="0 0 120 84"><g stroke="#1B3A4B" stroke-width="6" stroke-linejoin="round">'
    + '<path d="M4 44 L116 6 L52 56Z" fill="#FFFDF8"/><path d="M116 6 L52 56 L58 78 L70 61Z" fill="#E8735C"/><path d="M116 6 L70 61 L94 70Z" fill="#FBF3E3"/></g></svg>'
    + '<svg class="cur-paw" viewBox="0 0 100 100"><g fill="#FBF3E3" stroke="#1B3A4B" stroke-width="6">'
    + '<ellipse cx="18" cy="46" rx="10" ry="13"/><ellipse cx="38" cy="24" rx="10" ry="14"/><ellipse cx="62" cy="24" rx="10" ry="14"/><ellipse cx="82" cy="46" rx="10" ry="13"/>'
    + '<path d="M50 44 C66 44 80 64 76 78 C72 90 60 84 50 84 C40 84 28 90 24 78 C20 64 34 44 50 44Z" fill="#E8735C"/></g></svg>';
  const plane = dot.querySelector('.cur-plane');
  let lx = null, tilt = 0, facing = 1, still;
  window.addEventListener('pointermove', (e) => {
    if (lx !== null) {
      const dx = e.clientX - lx;
      if (Math.abs(dx) > 3) facing = dx > 0 ? 1 : -1;
      tilt += (Math.max(-28, Math.min(28, dx * 1.6)) - tilt) * 0.25;
      dot.style.rotate = tilt.toFixed(1) + 'deg';
      plane.style.transform = `scaleX(${facing})`;
    }
    lx = e.clientX;
    clearTimeout(still);
    still = setTimeout(() => { tilt = 0; dot.style.rotate = '0deg'; }, 120);
  });
  document.addEventListener('mouseover', (e) => dot.classList.toggle('paw', !!e.target.closest('#tugScrap')));
})();
