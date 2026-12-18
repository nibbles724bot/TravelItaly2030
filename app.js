const $ = s => document.querySelector(s);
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
  { id: 'all', name: T.tabs.all, icon: '<path d="M16 3A10.500 10.500 0 0 1 26.500 13.500C26.500 21 16 30 16 30S5.500 21 5.500 13.500A10.500 10.500 0 0 1 16 3Z"/><circle class="b" cx="16" cy="13.500" r="4.500"/>' },
  { id: 'trip', name: T.tabs.trip, icon: '<path d="M3 6h10a3 3 0 0 1 3 3v18H5a2 2 0 0 1-2-2Z"/><path class="b" d="M29 6H19a3 3 0 0 0-3 3v18h11a2 2 0 0 0 2-2Z"/>' },
  { id: 'race', name: T.tabs.race, icon: '<rect x="4" y="3" width="4" height="26" rx="2"/><path class="b" d="M8 5h20v16H8Z"/><path d="M8 5h10v8H8ZM18 13h10v8H18Z"/>' },
  { id: 'list', name: T.tabs.list, icon: '<rect x="4" y="4" width="24" height="24" rx="7"/><path class="tick" d="M10 16l4 5 8-9"/>' },
  { id: 'money', name: T.tabs.money, icon: '<path class="b" d="M6 9L22 3a2 2 0 0 1 3 2v4Z"/><rect x="3" y="9" width="26" height="19" rx="4"/><rect class="b" x="19" y="15" width="10" height="7" rx="3"/>' },
];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const mapUrl = q => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);

function dateOf(i) {
  const [y, m, d] = state.race.split('-').map(Number);
  return new Date(y, m - 1, d + i - (RACE_DAY - 1));
}
const fmt = o => { const f = new Intl.DateTimeFormat(TEXT.locale, o); return d => f.format(d); };
const zh = LANG === 'zh', WEEK = '日一二三四五六';
const md = zh ? d => `${d.getMonth() + 1}/${d.getDate()}` : fmt({ day: 'numeric', month: 'short' });
const full = zh ? d => `${d.getMonth() + 1} 月 ${d.getDate()} 日 星期${WEEK[d.getDay()]}` : fmt({ weekday: 'long', day: 'numeric', month: 'long' });
const week = zh ? d => WEEK[d.getDay()] : fmt({ weekday: 'short' });

