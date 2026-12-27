# uk-isa-split 接手紀錄

## 目標與使用情境

- **產品定位**：`£20k ISA & LISA Allowance`（UK £20k ISA & LISA Split Planner），針對英國成年人年度 £20,000 ISA 免稅額進行 Cash ISA、Stocks & Shares ISA 與 Lifetime ISA (LISA) 配置試算，內建 LISA +25% 政府紅利（上限 £1,000）、£450,000 首購屋價上限檢核（含超標 25% 提領罰金試算）與 4 月 5 日英國稅務年度倒數。
- **地區分類**：**(A) 類硬法規／硬格式地區限定**，地區代碼 **`GB`**（`data-region="GB"`）。
- **目前版本與階段**：`v001 · Beta`（僅提供 `en` / en-GB 目標地區英文介面；`tools/directory-names.json` 已填齊 18 語公開清單名稱）。

## 施工前查核與適用條件

- **規範查核日期**：`2026-12-26`，已讀 `C:\projects\webApp\AGENTS.md`、`webapp-kit/AGENTS.md`、`languages.md`、`publishing.md`、`design.md`、`legal.md`、`docs/TASTE.md`、`docs/LOCKING.md`。
- **裝置優先順序**：一般全裝置工具（行動裝置優先，支援 `390×844` 直向單手操作與 `1280×800` 桌面雙欄顯示）。
- **專案例外與 Beta 暫緩項目**：
  - Beta 期介面僅提供目標地區英文（`en`，英式英文），轉正（移除 `Beta`）前再依規範評估是否補齊 18 語系 UI 與 5 角色黑盒驗貨（Persona QA）。
  - 本工具無後端與 Siri 捷徑需求；依 R053 屬於「帶參數／試算結果型工具」，分享按鈕置於主頁，點擊可帶入 `#lisa=...&cash=...&stocks=...&home=...` 連結與文字摘要。

## 檔案分工、資料保存、版本與快取機制

- `index.html` / `style.css` / `app.js` / `locales.js`：核心 UI 與計算邏輯，100% 無外部 CDN 依賴，使用 `localStorage`（`uk-isa-split.state` 含 `schemaVersion: 1`、`uk-isa-split.language`）且所有讀寫包在 `try/catch`（僅使用 `getItem` / `setItem` / `removeItem` 以相容 `tools/history.mjs` 封存隔離）。
- `version.js`：`const RELEASE = 'v001';`（頁首顯示為 `v001 · Beta by TaiOne`，不可點擊純文字）。
- `sw.js` / `site.js` / `download.js` / `versions.js` / `offline.html`：雙快取隔離（瀏覽器自動更新 vs 安裝版手動更新）、離線單檔打包、GoatCounter `/uk-isa-split/` 線上瀏覽計數、意見許願箱連結（`https://peterkuo.github.io/webApps/feedback/?app=uk-isa-split&v=v001&lang=en`）。

## 單檔離線版產生與驗收、授權和素材來源

- 離線檔由 `node tools/offline.mjs`（或 `node tools/prepare-preview.mjs`）產生，內嵌 `LICENSE`（MIT © 2026 TaiOne）與所有核心腳本樣式，零外部資源請求（僅保留意見箱與 MIT 規範允許項目）。
- 圖示 `icons/app-180.png`、`icons/app-192.png`、`icons/app-512.png` 由 `tools/icons.mjs` 原創繪製。

## 本機預覽、測試、建置及發布指令

```powershell
# 建置離線版並檢查預覽版號
node tools/prepare-preview.mjs
# 靜態與離線單元測試
node --test tools/verify.mjs
# 領域邊界與狀態不變量測試
node tools/state-test.mjs
# 無頭瀏覽器完整冒煙測試（Playwright）
node tools/smoke.mjs
# 共用庫靜態與混沌煙霧（於 ../webapp-kit 執行）
node tools/stability-lint.mjs uk-isa-split
node tools/stability-smoke.mjs uk-isa-split
# 發布投遞至 webApps 佇列（於 ../webapp-kit 執行）
node tools/publish-app.mjs uk-isa-split --publish --queue
```

## GitHub 儲存庫、分支、Pages 來源、正式網址

- **儲存庫**：`https://github.com/peterkuo/uk-isa-split`（public，`main` 分支根目錄發布）
- **正式網址**：`https://peterkuo.github.io/uk-isa-split/`
- **首版發布狀態**：
  - 程式交付提交：`519e5c25de92c16609da07bcd854f0edd48719be`（`v001 · Beta`）
  - Pages 上線驗收：`PASS pages-smoke: https://peterkuo.github.io/uk-isa-split/ (v001, index/version/offline 200)`
  - 公開清單佇列：已透過 `publish-app.mjs uk-isa-split --publish --queue` 投遞至 `directory_queue`（`id: 213`，狀態 `pending`，待 `webApps` 專屬窗口執行 `directory-queue.mjs flush` 合併收錄；收錄屬性標記 `data-region="GB"` 與 `Beta` 標籤）。

## 已測項目與結果、實機待測項目

- **自動化驗收（2026-12-26）**：
  - `node tools/prepare-preview.mjs`：`Preview v001` 成功建置 `offline.html`。
  - `node --test tools/verify.mjs`：19/19 PASS（涵蓋 18 語公開名稱驗證、離線單檔一致性、SW 快取與安裝隔離、GoatCounter、意見箱白名單、無孤兒控件與英國 ISA/LISA 核心計算）。
  - `node tools/state-test.mjs`：PASS（稅務年度 4/5 與 4/6 交界、2028 閏年、£20k / £4k 上限、£450k 屋價與 25% 懲罰性提領費、Hash 參數防呆）。
  - `node tools/stability-lint.mjs uk-isa-split --strict`：PASS（0 error, 0 warn）。
  - `node tools/stability-smoke.mjs uk-isa-split`：PASS（5/5 gates：clean-load, corrupt-storage, viewports-overflow, offline-mode, rapid-clicks）。
  - `node tools/smoke.mjs --url https://peterkuo.github.io/uk-isa-split/`：PASS（線上 `index.html`、`version.js`、`offline.html` 皆回傳 HTTP 200 且版號為 `v001`）。
  - Headless Edge CDP 深度檢查（`1280×800` 與 `390×844`）：16 個可見互動控件全數通過中心點 Hit-Test、無水平溢位、手機按鈕 ≥ 44×44px；實測超額警告＋Trim、>£450k 屋價檢核、Reset＋Undo、`localStorage` 重載還原、`file://offline.html` 互動均正常，0 console/page errors。
- **本機共用測試清單（`@catalog`）**：嘗試 `node tools/catalog.mjs --add uk-isa-split "UK £20k ISA & LISA Allowance"` 時，`@catalog` 正被 `id: 2002`（`node 13448`）持有逾時未釋放，待 `@catalog` 釋放後補登即可。
- **實機待測項目**：iPhone Safari / Android Chrome 加入主畫面、離線重開與手動檢查更新尚未實機手測。

## 已知限制與下一步

- 目前使用 HMRC 2026/27 稅制常數（£20,000 ISA 上限、£4,000 LISA 上限、25% 紅利、£450,000 首購屋價上限、4 月 5 日止）；未來英國財政預算案若有調整常數，需隨年度更新常數並升版。
- 尚未進行實體手機（iPhone Safari / Android Chrome）實機加至主畫面手測。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。
