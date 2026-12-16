// 所有插圖都是原創 SVG：平塗、沒有外框線。主角是戴白色安全帽的小檸檬。
const C = { lemon:'#F9D54A', sea:'#2A769E', deep:'#2E5E7E', water:'#6DB7CC', sky:'#BFE3EC', cream:'#FFF9DF', sand:'#F6E3B4', stone:'#FBEFD2', coral:'#EE7F5B', peach:'#FAD9C8', leaf:'#7DB36B', mint:'#CBE5CC', grass:'#A9D3A0', ink:'#4A3F1C', tyre:'#34505F', road:'#8FA6B0', white:'#fff' };

// x 是中心，y 是腳底；o.cheer 舉手，o.sit 不畫腿和手
function lemon(x, y, s, o = {}) {
  const line = `fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"`;
  const limbs = o.sit ? '' : `<path ${line} d="M-14 -26V-6M14 -26V-6"/><ellipse cx="-17" cy="-5" rx="11" ry="6" fill="${C.coral}"/><ellipse cx="17" cy="-5" rx="11" ry="6" fill="${C.coral}"/>`
    + (o.cheer ? `<path ${line} d="M-36 -50Q-52 -56 -57 -74M36 -50Q52 -56 57 -74"/><circle cx="-57" cy="-76" r="7" fill="#fff"/><circle cx="57" cy="-76" r="7" fill="#fff"/>`
               : `<path ${line} d="M-36 -46Q-52 -40 -50 -26M36 -46Q52 -40 50 -26"/><circle cx="-50" cy="-24" r="7" fill="#fff"/><circle cx="50" cy="-24" r="7" fill="#fff"/>`);
  return `<g transform="translate(${x} ${y}) scale(${s})">${limbs}
    <path fill="${C.leaf}" d="M6 -88Q12 -112 34 -108Q30 -88 6 -86Z"/>
    <path fill="${C.lemon}" d="M-48 -50Q-46 -56 -38 -62Q-24 -84 0 -84Q24 -84 38 -62Q46 -56 48 -50Q46 -42 38 -38Q24 -18 0 -18Q-24 -18 -38 -38Q-46 -42 -48 -50Z"/>
    <path fill="#fff" d="M-42 -58Q-36 -92 0 -92Q36 -92 42 -58Q0 -66 -42 -58Z"/><path fill="${C.coral}" d="M-8 -91.500H8L11 -61.500Q0 -62.500 -11 -61.500Z"/>
    <circle cx="-15" cy="-47" r="3.600" fill="${C.ink}"/><circle cx="15" cy="-47" r="3.600" fill="${C.ink}"/><ellipse cx="-25" cy="-39" rx="6" ry="4" fill="#F5B25C"/><ellipse cx="25" cy="-39" rx="6" ry="4" fill="#F5B25C"/>
    <path fill="none" stroke="${C.ink}" stroke-width="3" stroke-linecap="round" d="M-7 -40Q0 -33 7 -40"/></g>`;
}
const ground = (c, y = 320) => `<path fill="${c}" d="M-400 ${y}H800V900H-400Z"/>`;
const sun = (x, y) => `<circle cx="${x}" cy="${y}" r="34" fill="${C.cream}"/>`;
const cloud = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" fill="#fff" d="M0 0Q-2 -24 22 -24Q34 -50 60 -38Q84 -44 88 -20Q108 -20 106 0Z"/>`;
const tree = (x, y) => `<path fill="#B98B5E" d="M${x - 4} ${y - 50}h8v50h-8z"/><ellipse cx="${x}" cy="${y - 84}" rx="32" ry="46" fill="${C.leaf}"/>`;
const cypress = (x, y, h) => `<path fill="${C.leaf}" d="M${x} ${y - h}C${x + 30} ${y - h / 2} ${x + 20} ${y} ${x} ${y}C${x - 20} ${y} ${x - 30} ${y - h / 2} ${x} ${y - h}Z"/>`;
const arch = (x, y, w, h, c = C.deep) => `<path fill="${c}" d="M${x} ${y}v${-(h - w / 2)}a${w / 2} ${w / 2} 0 0 1 ${w} 0v${h - w / 2}Z"/>`;
const waves = (y, x = -400) => `<path fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" d="M${x} ${y}${'q12 -10 24 0t24 0'.repeat(26)}"/>`;
const wheel = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.tyre}"/><circle cx="${x}" cy="${y}" r="${r * .5}" fill="${C.lemon}"/><circle cx="${x}" cy="${y}" r="${r * .2}" fill="${C.tyre}"/>`;
const car = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${lemon(-4, -34, .95, { sit: 1 })}
  <path fill="${C.deep}" d="M-148 -76h8v40h-8zM122 4H190V15H122Z"/><path fill="#fff" d="M-174 -94H-116V-74H-174Z"/>
  <path fill="${C.coral}" d="M-152 -40L-70 -80Q-54 -84 -48 -66L-40 -46H34L156 -16Q160 4 150 6H-152Z"/><path fill="#fff" d="M48 -34L150 -10V-3L44 -24Z"/>
  <circle cx="-10" cy="-20" r="19" fill="#fff"/><text x="-10" y="-12" text-anchor="middle" font-size="23" fill="${C.deep}">30</text>${wheel(-104, 2, 35)}${wheel(92, 4, 31)}</g>`;
const flag = (x, y, s = 1) => { let q = ''; for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) if ((r + c) % 2 === 0) q += `<rect x="${c * 20}" y="${r * 20}" width="20" height="20" fill="${C.deep}"/>`; return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-7" y="-6" width="8" height="180" rx="4" fill="${C.deep}"/><rect width="100" height="80" fill="#fff"/>${q}</g>`; };
const roofs = (xs, y) => xs.map(([x, w, h, c]) => `<path fill="${c}" d="M${x} ${y}v${-h}h${w}v${h}z"/><path fill="${C.coral}" d="M${x - 6} ${y - h}l${w / 2 + 6} -22l${w / 2 + 6} 22z"/>`).join('');

