# 德國鐵路聖誕倒數月曆

互動式聖誕倒數月曆，每天打開一扇門，認識一則德國鐵路與冬季文化的小故事。支援繁體中文、德文、英文。

使用 React、Vite 與 Tailwind CSS。

網站：https://wante98.github.io/advent-calendar/

## 開始使用

需要 Node.js 22.12 以上版本。

```bash
npm install
npm run dev      # 開發模式，頁面底部有「測試模式」開關，可打開任何一天
npm run build    # 編譯正式版到 dist/，不顯示測試開關
npm run preview  # 預覽編譯結果
```

## 部署

推送到 `main` 後，GitHub Actions 會自動編譯並更新網站（`.github/workflows/deploy.yml`）。

## 常用修改

| 想改什麼 | 檔案 |
| --- | --- |
| 每天的故事 | `src/data/days.js` |
| 按鈕與介面文字 | `src/i18n/translations.js` |
| 門後的小圖示 | `src/data/icons.js` |
| 模擬日期、底圖 | `src/config.js` |
| 顏色、動畫、欄數 | `src/styles/index.css` |

## 專案結構

```
src/
  App.jsx          狀態與日期鎖定、開門流程
  config.js        設定
  components/      門、月曆、彈窗、牌匾、語言切換、下雪等元件
  data/            24 天故事與圖示
  i18n/            三語字典與翻譯函式
  lib/             日期、localStorage、下雪動畫等工具
  styles/          樣式
  assets/          底圖
```

開過的門與語言設定存在瀏覽器的 localStorage。
