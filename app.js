const $ = s => document.querySelector(s);
const WEEK = '日一二三四五六';
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('italy2030.' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('italy2030.' + k, JSON.stringify(v)); } catch { /* 無痕模式：只是不記住 */ } },
};
const pick = (list, id) => list.some(x => x.id === id) ? id : list[0].id;
const state = {
  race: pick(RACE_OPTIONS, store.get('race')),
  day: Math.min(DAYS.length - 1, Math.max(0, Number(store.get('day', 0)) || 0)),
  done: store.get('done', {}),
  people: store.get('people', 2), seat: store.get('seat', 'mid'), rate: store.get('rate', 36),
  tab: 'trip',
};
const TABS = [
  { id: 'all', name: '總覽', icon: '<path d="M16 3A10.500 10.500 0 0 1 26.500 13.500C26.500 21 16 30 16 30S5.500 21 5.500 13.500A10.500 10.500 0 0 1 16 3Z"/><circle class="b" cx="16" cy="13.500" r="4.500"/>' },
  { id: 'trip', name: '行程', icon: '<path d="M3 6h10a3 3 0 0 1 3 3v18H5a2 2 0 0 1-2-2Z"/><path class="b" d="M29 6H19a3 3 0 0 0-3 3v18h11a2 2 0 0 0 2-2Z"/>' },
  { id: 'race', name: '看賽車', icon: '<rect x="4" y="3" width="4" height="26" rx="2"/><path class="b" d="M8 5h20v16H8Z"/><path d="M8 5h10v8H8ZM18 13h10v8H18Z"/>' },
  { id: 'list', name: '準備', icon: '<rect x="4" y="4" width="24" height="24" rx="7"/><path class="tick" d="M10 16l4 5 8-9"/>' },
  { id: 'money', name: '預算', icon: '<path class="b" d="M6 9L22 3a2 2 0 0 1 3 2v4Z"/><rect x="3" y="9" width="26" height="19" rx="4"/><rect class="b" x="19" y="15" width="10" height="7" rx="3"/>' },
];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const mapUrl = q => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);

function dateOf(i) {
  const [y, m, d] = state.race.split('-').map(Number);
  return new Date(y, m - 1, d + i - (RACE_DAY - 1));
}
const md = d => `${d.getMonth() + 1}/${d.getDate()}`;
const full = d => `${d.getMonth() + 1} 月 ${d.getDate()} 日 星期${WEEK[d.getDay()]}`;


function renderTrip() {
  $('#days').innerHTML = DAYS.map((d, i) => {
    const t = dateOf(i);
    return `<button data-day="${i}" class="${d.race ? 'race' : ''}" aria-label="第 ${i + 1} 天，${full(t)}，${d.city}"><small>${WEEK[t.getDay()]}</small>${t.getDate()}</button>`;
  }).join('');
  $('#book').innerHTML = DAYS.map((d, i) => `
    <article class="page" style="--bg:${C[d.bg]}" aria-label="第 ${i + 1} 天">
      <div class="art">${scene(d.art)}</div>
      <div class="text">
        <p class="when"><b aria-hidden="true">${i + 1}</b><span>第 ${i + 1} 天，${full(dateOf(i))}</span></p>
        <h2>${d.title}</h2>
        <p class="verse">${d.verse}</p>
        <ol class="plan">${d.plan.map(([t, n, x, q]) => `<li><span class="time">${t}</span><div><h3>${n}</h3><p>${x}</p><a href="${mapUrl(q)}" target="_blank" rel="noopener" aria-label="在地圖上看${n}">看地圖</a></div></li>`).join('')}</ol>
        <dl><dt>今晚</dt><dd>${d.stay}</dd><dt>記得</dt><dd>${d.tip}</dd></dl>
      </div>
    </article>`).join('');
}
function markDay(i, smooth = true) {
  state.day = i; store.set('day', i);
  document.querySelectorAll('#days button').forEach((b, n) => n === i ? b.setAttribute('aria-current', 'date') : b.removeAttribute('aria-current'));
  // 看不見的頁面不接受 Tab 焦點
  document.querySelectorAll('.page').forEach((p, n) => { p.inert = n !== i; });
  const strip = $('#days'), b = strip.children[i];
  // 選中的日期已經看得到就不動日期列，少一點晃動
  const gap = 40, hidden = b.offsetLeft - gap < strip.scrollLeft || b.offsetLeft + b.offsetWidth + gap > strip.scrollLeft + strip.clientWidth;
  if (hidden) strip.scrollTo({ left: b.offsetLeft - strip.clientWidth / 2 + b.offsetWidth / 2, behavior: smooth && !reduced.matches ? 'smooth' : 'instant' });
  $('#prev').disabled = i === 0; $('#next').disabled = i === DAYS.length - 1;
  if (state.tab === 'trip') { $('#title').textContent = DAYS[i].city; }
}
// 直接換到那一天，不滑過中間的頁面；fade 時新舊畫面柔和交疊
function goDay(i, fade = true) {
  i = Math.min(DAYS.length - 1, Math.max(0, i));
  const book = $('#book');
  const jump = () => {
    book.children[i].scrollTop = 0;
    book.scrollTo({ left: i * book.clientWidth, behavior: 'instant' });
    markDay(i, fade);
  };
  if (!fade || i === state.day || reduced.matches || !document.startViewTransition) return jump();
  const t = document.startViewTransition(jump);
  t.ready.catch(() => {}); t.finished.catch(() => {}); // 連點時前一個動畫會被略過
}