// 檸檬車隊的原創隊徽，座標範圍 200 x 200
const badge = () => `<circle cx="100" cy="98" r="88" fill="${C.sea}"/><circle cx="100" cy="98" r="76" fill="${C.sky}"/><path fill="${C.water}" d="M25 110Q62 96 100 110T175 110A76 76 0 0 1 25 110Z"/>
  ${lemon(100, 172, 1.3, { sit: 1 })}<path fill="${C.coral}" d="M18 146H182L170 167L182 188H18L30 167Z"/><text x="100" y="176" text-anchor="middle" font-size="${LANG === 'zh' ? 27 : 21}" fill="#fff">${T.team}</text>`;

// 路線圖：依經緯度簡化的義大利中北部，只畫這趟會到的地方
const routeMap = () => {
  const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#fff" stroke-width="3"/>`;
  const label = (x, y, t, a = 'start', size = 17) => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${a}" fill="#2B4A5C">${t}</text>`;
  return `<path fill="${C.stone}" d="M-400 -300H800V60L377 71Q330 92 293 86Q316 104 304 124Q284 140 291 163Q296 180 308 190Q340 204 363 225Q384 262 403 310Q440 350 800 420V900H420Q380 402 345 398Q310 388 290 365Q276 346 264 337Q240 330 223 315Q214 288 188 275Q184 250 177 229Q168 204 148 190Q124 168 97 165Q60 176 20 210Q-60 240 -400 240Z"/>
    <path fill="none" stroke="${C.coral}" stroke-width="4" stroke-dasharray="1 9" stroke-linecap="round" d="M232 212L236 248M237 158L206 152M237 158L268 178M112 92L128 66L122 36"/>
    <path fill="none" stroke="${C.sea}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" d="M304 350Q262 290 232 212L237 158Q176 112 112 92"/>
    ${dot(236, 248, 7, C.coral)}${dot(206, 152, 7, C.coral)}${dot(268, 178, 7, C.coral)}${dot(128, 66, 9, C.coral)}${dot(122, 36, 7, C.coral)}
    ${dot(304, 350, 13, C.sea)}${dot(232, 212, 12, C.sea)}${dot(237, 158, 12, C.sea)}${dot(112, 92, 13, C.sea)}
    ${label(323, 356, T.places.rome, 'start', 21)}${label(216, 218, T.places.florence, 'end', 19)}${label(256, 153, T.places.bologna, 'start', 19)}${label(92, 99, T.places.milan, 'end', 21)}
    ${label(223, 255, T.places.siena, 'end')}${label(194, 157, T.places.maranello, 'end', 15)}${label(282, 184, T.places.imola)}${label(143, 72, T.places.monza)}${label(136, 42, T.places.como)}
    <g transform="translate(88 330)">${lemon(0, 14, .95, { sit: 1 })}<path fill="${C.coral}" d="M-58 0H58L42 28H-42Z"/><path fill="#fff" d="M-58 0H58L54 6H-54Z"/></g><path fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" d="M20 370q10 -8 20 0t20 0t20 0t20 0t20 0t20 0"/>`;
};

