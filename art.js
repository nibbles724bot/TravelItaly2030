// 所有插圖都是原創 SVG。主角「可可」是焦糖色的賽車手兔：耳朵被風吹往後，戴護目鏡，穿 30 號紅色賽車服。
const C = { red:'#D93A2B', yellow:'#FFD65C', blue:'#A3CDEA', green:'#A9D3A0', white:'#fff', black:'#3A2C2A', brown:'#E0BC98', sky:'#D6EDF8', road:'#8E868C', fur:'#EDBE8E', cream:'#FFF4E2', cocoa:'#8F5E48' };

const eye = x => `<g stroke="none"><ellipse cx="${x}" cy="2" rx="5.5" ry="7.5" fill="${C.black}"/></g>`;
const ears = `<path fill="${C.fur}" d="M-32 -28C-36 -78 -6 -112 40 -116C54 -117 56 -104 46 -96C18 -78 8 -58 4 -34Z"/><path fill="${C.cocoa}" d="M20 -112Q30 -115 40 -116C54 -117 56 -104 46 -96Q36 -89 29 -82Z"/>
  <path fill="${C.fur}" d="M4 -34C14 -66 44 -84 82 -80C95 -78 94 -65 83 -60C58 -52 44 -38 38 -16Z"/><path fill="${C.cocoa}" d="M62 -82Q72 -82 82 -80C95 -78 94 -65 83 -60Q74 -57 66 -52Z"/>`;
const headShape = 'M0 -47C40 -47 60 -26 60 4C60 34 38 47 0 47C-38 47 -60 34 -60 4C-60 -26 -40 -47 0 -47Z';
const roundel = (x, y, r, n = 30) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.yellow}" stroke-width="4"/><text x="${x}" y="${y + r * .42}" text-anchor="middle" font-size="${r * 1.2}" fill="${C.black}" stroke="none">${n}</text>`;

