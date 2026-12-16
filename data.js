// 日期以「正賽 = 第 12 天（週日）」往前後推算。
const RACE_OPTIONS = [
  { id: '2030-09-08', label: '9 月 8 日', note: '目前的預設。2019 年的星期排列和 2030 年相同，當年正賽就在 9/8。' },
  { id: '2030-09-01', label: '9 月 1 日', note: '也很可能。2024 年正賽就在 9/1。' },
];
const RACE_DAY = 12;

const DAYS = [
  { art: 'plane', bg: 'sky', city: '羅馬', title: '小檸檬到羅馬了', verse: '飛機輕輕落在地上。先喝咖啡，再慢慢走。', stay: '羅馬，第 1 晚（共 3 晚），住 Termini 或 Monti 區',
    plan: [['上午', '抵達 Fiumicino 機場', '搭 Leonardo Express 直達 Termini 車站，約 32 分鐘。', 'Roma Termini', 'fiumicino'], ['下午', '萬神殿與納沃納廣場', '放好行李後散步，曬太陽調時差。', 'Pantheon Rome', 'pantheon'], ['晚上', '特雷維噴泉', '早點吃晚餐、早點睡。', 'Trevi Fountain', 'trevi']], tip: '從台灣出發要在前一天晚上登機。' },
  { art: 'colosseum', bg: 'sky', city: '羅馬', title: '古羅馬的賽車場', verse: '圓圓的拱門，一個接一個。很久以前，馬車也在這裡比賽。', stay: '羅馬，第 2 晚',
    plan: [['上午', '羅馬競技場', '選最早的時段，人少也比較涼。', 'Colosseum Rome', 'colosseum'], ['中午', '古羅馬廣場與帕拉提諾山', '和競技場同一張票。帶水和帽子。', 'Roman Forum', 'forum'], ['傍晚', 'Circus Maximus 大競技場', '古羅馬的戰車賽道，賽車迷的第一站。', 'Circus Maximus Rome', 'circus']], tip: '競技場門票約在參觀前 30 天開賣，官網實名購票。' },
  { art: 'dome', bg: 'peach', city: '羅馬', title: '大圓頂下面', verse: '抬頭看，天花板上都是畫。脖子痠了，就去吃冰淇淋。', stay: '羅馬，第 3 晚',
    plan: [['上午', '梵蒂岡博物館與西斯汀禮拜堂', '先訂好時段票。週日通常休館，所以排在週五。', 'Vatican Museums', 'sistine'], ['中午', '聖彼得大教堂', '進教堂要遮住肩膀和膝蓋。', "St. Peter's Basilica", 'stpeter'], ['晚上', 'Trastevere 晚餐', '點一盤 cacio e pepe 起司胡椒麵。', 'Trastevere Rome', 'pasta']], tip: '明天要移動，今晚先收好行李。' },
  { art: 'florence', bg: 'sky', city: '佛羅倫斯', title: '紅色屋頂的城市', verse: '火車跑得好快。一下子就看見紅紅的圓頂。', stay: '佛羅倫斯，第 1 晚（共 2 晚），住 Santa Maria Novella 車站附近',
    plan: [['上午', '高鐵：羅馬到佛羅倫斯', 'Frecciarossa 或 Italo，約 1 小時 30 分。', 'Firenze Santa Maria Novella', 'railtuscany'], ['下午', '烏菲茲美術館', '預約 14:00 左右入場，看兩個多小時。', 'Uffizi Gallery', 'uffizi'], ['傍晚', '米開朗基羅廣場', '看夕陽照在百花大教堂上。', 'Piazzale Michelangelo', 'sunset']], tip: '烏菲茲排在週六，避開每月第一個週日的免費入場人潮。' },
  { art: 'hills', bg: 'peach', city: '佛羅倫斯', title: '去山坡上玩', verse: '尖尖的樹站成一排。風吹過來，草地也跟著走。', stay: '佛羅倫斯，第 2 晚',
    plan: [['上午', '巴士去西恩納', '從佛羅倫斯搭快速巴士，單程約 1.5 小時。週日班次較少，先查回程。', 'Siena Italy', 'bus'], ['中午', '田野廣場', '坐在貝殼形的廣場上吃午餐，這裡每年夏天辦賽馬。', 'Piazza del Campo Siena', 'campo'], ['晚上', '佛羅倫斯牛排', '以公斤計價，適合兩個人分。', 'Florence Italy', 'steak']], tip: '想輕鬆一點，可以留在佛羅倫斯逛 Oltrarno 區。' },
  { art: 'bologna', bg: 'mint', city: '波隆那', title: '走在長長的拱廊', verse: '下雨不怕，太陽也不怕。拱廊下面，一路走到晚餐。', stay: '波隆那，第 1 晚（共 3 晚），住中央車站到主廣場之間',
    plan: [['上午', '高鐵：佛羅倫斯到波隆那', '約 40 分鐘，幾乎都在隧道裡。', 'Bologna Centrale', 'railtunnel'], ['下午', '主廣場與雙塔', '雙塔因維修暫停登塔，從外面看就好。', 'Piazza Maggiore Bologna', 'towers'], ['晚上', '吃一盤波隆那肉醬麵', '當地用的是寬寬的 tagliatelle。', 'Quadrilatero Bologna', 'ragu']], tip: '這三晚不換飯店，明後天都是當天來回。' },
  { art: 'ferrari', bg: 'sky', city: '馬拉內羅', title: '紅色賽車的家', verse: '紅的、紅的，還是紅的。小檸檬也想坐進去。', stay: '波隆那，第 2 晚',
    plan: [['上午', '摩德納 Enzo Ferrari 博物館', '區間車到 Modena 約 30 分鐘，再走一小段路。', 'Museo Enzo Ferrari Modena', 'enzo'], ['下午', '馬拉內羅法拉利博物館', '從 Modena 搭接駁車或公車。看冠軍賽車牆，玩模擬器。', 'Museo Ferrari Maranello', 'redcar'], ['傍晚', '摩德納老城', '買一瓶巴薩米克醋再回波隆那。', 'Piazza Grande Modena', 'vinegar']], tip: '兩館聯票要在 48 小時內用完。接駁車班次要在出發前確認。' },
  { art: 'imola', bg: 'sky', city: '伊莫拉', title: '彎彎的伊莫拉', verse: '左彎，右彎，再上坡。樹下放著給洗拿的花。', stay: '波隆那，第 3 晚',
    plan: [['上午', '伊莫拉賽道', '區間車約 30 分鐘，車站走到賽道約 25 分鐘。', 'Autodromo Internazionale Enzo e Dino Ferrari', 'imola'], ['中午', '洗拿紀念雕像', '在賽道旁的 Parco delle Acque Minerali 公園裡。', 'Ayrton Senna Memorial Imola', 'flowers'], ['下午', '回波隆那休息', '洗衣服、補眠，準備進入比賽週末。', 'Bologna Italy', 'rest']], tip: '賽道只在開放日能進去走，先看官網行事曆。' },
  { art: 'train', bg: 'peach', city: '米蘭', title: '往北，去米蘭', verse: '行李放好，帽子戴好。明天就會聽見引擎聲。', stay: '米蘭，第 1 晚（共 5 晚），住 Porta Garibaldi 車站附近',
    plan: [['上午', '高鐵：波隆那到米蘭', '約 1 小時 10 分。', 'Milano Centrale', 'railmilan'], ['下午', '最後的晚餐', '每次只能看 15 分鐘，票很難搶。沒搶到就去布雷拉美術館。', 'Santa Maria delle Grazie Milan', 'supper'], ['傍晚', '米蘭大教堂與車迷活動', '比賽週市區常有 F1 活動，內容會在賽前公布。', 'Duomo di Milano', 'duomo']], tip: '先到 Porta Garibaldi 車站走一遍明天的路線。' },
  { art: 'practice', bg: 'sky', city: '蒙扎', title: '第一次聽見引擎', verse: '咻，跑過去了。咻，又一輛。小檸檬的葉子都豎起來了。', stay: '米蘭，第 2 晚', race: true,
    plan: [['上午', '火車去賽道', 'Porta Garibaldi 搭到 Biassono-Lesmo Parco，或到 Monza 站轉接駁車。', 'Biassono-Lesmo Parco station', 'railpark'], ['白天', '自由練習', '先認識入口、廁所和座位，再去逛車迷區。', 'Autodromo Nazionale Monza', 'practice'], ['傍晚', '老橢圓賽道', '走進公園，看傾斜的舊彎道。', 'Monza Banking Sopraelevata', 'banking']], tip: '耳塞、防曬、雨衣、行動電源，一樣都不能少。' },
  { art: 'quali', bg: 'sky', city: '蒙扎', title: '誰排第一個？', verse: '五盞紅燈排排站。最快的那一輛，明天站在最前面。', stay: '米蘭，第 3 晚', race: true,
    plan: [['上午', '早點進場', '自由席要早到佔位置。', 'Autodromo Nazionale Monza', 'ticket'], ['下午', '排位賽', '近年多在 16:00 開始，以當年時刻表為準。', 'Autodromo Nazionale Monza', 'lights'], ['晚上', '蒙扎老城晚餐', '等回程人潮散了再搭車。', 'Arengario Monza', 'pizza']], tip: '若 2030 年仍是衝刺賽週末，週五、週六的場次會不同。' },
  { art: 'podium', bg: 'peach', city: '蒙扎', title: '今天是正賽！', verse: '方格旗揮一揮。大家一起唱歌，大家一起跑上賽道。', stay: '米蘭，第 4 晚', race: true,
    plan: [['上午', '8 點左右出發', '先看 F2、F3 等墊場賽，再看車手遊行。實際賽程以當年公布為準。', 'Autodromo Nazionale Monza', 'morning'], ['下午', '義大利大獎賽正賽', '近年多在 15:00 起跑，以當年時刻表為準。', 'Autodromo Nazionale Monza', 'race'], ['賽後', '頒獎台', '等工作人員開放後，跟著人群走上大直線。', 'Autodromo Nazionale Monza', 'podium']], tip: '回程火車很擠。多留兩小時，今晚不要訂晚餐。' },
  { art: 'lake', bg: 'sky', city: '科莫湖', title: '湖邊的安靜日子', verse: '昨天好吵，今天好靜。船慢慢開，小檸檬慢慢看。', stay: '米蘭，第 5 晚',
    plan: [['上午', '火車去 Varenna', '從 Milano Centrale 出發，約 1 小時。', 'Varenna Esino station', 'varenna'], ['中午', '渡輪去 Bellagio', '約 15 分鐘，坐外面吹風。', 'Bellagio Italy', 'ferry'], ['晚上', '米蘭最後一晚', '去 Navigli 運河喝一杯。', 'Navigli Milan', 'navigli']], tip: '還想看車？改去 Arese 的 Alfa Romeo 博物館，先確認開館日。' },
  { art: 'home', bg: 'sky', city: '回家', title: '再見，義大利', verse: '箱子裡有紅帽子。耳朵裡，還有引擎聲。', stay: '在飛機上過夜，隔天回到台灣',
    plan: [['上午', '最後的咖啡與伴手禮', '飯店寄放行李，買巧克力和咖啡豆。', 'Galleria Vittorio Emanuele II', 'espresso'], ['出發前 4 小時', 'Malpensa Express', '從市區到 Malpensa 機場約 50 分鐘，要退稅就多留一點時間。', 'Milan Malpensa Airport', 'malpensa']], tip: '機票買「羅馬進、米蘭出」，不用再折返。' },
];

