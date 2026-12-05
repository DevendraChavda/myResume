import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const $ = <T extends Element = HTMLElement>(s: string, c: ParentNode = document) => c.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, c: ParentNode = document) => Array.from(c.querySelectorAll<T>(s));

/* ------------------------------------------------------------------ */
/* Text splitting                                                      */
/* ------------------------------------------------------------------ */
function splitChars(el: HTMLElement) {
  const text = el.textContent || '';
  el.textContent = '';
  text.split(' ').forEach((word, wi, arr) => {
    const w = document.createElement('span');
    w.className = 'w';
    for (const ch of word) {
      const c = document.createElement('span');
      c.className = 'c';
      c.textContent = ch;
      w.appendChild(c);
    }
    el.appendChild(w);
    if (wi < arr.length - 1) el.appendChild(document.createTextNode(' '));
  });
  return $$('.c', el);
}

function splitWords(el: HTMLElement) {
  const words = (el.textContent || '').split(/\s+/).filter(Boolean);
  el.setAttribute('aria-label', words.join(' '));
  el.textContent = '';
  return words.map((word, i) => {
    const s = document.createElement('span');
    s.className = 'wd';
    s.setAttribute('aria-hidden', 'true');
    s.textContent = word;
    el.appendChild(s);
    if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
    return s;
  });
}

const nameChars = $$('[data-split="chars"]').flatMap((el) => splitChars(el));
if (nameChars.length) gsap.set(nameChars, { yPercent: 120, rotate: 6 });
gsap.set('.hero-anim', { y: 20, opacity: 0 });

/* ------------------------------------------------------------------ */
/* Smooth scroll (Lenis) wired to ScrollTrigger                        */
/* ------------------------------------------------------------------ */
let lenis: Lenis | null = null;
if (!reduce) {
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  lenis.stop();
}

$$<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    const target = id && id.length > 1 ? $(id) : null;
    if (!target && id !== '#top') return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(target || 0, { offset: -70, duration: 1.4 });
    else (target || document.body).scrollIntoView();
  });
});

/* ------------------------------------------------------------------ */
/* Scramble text                                                       */
/* ------------------------------------------------------------------ */
const GLYPHS = '!<>-_\\/[]{}=+*^?#01';
function scramble(el: HTMLElement, to: string, duration = 0.9) {
  const from = el.textContent || '';
  const len = Math.max(from.length, to.length);
  const state = { p: 0 };
  gsap.to(state, {
    p: 1,
    duration,
    ease: 'none',
    onUpdate() {
      let out = '';
      for (let i = 0; i < len; i++) {
        const threshold = i / len;
        if (state.p > threshold + 0.15) out += to[i] ?? '';
        else out += i < to.length ? GLYPHS[(Math.random() * GLYPHS.length) | 0] : '';
      }
      el.textContent = out;
    },
    onComplete() { el.textContent = to; },
  });
}

function startRoleRotation() {
  const el = $('#role');
  if (!el || reduce) return;
  const roles: string[] = JSON.parse(el.dataset.roles || '[]');
  if (roles.length < 2) return;
  let i = 0;
  setInterval(() => {
    i = (i + 1) % roles.length;
    scramble(el, roles[i]);
  }, 3200);
}

/* ------------------------------------------------------------------ */
/* Preloader: a tiny SIEM-style boot sequence                          */
/* ------------------------------------------------------------------ */
function heroIntro() {
  const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
  if (nameChars.length) tl.to(nameChars, { yPercent: 0, rotate: 0, duration: 1.15, stagger: 0.045 }, 0);
  tl.to('.hero-anim', { opacity: 1, y: 0, duration: 0.9, stagger: 0.12 }, nameChars.length ? 0.35 : 0);
  return tl;
}

