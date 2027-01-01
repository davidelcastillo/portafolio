import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = <T extends Element>(s: string) => document.querySelector<T>(s)!;
const $$ = <T extends Element>(s: string) => [...document.querySelectorAll<T>(s)];

/* Intro backdrop: drifting icons and dots joined by web threads. */
const canvas = $<HTMLCanvasElement>('#bg');
const ctx = canvas.getContext('2d');
if (ctx) {
  // Own line drawings on a 24x24 grid: barbell, spider, cowboy hat, herb, gamepad.
  const icons = [
    'M2 12h20M6 7v10M9 5v14M15 5v14M18 7v10',
    'M10 9a2 2 0 1 1 4 0a2 2 0 1 1-4 0M9 14a3 3.5 0 1 0 6 0a3 3.5 0 1 0-6 0M9.5 12L5 9l-2 3M14.5 12L19 9l2 3M9 14H4l-2 4M15 14h5l2 4M10 17l-3 2v3M14 17l3 2v3M11 7L9 3M13 7l2-4',
    'M2 15c4 4 16 4 20 0M7 17c0-6 1-11 3-11 1 0 1 1 2 1s1-1 2-1c2 0 3 5 3 11',
    'M12 22V11M12 15C6 15 4 11 4 7c5 0 8 3 8 8M12 12c0-5 3-9 8-9 0 5-3 9-8 9',
    'M7 7h10a5 5 0 0 1 5 5c0 6-3 8-5 4l-1.500-2h-7L7 16c-2 4-5 2-5-4a5 5 0 0 1 5-5zM7 9.500v4M5 11.500h4M16 10.500h.01M18 12.500h.01',
  ].map((d) => new Path2D(d));

  type Node = { x: number; y: number; vx: number; vy: number; icon: number; accent: boolean };
  let nodes: Node[] = [];
  let webs: { x: number; y: number; t: number }[] = [];
  let width = 0;
  let height = 0;
  let frame = 0;
  let visible = true;
  let paused = reduced;
  const pointer = { x: -9999, y: -9999 };

  const thread = (a: { x: number; y: number }, b: { x: number; y: number }, reach: number, color: string) => {
    const dist = Math.hypot(a.x - b.x, a.y - b.y);
    if (dist > reach) return;
    ctx.globalAlpha = (1 - dist / reach) * 0.55;
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  };

  const draw = () => {
    frame = 0;
    const css = getComputedStyle(root);
    const ink = css.getPropertyValue('--color-muted');
    const accent = css.getPropertyValue('--color-accent');
    ctx.clearRect(0, 0, width, height);
    ctx.lineCap = ctx.lineJoin = 'round';
    nodes.forEach((n, i) => {
      if (!paused) {
        n.x = (n.x + n.vx + width) % width;
        n.y = (n.y + n.vy + height) % height;
      }
      ctx.lineWidth = 1;
      for (let j = i + 1; j < nodes.length; j++) thread(n, nodes[j], 130, ink);
      thread(n, pointer, 210, accent);

      ctx.globalAlpha = n.icon < 0 ? 0.7 : 0.6;
      ctx.fillStyle = ctx.strokeStyle = n.accent ? accent : ink;
      if (n.icon < 0) {
        ctx.fillRect(n.x - 1.5, n.y - 1.5, 3, 3);
      } else {
        const near = Math.hypot(n.x - pointer.x, n.y - pointer.y) < 130;
        const scale = near ? 2 : 1.35;
        if (near) { ctx.globalAlpha = 1; ctx.strokeStyle = accent; }
        ctx.save();
        ctx.translate(n.x - 12 * scale, n.y - 12 * scale);
        ctx.scale(scale, scale);
        ctx.lineWidth = 1.5;
        ctx.stroke(icons[n.icon]);
        ctx.restore();
      }
    });

    // A click or tap throws a web that grows and fades.
    webs = webs.filter((w) => w.t < 1);
    for (const w of webs) {
      w.t += 0.018;
      const r = 160 * (1 - (1 - w.t) ** 3);
      ctx.globalAlpha = 1 - w.t;
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1.2;
      for (let ring = 0.25; ring <= 1; ring += 0.25) {
        ctx.beginPath();
        for (let k = 0; k <= 8; k++) {
          const a = (k / 8) * Math.PI * 2;
          const mid = a - Math.PI / 8;
          const x = w.x + Math.cos(a) * r * ring;
          const y = w.y + Math.sin(a) * r * ring;
          if (k === 0) ctx.moveTo(x, y);
          else ctx.quadraticCurveTo(w.x + Math.cos(mid) * r * ring * 0.8, w.y + Math.sin(mid) * r * ring * 0.8, x, y);
          ctx.moveTo(w.x, w.y);
          ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
    if (visible && (!paused || webs.length)) wake();
  };
  const wake = () => { frame ||= requestAnimationFrame(draw); };

  const build = () => {
    ({ width, height } = canvas.getBoundingClientRect());
    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = Math.round(Math.min(90, (width * height) / 11000));
    nodes = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      icon: i % 4 === 0 ? (i / 4) % icons.length : -1,
      accent: i % 8 === 0,
    }));
    wake();
  };

  // Listen on the section: the text sits above the canvas.
  const intro = $<HTMLElement>('#inicio');
  const at = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  intro.addEventListener('pointermove', (e) => { Object.assign(pointer, at(e)); wake(); });
  intro.addEventListener('pointerleave', () => { pointer.x = pointer.y = -9999; wake(); });
  intro.addEventListener('pointerdown', (e) => {
    if (reduced || (e.target as Element).closest('a, button')) return;
    webs.push({ ...at(e), t: 0 });
    wake();
  });

  const still = $<HTMLButtonElement>('#still');
  still.hidden = reduced;
  still.addEventListener('click', () => {
    paused = !paused;
    still.textContent = paused ? 'Reanudar fondo' : 'Pausar fondo';
    wake();
  });

  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) wake(); }).observe(canvas);
  let lastWidth = 0;
  new ResizeObserver(() => { if (canvas.clientWidth !== lastWidth) { lastWidth = canvas.clientWidth; build(); } }).observe(canvas);
  document.addEventListener('themechange', wake);
}

