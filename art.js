// 所有插圖都是原創 SVG：深可可色線條、平塗粉彩。主角是一隻粉紅臉頰的小白兔。
const C = { red:'#F4A09A', yellow:'#FFE39A', blue:'#A3CDEA', green:'#AFD8A8', white:'#fff', black:'#4A4040', brown:'#E0BC98', sky:'#D6EDF8', pink:'#FBC9CC', road:'#9A8F94' };

const face = `<g stroke="none"><g fill="#4A4040"><ellipse cx="-22" cy="2" rx="4.5" ry="6.5"/><ellipse cx="22" cy="2" rx="4.5" ry="6.5"/></g></g>`;
const cheeks = `<g fill="#FBC9CC" stroke="none"><ellipse cx="-37" cy="17" rx="9" ry="6"/><ellipse cx="37" cy="17" rx="9" ry="6"/></g>`;
const ear = `<path fill="#fff" d="M-40 -22C-56 -84 -46 -134 -27 -134C-9 -134 -4 -84 -5 -34Z"/><path fill="#FBC9CC" stroke="none" d="M-31 -44C-38 -84 -34 -114 -27 -114C-19 -114 -15 -84 -16 -44Z"/>`;
const ears = `${ear}<g transform="scale(-1 1)">${ear}</g>`;

function bunny(x, y, s, color, o = {}) {
  const head = o.helmet
    ? `<ellipse rx="63" ry="52" fill="${o.helmet}"/><rect x="-45" y="-18" width="90" height="38" rx="19" fill="#fff"/>${face}`
    : `<ellipse rx="60" ry="48" fill="#fff"/>${cheeks}${face}<path fill="none" stroke-width="5" d="M-7 17Q0 24 7 17"/>`;
  const arms = o.cheer
    ? `<path fill="${color}" d="M-34 56L-76 18L-88 34L-44 84Z"/><path fill="${color}" d="M34 56L76 18L88 34L44 84Z"/>`
    : `<path fill="${color}" d="M-34 52L-70 100L-54 110L-34 88Z"/><path fill="${color}" d="M34 52L70 100L54 110L34 88Z"/>`;
  const legs = o.sit ? '' : `<ellipse cx="-24" cy="140" rx="21" ry="12" fill="#fff"/><ellipse cx="24" cy="140" rx="21" ry="12" fill="#fff"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">${arms}${legs}<path fill="${color}" d="M-32 34L-52 134H52L32 34Z"/>${ears}${head}</g>`;
}
const ground = (c, y = 320) => `<path fill="${c}" d="M-400 ${y}H800V800H-400Z"/>`;
const sun = (x, y, c = C.yellow) => `<circle cx="${x}" cy="${y}" r="32" fill="${c}"/>`;
const tree = (x, y, c = C.green) => `<path d="M${x} ${y}v-50"/><ellipse cx="${x}" cy="${y - 85}" rx="32" ry="46" fill="${c}"/>`;
const cypress = (x, y, h = 130) => `<path fill="${C.green}" d="M${x} ${y - h}C${x + 32} ${y - h / 2} ${x + 22} ${y} ${x} ${y}C${x - 22} ${y} ${x - 32} ${y - h / 2} ${x} ${y - h}Z"/>`;
const arch = (x, y, w, h, c = C.black) => `<path fill="${c}" d="M${x} ${y}v${-(h - w / 2)}a${w / 2} ${w / 2} 0 0 1 ${w} 0v${h - w / 2}Z"/>`;
const wheel = (x, y, r = 30) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#4A4040"/><circle cx="${x}" cy="${y}" r="${r * .38}" fill="${C.yellow}"/>`;
const car = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})">${bunny(-6, -82, .52, C.white, { helmet: C.yellow, sit: 1 })}
  <path fill="${c}" d="M-160 -78H-112V-50L-60 -58Q-46 -80-34 -50L22 -46L150 -18V0H-150V-40H-160Z"/><path fill="#fff" d="M118 -4H182V12H118Z"/>${wheel(-104, 0, 33)}${wheel(92, 2, 30)}</g>`;
const flag = (x, y, s = 1) => { let q = ''; for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) if ((r + c) % 2 === 0) q += `<rect x="${c * 20}" y="${r * 20}" width="20" height="20" fill="#4A4040" stroke="none"/>`; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V170"/><rect width="100" height="80" fill="#fff"/>${q}<rect width="100" height="80" fill="none"/></g>`; };
const train = (y, c) => `<path fill="${c}" d="M-400 ${y - 110}H270Q352 ${y - 96} 378 ${y - 24}Q380 ${y} 352 ${y}H-400Z"/><path fill="#fff" d="M286 ${y - 84}Q326 ${y - 76} 342 ${y - 48}H286Z"/>${[-60, 30, 120, 210].map(x => `<rect x="${x}" y="${y - 84}" width="56" height="38" rx="8" fill="#fff"/>`).join('')}<path d="M-400 ${y + 14}H800"/>`;

