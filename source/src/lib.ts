import gsap from 'gsap';
import { SHOWS, RIG, WHEELS, COINS } from './data';
export const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s)!;
export const all = (s: string, r: ParentNode = document) => [...r.querySelectorAll<HTMLElement>(s)];
const store = (k: string, v?: string) => { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch {} return null; };
export const session = store;
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || store('still') === '1';
export const usd = (n: number) => '$' + Math.round(n).toLocaleString('en-US');
export const isLive = () => store('live') === '1';
export const wait = (ms: number) => new Promise((f) => setTimeout(f, calm ? Math.min(ms, 60) : ms));
export const onView = (el: Element, fn: () => void, threshold = .25) => new IntersectionObserver((e, o) => { if (e.some((x) => x.isIntersecting)) { o.disconnect(); fn(); } }, { threshold }).observe(el);
export const count = (el: Element, to: number, pre = '$', dur = 1.2, from = 0) => { const v = { n: from }; gsap.to(v, { n: to, duration: calm ? 0 : dur, ease: 'power3.out', onUpdate: () => { el.textContent = pre + Math.round(v.n).toLocaleString('en-US'); } }); };

/* ---------- show times: 2:30 PM in Belgrade, whatever the season ---------- */
const offset = (t: number) => {
  const p: Record<string, number> = {};
  new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Belgrade', hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' }).formatToParts(t).forEach((x) => (p[x.type] = +x.value));
  return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(t / 1000) * 1000;
};
export const nextStart = (i: number) => {
  const now = Date.now(), l = new Date(now + offset(now));
  for (let d = 0; d < 9; d++) {
    const wall = Date.UTC(l.getUTCFullYear(), l.getUTCMonth(), l.getUTCDate() + d, 14, 30);
    if ((new Date(wall).getUTCDay() + 6) % 7 !== i) continue;
    const t = wall - offset(wall); if (t > now) return t;
  }
  return now;
};
export const upNext = () => SHOWS.map((_, i) => i).sort((a, b) => nextStart(a) - nextStart(b))[0];
export const split = (ms: number) => { const s = Math.max(0, Math.floor(ms / 1000)); return [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60]; };
export const localTime = (t: number) => new Date(t).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