function renderAll() {
  $('#view-all').innerHTML = `
    <div class="art" style="background:${C.sky}">${scene('map')}</div>
    <div class="text">
      <h2>14 天，一路往北到蒙扎</h2>
      <p class="verse">${md(dateOf(0))} 羅馬進，${md(dateOf(DAYS.length - 1))} 米蘭出。住 4 個城市，正賽在第 ${RACE_DAY} 天。</p>
      ${STOPS.map((s, n) => {
        const end = n + 1 < STOPS.length ? STOPS[n + 1].from - 1 : DAYS.length;
        const rows = DAYS.slice(s.from - 1, end).map((d, k) => {
          const i = s.from - 1 + k, t = dateOf(i);
          return `<li><button data-go="${i}" class="${d.race ? 'race' : ''}"><b>${i + 1}</b><span class="date">${md(t)}<small>週${WEEK[t.getDay()]}</small></span><span class="what">${BRIEF[i]}</span></button></li>`;
        }).join('');
        return `<section class="stop">${s.ride ? `<p class="ride">${s.ride}</p>` : ''}<h3>${s.city}${s.nights ? `<span>住 ${s.nights} 晚</span>` : ''}</h3><ol>${rows}</ol></section>`;
      }).join('')}
      <p>點任何一天，看當天的細節。</p>
    </div>`;
}

function renderRace() {
  const d = n => full(dateOf(n - 1));
  $('#view-race').innerHTML = `
    <div class="art" style="background:${C.sky}">${scene('badge')}</div>
    <div class="text">
      <h2>蒙扎，三天的大聲音</h2>
      <p class="verse">F1 已和蒙扎簽約到 2031 年，所以 2030 年會在這裡比賽。確切日期還沒公布，這裡先用 ${md(dateOf(9))} 到 ${md(dateOf(11))} 規劃。</p>
      <ol class="plan">
        <li><span class="time">週五</span><div><h3>自由練習</h3><p>${d(10)}。人最少，適合逛車迷區和老橢圓賽道。</p></div></li>
        <li><span class="time">週六</span><div><h3>排位賽</h3><p>${d(11)}。近年多在 16:00 開始。</p></div></li>
        <li><span class="time">週日</span><div><h3>正賽</h3><p>${d(12)}。近年多在 15:00 起跑。</p></div></li>
      </ol>
      <p>蒙扎從 2027 年起連三年辦衝刺賽。2030 年的賽制還不知道，場次以官方時刻表為準。</p>
      <h2>坐哪裡</h2>
      <ul class="rows">${SEATS.map(s => `<li><h3>${s.name}<b>約 €${s.eur}</b></h3><p>${s.text}</p></li>`).join('')}</ul>
      <p>票價是三日票粗估，官方公布後再更新。</p>
      <h2>從米蘭怎麼去</h2>
      <ul class="rows">
        <li><h3>搭到 Biassono-Lesmo Parco</h3><p>離賽道最近。近年賽週有火車從 Milano Porta Garibaldi 直達，下車再轉接駁車或步行。</p></li>
        <li><h3>搭到 Monza</h3><p>班次最多，約 15 分鐘。車站離賽道約 5 公里，要轉接駁車。</p></li>
      </ul>
      <h2>查官方消息</h2>
      <ul class="links">
        <li><a href="https://www.formula1.com/en/racing" target="_blank" rel="noopener">F1 賽曆</a></li>
        <li><a href="https://www.monzanet.it/en/tickets" target="_blank" rel="noopener">蒙扎賽道門票</a></li>
        <li><a href="https://www.trenord.it/en/giteintreno/experiences/monza-formula-1-gp/" target="_blank" rel="noopener">Trenord 賽週火車</a></li>
        <li><a href="https://www.ferrari.com/en-EN/museums" target="_blank" rel="noopener">法拉利博物館</a></li>
        <li><a href="https://travel-europe.europa.eu/etias_en" target="_blank" rel="noopener">ETIAS 官方說明</a></li>
      </ul>
    </div>`;
}