function runPreloader() {
  const pre = $('.preloader');
  if (!pre) { finish(); return; }
  const quick = reduce || sessionStorage.getItem('booted') === '1';
  const logEl = $('#pre-log')!;
  const numEl = $('#pre-num')!;
  const fill = $('#pre-fill')!;
  const lines = [
    'boot profile.devendra',
    'ingesting experience ........ ok',
    'parsing skills (ASIM) ....... ok',
    'analytics rule fired: OPEN_TO_WORK',
    'running playbook: render_site',
  ];

  const total = quick ? 0.8 : 2.4;
  const counter = { v: 0 };
  const tl = gsap.timeline({ onComplete: () => sessionStorage.setItem('booted', '1') });

  tl.to(counter, {
    v: 100, duration: total, ease: 'power2.inOut',
    onUpdate: () => {
      numEl.textContent = String(Math.round(counter.v));
      fill.style.transform = `scaleX(${counter.v / 100})`;
    },
  }, 0);

  const step = total / lines.length;
  lines.forEach((l, i) => {
    tl.call(() => {
      const d = document.createElement('div');
      d.innerHTML = `<span>&gt;</span> ${l}`;
      logEl.appendChild(d);
    }, [], i * step);
  });

  tl.to('.pre-inner', { opacity: 0, y: -20, duration: 0.4, ease: 'power2.in' }, '>+0.15')
    .to('.pre-panel.top', { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, '>-0.05')
    .to('.pre-panel.bottom', { yPercent: 100, duration: 0.9, ease: 'power4.inOut' }, '<')
    .add(() => finish(), '>-0.45')
    .set(pre, { display: 'none' });
}

let finished = false;
function finish() {
  if (finished) return;
  finished = true;
  document.body.classList.remove('loading');
  root.classList.add('ready');
  lenis?.start();
  heroIntro();
  startRoleRotation();
  ScrollTrigger.refresh();
}

/* ------------------------------------------------------------------ */
/* Scroll-driven effects                                               */
/* ------------------------------------------------------------------ */
function scrollFx() {
  // Reveal cards
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }),
    { threshold: 0.12 },
  );
  $$('.reveal').forEach((el) => io.observe(el));

  if (reduce) {
    $$('.rm-item').forEach((i) => i.classList.add('active'));
    return;
  }

  // Page progress bar
  gsap.to('.progress i', {
    scaleX: 1, ease: 'none',
    scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: 0.2 },
  });

  // Hero drifts away on scroll
  gsap.to('.hero-content', {
    yPercent: -14, opacity: 0.15, ease: 'none',
    scrollTrigger: { trigger: '.hero-full', start: 'top top', end: 'bottom top', scrub: true },
  });
  gsap.to('.o1', { y: 220, ease: 'none', scrollTrigger: { scrub: true, start: 0, end: 'max' } });
  gsap.to('.o2', { y: -260, ease: 'none', scrollTrigger: { scrub: true, start: 0, end: 'max' } });

  // Bio lights up word-by-word as you scroll
  $$('[data-words]').forEach((el) => {
    const words = splitWords(el);
    gsap.fromTo(words, { opacity: 0.14 }, {
      opacity: 1, ease: 'none', stagger: 0.06,
      scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 52%', scrub: true },
    });
  });

  // Count-up stats
  $$('[data-count]').forEach((el) => {
    const target = Number(el.dataset.count);
    const o = { v: 0 };
    el.textContent = '0';
    ScrollTrigger.create({
      trigger: el, start: 'top 90%', once: true,
      onEnter: () => gsap.to(o, {
        v: target, duration: 1.8, ease: 'power3.out',
        onUpdate: () => { el.textContent = String(Math.round(o.v)); },
      }),
    });
  });

  // Roadmap: line draws, glowing dot travels, nodes light up
  const rm = $('.rm');
  if (rm) {
    const scrub = { trigger: rm, start: 'top 62%', end: 'bottom 62%', scrub: true };
    gsap.fromTo('.rm-fill', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: scrub });
    gsap.fromTo('.rm-dot', { top: '0%' }, { top: '100%', ease: 'none', scrollTrigger: scrub });
    $$('.rm-item').forEach((item) => {
      ScrollTrigger.create({
        trigger: item, start: 'top 68%',
        onEnter: () => item.classList.add('active'),
        onLeaveBack: () => item.classList.remove('active'),
      });
    });
  }
}