/* ---------- studio: art halves plus the parts that move ---------- */
const WEDGES = ['#ff7a1a', '#d4138f', '#ffb21f', '#ff3b1f', '#7a1372', '#f0169a', '#d8163f', '#ff961c', '#8f1670', '#5e0f5c', '#f0169a', '#7a1372'];
const star = 'M0,-1 L.13,-.13 L1,0 L.13,.13 L0,1 L-.13,.13 L-1,0 L-.13,-.13Z';
const rig = (key: string, side: 0 | 1) => {
  const r = RIG[key], x0 = side ? 920 : 0, w = side ? 752 : 760, mine = (x: number) => (x > 836) === !!side, id = key + side;
  const poly = (p: number[][]) => p.map(([x, y]) => `${x},${y}`).join(' ');
  const scr = r.screens.filter((p) => mine(p[0][0]));
  let h = `<svg viewBox="${x0} 0 ${w} 941" aria-hidden="true"><defs>${scr.map((p, i) => `<clipPath id="${id}s${i}"><polygon points="${poly(p)}"/></clipPath>`).join('')}
    <linearGradient id="${id}g"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    ${r.glows.map((g, i) => `<radialGradient id="${id}r${i}"><stop stop-color="${g[3]}" stop-opacity=".75"/><stop offset="1" stop-color="${g[3]}" stop-opacity="0"/></radialGradient>`).join('')}</defs>`;
  if (key === 'tue') { const [cx, cy, a, b, t] = WHEELS[side], n = WEDGES.length;
    h += `<g transform="translate(${cx} ${cy}) rotate(${t}) scale(${a} ${b})"><g class="wheel${side ? ' back' : ''}">${WEDGES.map((c, i) => { const q = (k: number) => `${Math.cos((k / n) * 6.2832).toFixed(4)},${Math.sin((k / n) * 6.2832).toFixed(4)}`; return `<path d="M0,0 L${q(i)} A1,1 0 0 1 ${q(i + 1)}Z" fill="${c}" stroke="#1a0410" stroke-width=".022"/>`; }).join('')}<circle r="1" fill="none" stroke="#1a0410" stroke-width=".04"/></g></g><g transform="translate(${side ? 1521 : 154} ${side ? 463 : 504})"><circle r="24" fill="#1a0410"/><circle r="21" fill="#ffc93c"/><circle r="15" fill="#b8741a"/><path d="M0,0 L-14,-6 A15,15 0 0 1 4,-15Z M0,0 L14,6 A15,15 0 0 1 -4,15Z" fill="#ffe9a0"/></g>`; }
  scr.forEach((p, i) => { const xs = p.map((q) => q[0]), a = Math.min(...xs), b = Math.max(...xs); h += `<g clip-path="url(#${id}s${i})"><rect class="sweep" style="--d:${(i * 1.7 + side * .9).toFixed(1)}s;--far:${b - a + 260}px" x="${a - 190}" y="-60" width="150" height="760" fill="url(#${id}g)" /></g>`; });
  r.glows.forEach((g, i) => { if (mine(g[0])) h += `<circle class="glow" style="--d:${i * .7}s" cx="${g[0]}" cy="${g[1]}" r="${g[2]}" fill="url(#${id}r${i})"/>`; });
  r.tubes.forEach(([x1, y1, x2, y2], i) => { if (mine(x1)) h += `<g class="tube" style="--d:${i * 1.3}s"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--a)" stroke-width="30" opacity=".35"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fff" stroke-width="10"/></g>`; });
  r.cones.forEach(([x, y, q]) => { if (mine(x)) h += `<g transform="translate(${x} ${y})"><circle class="wave" r="${q}"/><circle class="wave two" r="${q}"/><circle class="cone" r="${q * .52}"/></g>`; });
  r.glints.forEach(([x, y], i) => { if (mine(x)) h += `<g transform="translate(${x} ${y}) scale(19)"><path class="glint" style="--d:${((i * 1.37) % 3.4).toFixed(2)}s" d="${star}"/></g>`; });
  (r.steam ?? []).forEach(([x, y]) => { if (mine(x)) h += [0, 1, 2].map((i) => `<path class="steam" style="--d:${-i * 1.3}s" d="M${x + i * 12 - 12},${y} q-26,-40 0,-80 t0,-80"/>`).join(''); });
  return h + '</svg>';
};
const cache: Record<string, Promise<unknown>> = {};
export const loadArt = (a: string) => (cache[a] ??= Promise.all(['l', 'r'].map((x) => { const i = new Image(); i.src = `art/${a}-${x}.webp`; return i.decode().catch(() => {}); })));
export const dress = async (stage: HTMLElement, i: number, still = () => true) => {
  const s = SHOWS[i]; await loadArt(s.art); if (!still()) return;
  stage.style.setProperty('--a', s.accent);
  const set = $('.set', stage);
  set.style.backgroundColor = s.base;
  (['l', 'r'] as const).forEach((x, k) => { const el = $('.' + x, set); el.style.backgroundImage = `url(art/${s.art}-${x}.webp)`; if (el.dataset.k !== s.art) { el.dataset.k = s.art; el.innerHTML = calm ? '' : rig(s.art, k as 0 | 1); } });
  motes(stage, RIG[s.art].motes, s.accent);
};