const SCENES = {
  map: routeMap,
  badge: () => cloud(-20, 110, .9) + cloud(330, 80, .9) + ground(C.water, 300) + waves(340) + flag(34, 120, .9) + flag(290, 120, .9) + `<g transform="translate(70 52) scale(1.3)">${badge()}</g>`,
  plane: () => cloud(290, 70, .8) + cloud(-30, 250, .9) + ground(C.water, 300) + waves(328) + `<path fill="${C.sand}" d="M40 440Q170 326 420 330H800V900H40Z"/>
    <g transform="translate(-14 -40)"><path fill="#fff" d="M50 150L22 92H62L104 138H300Q362 142 366 172Q360 202 300 204H110Q58 200 50 150Z"/><path fill="${C.coral}" d="M22 92H62L84 116H34ZM176 178H244L188 258H152Z"/>${[130, 170, 210, 250].map(x => `<circle cx="${x}" cy="160" r="9" fill="${C.water}"/>`).join('')}<path fill="${C.water}" d="M306 152H342Q354 160 358 168H306Z"/></g>` + lemon(280, 372, 1.6, { cheer: 1 }),
  colosseum: () => cloud(20, 70, .8) + ground(C.sand) + `<path fill="${C.stone}" d="M20 320V150L84 130V92H310L380 150V320Z"/><path fill="${C.sand}" d="M20 232H380v8H20ZM34 152H380v8H20z"/>` + [40, 96, 152, 208, 264, 320].map(x => arch(x, 320, 38, 62, C.water) + arch(x, 226, 34, 48, C.water)).join('') + lemon(270, 372, 1.8),
  dome: () => cloud(290, 90, .8) + ground(C.grass) + `<path fill="${C.stone}" d="M40 320V226H340V320Z"/><path fill="${C.water}" d="M100 190Q106 88 180 80Q254 88 260 190Z"/><path fill="${C.sea}" d="M146 88q-16 40-16 102h8q0-60 16-104zM214 88q16 40 16 102h-8q0-60-16-104zM176 78h8v112h-8z"/><path fill="${C.stone}" d="M88 190H272V226H88Z"/><path fill="${C.coral}" d="M176 34h8v48h-8zM166 46h28v7h-28z"/>` + [58, 106, 154, 220].map(x => arch(x, 320, 32, 62, C.sea)).join('') + lemon(280, 372, 1.75),
  florence: () => ground(C.grass) + `<path fill="${C.stone}" d="M36 320V92H94V320ZM112 320V216H380V320Z"/><path fill="${C.coral}" d="M26 92L65 50L104 92ZM126 216Q132 112 226 92Q320 112 326 216Z"/>${arch(52, 150, 26, 40, C.sea)}${arch(52, 220, 26, 40, C.sea)}${arch(140, 320, 32, 60, C.sea)}<path fill="${C.stone}" d="M212 94V58H240V94ZM222 94h8v122h-8zM176 112q-14 44-14 104h8q0-60 16-108zM276 112q14 44 14 104h-8q0-60-16-108z"/>` + lemon(286, 372, 1.75),
  hills: () => sun(320, 80) + `<path fill="${C.sand}" d="M-400 260Q-100 180 90 240T420 220T800 250V900H-400Z"/>` + cypress(40, 262, 140) + cypress(92, 270, 170) + `<path fill="${C.stone}" d="M272 240V176H352V240Z"/><path fill="${C.coral}" d="M260 180L312 138L364 180Z"/>${arch(298, 240, 28, 40, C.sea)}<path fill="${C.grass}" d="M-400 320Q0 270 220 318T800 300V900H-400Z"/>` + lemon(196, 374, 1.75),
  bologna: () => cloud(280, 80, .8) + ground(C.sand) + `<path fill="${C.coral}" d="M70 320L82 46H134L138 320Z"/><path fill="#F3A588" d="M164 320L184 130H228L220 320Z"/>${arch(96, 110, 22, 34, C.stone)}${arch(195, 186, 20, 32, C.stone)}<path fill="${C.stone}" d="M-400 320V236H800V320Z"/>` + [-84, -20, 44, 108, 172, 236, 300, 364, 428].map(x => arch(x, 320, 48, 66, C.water)).join('') + lemon(286, 372, 1.75),
  ferrari: () => cloud(40, 84, .8) + ground(C.grass, 300) + `<path fill="${C.stone}" d="M40 300V170H360V300Z"/><path fill="${C.coral}" d="M24 124H376V176H24Z"/><path fill="#fff" d="${[24, 112, 200, 288].map(x => `M${x + 44} 124h44v52h-44z`).join('')}"/>` + ground(C.road, 318) + car(200, 340, 1),
  imola: () => sun(70, 74) + `<path fill="${C.grass}" d="M-400 210Q60 120 250 190T800 170V900H-400Z"/><path fill="none" stroke="${C.road}" stroke-width="72" d="M-60 392Q90 250 210 310T480 196"/><path fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="20 22" d="M-60 392Q90 250 210 310T480 196"/>` + tree(330, 190) + tree(50, 250) + car(206, 300, .74),
  train: () => cloud(250, 90, .9) + ground(C.grass, 296) + `<path fill="${C.road}" d="M-400 296H800v10H-400z"/><path fill="${C.sea}" d="M-400 180H270Q352 194 380 266Q382 290 352 290H-400Z"/><path fill="#fff" d="M-400 256H376l4 12H-400z"/><path fill="${C.sky}" d="M286 206Q326 214 344 242H286Z"/>${[-60, 30, 120, 210].map(x => `<rect x="${x}" y="206" width="58" height="36" rx="8" fill="${C.sky}"/>`).join('')}` + lemon(120, 372, 1.7, { cheer: 1 }),
  practice: () => cloud(20, 80, .8) + ground(C.grass, 290) + [14, 72, 330, 388].map(x => tree(x, 290)).join('') + `<path fill="${C.stone}" d="M104 290V150H296V290Z"/><path fill="${C.coral}" d="M90 116H310V158H90Z"/>` + lemon(154, 272, .86, { cheer: 1 }) + lemon(248, 272, .86, { cheer: 1 }) + `<path fill="${C.sea}" d="M90 254H310V292H90Z"/>` + ground(C.road, 314) + car(206, 350, .78),
  quali: () => cloud(-30, 190, .8) + cloud(330, 210, .8) + ground(C.road, 300) + `<path fill="${C.deep}" d="M96 120h8v180h-8zM296 120h8v180h-8z"/><rect x="60" y="48" width="280" height="84" rx="18" fill="${C.deep}"/>${[104, 152, 200, 248, 296].map(x => `<circle cx="${x}" cy="90" r="18" fill="${C.coral}"/>`).join('')}` + car(200, 332, 1.05),
  podium: () => { const bits = [[30, 60], [90, 30], [150, 70], [262, 40], [330, 74], [372, 30], [58, 250], [352, 240]]; return bits.map(([x, y], i) => `<rect x="${x}" y="${y}" width="13" height="13" rx="3" transform="rotate(${i * 25} ${x} ${y})" fill="${[C.coral, C.sea, C.leaf][i % 3]}"/>`).join('') + ground(C.grass) + flag(28, 110, .95) + `<path fill="${C.stone}" d="M40 320V278H140V320ZM260 320V290H360V320Z"/><path fill="${C.sea}" d="M136 320V246H264V320Z"/><text x="200" y="302" text-anchor="middle" font-size="54" fill="#fff">1</text>` + lemon(200, 248, 1.45, { cheer: 1 }) + `<path fill="#E9B52F" d="M300 170H352V194Q348 228 326 230Q304 228 300 194ZM318 228h16v18h-16zM306 244h40v12h-40z"/><path fill="none" stroke="#E9B52F" stroke-width="7" d="M300 180H286Q286 206 306 208M352 180H366Q366 206 346 208"/>`; },
  lake: () => sun(330, 74) + `<path fill="${C.leaf}" d="M-400 230L40 92L150 216L246 120L400 240L800 130V900H-400Z"/>` + roofs([[18, 34, 34, C.stone], [62, 30, 48, C.peach], [320, 34, 40, C.stone]], 250) + ground(C.water, 248) + lemon(200, 318, 1.7, { sit: 1 }) + `<path fill="${C.coral}" d="M70 276H330L292 338H112Z"/><path fill="#fff" d="M70 276H330L323 288H78Z"/>` + waves(364),
  home: () => cloud(20, 90, .9) + ground(C.sand, 304) + `<g transform="translate(-14 10)"><path fill="#fff" d="M250 106L232 64H262L290 98H356Q382 102 384 116Q380 130 356 132H288Q256 130 250 106Z"/><path fill="${C.coral}" d="M306 116H340L306 160H288Z"/></g>` + lemon(150, 370, 1.9, { cheer: 1 }) + `<path fill="none" stroke="${C.deep}" stroke-width="8" d="M290 244V210H334V244"/><rect x="260" y="240" width="104" height="114" rx="16" fill="${C.sea}"/><path fill="${C.water}" d="M284 240h10v114h-10zM330 240h10v114h-10z"/><circle cx="312" cy="296" r="13" fill="${C.lemon}"/>`,
};
function badgeSvg() {
  return `<svg class="badge" viewBox="8 6 184 186" aria-hidden="true" focusable="false">${badge()}</svg>`;
}
function scene(name) {
  return `<svg viewBox="0 0 400 420" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">${SCENES[name]()}</svg>`;
}