/* ------------------------------------------------------------------ */
/* Pointer effects: cursor, magnetic buttons, card tilt                */
/* ------------------------------------------------------------------ */
function pointerFx() {
  if (!fine || reduce) return;
  root.classList.add('has-cursor');

  const dot = $('.cursor-dot')!;
  const ring = $('.cursor-ring')!;
  gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });
  const dx = gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power3' });
  const dy = gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power3' });
  const rx = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3' });
  const ry = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3' });

  addEventListener('pointermove', (e) => {
    root.classList.add('cursor-on');
    dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
  }, { passive: true });
  document.addEventListener('pointerleave', () => root.classList.remove('cursor-on'));

  const hoverSel = '[data-cursor], a, button';
  document.addEventListener('pointerover', (e) => {
    if ((e.target as Element).closest(hoverSel)) ring.classList.add('grow');
  });
  document.addEventListener('pointerout', (e) => {
    if ((e.target as Element).closest(hoverSel)) ring.classList.remove('grow');
  });

  // Magnetic buttons
  $$('[data-magnetic]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) * 0.28;
      const y = (e.clientY - (r.top + r.height / 2)) * 0.4;
      gsap.to(el, { x, y, duration: 0.35, ease: 'power3.out' });
    });
    el.addEventListener('pointerleave', () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.35)' });
    });
  });

  // Card tilt + spotlight
  $$('[data-tilt]').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e as PointerEvent).clientX - r.left;
      const py = (e as PointerEvent).clientY - r.top;
      card.style.setProperty('--mx', px + 'px');
      card.style.setProperty('--my', py + 'px');
      card.style.setProperty('--ry', ((px / r.width - 0.5) * 7).toFixed(2) + 'deg');
      card.style.setProperty('--rx', ((0.5 - py / r.height) * 7).toFixed(2) + 'deg');
    });
    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  });
}

/* ------------------------------------------------------------------ */
/* Hero background: interactive "threat graph" network                 */
/* ------------------------------------------------------------------ */
function network() {
  const canvas = $<HTMLCanvasElement>('#net');
  const ctx = canvas?.getContext('2d');
  if (!canvas || !ctx) return;

  type N = { x: number; y: number; vx: number; vy: number; r: number; hot: boolean };
  let w = 0, h = 0, dpr = 1;
  let nodes: N[] = [];
  const mouse = { x: -9999, y: -9999 };
  let running = false;

  const build = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(fine ? 90 : 45, Math.floor((w * h) / 15000));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.8, hot: Math.random() < 0.08,
    }));
  };

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    for (const n of nodes) {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;
      const mdx = n.x - mouse.x, mdy = n.y - mouse.y;
      const md = Math.hypot(mdx, mdy);
      if (md < 130 && md > 0) { n.x += (mdx / md) * 1.2; n.y += (mdy / md) * 1.2; }
    }
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 125) {
          ctx.strokeStyle = `rgba(124,92,255,${(1 - d / 125) * 0.35})`;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (md < 190) {
        ctx.strokeStyle = `rgba(34,211,238,${(1 - md / 190) * 0.6})`;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
      }
    }
    for (const n of nodes) {
      ctx.fillStyle = n.hot ? 'rgba(244,114,182,0.95)' : 'rgba(200,196,255,0.75)';
      ctx.beginPath(); ctx.arc(n.x, n.y, n.hot ? n.r + 1 : n.r, 0, Math.PI * 2); ctx.fill();
    }
  };

  const loop = () => { if (!running) return; draw(); requestAnimationFrame(loop); };

  build();
  addEventListener('resize', () => { build(); if (reduce) draw(); });
  if (reduce) { draw(); return; }

  const hero = $('.hero-full')!;
  hero.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = (e as PointerEvent).clientX - r.left;
    mouse.y = (e as PointerEvent).clientY - r.top;
  });
  hero.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; });

  new IntersectionObserver(([entry]) => {
    const was = running;
    running = entry.isIntersecting;
    if (running && !was) loop();
  }).observe(canvas);
}

/* ------------------------------------------------------------------ */
/* Certificate lightbox (native <dialog>) */
function dialogs() {
  $$<HTMLButtonElement>('[data-open-dialog]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const d = document.getElementById(btn.dataset.openDialog || '') as HTMLDialogElement | null;
      if (d && typeof d.showModal === 'function') d.showModal();
    });
  });
  $$<HTMLDialogElement>('dialog').forEach((d) => {
    d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
  });
}

scrollFx();
pointerFx();
network();
dialogs();
runPreloader();