// 總覽：依住宿城市分段，from 是第幾天開始
const STOPS = [
  { city: '羅馬', from: 1, nights: 3 },
  { city: '佛羅倫斯', from: 4, nights: 2, ride: '高鐵約 1 小時 30 分' },
  { city: '波隆那', from: 6, nights: 3, ride: '高鐵約 40 分' },
  { city: '米蘭', from: 9, nights: 5, ride: '高鐵約 1 小時 10 分' },
  { city: '回家', from: 14, nights: 0, ride: 'Malpensa Express 約 50 分到機場' },
];
// 每天一行重點，順序和 DAYS 相同
const BRIEF = ['抵達、萬神殿、特雷維噴泉', '競技場、古羅馬廣場、戰車賽道', '梵蒂岡、聖彼得大教堂', '烏菲茲美術館、看夕陽', '西恩納一日遊', '主廣場、雙塔、肉醬麵', '法拉利兩座博物館', '伊莫拉賽道、洗拿紀念雕像', '最後的晚餐、米蘭大教堂', 'F1 自由練習', 'F1 排位賽', 'F1 正賽', '科莫湖一日遊', '伴手禮、飛回台灣'];

// 總覽每天用哪張縮圖
const BRIEF_THUMB = ['trevi', 'colosseum', 'stpeter', 'sunset', 'campo', 'towers', 'redcar', 'imola', 'duomo', 'practice', 'lights', 'race', 'ferry', 'malpensa'];