// color 是賽車服的顏色；helmet 是安全帽；sit 坐著時不畫腿
function racer(x, y, s, color, o = {}) {
  const head = o.helmet
    ? `<path fill="${o.helmet}" d="${headShape}"/><path fill="${C.fur}" d="M-46 -14H46Q54 4 44 22H-44Q-54 4 -46 -14Z"/>${eye(-19)}${eye(19)}`
    : `<path fill="${C.fur}" d="${headShape}"/><ellipse cx="0" cy="24" rx="29" ry="18" fill="${C.cream}" stroke="none"/>${eye(-25)}${eye(25)}
       <path fill="${C.cocoa}" stroke="none" d="M-8 13H8Q8 20 0 24Q-8 20 -8 13Z"/><path fill="none" stroke-width="4" d="M-10 28Q0 36 10 28"/>
       <path fill="none" stroke="${C.cocoa}" stroke-width="9" d="M-52 -22Q0 -42 52 -22"/><g fill="${C.sky}"><ellipse cx="-20" cy="-35" rx="20" ry="14"/><ellipse cx="20" cy="-35" rx="20" ry="14"/></g>`;
  const arm = o.cheer
    ? `<path fill="${color}" d="M-30 48L-72 20L-84 38L-40 78Z"/><circle cx="-82" cy="24" r="13" fill="${C.fur}"/>`
    : `<path fill="${color}" d="M-30 46Q-62 62 -70 92L-50 100L-34 80Z"/><circle cx="-61" cy="102" r="13" fill="${C.fur}"/>`;
  const legs = o.sit ? '' : `<path fill="${color}" d="M-38 104H-4V132H-38ZM4 104H38V132H4Z"/><path fill="${C.black}" d="M-46 144Q-46 130 -32 130H-4V144ZM46 144Q46 130 32 130H4V144Z"/><circle cx="-50" cy="100" r="13" fill="${C.cream}"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">${legs}${arm}<g transform="scale(-1 1)">${arm}</g><path fill="${color}" d="M-30 36Q-46 70 -42 114H42Q46 70 30 36Z"/>${o.sit ? '' : roundel(0, 80, 20)}${ears}${head}</g>`;
}
const hero = (x, footY, s, o) => racer(x, footY - 144 * s, s, C.red, o);
const ground = (c, y = 320) => `<path fill="${c}" d="M-400 ${y}H800V800H-400Z"/>`;
const sun = (x, y, c = C.yellow) => `<circle cx="${x}" cy="${y}" r="32" fill="${c}"/>`;
const tree = (x, y, c = C.green) => `<path d="M${x} ${y}v-50"/><ellipse cx="${x}" cy="${y - 85}" rx="32" ry="46" fill="${c}"/>`;
const cypress = (x, y, h = 130) => `<path fill="${C.green}" d="M${x} ${y - h}C${x + 32} ${y - h / 2} ${x + 22} ${y} ${x} ${y}C${x - 22} ${y} ${x - 32} ${y - h / 2} ${x} ${y - h}Z"/>`;
const arch = (x, y, w, h, c = C.black) => `<path fill="${c}" d="M${x} ${y}v${-(h - w / 2)}a${w / 2} ${w / 2} 0 0 1 ${w} 0v${h - w / 2}Z"/>`;
const wheel = (x, y, r = 30) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.black}"/><circle cx="${x}" cy="${y}" r="${r * .62}" fill="none" stroke="${C.yellow}" stroke-width="4"/><circle cx="${x}" cy="${y}" r="${r * .22}" fill="#fff" stroke="none"/>`;
const car = (x, y, s, c = C.red) => `<g transform="translate(${x} ${y}) scale(${s})">${racer(-2, -84, .5, C.red, { helmet: C.yellow, sit: 1 })}
  <path fill="${c}" d="M-150 -40L-60 -86Q-46 -90 -40 -70L-34 -46H30L156 -16V4H-150Z"/><path fill="#fff" d="M-174 -92H-118V-72H-174Z"/><path d="M-146 -72V-40"/>
  <path fill="none" stroke-width="9" d="M-34 -52Q0 -84 40 -46"/><path fill="none" stroke="#fff" stroke-width="5" d="M50 -24L140 -8"/><path fill="${C.black}" d="M124 2H190V14H124Z"/>${roundel(-12, -22, 19)}${wheel(-104, 0, 35)}${wheel(92, 2, 31)}</g>`;
const flag = (x, y, s = 1) => { let q = ''; for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) if ((r + c) % 2 === 0) q += `<rect x="${c * 20}" y="${r * 20}" width="20" height="20" fill="#3A2C2A" stroke="none"/>`; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V170"/><rect width="100" height="80" fill="#fff"/>${q}<rect width="100" height="80" fill="none"/></g>`; };
const train = (y, c) => `<path fill="${c}" d="M-400 ${y - 110}H270Q352 ${y - 96} 378 ${y - 24}Q380 ${y} 352 ${y}H-400Z"/><path fill="#fff" d="M286 ${y - 84}Q326 ${y - 76} 342 ${y - 48}H286Z"/>${[-60, 30, 120, 210].map(x => `<rect x="${x}" y="${y - 84}" width="56" height="38" rx="8" fill="#fff"/>`).join('')}<path d="M-400 ${y + 14}H800"/>`;

// 可可車隊的原創隊徽：輪胎外框，耳朵衝出框外，下面是名牌。座標範圍 200 x 200
const badge = () => `<clipPath id="badge-clip"><path d="M0 0H200V110H162A62 62 0 0 1 38 110H0Z"/></clipPath>
  <circle cx="100" cy="110" r="84" fill="${C.black}"/><circle cx="100" cy="110" r="73" fill="none" stroke="${C.yellow}" stroke-width="7" stroke-dasharray="88 26.67" stroke-dashoffset="44"/><circle cx="100" cy="110" r="62" fill="${C.red}"/>
  <g clip-path="url(#badge-clip)">${racer(94, 106, .8, C.white, { sit: 1 })}</g>
  <rect x="26" y="156" width="148" height="38" rx="19" fill="#fff"/><text x="100" y="184" text-anchor="middle" font-size="25" fill="${C.black}" stroke="none">可可車隊</text>`;