/* ---------- things floating in the air ---------- */
type M = { x: number; y: number; vx: number; vy: number; s: number; r: number; w: number; p: number; c: string };
const INK: Record<string, string[]> = { ember: ['#ff5a2e', '#ff2a2a', '#ffb347'], gem: ['#6ff0ff', '#2fa8ff', '#ffe08a'], confetti: ['#ffb21f', '#f0169a', '#ff5a1a', '#fbf4ff'], gold: ['#ffd76a', '#fff0b8', '#b36bff'], dust: ['#ffd9a0', '#9cc8ff', '#ffb54a'], spark: ['#ff4fd0', '#ffc24d', '#ffffff'] };
const air = new WeakMap<HTMLElement, { kind: string; reset: () => void }>();
const motes = (stage: HTMLElement, kind: string, _a: string) => {
  if (calm) return;
  const had = air.get(stage); if (had) { if (had.kind !== kind) { had.kind = kind; had.reset(); } return; }
  const cv = $<HTMLCanvasElement>('canvas.air', stage); if (!cv) return;
  const g = cv.getContext('2d')!; let W = 0, H = 0, list: M[] = [], seen = true;
  const box = { kind, reset: () => { list = Array.from({ length: innerWidth < 760 ? 26 : 64 }, () => born(true)); } };
  const born = (any = false): M => { const k = box.kind, down = k === 'confetti', c = INK[k];
    return { x: Math.random() * W, y: any ? Math.random() * H : down ? -12 : H + 12, vx: (Math.random() - .5) * (k === 'spark' ? 1.6 : .7), vy: down ? .8 + Math.random() * 1.3 : -(k === 'spark' ? 1.6 + Math.random() * 2.6 : .35 + Math.random() * 1.1), s: 2 + Math.random() * (k === 'gem' || down ? 6 : 3.4), r: Math.random() * 6, w: (Math.random() - .5) * .09, p: Math.random() * 6, c: c[(Math.random() * c.length) | 0] }; };
  const size = () => { const d = Math.min(devicePixelRatio, 1.5); W = stage.clientWidth; H = stage.clientHeight; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); box.reset(); };
  let last = 0;
  const frame = (t: number) => { requestAnimationFrame(frame); if (!seen || document.hidden) { last = t; return; }
    const dt = Math.min(3, (t - last) / 16.7), sp = dt * (isLive() ? 2.4 : 1); last = t; g.clearRect(0, 0, W, H);
    list.forEach((m, i) => { m.x += (m.vx + Math.sin(t / 900 + m.p) * .35) * sp; m.y += m.vy * sp; m.r += m.w * sp;
      if (m.y < -20 || m.y > H + 20) { list[i] = born(); return; }
      g.save(); g.translate(m.x, m.y); g.fillStyle = m.c; g.globalAlpha = box.kind === 'confetti' ? .95 : .45 + .5 * Math.abs(Math.sin(t / 420 + m.p));
      if (box.kind === 'confetti') { g.rotate(m.r); g.scale(1, Math.cos(t / 260 + m.p)); g.fillRect(-m.s, -m.s / 2, m.s * 2, m.s); }
      else if (box.kind === 'gem') { g.rotate(m.r); g.beginPath(); g.moveTo(0, -m.s); g.lineTo(m.s * .7, 0); g.lineTo(0, m.s); g.lineTo(-m.s * .7, 0); g.fill(); }
      else if (box.kind === 'spark') { g.rotate(Math.atan2(m.vy, m.vx)); g.fillRect(-m.s * 3, -1, m.s * 6, 2); }
      else { g.beginPath(); g.arc(0, 0, m.s * .75, 0, 7); g.fill(); g.globalAlpha *= .22; g.beginPath(); g.arc(0, 0, m.s * 2.4, 0, 7); g.fill(); }
      g.restore(); }); };
  air.set(stage, box); new ResizeObserver(size).observe(stage); new IntersectionObserver((e) => { seen = e[0].isIntersecting; }).observe(stage); size(); requestAnimationFrame(frame);
};

/* ---------- coin and confetti bursts, over everything ---------- */
type B = { x: number; y: number; vx: number; vy: number; s: number; r: number; w: number; c: string; coin: boolean; f: number; life: number };
const faces = COINS.map((c) => { const i = new Image(); i.src = `coins/${c}.svg`; return i; });
let bits: B[] = [], over: HTMLCanvasElement | undefined;
export const burst = (x: number, y: number, n = 40, power = 13, coins = true) => {
  if (calm) return;
  const cols = ['#d9ff2f', '#f23cff', '#2bb0e6', '#ff1f2e', '#fbf4ff'];
  for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (Math.random() - .5) * 2.7, v = power * (.35 + Math.random() * .85); bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, s: 5 + Math.random() * 7, r: Math.random() * 6, w: (Math.random() - .5) * .3, c: cols[(Math.random() * 5) | 0], coin: coins && Math.random() < .6, f: (Math.random() * faces.length) | 0, life: 130 }); }
  if (over) return;
  over = Object.assign(document.createElement('canvas'), { className: 'over', width: innerWidth, height: innerHeight }); document.body.append(over);
  const g = over.getContext('2d')!; let last = performance.now();
  const step = (t: number) => { const k = Math.min(3, (t - last) / 16.7); last = t; g.clearRect(0, 0, innerWidth, innerHeight);
    bits = bits.filter((b) => (b.life -= k) > 0 && b.y < innerHeight + 30);
    bits.forEach((b) => { b.vy += .34 * k; b.vx *= .99; b.x += b.vx * k; b.y += b.vy * k; b.r += b.w * k; g.save(); g.translate(b.x, b.y); g.globalAlpha = Math.min(1, b.life / 25); g.rotate(b.r);
      if (b.coin) { const q = b.s * 1.75, im = faces[b.f]; g.scale(Math.cos(t / 110 + b.s), 1); if (im.complete && im.naturalWidth) g.drawImage(im, -q, -q, q * 2, q * 2); }
      else { g.fillStyle = b.c; g.fillRect(-b.s, -b.s / 2, b.s * 2, b.s); } g.restore(); });
    if (bits.length) requestAnimationFrame(step); else { over!.remove(); over = undefined; } };
  requestAnimationFrame(step);
};
export const burstFrom = (el: Element, n?: number, p?: number) => { const r = el.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, n, p); };
export { gsap };
