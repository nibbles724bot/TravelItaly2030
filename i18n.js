// 中文介面文字，以及套用英文、義大利文的程式。行程的中文內容在 data.js。
const LANG_ZH = { locale: 'zh-TW', ui: {
  siteTitle: '小檸檬去蒙扎：2030 義大利 F1 之旅', appName: '小檸檬去蒙扎', team: '檸檬車隊',
  tabs: { all: '總覽', trip: '行程', race: '看賽車', list: '準備', money: '預算' },
  nav: '主選單', pickDay: '選擇日期', book: '每日行程，可左右滑動', prev: '前一天', next: '後一天',
  raceOn: d => `正賽 ${d}`, changeRace: d => `正賽 ${d}，更改日期`, langLabel: '語言', done: '完成',
  credits: '照片來源', creditsText: '照片都來自 Wikimedia Commons，已裁成方形並縮小。賽車照片是往年在蒙扎拍的。',
  datesTitle: '正賽是哪一天？', datesText: '2030 賽曆還沒公布。選一個，整趟日期會一起移動。',
  dayLine: (n, d) => `第 ${n} 天，${d}`, dayAria: (n, d, c) => `第 ${n} 天，${d}，${c}`, map: '看地圖', mapAria: n => `在地圖上看${n}`,
  tonight: '今晚', remember: '記得',
  allTitle: '14 天，一路往北到蒙扎', allText: (a, b, n) => `${a} 羅馬進，${b} 米蘭出。住 4 個城市，正賽在第 ${n} 天。`,
  nights: n => `住 ${n} 晚`, allHint: '點任何一天，看當天的細節。',
  raceTitle: '蒙扎，三天的大聲音',
  raceText: (a, b) => `F1 已和蒙扎簽約到 2031 年，所以 2030 年會在這裡比賽。確切日期還沒公布，這裡先用 ${a} 到 ${b} 規劃。`,
  sessions: [['週五', '自由練習', d => `${d}。人最少，適合逛車迷區和老橢圓賽道。`], ['週六', '排位賽', d => `${d}。近年多在 16:00 開始。`], ['週日', '正賽', d => `${d}。近年多在 15:00 起跑。`]],
  sprint: '蒙扎從 2027 年起連三年辦衝刺賽。2030 年的賽制還不知道，場次以官方時刻表為準。',
  seatsTitle: '坐哪裡', about: '約', seatsNote: '票價是三日票粗估，官方公布後再更新。',
  goTitle: '從米蘭怎麼去',
  go: [['搭到 Biassono-Lesmo Parco', '離賽道最近。近年賽週有火車從 Milano Porta Garibaldi 直達，下車再轉接駁車或步行。'], ['搭到 Monza', '班次最多，約 15 分鐘。車站離賽道約 5 公里，要轉接駁車。']],
  linksTitle: '查官方消息', links: ['F1 賽曆', '蒙扎賽道門票', 'Trenord 賽週火車', '法拉利博物館', 'ETIAS 官方說明'],
  left: n => `還有 ${n} 件事`, allDone: '都準備好了，出發！', saved: '勾選會記在這台裝置上。',
  total: (p, nt) => `${p} 個人約 NT$${nt}`, each: (eur, nt) => `每人約 €${eur}，也就是 NT$${nt}。`,
  people: '幾個人', fewer: '少一人', more: '多一人', seat: '蒙扎座位', rate: '1 歐元等於幾元台幣', costTitle: '每個人的花費',
  costNote: '以兩人同住一房、2026 年前後的物價粗估，不是報價。2030 年可能更高，建議多抓 15%。',
  places: { rome: '羅馬', florence: '佛羅倫斯', bologna: '波隆那', milan: '米蘭', siena: '西恩納', maranello: '馬拉內羅', imola: '伊莫拉', monza: '蒙扎 F1', como: '科莫湖' },
} };

const LANGS = { zh: ['中', '中文', LANG_ZH], en: ['EN', 'English', LANG_EN], it: ['IT', 'Italiano', LANG_IT] };
// 先看網址 ?lang=，再看上次的選擇；舊訪客維持中文，新訪客跟著瀏覽器語言
const LANG = (() => {
  const fromUrl = new URLSearchParams(location.search).get('lang');
  if (Object.hasOwn(LANGS, fromUrl ?? '')) return fromUrl;
  try {
    const saved = JSON.parse(localStorage.getItem('italy2030.lang'));
    if (Object.hasOwn(LANGS, saved ?? '')) return saved;
    if (localStorage.getItem('italy2030.day') !== null) return 'zh';
  } catch { /* 無痕模式 */ }
  const nav = (navigator.language || 'zh').slice(0, 2).toLowerCase();
  return Object.hasOwn(LANGS, nav) ? nav : 'en';
})();
const TEXT = LANGS[LANG][2], T = TEXT.ui;

if (LANG !== 'zh') {
  RACE_OPTIONS.forEach((o, i) => { [o.label, o.note] = TEXT.raceOptions[i]; });
  DAYS.forEach((d, i) => {
    const { plan, ...rest } = TEXT.days[i];
    Object.assign(d, rest);
    d.plan = d.plan.map((p, k) => [...plan[k], ...p.slice(3)]); // 地圖搜尋字串與縮圖共用
  });
  STOPS.forEach((s, i) => { [s.city, s.ride] = TEXT.stops[i]; });
  TEXT.brief.forEach((b, i) => { BRIEF[i] = b; });
  TASKS.forEach((g, i) => { g[0] = TEXT.taskGroups[i]; g[1].forEach(t => { t[1] = TEXT.tasks[t[0]]; }); });
  SEATS.forEach(s => { [s.name, s.text] = TEXT.seats[s.id]; });
  COSTS.forEach((c, i) => { c[0] = TEXT.costs[i]; });
}
document.documentElement.lang = LANG === 'zh' ? 'zh-Hant-TW' : LANG;
document.title = T.siteTitle;
document.querySelector('meta[name="apple-mobile-web-app-title"]').content = T.appName;