const TASKS = [
  ['2029 年秋天', [['f1date', '確認 2030 F1 賽曆，回來選好正賽日期'], ['ticket', '買蒙扎三日票（2026 年的票在前一年 9 月就開賣）'], ['milan', '訂米蘭 5 晚可免費取消的飯店，賽週漲很快'], ['leave', '跟公司說要請假兩週']]],
  ['出發前 6 到 10 個月', [['flight', '買機票：羅馬進、米蘭出'], ['hotels', '訂羅馬、佛羅倫斯、波隆那住宿'], ['passport', '護照效期要在離開申根區後至少再 3 個月']]],
  ['出發前 2 到 4 個月', [['etias', '查 ETIAS 是否已上路，需要就上官方網站申請'], ['supper', '搶「最後的晚餐」門票'], ['rail', '買高鐵早鳥票，共 3 段'], ['vatican', '訂梵蒂岡博物館時段'], ['uffizi', '訂烏菲茲美術館時段']]],
  ['出發前 1 個月', [['colosseum', '買羅馬競技場門票'], ['ferrari', '買法拉利兩館聯票，確認接駁車'], ['imola', '查伊莫拉賽道開放日'], ['insurance', '買旅遊醫療與不便險'], ['trenord', '查 Trenord 賽週加班車']]],
  ['放進行李箱', [['ears', '耳塞或隔音耳罩'], ['rain', '輕便雨衣，看台上不方便撐傘'], ['suncap', '防曬、帽子、太陽眼鏡'], ['power', '行動電源與義大利轉接頭'], ['shoes', '走得久的鞋子，比賽日常走 2 萬步'], ['scarf', '進教堂用的薄披肩']]],
];

const SEATS = [
  { id: 'ga', name: '自由席', eur: 180, text: '最省錢。位置先到先得，草地和圍欄邊都要早起佔。' },
  { id: 'mid', name: '彎道看台', eur: 450, text: '推薦。Variante Ascari 或第一彎道看得到煞車和超車。' },
  { id: 'main', name: '主直線看台', eur: 800, text: '看得到起跑、進站和頒獎台，車子會一閃而過。' },
];
// 每人歐元，兩人同住一房。這是規劃用的粗估，不是報價。
const COSTS = [
  ['來回機票', 1100], ['住宿 8 晚：羅馬、佛羅倫斯、波隆那', 680], ['住宿 5 晚：米蘭賽週', 850],
  ['蒙扎三日票', 'seat'], ['高鐵與區間車', 150], ['市區交通與機場接送', 120], ['博物館與景點', 180], ['吃飯 14 天', 700],
];