function renderList() {
  $('#view-list').innerHTML = `
    <div class="art" style="background:${C.peach}">${scene('home')}</div>
    <div class="text">
      <h2 id="progress" aria-live="polite"></h2>
      ${TASKS.map(([h, items]) => `<fieldset><legend>${h}</legend>${items.map(([id, t]) => `<label class="check"><input type="checkbox" data-task="${id}" ${state.done[id] ? 'checked' : ''}><span>${t}</span></label>`).join('')}</fieldset>`).join('')}
      <p>勾選會記在這台裝置上。</p>
    </div>`;
  progress();
}
function progress() {
  const ids = TASKS.flatMap(t => t[1].map(x => x[0])), left = ids.filter(id => !state.done[id]).length;
  $('#progress').textContent = left ? `還有 ${left} 件事` : '都準備好了，出發！';
}

function renderMoney() {
  $('#view-money').innerHTML = `
    <div class="art" style="background:${C.mint}">${scene('ferrari')}</div>
    <div class="text">
      <h2 id="total" aria-live="polite"></h2>
      <p class="verse" id="each"></p>
      <div class="field"><span id="pl">幾個人</span><div class="stepper" role="group" aria-labelledby="pl"><button data-step="-1" aria-label="少一人">−</button><output id="people"></output><button data-step="1" aria-label="多一人">+</button></div></div>
      <fieldset class="seg"><legend>蒙扎座位</legend>${SEATS.map(s => `<label><input type="radio" name="seat" value="${s.id}" ${s.id === state.seat ? 'checked' : ''}><span>${s.name}</span></label>`).join('')}</fieldset>
      <div class="field"><label for="rate">1 歐元等於幾元台幣</label><input id="rate" type="number" inputmode="decimal" min="1" max="100" step="0.1" value="${state.rate}"></div>
      <h2>每個人的花費</h2>
      <ul class="costs" id="costs"></ul>
      <p>以兩人同住一房、2026 年前後的物價粗估，不是報價。2030 年可能更高，建議多抓 15%。</p>
    </div>`;
  money();
}
function money() {
  const seat = SEATS.find(s => s.id === state.seat) || SEATS[1];
  const rows = COSTS.map(([n, v]) => [n, v === 'seat' ? seat.eur : v]);
  const each = rows.reduce((a, r) => a + r[1], 0), f = n => Math.round(n).toLocaleString('zh-TW');
  $('#total').textContent = `${state.people} 個人約 NT$${f(each * state.people * state.rate)}`;
  $('#each').textContent = `每人約 €${f(each)}，也就是 NT$${f(each * state.rate)}。`;
  $('#people').textContent = state.people;
  $('[data-step="-1"]').disabled = state.people <= 1; $('[data-step="1"]').disabled = state.people >= 8;
  $('#costs').innerHTML = rows.map(([n, v]) => `<li><span>${n}</span><b>€${f(v)}</b></li>`).join('');
}

