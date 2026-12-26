import gsap from 'gsap';
import { SHOWS, HUNT, CODE, LINKS } from '../data';

const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s)!;
const all = (s: string) => [...document.querySelectorAll<HTMLElement>(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const usd = (n: number) => '$' + Math.round(n).toLocaleString('en-US');
const root = document.documentElement;

/* ---------- show times: 2:30 PM in Belgrade, whatever the season ---------- */
const TZ = 'Europe/Belgrade';
const offset = (t: number) => {
  const p: Record<string, number> = {};
  new Intl.DateTimeFormat('en-US', { timeZone: TZ, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' })
    .formatToParts(t).forEach((x) => (p[x.type] = +x.value));
  return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(t / 1000) * 1000;
};
// Next start of show i (0 = Monday)
const nextStart = (i: number) => {
  const now = Date.now(), local = new Date(now + offset(now));
  for (let d = 0; d < 9; d++) {
    const wall = Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate() + d, 14, 30);
    if ((new Date(wall).getUTCDay() + 6) % 7 !== i) continue;
    const t = wall - offset(wall);
    if (t > now) return t;
  }
  return now;
};
const upNext = () => SHOWS.map((_, i) => i).sort((a, b) => nextStart(a) - nextStart(b))[0];

let day = upNext(), live = false, target = nextStart(day);
const title = $('[data-title]'), clock = $('[data-clock]'), when = $('[data-when]'), cta = $<HTMLAnchorElement>('[data-cta]');

const fit = () => {
  title.style.fontSize = '100px'; title.style.width = 'max-content';
  const w = title.offsetWidth, n = title.children.length, room = Math.min(innerWidth - 44, 1120);
  title.style.fontSize = Math.min((room / w) * 100, innerWidth < 760 ? 88 : n > 1 ? Math.min(108, innerHeight * .125) : Math.min(190, innerHeight * .21)) + 'px';
};
const tick = () => {
  const split = (ms: number) => { const s = Math.max(0, Math.floor(ms / 1000)); return [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60]; };
  if (!live) {
    if (target <= Date.now()) { day = upNext(); paint(); }
    const [d, h, m, s] = split(target - Date.now()), z = (n: number) => String(n).padStart(2, '0');
    clock.innerHTML = (d ? `<span>${d}<small>d</small></span>` : '') + `<span>${z(h)}<small>h</small></span><span>${z(m)}<small>m</small></span><span>${z(s)}<small>s</small></span>`;
  }
  const n = new Date(), [d, h, m] = split(Date.UTC(n.getUTCFullYear(), n.getUTCMonth() + 1, 1) - +n);
  $('[data-month]').textContent = `${d}d ${h}h ${m}m`;
};
// Swap the studio only once both halves are decoded, so a day never flashes empty.
const art: Record<string, Promise<unknown>> = {};
const load = (a: string) => (art[a] ??= Promise.all(['l', 'r'].map((x) => { const i = new Image(); i.src = `art/${a}-${x}.webp`; return i.decode().catch(() => {}); })));
const dress = async (s: (typeof SHOWS)[number]) => {
  await load(s.art);
  if (s !== SHOWS[day]) return;
  const set = $('.set');
  set.style.backgroundColor = s.base;
  set.style.filter = `hue-rotate(${s.hue}deg) saturate(${live ? s.sat * 1.25 : s.sat}) brightness(${live ? s.lum * 1.3 : s.lum})`;
  $('.set .l').style.backgroundImage = `url(art/${s.art}-l.webp)`; $('.set .r').style.backgroundImage = `url(art/${s.art}-r.webp)`;
};
const paint = () => {
  const s = SHOWS[day]; target = nextStart(day);
  $('.hero').style.setProperty('--a', s.accent);
  dress(s);
  title.innerHTML = s.lines.map((l) => `<span>${l}</span>`).join('');
  all('[data-day]').forEach((b, i) => b.setAttribute('aria-pressed', String(i === day)));
  const strip = $('.days'), on = strip.children[day] as HTMLElement;
  strip.scrollTo({ left: on.offsetLeft - (strip.clientWidth - on.offsetWidth) / 2 });
  const mine = new Date(target).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  when.textContent = live ? `${s.full}'s show is on now` : `${s.full}, around 2:30 PM CET (${mine} your time)`;
  clock.style.display = live ? 'none' : '';
  cta.textContent = live ? 'Watch on Kick' : 'Follow on Kick';
  fit(); tick();
};
const slam = () => { if (!calm) gsap.fromTo(title.children, { scale: 1.7, opacity: 0 }, { scale: 1, opacity: 1, duration: .34, ease: 'power4.in', stagger: .09, clearProps: 'transform' }); };
all('[data-day]').forEach((b, i) => b.addEventListener('click', () => { day = i; paint(); slam(); }));

/* ---------- the go-live moment ---------- */
const spin = gsap.to('.burst g', { rotation: 360, svgOrigin: '0 0', duration: 90, ease: 'none', repeat: -1, paused: true });
const setLive = (on: boolean) => {
  live = on; if (on) day = upNext();
  root.classList.toggle('live', on);
  $('[data-status]').textContent = on ? 'Live' : 'Offline';
  $('[data-livetxt]').textContent = on ? 'End stream' : 'Go live';
  $('[data-live]').setAttribute('aria-pressed', String(on));
  paint();
  gsap.killTweensOf(['.burst', '.man', '.hero']); gsap.set('.hero', { clearProps: 'transform' });
  if (calm) { gsap.set('.burst', { opacity: on ? 1 : 0 }); return; }
  if (!on) { spin.pause(); gsap.to('.burst', { opacity: 0, scale: .7, duration: .35 }); gsap.to('.man', { scale: 1, y: 0, rotation: 0, duration: .4 }); return; }
  scrollTo({ top: 0, behavior: 'smooth' }); spin.play();
  gsap.timeline()
    .to('.man', { y: 26, scale: .95, rotation: -2, duration: .2, ease: 'power2.out', transformOrigin: '50% 80%' })
    .to('.man', { y: -6, scale: 1.09, rotation: 2, duration: .16, ease: 'power4.in' })
    .fromTo('.burst', { opacity: 0, scale: .3 }, { opacity: 1, scale: 1, duration: .28, ease: 'power3.out' }, '<.08')
    .to('.hero', { keyframes: { x: [0, -10, 10, -8, 8, -4, 4, 0] }, duration: .36, ease: 'none', clearProps: 'transform' }, '<')
    .add(slam, '<')
    .to('.man', { y: 0, scale: 1.04, rotation: 0, duration: .6, ease: 'elastic.out(1,.5)' });
};
$('[data-live]').addEventListener('click', () => setLive(!live));

/* ---------- parallax, mouse only ---------- */
if (!calm && matchMedia('(hover:hover)').matches) {
  const q = (s: string, p: string) => gsap.quickTo(s, p, { duration: .7, ease: 'power3' });
  const m = q('.man', 'x'), l = q('.set .l', 'x'), r = q('.set .r', 'x');
  $('.hero').addEventListener('pointermove', (e) => { const x = e.clientX / innerWidth - .5; m(x * 26); l(x * -18); r(x * -18); });
}
paint();
document.fonts.ready.then(fit); addEventListener('resize', fit); setInterval(tick, 1000);
if (!calm) { gsap.from('.man', { y: 90, opacity: 0, duration: .6, ease: 'power3.out' }); setTimeout(slam, 260); }

// The other studios load quietly once the page is up.
addEventListener('load', () => setTimeout(() => SHOWS.forEach((s) => load(s.art)), 800));

/* ---------- hunt ---------- */
const range = $<HTMLInputElement>('#guess'), lock = $<HTMLButtonElement>('[data-lock]'), res = $('[data-result]'), rows = all('.hlist li');
range.oninput = () => ($('[data-guess]').textContent = usd(+range.value));
let played = false;
const reset = () => { rows.forEach((r) => { r.className = ''; r.querySelector('b')!.textContent = 'closed'; }); $('[data-total]').textContent = '$0'; };
lock.onclick = async () => {
  if (played) { played = false; reset(); range.disabled = false; lock.textContent = 'Lock my guess'; res.textContent = 'The hunt cost $1,000 to collect.'; return; }
  range.disabled = lock.disabled = true; lock.textContent = 'Opening'; res.textContent = `Locked at ${usd(+range.value)}. Good luck.`;
  let total = 0;
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i], pay = r.querySelector('b')!; r.className = 'on'; pay.textContent = '...';
    await new Promise((f) => setTimeout(f, calm ? 60 : 620));
    const win = Math.round(HUNT[i][1] * (8 + 210 * Math.random() ** 2.4)); total += win;
    r.className = 'done'; pay.textContent = usd(win); $('[data-total]').textContent = usd(total);
    if (!calm) gsap.fromTo('[data-total]', { scale: 1.18 }, { scale: 1, duration: .3 });
  }
  const off = Math.abs(total - +range.value);
  res.textContent = off ? `Final balance ${usd(total)}. You were ${usd(off)} off. On stream, the closest guess in chat takes the prize.` : `Final balance ${usd(total)}. Dead on.`;
  played = true; lock.disabled = false; lock.textContent = 'Play again';
};

/* ---------- leaderboard bars ---------- */
if (!calm) {
  gsap.set('.bar', { scaleX: 0 });
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); gsap.to('.bar', { scaleX: 1, duration: 1.1, ease: 'power3.out', stagger: .05 }); } }, { threshold: .15 }).observe($('.race'));
}

