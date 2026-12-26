# uk-isa-split 專案知識庫

> 最後壓縮日期：2026-12-26
> 本檔為 `uk-isa-split` 專案專屬知識（純標準 Markdown、隨專案 Git 保存，換任何 AI 皆可無痛接手；壓縮後建議 ≤ 150 行）。

## ⚠️ 待裁決衝突／待確認是否過時

（目前無）

## 🎯 第一層：願景、憲法與真人原話（神聖不可動區）

### 專案願景與「為什麼要做」
- 為英國使用者提供零上傳、離線可用的 £20,000 年度 ISA 與 £4,000 LISA 分配試算器，一眼掌握剩餘額度、+25% 政府紅利、£450,000 首購屋價上限風險與 4 月 5 日報稅年截止倒數。

### 🏛️ 不可動憲法原則
- 列為 **(A) 類硬法規／硬格式地區限定 App**，地區代碼 **`GB`**（公開清單標記 `data-region="GB"`）。
- `v001 · Beta` 階段僅提供目標地區英文（`en` / en-GB），但 `tools/directory-names.json` 必須填齊 18 語系簡短名稱並附註適用地區。
- 結果區與「？」說明頁必附明確免責聲明：「僅供本機試算參考，非正式法律／稅務意見」及 HMRC 2026/27 規則依據。
- 嚴格遵守 `TASTE.md`：無印風格低彩度、等寬數字防抖動、零 emoji 按鈕、零外部 CDN、100% 本機零上傳。

### 🗣️ 真人關鍵原話摘錄
- `2026-12-26`：「Tracks annual £20,000 UK ISA allowance across Cash/Stocks ISA and £4,000 LISA (+25% bonus, £450k home cap) with April 5 tax-year countdown.」

## 💡 第二層：給人看的技術真相與決策依據（消滅 AI 黑盒）

- **為何 LISA 上限強制夾緊 £4,000，而 Cash + Stocks + LISA 總和允許暫時超過 £20,000？**：LISA 有單戶法定 £4,000 硬上限，直接防呆避免誤填；但很多人是先填好 LISA £4,000 又調高 Cash/Stocks，若硬性鎖死拉桿會讓使用者困惑「為什麼拖不動」，因此選擇允許總和暫時超過 £20,000 並立即跳出醒目警告與一鍵「Trim to £20k」按鈕，同時教會使用者 LISA 佔用 £20,000 總額度。
- **為何 `history.mjs` 限制 `localStorage` 寫法？**：離線歷史封存工具會把每筆 `localStorage.getItem/setItem/removeItem` 加上版本隔離前綴，若程式碼或註解中出現其他 `localStorage` 字樣（如 `localStorage.clear()`），封存檢查會直接失敗。因此全專案統一只用 `getItem`/`setItem`/`removeItem`。

## ⭐ 第三層：核心決策與踩坑解法

### 關鍵決策
- `2026-12-26`｜時間計算採 `Date.UTC(y, m, d)` 計算日曆天數差｜避免英國夏令時間（BST/GMT）切換日出現 23/25 小時造成 `Math.round` 倒數誤差 1 天。
- `2026-12-26`｜依 R053 將「Share split」置於主頁、Reset 搭配 Top Layer `popover="manual"` 4.5 秒 Undo｜本工具屬於帶參數計算器，分享動機高且需防止誤清試算數字。

## 📥 第四層：近期討論收件區（待壓縮）

- `2026-12-26`：建立 `uk-isa-split` `v001 · Beta` 初版，完成 HMRC 2026/27 規則試算引擎、英國 4/5 倒數、自動化測試與無頭瀏覽器驗收。
