# 健康目標追蹤技能

這是一項可重複使用的技能，用於建立個人健康目標追蹤工具，包含「Today」、「Training」、「Medical」、「Diet」與「Emotion Practice」分頁。內容保留通用資訊架構與互動模式，並讓每位使用者的資料彼此獨立。

## 內容

- [`SKILL.md`](SKILL.md)：建置流程、分頁需求、呈現模式、方法說明與安全指引。
- [`references/schema.md`](references/schema.md)：目標、簽到、每日簡報及醫療資訊範本的資料結構。
- [`references/actions.md`](references/actions.md)：核心操作的行為規格。
- [`README.md`](README.md)：English README。
- [`demo/`](demo/)：繁體中文互動示範網頁原始檔。

## 使用方式

將技能檔交給程式開發代理，並說明想使用的平台、資料儲存方式與功能。技能會從空白資料開始；只輸入您自行選擇提供的資料。請自行設定目標與單位，不要把示意數值當成建議。

## 隱私與健康資訊

本儲存庫只包含通用產品設計，不含線上應用程式的原始碼或資料庫，也不含個人識別資訊或真實健康紀錄。醫療欄位僅供使用者自行輸入及顯示。「Medical」分頁僅供資訊顯示，不用於診斷。

請妥善保護健康紀錄、盡量減少資料蒐集，且不要將使用者資料、匯出檔、截圖或憑證提交至公開儲存庫。調整資料儲存方式前請先閱讀 [`references/schema.md`](references/schema.md)；實作寫入操作前請閱讀 [`references/actions.md`](references/actions.md)。

## 設計概要

「Today」分頁依序呈現每日簡報、今日儀表板、昨日回顧、快速簽到、目標清單，以及最新 12 筆簽到。「Training」提供每週活動檢視、可替換器械與可調整組數／動作的四次訓練安排；「Medical」分為門診發現與治療、體檢發現、長期跟進；「Diet」按日期彙整餐飲與營養目標，餐飲變更同步熱量與蛋白質簽到。「Medical」提供由使用者管理的資訊範本。「Emotion Practice」結合虛構情境練習與非暴力溝通學習卡。

## 互動示範網頁

[`demo/`](demo/) 資料夾包含可獨立執行的 HTML、CSS 與 JavaScript。可在瀏覽器開啟 `demo/index.html`，或使用靜態 HTTP 伺服器提供該資料夾。範例資料為合成資料，使用者輸入的記錄只保存在瀏覽器本機儲存空間。

## 授權

本儲存庫採用 MIT License 授權。完整授權條文請見 [`LICENSE`](LICENSE)。
