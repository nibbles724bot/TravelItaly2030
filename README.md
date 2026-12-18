# 小檸檬去蒙扎：2030 義大利 F1 之旅

兩週行程：羅馬 3 晚、佛羅倫斯 2 晚、波隆那 3 晚（馬拉內羅、伊莫拉）、米蘭 5 晚（蒙扎 F1、科莫湖）。
畫面走檸檬黃與海藍的平塗繪本風格，手機上像 App 一樣操作。主角「小檸檬」與所有插圖皆為原創 SVG。

## 打開

純靜態網站，不用安裝套件：

```bash
python3 -m http.server 4173
```

然後打開 http://localhost:4173

## 修改

- `data.js`：中文行程、待辦、座位、預算，以及地圖與價格
- `lang-en.js`、`lang-it.js`：英文、義大利文內容（改 `data.js` 時記得一起改）
- `i18n.js`：中文介面文字與語言切換
- `art.js`：插圖
- `photos/`、`photos.js`：每個地點的照片，以及作者與授權。照片來自 Wikimedia Commons，已裁切縮小，各自沿用原本的授權
- `app.js`、`style.css`：操作與樣式

每次更新都要把 `index.html` 裡的 `?v=` 和 `sw.js` 的快取版本一起加 1，瀏覽器才不會混用新舊檔案。

每天的行程有自己的網址，例如 `#day-12` 是正賽那天，可以加上 `?lang=en` 或 `?lang=it` 指定語言。

## 還沒確定的事

- 2030 F1 賽曆尚未公布。預設正賽 9/8，可在右上角切換成 9/1，所有日期會一起移動。蒙扎的 F1 合約[到 2031 年](https://www.formula1.com/en/latest/article/formula-1-to-race-in-monza-until-2031-with-new-six-year-extension.1ICunI10PkuvLwuozkjxQ8)。
- 預算是 2026 年前後物價的粗估，不是報價。
- 車程、開館日、賽程時間與入境規定，出發前請再查官方網站。