function renderDates() {
  $('#openDates').textContent = `正賽 ${md(dateOf(RACE_DAY - 1))}`;
  $('#openDates').setAttribute('aria-label', `正賽 ${md(dateOf(RACE_DAY - 1))}，更改日期`);
  $('#dateOptions').innerHTML = RACE_OPTIONS.map(o => `<label class="option"><input type="radio" name="race" value="${o.id}" ${o.id === state.race ? 'checked' : ''}><span><b>${o.label}</b>${o.note}</span></label>`).join('');
}

function showTab(id) {
  const tab = TABS.find(t => t.id === id) || TABS[0];
  state.tab = tab.id;
  TABS.forEach(t => { $('#view-' + t.id).hidden = t !== tab; });
  document.querySelectorAll('#tabs a').forEach(a => a.dataset.tab === tab.id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (tab.id === 'trip') goDay(state.day, false);
  else { $('#title').textContent = tab.name; $('#view-' + tab.id).scrollTop = 0; }
}

$('#tabs').innerHTML = TABS.map(t => `<a href="#${t.id}" data-tab="${t.id}"><svg viewBox="0 0 32 32" aria-hidden="true">${t.icon}</svg>${t.name}</a>`).join('');
const arrow = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
$('#prev').innerHTML = arrow('M15 4L7 12L15 20'); $('#next').innerHTML = arrow('M9 4L17 12L9 20');

// 旅行期間打開，直接翻到今天
const now = new Date(), today = DAYS.findIndex((_, i) => dateOf(i).toDateString() === now.toDateString());
if (today >= 0) state.day = today;

$('#title').insertAdjacentHTML('beforebegin', badgeSvg());
renderAll(); renderTrip(); renderRace(); renderList(); renderMoney(); renderDates();
showTab(location.hash.slice(1) || (today >= 0 ? 'trip' : 'all'));

addEventListener('hashchange', () => showTab(location.hash.slice(1)));
let width = innerWidth;
addEventListener('resize', () => { if (innerWidth !== width) { width = innerWidth; if (state.tab === 'trip') goDay(state.day, false); } });
$('#book').addEventListener('scroll', e => {
  const b = e.currentTarget;
  if (!b.clientWidth || innerWidth !== width) return;
  const i = Math.round(b.scrollLeft / b.clientWidth);
  if (i !== state.day && DAYS[i]) markDay(i);
}, { passive: true });
$('#days').addEventListener('click', e => { const b = e.target.closest('[data-day]'); if (b) goDay(+b.dataset.day); });
$('#view-all').addEventListener('click', e => {
  const b = e.target.closest('[data-go]'); if (!b) return;
  state.day = +b.dataset.go; location.hash = 'trip';
});
$('#prev').onclick = () => goDay(state.day - 1);
$('#next').onclick = () => goDay(state.day + 1);
$('#book').addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); goDay(state.day + (e.key === 'ArrowLeft' ? -1 : 1)); }
});
$('#view-list').addEventListener('change', e => {
  const id = e.target.dataset.task; if (!id) return;
  state.done[id] = e.target.checked; store.set('done', state.done); progress();
});
$('#view-money').addEventListener('click', e => {
  const s = e.target.closest('[data-step]'); if (!s) return;
  state.people = Math.min(8, Math.max(1, state.people + +s.dataset.step)); store.set('people', state.people); money();
});
$('#view-money').addEventListener('input', e => {
  if (e.target.name === 'seat') { state.seat = e.target.value; store.set('seat', state.seat); }
  else if (e.target.id === 'rate') { const r = parseFloat(e.target.value); if (!(r > 0 && r <= 100)) return; state.rate = r; store.set('rate', r); }
  money();
});
const dlg = $('#dates');
$('#openDates').onclick = () => dlg.showModal();
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
dlg.addEventListener('change', e => {
  state.race = e.target.value; store.set('race', state.race);
  renderAll(); renderTrip(); renderRace();
  $('#openDates').textContent = `正賽 ${md(dateOf(RACE_DAY - 1))}`;
  $('#openDates').setAttribute('aria-label', `正賽 ${md(dateOf(RACE_DAY - 1))}，更改日期`);
  if (state.tab === 'trip') goDay(state.day, false);
});
if ('serviceWorker' in navigator && location.hostname !== 'localhost') navigator.serviceWorker.register('sw.js');
