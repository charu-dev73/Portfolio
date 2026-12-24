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
    y: () => window.innerHeight * 0.33, ease: 'none',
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
  // the last page: the bird is placed, then rests. Slow, physical, once.
  const narrow = window.matchMedia('(max-width: 700px)').matches;
  gsap.from('.bird-wrap', narrow
    ? { y: 50, opacity: 0, duration: 0.9, ease: 'power2.out', scrollTrigger: { trigger: '.lastpage', start: 'top 74%' } }
    : {
        x: -110, y: 36, rotation: -11, opacity: 0, duration: 1.0, ease: 'power2.out',
        scrollTrigger: { trigger: '.lastpage', start: 'top 74%' }
      });
}

// ---------- 404cat: TUG the scrap. Loose, playful, elastic. ----------
(function tug() {
  const cat = document.getElementById('projCat');
  const scrap = document.getElementById('tugScrap');
  const more = cat.querySelector('.scrap-more');
  more.inert = true;
  let down = false, sx = 0, sy = 0, dx = 0, dy = 0, moved = false;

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

  function boot() {
    win.hidden = false;
    if (!reduce) { win.classList.remove('booting'); void win.offsetWidth; win.classList.add('booting'); }
  }
  icon.addEventListener('click', () => {
    icon.hidden = true; task.hidden = true; boot();
    icon.setAttribute('aria-expanded', 'true');
  });
  document.getElementById('winMin').addEventListener('click', () => {
    win.hidden = true; task.hidden = false; taskBtn.focus();
  });
  taskBtn.addEventListener('click', () => { task.hidden = true; boot(); });
  document.getElementById('winMax').addEventListener('click', (e) => {
    if (reduce) return;
    const b = e.currentTarget.closest('.win-window');
    b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
  });
  document.getElementById('winClose').addEventListener('click', () => {
    win.hidden = true; task.hidden = true; icon.hidden = false;
    icon.setAttribute('aria-expanded', 'false'); icon.focus();
  });
})();

// ---------- Olympus: break the seal. Slow, archival. ----------
(function seal() {
  const oly = document.getElementById('projOly');
  const btn = document.getElementById('sealBtn');
  const body = oly.querySelector('.slip-body');
  body.inert = true;
  btn.addEventListener('click', () => {
    const open = !oly.classList.contains('open');
    oly.classList.toggle('open', open);
    body.inert = !open;
    btn.setAttribute('aria-expanded', String(open));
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
