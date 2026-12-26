export const CODE = 'BRATE';
const q = '?offer=brate&c=08acc691dd';
export const LINKS = {
  world: 'https://stake.com/' + q, us: 'https://stake.us/' + q, de: 'https://stake.eu/' + q,
  kick: 'https://kick.com/mrg_', discord: 'https://discord.gg/mrg', x: 'https://x.com/MrG_Gamble', ig: 'https://instagram.com/mrg',
};
// From his Discord schedule. accent is the title's shadow.
// art: files public/art/<art>-l.webp and -r.webp; base: colour behind the character.
export const SHOWS: { day: string; full: string; lines: string[]; short: string; accent: string; art: string; base: string }[] = [
  { day: 'Mon', full: 'Monday', lines: ['Chat', 'bonus hunt'], short: 'Chat bonus hunt', art: 'mon', base: '#012a33', accent: '#0fb5c9' },
  { day: 'Tue', full: 'Tuesday', lines: ['Feature spin', 'tournament'], short: 'Feature spins', art: 'tue', base: '#150009', accent: '#ff7a1a' },
  { day: 'Wed', full: 'Wednesday', lines: ['MrG hunt'], short: 'MrG hunt', art: 'wed', base: '#000022', accent: '#5a4bff' },
  { day: 'Thu', full: 'Thursday', lines: ['Bonus buy', 'tournament'], short: 'Bonus buys', art: 'thu', base: '#020029', accent: '#e02bff' },
  { day: 'Fri', full: 'Friday', lines: ['Chat bonus', 'buy hunt'], short: 'Chat buy hunt', art: 'fri', base: '#130009', accent: '#ff2f7e' },
  { day: 'Sat', full: 'Saturday', lines: ['DEGEN'], short: 'DEGEN', art: 'degen', base: '#460b5a', accent: '#ff1f2e' },
  { day: 'Sun', full: 'Sunday', lines: ['DEGEN', 'recovery'], short: 'DEGEN / recovery', art: 'sun', base: '#001021', accent: '#2a8cff' },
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

export const PAGES = [
  { href: './', key: 'home', name: 'Home' }, { href: 'shows.html', key: 'shows', name: 'Shows' }, { href: 'hunt.html', key: 'hunt', name: 'Hunt' },
  { href: 'leaderboard.html', key: 'board', name: 'Board' }, { href: 'rewards.html', key: 'rewards', name: 'Rewards' }, { href: 'store.html', key: 'store', name: 'Store' },
];
export const ABOUT = [
  'Chat calls the slots. MrG collects the bonuses, then opens them all in one go.', 'Slots go head to head on feature spins until one is left.',
  'MrG picks every slot himself.', 'Bought bonuses face off, round by round.', 'Chat picks which bonuses get bought, then they all get opened.',
  'No plan. Anything goes.', 'More of Saturday, or winning it back.',
];
export const CHAT: [string, string][] = [
  ['Dr*****ke', 'lets gooo'], ['Mi***a', '1,150 on the balance'], ['Lu*****z', 'brateee'], ['Dr*****ke', 'my call was Sugar Rush'], ['Pe****o', 'that chest is loaded'],
  ['Vi***r', 'W stream'], ['Dr*****ke', 'one more bonus'], ['An*****j', 'who guessed closest?'], ['Mi***a', 'me obviously'], ['Dr*****ke', '!p'],
];
// Moving parts painted over each studio, in the art's own 1672x941 pixels.
type P = [number, number];
export const RIG: Record<string, { screens: P[][]; tubes: number[][]; cones: number[][]; glows: [number, number, number, string][]; glints: P[]; motes: string; steam?: P[] }> = {
  degen: { screens: [[[211, 0], [406, 98], [361, 271], [158, 190]], [[357, 466], [467, 489], [447, 587], [340, 568]], [[1337, 73], [1525, 0], [1560, 145], [1353, 216]], [[1226, 349], [1307, 309], [1334, 424], [1256, 457]]],
    tubes: [[350, 320, 460, 248], [1228, 3, 1337, 62], [1185, 546, 1283, 474]], cones: [[327, 412, 28], [1286, 610, 28]], glows: [[405, 284, 120, '#ff2a2a'], [1234, 510, 120, '#ff2a2a'], [60, 880, 170, '#ff1f2e']], glints: [], motes: 'ember' },
  mon: { screens: [[[211, 0], [406, 98], [361, 271], [158, 190]], [[357, 466], [467, 489], [447, 587], [340, 568]], [[1337, 73], [1525, 0], [1560, 145], [1353, 216]], [[1226, 349], [1307, 309], [1334, 424], [1256, 457]]],
    tubes: [[350, 320, 460, 248], [1228, 3, 1337, 62], [1185, 546, 1283, 474]], cones: [[327, 412, 28], [1286, 610, 28]], glows: [[172, 735, 150, '#2fa8ff'], [1490, 745, 150, '#2fa8ff']], glints: [[95, 745], [172, 722], [236, 742], [1430, 760], [1490, 732], [1562, 750], [215, 855], [1470, 846]], motes: 'gem' },
  tue: { screens: [[[160, 10], [408, 125], [359, 282], [118, 210]], [[363, 464], [472, 487], [451, 588], [342, 570]], [[1313, 115], [1550, 0], [1590, 200], [1337, 290]], [[1225, 357], [1306, 318], [1330, 420], [1255, 450]]],
    tubes: [[355, 322, 468, 245], [1258, 15, 1360, 75], [1178, 548, 1283, 474]], cones: [[327, 410, 30], [1288, 609, 27]], glows: [[490, 66, 130, '#ff9a2e'], [1185, 66, 130, '#ff9a2e']], glints: [[266, 662], [190, 700], [250, 845], [1410, 660], [1480, 700], [1400, 850]], motes: 'confetti' },
  wed: { screens: [[[205, 0], [404, 98], [357, 270], [147, 188]], [[372, 457], [480, 482], [462, 578], [358, 560]], [[1313, 98], [1525, 0], [1560, 145], [1338, 228]], [[1219, 345], [1312, 304], [1336, 407], [1242, 436]]],
    tubes: [[350, 320, 463, 248], [1228, 3, 1337, 62], [1170, 528, 1277, 463]], cones: [[329, 401, 27], [1302, 556, 27]], glows: [[1425, 670, 150, '#a63dff'], [200, 372, 110, '#a63dff']], glints: [[175, 318], [200, 366], [77, 372], [236, 334], [1440, 672], [1592, 640], [1240, 708], [1218, 822]], motes: 'gold' },
  thu: { screens: [[[190, 0], [406, 100], [359, 270], [137, 190]], [[363, 452], [475, 480], [456, 580], [350, 558]], [[1313, 98], [1533, 0], [1561, 153], [1342, 230]], [[1217, 338], [1312, 297], [1335, 407], [1246, 440]]],
    tubes: [[350, 318, 462, 248], [1226, 3, 1337, 62], [1172, 542, 1278, 466]], cones: [[330, 402, 27], [1299, 567, 30]], glows: [[297, 720, 130, '#ffb020'], [1300, 700, 110, '#ffb020'], [1440, 765, 110, '#ffb020']], glints: [[298, 658], [272, 752], [1300, 655], [1424, 708], [1500, 760], [394, 684]], motes: 'spark' },
  fri: { screens: [[[212, 0], [392, 95], [357, 262], [158, 182]], [[366, 440], [465, 462], [447, 565], [350, 548]], [[1388, 90], [1542, 0], [1566, 150], [1395, 217]], [[1210, 322], [1300, 282], [1322, 395], [1236, 425]]],
    tubes: [[370, 293, 462, 232], [1300, 5, 1388, 58], [1155, 528, 1268, 448]], cones: [[338, 377, 26], [1271, 580, 27]], glows: [[485, 60, 130, '#ff9a2e'], [1180, 62, 130, '#ff9a2e'], [265, 715, 170, '#ff1f2e'], [92, 595, 120, '#ff5ac8'], [1580, 595, 120, '#ff5ac8'], [1275, 150, 130, '#ff7ad9']], glints: [[1197, 125], [1295, 148], [1255, 195], [1328, 105], [1448, 652], [1360, 706], [1512, 706], [230, 680], [1288, 768]], motes: 'confetti' },
  sun: { screens: [[[205, 0], [394, 95], [355, 270], [146, 190]], [[340, 452], [444, 480], [430, 585], [327, 562]], [[1310, 90], [1500, 0], [1535, 150], [1333, 217]], [[1238, 345], [1328, 312], [1342, 420], [1252, 445]]],
    tubes: [], cones: [[311, 391, 26], [1333, 752, 48]], glows: [[1600, 170, 250, '#ffb54a']], glints: [], motes: 'dust', steam: [[438, 778], [1188, 778]] },
};
// Tuesday's painted wheels: centre, half axes, tilt.
export const WHEELS = [[141, 509, 88, 114, 144], [1537, 463, 101, 134, 37.7]];

// Coins used in bursts, the store and the lossback demo: public/coins/<name>.svg. The sixth one (usdt) is the coin that comes back.
export const COINS = ['btc', 'eth', 'sol', 'ltc', 'doge', 'usdt', 'bnb', 'xrp', 'trx', 'btc'];

// Full address, needed by link previews. Change this if the site moves to its own domain. Bump ?v= in Base.astro when og.jpg changes.
export const SITE = 'https://sahil2603.github.io/MRg-upgraded/';