function renderTrip() {
  $('#days').innerHTML = DAYS.map((d, i) => {
    const t = dateOf(i);
    return `<button data-day="${i}" class="${d.race ? 'race' : ''}" aria-label="${T.dayAria(i + 1, full(t), d.city)}"><small>${week(t)}</small>${t.getDate()}</button>`;
  }).join('');
  $('#book').innerHTML = DAYS.map((d, i) => `
    <article class="page" style="--bg:${C[d.bg]}" aria-label="${T.dayLine(i + 1, full(dateOf(i)))}">
      <div class="art">${scene(d.art)}</div>
      <div class="text">
        <p class="when"><b aria-hidden="true">${i + 1}</b><span>${T.dayLine(i + 1, full(dateOf(i)))}</span></p>
        <h2>${d.title}</h2>
        <p class="verse">${d.verse}</p>
        <ol class="plan pics">${d.plan.map(([t, n, x, q, pic]) => `<li>${thumb(pic)}<div><span class="time">${t}</span><h3>${n}</h3><p>${x}</p><a href="${mapUrl(q)}" target="_blank" rel="noopener" aria-label="${T.mapAria(n)}">${T.map}</a></div></li>`).join('')}</ol>
        <dl><dt>${T.tonight}</dt><dd>${d.stay}</dd><dt>${T.remember}</dt><dd>${d.tip}</dd></dl>
        <button class="credit" data-credits aria-haspopup="dialog">${T.credits}</button>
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
  if (state.tab === 'trip') {
    $('#title').textContent = DAYS[i].city;
    // 每天有自己的網址（#day-1 到 #day-14），換天時改網址但不多塞上一頁紀錄
    if (location.hash !== '#day-' + (i + 1)) history.replaceState(null, '', '#day-' + (i + 1));
    document.title = `${DAYS[i].title} | ${T.dayLine(i + 1, md(dateOf(i)))} | ${T.appName}`;
  }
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
      <h2>${T.allTitle}</h2>
      <p class="verse">${T.allText(md(dateOf(0)), md(dateOf(DAYS.length - 1)), RACE_DAY)}</p>
      ${STOPS.map((s, n) => {
        const end = n + 1 < STOPS.length ? STOPS[n + 1].from - 1 : DAYS.length;
        const rows = DAYS.slice(s.from - 1, end).map((d, k) => {
          const i = s.from - 1 + k, t = dateOf(i);
          return `<li><button data-go="${i}" class="${d.race ? 'race' : ''}"><b>${i + 1}</b><span class="date">${md(t)}<small>${zh ? '週' : ''}${week(t)}</small></span><span class="what">${BRIEF[i]}</span>${thumb(BRIEF_THUMB[i])}</button></li>`;
        }).join('');
        return `<section class="stop">${s.ride ? `<p class="ride">${s.ride}</p>` : ''}<h3>${s.city}${s.nights ? `<span>${T.nights(s.nights)}</span>` : ''}</h3><ol>${rows}</ol></section>`;
      }).join('')}
      <p>${T.allHint}</p>
      <button class="credit" data-credits aria-haspopup="dialog">${T.credits}</button>
    </div>`;
}

const RACE_LINKS = ['https://www.formula1.com/en/racing', 'https://www.monzanet.it/en/tickets', 'https://www.trenord.it/en/giteintreno/experiences/monza-formula-1-gp/', 'https://www.ferrari.com/en-EN/museums', 'https://travel-europe.europa.eu/etias_en'];
function renderRace() {
  const first = RACE_DAY - 3; // 週五
  $('#view-race').innerHTML = `
    <div class="art" style="background:${C.sky}">${scene('badge')}</div>
    <div class="text">
      <h2>${T.raceTitle}</h2>
      <p class="verse">${T.raceText(md(dateOf(first)), md(dateOf(first + 2)))}</p>
      <ol class="plan">${T.sessions.map(([t, n, x], i) => `<li><span class="time">${t}</span><div><h3>${n}</h3><p>${x(full(dateOf(first + i)))}</p></div></li>`).join('')}</ol>
      <p>${T.sprint}</p>
      <h2>${T.seatsTitle}</h2>
      <ul class="rows">${SEATS.map(s => `<li><h3>${s.name}<b>${T.about} €${s.eur}</b></h3><p>${s.text}</p></li>`).join('')}</ul>
      <p>${T.seatsNote}</p>
      <h2>${T.goTitle}</h2>
      <ul class="rows">${T.go.map(([n, x]) => `<li><h3>${n}</h3><p>${x}</p></li>`).join('')}</ul>
      <h2>${T.linksTitle}</h2>
      <ul class="links">${RACE_LINKS.map((u, i) => `<li><a href="${u}" target="_blank" rel="noopener">${T.links[i]}</a></li>`).join('')}</ul>
    </div>`;
}

function renderList() {
  $('#view-list').innerHTML = `
    <div class="art" style="background:${C.peach}">${scene('home')}</div>
    <div class="text">
      <h2 id="progress" aria-live="polite"></h2>
      ${TASKS.map(([h, items]) => `<fieldset><legend>${h}</legend>${items.map(([id, t]) => `<label class="check"><input type="checkbox" data-task="${id}" ${state.done[id] ? 'checked' : ''}><span>${t}</span></label>`).join('')}</fieldset>`).join('')}
      <p>${T.saved}</p>
    </div>`;
  progress();
}
function progress() {
  const ids = TASKS.flatMap(t => t[1].map(x => x[0])), left = ids.filter(id => !state.done[id]).length;
  $('#progress').textContent = left ? T.left(left) : T.allDone;
}

function renderMoney() {
  $('#view-money').innerHTML = `
    <div class="art" style="background:${C.mint}">${scene('ferrari')}</div>
    <div class="text">
      <h2 id="total" aria-live="polite"></h2>
      <p class="verse" id="each"></p>
      <div class="field"><span id="pl">${T.people}</span><div class="stepper" role="group" aria-labelledby="pl"><button data-step="-1" aria-label="${T.fewer}">−</button><output id="people"></output><button data-step="1" aria-label="${T.more}">+</button></div></div>
      <fieldset class="seg"><legend>${T.seat}</legend>${SEATS.map(s => `<label><input type="radio" name="seat" value="${s.id}" ${s.id === state.seat ? 'checked' : ''}><span>${s.name}</span></label>`).join('')}</fieldset>
      <div class="field"><label for="rate">${T.rate}</label><input id="rate" type="number" inputmode="decimal" min="1" max="100" step="0.1" value="${state.rate}"></div>
      <h2>${T.costTitle}</h2>
      <ul class="costs" id="costs"></ul>
      <p>${T.costNote}</p>
    </div>`;
  money();
}
function money() {
  const seat = SEATS.find(s => s.id === state.seat) || SEATS[1];
  const rows = COSTS.map(([n, v]) => [n, v === 'seat' ? seat.eur : v]);
  const each = rows.reduce((a, r) => a + r[1], 0), f = n => Math.round(n).toLocaleString(TEXT.locale, { useGrouping: 'always' });
  $('#total').textContent = T.total(state.people, f(each * state.people * state.rate), f(each * state.people));
  $('#each').textContent = T.each(f(each), f(each * state.rate));
  $('#people').textContent = state.people;
  $('[data-step="-1"]').disabled = state.people <= 1; $('[data-step="1"]').disabled = state.people >= 8;
  $('#costs').innerHTML = rows.map(([n, v]) => `<li><span>${n}</span><b>€${f(v)}</b></li>`).join('');
}

function renderDates() {
  $('#openDates').textContent = T.raceOn(md(dateOf(RACE_DAY - 1)));
  $('#openDates').setAttribute('aria-label', T.changeRace(md(dateOf(RACE_DAY - 1))));
  $('#dateOptions').innerHTML = RACE_OPTIONS.map(o => `<label class="option"><input type="radio" name="race" value="${o.id}" ${o.id === state.race ? 'checked' : ''}><span><b>${o.label}</b>${o.note}</span></label>`).join('');
}

function showTab(id) {
  const day = /^day-(\d+)$/.exec(id);
  if (day && DAYS[day[1] - 1]) { state.day = day[1] - 1; id = 'trip'; }
  const tab = TABS.find(t => t.id === id) || TABS[0];
  state.tab = tab.id;
  TABS.forEach(t => { $('#view-' + t.id).hidden = t !== tab; });
  document.querySelectorAll('#tabs a').forEach(a => a.dataset.tab === tab.id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (tab.id === 'trip') goDay(state.day, false);
  else { $('#title').textContent = tab.name; $('#view-' + tab.id).scrollTop = 0; document.title = T.siteTitle; }
}

for (const el of document.querySelectorAll('[data-t]')) el.textContent = T[el.dataset.t];
for (const el of document.querySelectorAll('[data-aria]')) el.setAttribute('aria-label', T[el.dataset.aria]);
for (const t of TABS) $('#view-' + t.id).setAttribute('aria-label', t.name);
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
  location.hash = 'day-' + (+b.dataset.go + 1);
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
  $('#openDates').textContent = T.raceOn(md(dateOf(RACE_DAY - 1)));
  $('#openDates').setAttribute('aria-label', T.changeRace(md(dateOf(RACE_DAY - 1))));
  if (state.tab === 'trip') goDay(state.day, false);
});
// 語言：記住選擇後重新載入，停在同一個分頁
$('#langOptions').innerHTML = Object.entries(LANGS).map(([id, [, name]]) => `<label class="option"><input type="radio" name="lang" value="${id}" ${id === LANG ? 'checked' : ''}><span lang="${id}"><b>${name}</b></span></label>`).join('');
const langDlg = $('#langs');
$('#openLang').textContent = LANGS[LANG][0];
$('#openLang').onclick = () => langDlg.showModal();
langDlg.addEventListener('click', e => { if (e.target === langDlg) langDlg.close(); });
langDlg.addEventListener('close', () => {
  const id = langDlg.querySelector(':checked').value;
  if (id === LANG) return;
  store.set('lang', id);
  // 網址也帶上語言，無痕模式存不了時一樣有效
  const u = new URL(location.href); u.searchParams.set('lang', id); location.replace(u);
});
// 照片來源：依行程順序列出作者與授權
const esc = t => t.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
const out = (href, text) => href ? `<a href="${esc(href)}" target="_blank" rel="noopener">${esc(text)}</a>` : esc(text);
$('#creditList').innerHTML = DAYS.flatMap(d => d.plan).map(([, n, , , pic]) => {
  const [title, author, lic, licUrl, page] = PHOTOS[pic];
  return `<li>${thumb(pic)}<div><b>${n}</b><p>${out(page, title)}</p><p>${esc(author)}, ${out(licUrl, lic)}</p></div></li>`;
}).join('');
const creditDlg = $('#credits');
document.addEventListener('click', e => { if (e.target.closest('[data-credits]')) { creditDlg.showModal(); creditDlg.scrollTop = 0; } });
creditDlg.addEventListener('click', e => { if (e.target === creditDlg) creditDlg.close(); });
if ('serviceWorker' in navigator && location.hostname !== 'localhost') navigator.serviceWorker.register('sw.js');
