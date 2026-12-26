export const CODE = 'BRATE';
const q = '?offer=brate&c=08acc691dd';
export const LINKS = {
  world: 'https://stake.com/' + q, us: 'https://stake.us/' + q, de: 'https://stake.eu/' + q,
  kick: 'https://kick.com/mrg_', discord: 'https://discord.gg/mrg', x: 'https://x.com/MrG_Gamble', ig: 'https://instagram.com/mrg',
};
// From his Discord schedule. hue/sat/lum recolour the studio art; accent is the title's shadow.
// art: files public/art/<art>-l.webp and -r.webp; base: colour behind the character. Fri and Sun recolour the DEGEN studio for now.
export const SHOWS: { day: string; full: string; lines: string[]; short: string; hue: number; sat: number; lum: number; accent: string; art: string; base: string }[] = [
  { day: 'Mon', full: 'Monday', lines: ['Chat', 'bonus hunt'], short: 'Chat bonus hunt', hue: 0, sat: 1, lum: 1, art: 'mon', base: '#012a33', accent: '#0fb5c9' },
  { day: 'Tue', full: 'Tuesday', lines: ['Feature spin', 'tournament'], short: 'Feature spins', hue: 0, sat: 1, lum: 1, art: 'tue', base: '#150009', accent: '#ff7a1a' },
  { day: 'Wed', full: 'Wednesday', lines: ['MrG hunt'], short: 'MrG hunt', hue: 0, sat: 1, lum: 1, art: 'wed', base: '#000022', accent: '#5a4bff' },
  { day: 'Thu', full: 'Thursday', lines: ['Bonus buy', 'tournament'], short: 'Bonus buys', hue: 0, sat: 1, lum: 1, art: 'thu', base: '#020029', accent: '#e02bff' },
  { day: 'Fri', full: 'Friday', lines: ['Chat bonus', 'buy hunt'], short: 'Chat buy hunt', hue: 20, sat: 1.1, lum: 1.05, art: 'degen', base: '#460b5a', accent: '#ff2f7e' },
  { day: 'Sat', full: 'Saturday', lines: ['DEGEN'], short: 'DEGEN', hue: 0, sat: 1, lum: 1, art: 'degen', base: '#460b5a', accent: '#ff1f2e' },
  { day: 'Sun', full: 'Sunday', lines: ['DEGEN', 'recovery'], short: 'DEGEN / recovery', hue: -70, sat: .4, lum: 1.2, art: 'degen', base: '#460b5a', accent: '#2a8cff' },
];
// Top 10 as shown on mrg.gg/leaderboard, 26 Dec 2026.
export const BOARD: [string, number, number][] = [
  ['MrN***', 29350, 1000], ['And******', 21604, 470], ['Ams*********', 17931, 350], ['Kar*****', 16509, 200], ['Tam*******', 13367, 125],
  ['MyP****', 11037, 80], ['Bra*********', 8367, 65], ['Tor*****', 8024, 50], ['Fru******', 7572, 45], ['Dan*******', 5354, 40],
];
// Sample content below.
export const HUNT: [string, number][] = [
  ['Gates of Olympus', 2], ['Wanted Dead or a Wild', 1], ['Sweet Bonanza', 2], ['Sugar Rush', 1], ['Big Bass Bonanza', 4], ['Mental', 1], ['Money Train 4', 1], ['The Dog House', 2],
];
export const STORE = [
  { cmd: 'MrG10', name: '$10 tip on Stake', cost: 1000 }, { cmd: 'SlotCall', name: 'Call the next slot', cost: 400 },
  { cmd: 'HuntSpot', name: 'Add a bonus to the hunt', cost: 750 }, { cmd: 'MrG50', name: '$50 tip on Stake', cost: 4500 },
];