if (!reduced) gsap.from('[data-intro]', { y: 30, opacity: 0, duration: 0.9, stagger: 0.25, ease: 'expo.out' });

/* Theme and motion toggles. */
const themeButton = $<HTMLButtonElement>('#theme');
const syncTheme = () => { themeButton.textContent = root.dataset.theme === 'light' ? 'Modo oscuro' : 'Modo claro'; };
themeButton.hidden = false;
syncTheme();
themeButton.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  try { localStorage.setItem('theme', root.dataset.theme); } catch { /* storage blocked: keep for this visit */ }
  syncTheme();
  document.dispatchEvent(new Event('themechange'));
});

const pause = $<HTMLButtonElement>('#pause');
pause.hidden = reduced;
pause.addEventListener('click', () => {
  const paused = $('#tech-strip').classList.toggle('paused');
  pause.textContent = paused ? 'Reanudar cinta' : 'Pausar cinta';
});

/* Spotlight follows the pointer over cards. */
$$<HTMLElement>('.spot').forEach((el) => {
  el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--x', `${e.clientX - r.left}px`);
    el.style.setProperty('--y', `${e.clientY - r.top}px`);
  });
  el.addEventListener('pointerleave', () => el.style.removeProperty('--x'));
});

/* Dock marks the section in view. */
const dockLinks = $$<HTMLAnchorElement>('.dock a[href^="#"]');
const spy = new IntersectionObserver(
  (entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) dockLinks.forEach((a) => a.setAttribute('aria-current', String(a.hash === `#${entry.target.id}`)));
  }),
  { rootMargin: '-45% 0px -50% 0px' },
);
$$('main section[id]').forEach((s) => spy.observe(s));

if (!reduced) {
  /* Code snippet types itself; the full text is already in the HTML. */
  const code = $('#snippet');
  const walker = document.createTreeWalker(code, NodeFilter.SHOW_TEXT);
  const nodes: [Node, string][] = [];
  while (walker.nextNode()) nodes.push([walker.currentNode, walker.currentNode.textContent ?? '']);
  const total = nodes.reduce((n, [, t]) => n + t.length, 0);
  const state = { chars: 0 };
  gsap.to(state, {
    chars: total,
    duration: 3,
    scrollTrigger: { trigger: code, start: 'top 85%', once: true },
    ease: 'none',
    onUpdate: () => {
      let left = Math.round(state.chars);
      for (const [node, text] of nodes) {
        node.textContent = text.slice(0, left);
        left = Math.max(0, left - text.length);
      }
    },
  });
  nodes.forEach(([node]) => (node.textContent = ''));

  gsap.from('[data-word]', { yPercent: 110, duration: 1, stagger: 0.07, ease: 'expo.out', scrollTrigger: { trigger: '#que-hago', start: 'top 75%', once: true } });

  $$<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.from(el, { y: 48, opacity: 0, duration: 0.8, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });
}