const SCENES = {
  plane: () => ground(C.green, 345) + `<path fill="#fff" d="M50 150L22 92H62L104 138H300Q362 142 366 172Q360 202 300 204H110Q58 200 50 150Z"/><path fill="${C.red}" d="M176 178H244L188 258H152Z"/>${[130, 170, 210, 250].map(x => `<circle cx="${x}" cy="160" r="8" fill="${C.sky}"/>`).join('')}<path fill="${C.sky}" d="M306 152H346Q354 160 356 168H306Z"/>` + bunny(300, 280, .62, C.blue, { cheer: 1 }),
  colosseum: () => ground(C.yellow) + `<path fill="#fff" d="M30 320V150L92 130V92H310L372 150V320Z"/><path d="M30 236H372M44 162H360"/>` + [52, 112, 232, 292].map(x => arch(x, 320, 42, 62)).join('') + [52, 112, 172, 232, 292].map(x => arch(x, 226, 36, 48)).join('') + bunny(200, 250, .72, C.red),
  dome: () => ground(C.green) + `<path fill="#fff" d="M60 320V226H340V320Z"/><path fill="${C.blue}" d="M120 190Q126 88 200 80Q274 88 280 190Z"/><path fill="#fff" d="M108 190H292V226H108Z"/><path d="M200 80V190M160 92Q146 130 146 190M240 92Q254 130 254 190M200 80V36M186 52H214"/>` + [76, 124, 244, 292].map(x => arch(x, 320, 32, 62)).join('') + bunny(200, 262, .62, C.yellow),
  florence: () => ground(C.green) + `<path fill="#fff" d="M46 320V92H104V320Z"/><path fill="${C.red}" d="M38 92L75 52L112 92Z"/>${arch(62, 150, 26, 40)}${arch(62, 220, 26, 40)}<path fill="#fff" d="M120 320V216H372V320Z"/><path fill="${C.red}" d="M146 216Q152 112 246 92Q340 112 346 216Z"/><path d="M246 92V216M202 106Q188 150 188 216M290 106Q304 150 304 216"/><path fill="#fff" d="M232 92V60H260V92Z"/>` + bunny(246, 264, .62, C.blue),
  hills: () => sun(318, 82) + `<path fill="${C.yellow}" d="M-400 260Q-100 180 90 240T420 220T800 250V800H-400Z"/>` + cypress(60, 250) + cypress(112, 262, 150) + `<path fill="#fff" d="M232 238V176H318V238Z"/><path fill="${C.red}" d="M220 178L275 136L330 178Z"/>${arch(262, 238, 28, 40)}` + `<path fill="${C.green}" d="M-400 320Q0 270 220 318T800 300V800H-400Z"/>` + bunny(200, 274, .66, C.red),
  bologna: () => ground(C.yellow) + `<path fill="${C.red}" d="M92 320L104 46H156L160 320Z"/><path fill="${C.brown}" d="M186 320L206 130H250L242 320Z"/>${arch(118, 110, 22, 34)}${arch(217, 186, 20, 32)}<path fill="#fff" d="M-400 320V236H800V320Z"/>` + [-84, -20, 44, 108, 172, 236, 300, 364, 428].map(x => arch(x, 320, 48, 66, C.blue)).join('') + bunny(296, 256, .64, C.green),
  ferrari: () => ground(C.green, 300) + `<path fill="#fff" d="M50 300V170H350V300Z"/><path fill="${C.red}" d="M34 124H366V176H34Z"/>${[76, 152, 228, 304].map(x => `<circle cx="${x + 10}" cy="150" r="11" fill="${C.yellow}"/>`).join('')}<path fill="${C.road}" d="M-400 318H800V800H-400Z"/>` + car(200, 336, 1, C.red),
  imola: () => sun(70, 70) + `<path fill="${C.green}" d="M-400 210Q60 120 250 190T800 170V800H-400Z"/><path fill="none" stroke-width="66" d="M-40 380Q90 250 210 300T460 196"/><path fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="20 22" d="M-40 380Q90 250 210 300T460 196"/>` + tree(322, 184) + tree(56, 250) + car(206, 290, .62, C.blue),
  train: () => sun(330, 72) + ground(C.green, 300) + train(296, C.red) + bunny(96, 262, .68, C.yellow, { cheer: 1 }),
  practice: () => ground(C.green, 290) + [20, 84, 316, 380].map(x => tree(x, 290)).join('') + `<path fill="#fff" d="M110 290V180H290V290Z"/><path fill="${C.red}" d="M96 144H304V184H96Z"/>` + bunny(160, 214, .42, C.blue, { cheer: 1 }) + bunny(240, 214, .42, C.red, { cheer: 1 }) + `<path fill="${C.red}" d="M96 262H304V296H96Z"/><path fill="${C.road}" d="M-400 320H800V800H-400Z"/>` + car(206, 350, .7, C.blue),
  quali: () => ground(C.road, 290) + `<rect x="64" y="52" width="272" height="82" rx="16" fill="#4A4040"/>${[104, 152, 200, 248, 296].map(x => `<circle cx="${x}" cy="93" r="18" fill="${C.red}"/>`).join('')}<path d="M100 134V290M300 134V290"/>` + car(200, 320, 1.05, C.green),
  podium: () => ground(C.green) + flag(34, 88) + `<path fill="${C.red}" d="M142 320V232H258V320Z"/><path fill="#fff" d="M44 320V270H142V320ZM258 320V284H356V320Z"/><text x="200" y="298" text-anchor="middle" font-size="56" fill="#fff" stroke="none">1</text>` + `<g>${bunny(200, 142, .62, C.red, { cheer: 1, helmet: C.yellow })}</g>` + `<path fill="${C.yellow}" d="M284 130H336V154Q332 188 310 190Q288 188 284 154ZM300 190H320V214H300Z"/><path fill="none" d="M284 140H266Q266 168 288 170M336 140H354Q354 168 332 170"/>`,
  lake: () => sun(324, 70) + `<path fill="${C.green}" d="M-400 230L40 92L150 216L246 120L400 240L800 130V800H-400Z"/><path fill="${C.blue}" d="M-400 244H800V800H-400Z"/>` + bunny(200, 202, .74, C.yellow, { sit: 1 }) + `<path fill="${C.red}" d="M74 280H326L290 338H110Z"/><path fill="none" stroke="#fff" d="M20 366q16-14 32 0t32 0M300 372q16-14 32 0t32 0"/>`,
  home: () => ground(C.yellow, 300) + `<path fill="#fff" d="M250 106L232 64H262L290 98H356Q382 102 384 116Q380 130 356 132H288Q256 130 250 106Z"/><path fill="${C.red}" d="M306 116H340L306 160H288Z"/>` + bunny(160, 196, 1, C.blue, { cheer: 1 }) + `<rect x="252" y="236" width="92" height="104" rx="12" fill="${C.red}"/><path fill="none" d="M278 236V204H318V236M276 262V316M320 262V316"/>`,
};
function scene(name, slice) {
  return `<svg viewBox="0 0 400 420" preserveAspectRatio="xMidYMax ${slice ? 'slice' : 'meet'}" aria-hidden="true" focusable="false"><g stroke="#4A4040" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">${SCENES[name]()}</g></svg>`;
}
