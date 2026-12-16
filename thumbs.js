// 每個地點的原創縮圖，畫布 100 x 100，沿用 art.js 的顏色與零件
const tR = (x, y, w, h, c, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const tP = (d, c) => `<path fill="${c}" d="${d}"/>`;
const tO = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const tL = (d, c, w = 3) => `<path fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;
const tSmall = (x, y, s, art) => `<g transform="translate(${x} ${y}) scale(${s})">${art}</g>`;
const tTrain = (c, y = 76, stripe = C.white) => tP(`M0 ${y - 30}H62Q84 ${y - 26} 92 ${y - 8}Q94 ${y} 86 ${y}H0Z`, c) + tR(0, y - 9, 91, 3, stripe) + [4, 22, 40].map(x => tR(x, y - 23, 13, 10, C.sky, 3)).join('') + tP(`M62 ${y - 23}Q74 ${y - 21} 80 ${y - 13}H62Z`, C.sky) + tR(0, y + 2, 100, 3, C.tyre);
const tPlane = (x, y, s) => tSmall(x, y, s, `<path fill="#fff" d="M50 150L22 92H62L104 138H300Q362 142 366 172Q360 202 300 204H110Q58 200 50 150Z"/><path fill="${C.coral}" d="M176 178H244L188 258H152ZM22 92H62L84 116H34Z"/>`);
const tPlate = inner => tO(50, 54, 38, C.white) + tO(50, 54, 29, '#EAF3F5') + inner;
const tSky = C.sky;

// 每筆：[背景色, 圖]
const THUMBS = {
  // 第 1 天
  fiumicino: [tSky, () => tPlane(22, -8, .2) + tR(0, 78, 100, 22, C.grass) + tTrain(C.leaf, 82)],
  pantheon: [C.peach, () => tP('M18 44Q22 18 50 18T82 44Z', C.sand) + tR(14, 42, 72, 40, C.stone) + tP('M20 50L50 32L80 50Z', '#E8CF9B') + tR(20, 50, 60, 4, '#E8CF9B') + tR(42, 58, 16, 24, C.deep) + [22, 33, 61, 72].map(x => tR(x, 54, 6, 28, C.white)).join('') + tR(8, 82, 84, 18, C.sand)],
  trevi: [C.mint, () => tR(12, 18, 76, 48, C.stone) + arch(38, 62, 24, 38, C.sea) + tO(50, 40, 5, C.white) + tP('M44 62L46 46H54L56 62Z', C.white) + [17, 28, 66, 77].map(x => tR(x, 26, 6, 38, C.white)).join('') + tR(8, 14, 84, 6, '#E8CF9B') + tP('M4 66H96V100H4Z', C.water) + tL('M44 62Q40 70 40 78M56 62Q60 70 60 78', C.white) + tL('M10 86q6-5 12 0t12 0t12 0t12 0t12 0t12 0', C.white) + tO(74, 76, 4, C.lemon)],
  // 第 2 天
  colosseum: [tSky, () => tP('M8 84V40L28 34V22H78L94 40V84Z', C.stone) + [12, 28, 44, 60, 76].map(x => arch(x, 58, 11, 15, C.water) + arch(x, 82, 11, 18, C.water)).join('') + tR(8, 60, 86, 3, '#E8CF9B') + tR(0, 84, 100, 16, C.sand)],
  forum: [C.peach, () => tO(78, 26, 10, C.cream) + tR(0, 78, 100, 22, C.grass) + tR(14, 26, 44, 8, '#E8CF9B') + [16, 31, 46].map(x => tR(x, 34, 8, 44, C.stone) + tR(x - 2, 34, 12, 4, C.white)).join('') + tR(70, 52, 8, 26, C.stone) + tP('M82 78l4-14h8l2 14z', C.stone) + tR(10, 78, 52, 5, '#E8CF9B')],
  circus: [C.sand, () => `<ellipse cx="50" cy="54" rx="44" ry="30" fill="${C.grass}"/><ellipse cx="50" cy="54" rx="34" ry="20" fill="#D9A873"/><ellipse cx="50" cy="54" rx="20" ry="7" fill="${C.grass}"/>` + tP('M50 54l-3-22h6z', C.white) + tO(26, 66, 6, C.deep) + tO(26, 66, 2, C.lemon) + tP('M20 62Q24 50 34 54L32 64Z', C.coral) + cypress(88, 34, 24) + cypress(12, 30, 22)],
  // 第 3 天
  sistine: [C.deep, () => tP('M10 100V50Q10 10 50 10T90 50V100Z', C.stone) + tP('M20 100V52Q20 20 50 20T80 52V100Z', C.water) + [[34, 40, C.coral], [50, 32, C.lemon], [66, 40, C.peach], [30, 56, C.lemon], [70, 56, C.coral]].map(([x, y, c]) => tO(x, y, 6, c)).join('') + tR(40, 60, 20, 40, C.stone) + tR(46, 70, 8, 30, C.deep)],
  stpeter: [tSky, () => tP('M28 46Q30 18 50 16T72 46Z', C.water) + tL('M50 16V46M40 20Q36 32 36 46M60 20Q64 32 64 46', C.sea, 2) + tR(48, 6, 4, 12, C.coral) + tR(44, 9, 12, 3, C.coral) + tR(24, 46, 52, 8, C.white) + tR(10, 54, 80, 28, C.stone) + [16, 30, 45, 60, 74].map(x => arch(x, 82, 10, 20, C.sea)).join('') + tR(0, 82, 100, 18, C.sand)],
  pasta: [C.mint, () => tPlate(tL('M32 56Q38 40 50 46T68 54M34 62Q44 50 54 56T68 62M36 50Q50 34 64 48M40 68Q52 58 62 68', '#F3D27A', 5) + [[44, 48], [58, 52], [50, 62], [40, 60], [62, 64]].map(([x, y]) => tO(x, y, 1.6, C.ink)).join('')) + tL('M90 24V84M86 14V24Q86 28 90 28T94 24V14', C.tyre, 3)],
  // 第 4 天
  railtuscany: [tSky, () => tP('M0 60Q26 34 56 50T100 40V100H0Z', C.grass) + tTrain(C.coral, 82) + cypress(84, 50, 26)],
  uffizi: [C.peach, () => tR(8, 8, 84, 74, '#C99A55', 3) + tR(15, 15, 70, 60, C.water) + tP('M15 60Q40 50 85 62V75H15Z', C.grass) + tP('M34 66Q50 78 66 66Q70 54 50 52Q30 54 34 66Z', C.peach) + lemon(50, 73, .42, { sit: 1 }) + tR(34, 87, 32, 6, C.white, 2)],
  sunset: ['#F8BE9B', () => tO(66, 42, 15, C.lemon) + tP('M0 70V58H14V50H26V58H34Q36 34 50 32Q64 34 66 58H78V64H100V70Z', C.sea) + tR(48, 24, 4, 10, C.sea) + tR(82, 32, 7, 34, C.sea) + tR(0, 68, 100, 14, C.water) + tP('M0 82H100V100H0Z', C.leaf) + tL('M58 75h18M62 79h10', C.lemon, 2)],
  // 第 5 天
  bus: [C.mint, () => tP('M0 58Q40 36 100 54V100H0Z', C.grass) + tR(0, 80, 100, 20, C.road) + tR(12, 38, 74, 42, C.sea, 8) + [18, 35, 52].map(x => tR(x, 45, 14, 14, C.sky, 3)).join('') + tR(69, 45, 17, 18, C.sky, 3) + tR(12, 65, 74, 4, C.lemon) + wheel(30, 81, 8) + wheel(70, 81, 8)],
  campo: [tSky, () => tR(60, 10, 10, 56, C.coral) + tR(57, 8, 16, 10, C.stone) + tR(18, 42, 64, 26, '#E39A72') + tP('M30 42V34H54V42Z', '#E39A72') + [22, 34, 46, 72].map(x => arch(x, 60, 7, 12, C.deep)).join('') + tP('M6 68H94Q86 100 50 100T6 68Z', C.sand) + tL('M50 68V98M34 68L42 97M66 68L58 97M20 68L32 92M80 68L68 92', '#E0BC84', 2)],
  steak: [C.peach, () => tR(8, 28, 84, 56, '#C18F5F', 12) + tP('M24 58Q22 36 46 38Q76 34 80 54Q78 74 56 72Q28 80 24 58Z', '#8C4A3A') + tP('M30 58Q30 44 46 45Q68 42 72 54Q70 66 54 65Q32 70 30 58Z', '#D9705F') + tL('M42 48V62M36 49H50', C.cream, 5) + tL('M74 78Q82 68 88 72', C.leaf, 4)],
  // 第 6 天
  railtunnel: [tSky, () => tP('M0 100V40Q24 8 50 20T100 34V100Z', C.leaf) + arch(22, 84, 56, 56, C.deep) + tP('M34 82V56Q36 42 50 42T66 56V82Z', C.coral) + tP('M39 60V56Q41 48 50 48T61 56V60Z', C.sky) + tO(41, 70, 3, C.lemon) + tO(59, 70, 3, C.lemon) + tP('M26 84H74L88 100H12Z', C.road)],
  towers: [C.mint, () => tP('M26 84L31 10H47L50 84Z', C.coral) + tP('M60 84L70 40H84L78 84Z', '#E39A72') + arch(35, 28, 8, 12, C.deep) + arch(72, 54, 7, 10, C.deep) + tR(0, 70, 100, 16, C.stone) + [2, 18, 34, 50, 66, 82].map(x => arch(x, 86, 12, 13, C.sea)).join('') + tR(0, 86, 100, 14, C.sand)],
  ragu: [tSky, () => tPlate([44, 50, 56, 62].map(y => tL(`M28 ${y}Q40 ${y - 8} 50 ${y}T72 ${y}`, '#F3D27A', 5)).join('') + tP('M36 50Q38 38 50 40T64 50Q60 60 50 58T36 50Z', '#B9503C') + tL('M50 42Q54 32 62 34Q60 42 50 42', C.leaf, 3))],
  // 第 7 天
  enzo: [tSky, () => tP('M4 80Q10 34 52 32T96 72V80Z', C.lemon) + tP('M14 80Q22 52 54 50T88 74V80Z', C.water) + tL('M36 80V56M54 80V50M72 80V57', C.white, 2) + tR(0, 80, 100, 20, C.grass)],
  redcar: [C.stone, () => tR(0, 72, 100, 28, C.road) + tR(6, 10, 88, 8, C.coral) + [16, 38, 60, 82].map(x => tO(x, 14, 2.5, C.white)).join('') + tSmall(48, 78, .25, car(0, 0, 1))],
  vinegar: [C.peach, () => tP('M34 88V50Q34 40 42 36V18H54V36Q62 40 62 50V88Q62 92 58 92H38Q34 92 34 88Z', '#5B3A33') + tR(40, 10, 16, 10, C.coral, 2) + tR(34, 54, 28, 22, C.cream) + tO(48, 65, 6, C.leaf) + tP('M74 60Q84 74 74 80Q64 74 74 60Z', '#5B3A33') + tR(20, 92, 64, 4, '#C18F5F', 2)],
  // 第 8 天
  imola: [C.grass, () => tL('M22 78Q10 50 28 34T54 38T82 26Q94 50 74 62T50 70T22 78Z', C.road, 13) + tL('M22 78Q10 50 28 34T54 38T82 26Q94 50 74 62T50 70T22 78Z', C.white, 1.5) + tSmall(48, 34, .09, car(0, 0, 1)) + tR(46, 64, 4, 13, C.white)],
  flowers: [C.mint, () => tR(0, 74, 100, 26, C.grass) + tree(20, 74).replace('<ellipse', '<ellipse transform="translate(0 6)"') + tR(46, 60, 36, 22, C.stone, 3) + tP('M58 60V38H70V60Z', '#9AA7A8') + tO(64, 32, 8, C.lemon) + tR(57, 31, 14, 4, C.leaf) + [[42, 82, C.coral], [52, 86, C.lemon], [62, 83, C.white], [73, 87, C.coral], [84, 82, C.lemon]].map(([x, y, c]) => tL(`M${x} ${y}V${y + 10}`, C.leaf, 2) + tO(x, y, 5, c)).join('')],
  rest: [C.deep, () => tP('M76 12A14 14 0 1 0 90 32A12 12 0 0 1 76 12Z', C.cream) + [[18, 18], [40, 12], [54, 28]].map(([x, y]) => tO(x, y, 1.8, C.cream)).join('') + tR(8, 44, 6, 44, '#C18F5F', 2) + tR(12, 66, 80, 16, '#C18F5F', 3) + tR(16, 56, 22, 12, C.white, 5) + lemon(38, 72, .42, { sit: 1 }) + tP('M44 70Q50 54 92 58V74H44Z', C.water)],
  // 第 9 天
  railmilan: [C.peach, () => tP('M0 64L20 44L36 56L60 34L84 54L100 44V100H0Z', '#B5C9D3') + tP('M14 50L20 44L26 49ZM52 41L60 34L69 41Z', C.white) + tTrain(C.sea, 82, C.lemon)],
  supper: [tSky, () => tP('M14 84V50L42 30L70 50V84Z', '#D98A66') + tP('M50 50Q52 28 68 28T88 50Z', '#E39A72') + tR(48, 50, 42, 34, '#C97A58') + arch(36, 84, 13, 24, C.deep) + tO(42, 50, 5, C.white) + [54, 66, 78].map(x => arch(x, 68, 7, 12, C.cream)).join('') + tR(0, 84, 100, 16, C.sand)],
  duomo: [tSky, () => tP('M8 84V56L26 44L50 26L74 44L92 56V84Z', C.white) + [8, 22, 36, 50, 64, 78, 92].map((x, i) => tP(`M${x - 3} 84V${[50, 38, 28, 16, 28, 38, 50][i]}L${x} ${[40, 28, 18, 4, 18, 28, 40][i]}L${x + 3} ${[50, 38, 28, 16, 28, 38, 50][i]}V84Z`, '#E9D9D2')).join('') + arch(44, 84, 12, 24, C.sea) + arch(26, 84, 8, 16, C.sea) + arch(66, 84, 8, 16, C.sea) + tO(50, 48, 5, C.coral) + tR(0, 84, 100, 16, C.sand)],
  // 第 10 天
  railpark: [C.mint, () => tSmall(0, 70, .6, tree(22, 0) + tree(76, 0) + tree(134, 0)) + tR(0, 70, 100, 30, C.grass) + tTrain(C.leaf, 84, C.lemon)],
  practice: [tSky, () => tR(0, 66, 100, 34, C.road) + tR(0, 62, 100, 5, C.coral) + [10, 30, 50, 70, 90].map(x => tR(x, 62, 10, 5, C.white)).join('') + tL('M4 30H30M0 42H22M8 54H26', C.white, 3) + tSmall(56, 80, .24, car(0, 0, 1))],
  banking: [tSky, () => tP('M0 40Q50 18 100 26V100H0Z', C.leaf) + tP('M0 100V78Q50 70 100 30V62Q60 92 40 100Z', '#A9B4B8') + tL('M0 88Q54 80 100 46', C.white, 2) + tL('M0 76Q50 68 100 28', C.tyre, 3) + [[30, 68], [58, 56], [82, 40]].map(([x, y]) => tL(`M${x} ${y + 3}V${y - 6}`, C.tyre, 2)).join('')],
  // 第 11 天
  ticket: [C.mint, () => `<g transform="rotate(-12 50 50)">` + tP('M10 32H90V44A7 7 0 0 0 90 58V70H10V58A7 7 0 0 0 10 44Z', C.coral) + tL('M68 36V66', C.cream, 2).replace('<path', '<path stroke-dasharray="1 6"') + tSmall(38, 58, .16, car(0, 0, 1)).replaceAll(C.coral, C.cream) + tR(74, 46, 8, 3, C.cream) + tR(74, 53, 8, 3, C.cream) + '</g>'],
  lights: [tSky, () => tR(8, 26, 84, 32, C.deep, 8) + [20, 35, 50, 65, 80].map(x => tO(x, 42, 6, C.coral)).join('') + tR(24, 58, 4, 26, C.deep) + tR(72, 58, 4, 26, C.deep) + tR(0, 84, 100, 16, C.road) + tR(44, 90, 12, 3, C.white)],
  pizza: [C.sand, () => tO(50, 52, 38, '#D99A55') + tO(50, 52, 32, '#E9694F') + [[38, 40], [60, 36], [66, 58], [46, 66], [32, 58], [52, 50]].map(([x, y]) => tO(x, y, 6, C.cream)).join('') + [[50, 34], [40, 54], [60, 70], [72, 46]].map(([x, y]) => tP(`M${x - 5} ${y}Q${x} ${y - 6} ${x + 6} ${y}Q${x} ${y + 5} ${x - 5} ${y}Z`, C.leaf)).join('')],
  // 第 12 天
  morning: ['#FBD9B5', () => tL('M50 12V4M22 22L16 16M78 22L84 16', C.coral, 4) + tO(50, 54, 33, C.sea) + tO(50, 54, 26, C.white) + tL('M50 54L34 63M50 54V34', C.deep, 5) + tO(50, 54, 4, C.coral) + tO(26, 24, 8, C.coral) + tO(74, 24, 8, C.coral) + tL('M30 82L24 92M70 82L76 92', C.deep, 5)],
  race: [C.lemon, () => tSmall(22, 14, .62, flag(0, 0)) + tR(0, 78, 100, 22, C.road) + tSmall(56, 86, .2, car(0, 0, 1))],
  podium: [C.peach, () => tR(8, 70, 28, 30, C.stone) + tR(64, 76, 28, 24, C.stone) + tR(34, 56, 32, 44, C.sea) + `<text x="50" y="84" text-anchor="middle" font-size="22" fill="#fff">1</text>` + lemon(50, 57, .42, { cheer: 1 }) + [[14, 20, C.sea], [26, 36, C.coral], [78, 18, C.leaf], [88, 40, C.coral], [60, 8, C.sea]].map(([x, y, c]) => tR(x, y, 5, 5, c, 1)).join('')],
  // 第 13 天
  varenna: [tSky, () => tP('M0 60L34 18L62 52L80 34L100 54V80H0Z', C.leaf) + [[12, 46, C.coral], [28, 38, C.lemon], [44, 44, C.peach], [60, 50, C.coral]].map(([x, y, c]) => tR(x, y, 14, 72 - y, c) + tP(`M${x - 2} ${y}L${x + 7} ${y - 8}L${x + 16} ${y}Z`, '#B9503C') + tR(x + 5, y + 8, 4, 6, C.white)).join('') + tR(0, 72, 100, 28, C.water) + tL('M10 84q6-5 12 0t12 0t12 0M50 92q6-5 12 0t12 0t12 0', C.white)],
  ferry: [C.peach, () => tP('M0 56L26 30L50 50L74 26L100 50V66H0Z', C.leaf) + tR(0, 62, 100, 38, C.water) + tR(26, 46, 44, 12, C.white, 3) + tR(38, 36, 20, 10, C.sea, 2) + [31, 42, 53].map(x => tR(x, 49, 7, 5, C.water, 1)).join('') + tP('M14 58H86L76 76H24Z', C.white) + tP('M18 66H82L76 76H24Z', C.coral) + tL('M8 86q6-5 12 0t12 0t12 0t12 0t12 0t12 0', C.white)],
  navigli: ['#F8BE9B', () => tR(0, 28, 26, 46, C.coral) + tR(26, 20, 20, 54, C.lemon) + tR(60, 24, 18, 50, C.peach) + tR(78, 32, 22, 42, '#E39A72') + [[6, 38], [16, 38], [32, 30], [66, 34], [84, 42]].map(([x, y]) => tR(x, y, 5, 8, C.deep, 1)).join('') + tP('M0 74L46 66H60L100 74V100H0Z', C.water) + tL('M8 78Q50 46 92 78', C.deep, 5) + tL('M30 90h14M56 94h16', C.white, 2)],
  // 第 14 天
  espresso: [C.mint, () => `<ellipse cx="46" cy="80" rx="36" ry="7" fill="#fff"/>` + tP('M20 44H72V56Q72 76 46 76T20 56Z', C.coral) + tL('M72 50Q88 48 84 60T68 66', C.coral, 5) + `<ellipse cx="46" cy="44" rx="26" ry="6" fill="#6B4434"/>` + tL('M36 32Q30 24 36 16M50 32Q44 24 50 16', C.white, 3)],
  malpensa: [C.water, () => cloud(4, 92, .5) + cloud(52, 30, .36) + tPlane(8, 18, .22)],
};
const thumb = id => `<svg class="thumb" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><rect width="100" height="100" fill="${THUMBS[id][0]}"/>${THUMBS[id][1]()}</svg>`;
