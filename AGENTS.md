# uk-isa-split 專案規則

此為獨立的 GitHub Pages Web App。先讀全域指示指定的共用庫，或相鄰的 `../webapp-kit/AGENTS.md` 及其共用章節。無法存取時，讀 [完整規則快照](docs/WEBAPP-RULES.md)。本專案的具體例外優先。用繁體中文溝通。

## 本專案定位與專案例外

- **地區限定分層**：**(A) 類硬法規／硬格式地區限定 App**，ISO 3166-1 alpha-2 地區代碼 **`GB`**（公開清單標記 `data-region="GB"`）。
- **產品核心**：UK £20k ISA & LISA Split Planner（英國年度 £20,000 ISA 免稅額分配試算，含 Cash ISA、Stocks & Shares ISA、£4,000 Lifetime ISA +25% 政府紅利與 £450,000 首購屋價上限檢核、4 月 5 日英國稅務年度倒數）。
- **目前階段**：**`v001 · Beta`**（介面與「？」說明僅提供目標地區英式英文 `en`／`en-GB`，免硬翻 18 語 UI；公開清單 `tools/directory-names.json` 仍完整提供 18 語簡短名稱並附註英國適用地區。轉正移除 `Beta` 標記前須補齊正式驗收與所需語系評估）。
- **免責聲明底線**：凡涉及英國 HMRC ISA／LISA 稅制規則試算，結果區與「？」說明頁皆須保留「僅供本機試算參考，非正式法律／稅務／財務意見」及年度常數來源（HMRC 2026/27 tax year: 6 April – 5 April）。

## 共通作業流程

- 每次施工先依共用開工流程檢查規範更新，按固定順序查本專案的 `README.md`、`docs/HANDOFF.md`、`docs/KNOWLEDGE.md`、`docs/RIGHTS.md` 和 Git 工作區；預設嚴格隔離不讀其他專案。
- App 交付內容修改後，依序執行：
  1. `node tools/prepare-preview.mjs`
  2. `node --test tools/verify.mjs`
  3. `node tools/state-test.mjs`
  4. 於 `../webapp-kit` 執行 `node tools/stability-lint.mjs uk-isa-split` 與 `node tools/stability-smoke.mjs uk-isa-split`
- 公開發布使用 `node ../webapp-kit/tools/publish-app.mjs uk-isa-split --publish --queue`（避免與其他 App 搶 `webApps` 鎖），並以 `gh-throttle.mjs` 遵守建倉節流冷卻。