/* ---------- rewards calculator ---------- */
const val = (id: string) => Math.max(0, Number($<HTMLInputElement>(id).value.replace(/[^\d.]/g, '')) || 0);
const calc = () => {
  $('[data-c=wager]').textContent = usd(Math.floor(val('#wag') / 5000) * 15);
  $('[data-c=tix]').textContent = Math.floor(val('#dep') / 50).toLocaleString('en-US');
  $('[data-c=loss]').textContent = '$' + (val('#dep') * .1).toLocaleString('en-US', { maximumFractionDigits: 2 });
};
$('#wag').oninput = $('#dep').oninput = calc; calc();

/* ---------- store ---------- */
let pts = 2350;
const afford = () => all('[data-buy]').forEach((b) => ((b as HTMLButtonElement).disabled = +b.dataset.buy! > pts));
all('[data-buy]').forEach((b) => (b.onclick = () => {
  const from = { v: pts }; pts -= +b.dataset.buy!; afford();
  gsap.to(from, { v: pts, duration: calm ? 0 : .7, onUpdate: () => ($('[data-pts]').textContent = Math.round(from.v).toLocaleString('en-US')) });
  $('[data-toast]').textContent = `Bought. The bot posts !buy ${b.dataset.cmd} in Kick chat for you.`;
}));
afford();