const SCENES = {
  badge: () => flag(18, 130, .8) + flag(302, 130, .8) + `<g transform="translate(70 62) scale(1.3)">${badge()}</g>`,
  plane: () => ground(C.green, 345) + `<g transform="translate(-10 -56)"><path fill="#fff" d="M50 150L22 92H62L104 138H300Q362 142 366 172Q360 202 300 204H110Q58 200 50 150Z"/><path fill="${C.red}" d="M176 178H244L188 258H152Z"/>${[130, 170, 210, 250].map(x => `<circle cx="${x}" cy="160" r="8" fill="${C.sky}"/>`).join('')}<path fill="${C.sky}" d="M306 152H346Q354 160 356 168H306Z"/></g>` + hero(285, 372, .86, { cheer: 1 }),
  colosseum: () => ground(C.yellow) + `<path fill="#fff" d="M30 320V150L92 130V92H310L372 150V320Z"/><path d="M30 236H372M44 162H360"/>` + [52, 112, 232, 292].map(x => arch(x, 320, 42, 62)).join('') + [52, 112, 172, 232, 292].map(x => arch(x, 226, 36, 48)).join('') + hero(285, 368, 1),
  dome: () => ground(C.green) + `<path fill="#fff" d="M60 320V226H340V320Z"/><path fill="${C.blue}" d="M120 190Q126 88 200 80Q274 88 280 190Z"/><path fill="#fff" d="M108 190H292V226H108Z"/><path d="M200 80V190M160 92Q146 130 146 190M240 92Q254 130 254 190M200 80V36M186 52H214"/>` + [76, 124, 244, 292].map(x => arch(x, 320, 32, 62)).join('') + hero(292, 368, .95),
  florence: () => ground(C.green) + `<path fill="#fff" d="M46 320V92H104V320Z"/><path fill="${C.red}" d="M38 92L75 52L112 92Z"/>${arch(62, 150, 26, 40)}${arch(62, 220, 26, 40)}<path fill="#fff" d="M120 320V216H372V320Z"/><path fill="${C.red}" d="M146 216Q152 112 246 92Q340 112 346 216Z"/><path d="M246 92V216M202 106Q188 150 188 216M290 106Q304 150 304 216"/><path fill="#fff" d="M232 92V60H260V92Z"/>` + hero(310, 368, .92),
  hills: () => sun(318, 82) + `<path fill="${C.yellow}" d="M-400 260Q-100 180 90 240T420 220T800 250V800H-400Z"/>` + cypress(60, 250) + cypress(112, 262, 150) + `<path fill="#fff" d="M232 238V176H318V238Z"/><path fill="${C.red}" d="M220 178L275 136L330 178Z"/>${arch(262, 238, 28, 40)}` + `<path fill="${C.green}" d="M-400 320Q0 270 220 318T800 300V800H-400Z"/>` + hero(172, 372, .95),
  bologna: () => ground(C.yellow) + `<path fill="${C.red}" d="M92 320L104 46H156L160 320Z"/><path fill="${C.brown}" d="M186 320L206 130H250L242 320Z"/>${arch(118, 110, 22, 34)}${arch(217, 186, 20, 32)}<path fill="#fff" d="M-400 320V236H800V320Z"/>` + [-84, -20, 44, 108, 172, 236, 300, 364, 428].map(x => arch(x, 320, 48, 66, C.blue)).join('') + hero(292, 368, 1),
  ferrari: () => ground(C.green, 300) + `<path fill="#fff" d="M50 300V170H350V300Z"/><path fill="${C.red}" d="M34 124H366V176H34Z"/>${[76, 152, 228, 304].map(x => `<circle cx="${x + 10}" cy="150" r="11" fill="${C.yellow}"/>`).join('')}<path fill="${C.road}" d="M-400 318H800V800H-400Z"/>` + car(200, 336, 1),
  imola: () => sun(70, 70) + `<path fill="${C.green}" d="M-400 210Q60 120 250 190T800 170V800H-400Z"/><path fill="none" stroke-width="66" d="M-40 380Q90 250 210 300T460 196"/><path fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="20 22" d="M-40 380Q90 250 210 300T460 196"/>` + tree(322, 184) + tree(56, 250) + car(206, 290, .62),
  train: () => sun(330, 72) + ground(C.green, 300) + train(296, C.red) + hero(105, 370, .98, { cheer: 1 }),
  practice: () => ground(C.green, 290) + [20, 84, 316, 380].map(x => tree(x, 290)).join('') + `<path fill="#fff" d="M110 290V180H290V290Z"/><path fill="${C.red}" d="M96 144H304V184H96Z"/>` + racer(160, 214, .42, C.red, { cheer: 1 }) + racer(240, 214, .42, C.red, { cheer: 1 }) + `<path fill="${C.red}" d="M96 262H304V296H96Z"/><path fill="${C.road}" d="M-400 320H800V800H-400Z"/>` + car(206, 350, .7),
  quali: () => ground(C.road, 290) + `<rect x="64" y="52" width="272" height="82" rx="16" fill="#3A2C2A"/>${[104, 152, 200, 248, 296].map(x => `<circle cx="${x}" cy="93" r="18" fill="${C.red}"/>`).join('')}<path d="M100 134V290M300 134V290"/>` + car(200, 320, 1.05),
  podium: () => ground(C.green) + flag(34, 88) + `<path fill="${C.yellow}" d="M142 320V232H258V320Z"/><path fill="#fff" d="M44 320V270H142V320ZM258 320V284H356V320Z"/><text x="200" y="298" text-anchor="middle" font-size="56" fill="#3A2C2A" stroke="none">1</text>` + `<g>${racer(200, 142, .62, C.red, { cheer: 1, helmet: C.yellow })}</g>` + `<path fill="${C.yellow}" d="M284 130H336V154Q332 188 310 190Q288 188 284 154ZM300 190H320V214H300Z"/><path fill="none" d="M284 140H266Q266 168 288 170M336 140H354Q354 168 332 170"/>`,
  lake: () => sun(324, 70) + `<path fill="${C.green}" d="M-400 230L40 92L150 216L246 120L400 240L800 130V800H-400Z"/><path fill="${C.blue}" d="M-400 244H800V800H-400Z"/>` + hero(190, 356, 1.02, { sit: 1 }) + `<path fill="${C.red}" d="M74 280H326L290 338H110Z"/><path fill="none" stroke="#fff" d="M20 366q16-14 32 0t32 0M300 372q16-14 32 0t32 0"/>`,
  home: () => ground(C.yellow, 300) + `<path fill="#fff" d="M250 106L232 64H262L290 98H356Q382 102 384 116Q380 130 356 132H288Q256 130 250 106Z"/><path fill="${C.red}" d="M306 116H340L306 160H288Z"/>` + hero(150, 368, 1.12, { cheer: 1 }) + `<rect x="252" y="236" width="92" height="104" rx="12" fill="${C.red}"/><path fill="none" d="M278 236V204H318V236M276 262V316M320 262V316"/>`,
};
function badgeSvg() {
  return `<svg class="badge" viewBox="8 6 184 192" aria-hidden="true" focusable="false"><g stroke="${C.black}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">${badge()}</g></svg>`;
}
function scene(name, slice) {
  return `<svg viewBox="0 0 400 420" preserveAspectRatio="xMidYMax ${slice ? 'slice' : 'meet'}" aria-hidden="true" focusable="false"><g stroke="#3A2C2A" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">${SCENES[name]()}</g></svg>`;
}