/* ---------- say the code ---------- */
const box = $<HTMLInputElement>('#code'), keys = all('[data-k]');
let n = 0;
const light = (c: string) => {
  if (n >= 5 || c.toUpperCase() !== CODE[n]) return;
  keys[n].classList.add('lit'); if (!calm) gsap.fromTo(keys[n], { y: -26 }, { y: 0, duration: .45, ease: 'bounce.out' });
  if (++n < 5) return;
  box.blur(); box.disabled = true; $('[data-inside]').inert = false; $('.keys').style.pointerEvents = 'none';
  gsap.timeline({ delay: calm ? 0 : .5, defaults: { duration: calm ? 0 : .7, ease: 'power3.inOut' } })
    .to(keys, { x: (i) => (i < 2.5 ? -1 : 1) * innerWidth, rotation: (i) => (i < 2.5 ? -14 : 14), opacity: 0 })
    .fromTo('.inside', { opacity: 0, scale: .8 }, { opacity: 1, scale: 1 }, '<.25');
};
box.oninput = () => { [...box.value].forEach(light); box.value = ''; };
keys.forEach((k, i) => (k.onclick = () => { if (i === n) light(CODE[i]); if (n < 5 && matchMedia('(hover:hover)').matches) box.focus({ preventScroll: true }); }));
$('[data-copy]').onclick = async (e) => {
  const b = e.currentTarget as HTMLElement;
  try { await navigator.clipboard.writeText(CODE); b.textContent = `Copied ${CODE}`; } catch { b.textContent = `Your code: ${CODE}`; }
};
void LINKS;
