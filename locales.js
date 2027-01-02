'use strict';

const messages = {
  en: {
    title: 'UK £20k ISA & LISA Allowance (2026–27)',
    skipToMain: 'Skip to calculator',
    appName: 'UK £20k ISA & LISA 2026–27',
    appSub: '£20k Adult Cap · £4k LISA (+25% Bonus) · IFISA · Separate £9k Junior ISA',
    langLabel: 'Language',
    offlineSave: 'Offline version',
    offlineTitle: 'Download standalone single-file HTML',
    about: 'About',
    close: 'Close',
    lawBadge: 'HMRC 2026–27 Tax Year (6 Apr 2026 – 5 Apr 2027) · £20,000 Adult Cap · £4,000 LISA (+25% Bonus) · £9,000 Separate JISA',
    msAdult: 'Adult Used',
    msBonus: 'LISA Bonus',
    msRemain: 'Remaining',
    inputsHeading: '2026–27 ISA Contributions (GBP)',
    resetBtn: 'Reset',
    presetBalanced: 'Balanced £20k',
    presetLisaStocks: '£4k LISA + £16k S&S',
    presetFamily: '£20k + £9k JISA',
    presetFourWay: '4-Way + JISA',
    lblCash: 'Cash ISA (£)',
    hintCash: 'Tax-free cash savings. Counts toward the £20,000 adult ISA cap (ungrouped, ≤2dp).',
    lblStocks: 'Stocks & Shares ISA (£)',
    hintStocks: 'Equities, funds, and ETFs. Counts toward the £20,000 adult ISA cap.',
    lblIfIsa: 'Innovative Finance ISA (£)',
    hintIfIsa: 'Peer-to-peer lending & crowdfunding debt (IFISA). Counts toward the £20,000 adult cap.',
    lblLisa: 'Lifetime ISA — LISA (£)',
    hintLisa: '£4,000 annual sub-cap (+25% bonus up to £1,000). Counts toward £20k; excess >£4k is flagged.',
    lblJisa: 'Junior ISA — Child Under 18 (£)',
    hintJisa: 'Separate £9,000/yr cap per eligible child. Does NOT consume your £20,000 adult allowance.',
    saveToggle: 'Save in this browser',
    clearSaved: 'Clear saved data',
    confirmClear: 'Confirm clear?',
    cancelBtn: 'Cancel',
    resultsHeading: '2026–27 ISA Allowance & Bonus Summary',
    copyBtn: 'Copy',
    csvBtn: 'Export CSV',
    shareBtn: 'Share',
    printBtn: 'Print A4',
    kpiAdultUsed: 'Adult ISA Used',
    kpiAdultRemain: 'Adult Remaining',
    kpiLisaBonus: 'LISA +25% Bonus',
    kpiTotalPot: 'Total Tax-Free Pot',
    breakdownHeading: 'Itemized 2026–27 HMRC Allowance Breakdown',
    rowCash: 'Cash ISA',
    rowStocks: 'Stocks & Shares ISA',
    rowIfIsa: 'Innovative Finance ISA (IFISA)',
    rowLisa: 'Lifetime ISA (LISA)',
    rowAdultTotal: 'Adult ISA Total (Cap £20,000)',
    rowAdultRemain: 'Adult Allowance Remaining',
    rowAdultExcess: 'Adult Allowance Excess (>£20,000)',
    rowLisaExcess: 'LISA Sub-Cap Excess (>£4,000)',
    rowLisaBonus: 'LISA 25% Gov Bonus (Max £1,000)',
    rowJisa: 'Junior ISA (Separate £9,000 Cap)',
    rowJisaStatus: 'Junior ISA Remaining / Excess',
    rowTotalPot: 'Total Tax-Free Pot (Incl. Bonus & JISA)',
    jisaRemainLbl: 'remaining',
    jisaExcessLbl: 'OVER £9,000 CAP',
    stAllValid: 'All contributions are within 2026–27 HMRC ISA limits.',
    stAllValidFull: 'Full £20,000 adult ISA allowance allocated cleanly within 2026–27 HMRC limits.',
    stJisaNote: ' Junior ISA is tracked under its separate £9,000 child cap.',
    stOverPrefix: 'Statutory cap exceeded: ',
    stAdultOverPart: 'Adult ISA excess ',
    stLisaOverPart: 'LISA sub-cap (>£4,000) excess ',
    stJisaOverPart: 'Junior ISA (>£9,000) excess ',
    errInvalidInput: 'Check highlighted input — enter valid ungrouped GBP amounts (0.00–1000000.00, ≤2 decimal places).',
    sourcesHeading: 'Legal Basis (2026–27) & Scope Limits',
    caveatText: 'Offline calculation based on UK HMRC 2026–27 ISA regulations (£20,000 adult cap across Cash, Stocks & Shares, IFISA, and £4,000 LISA with 25% government bonus up to £1,000; separate £9,000 Junior ISA cap). Excludes LISA age/first-home £450,000 cap checks, Flexible ISA replacements, and prior-year transfers. Not formal tax or financial advice.',
    aboutBody: '100% offline UK 2026–27 ISA, LISA, IFISA & Junior ISA allowance planner. Uses exact integer pence arithmetic with explicit excess flagging for the £20,000 adult cap, £4,000 LISA sub-cap, and separate £9,000 JISA cap. Zero network tracking.',
    browserUpdates: 'Automatic online updates',
    checkUpdate: 'Check for updates',
    checking: 'Checking for updates…',
    latest: 'Already on the latest version.',
    updated: 'Updated — reload to use the new version.',
    updateFailed: 'Update check failed (offline).',
    fixedVersion: 'Standalone offline HTML snapshot (no automatic updates).',
    copied: 'Summary copied to clipboard.',
    shared: 'Clean app link copied to clipboard.',
    csvDone: 'CSV exported.',
    copyFailed: 'Clipboard blocked — copy manually below.',
    manualCopyLabel: 'Clipboard blocked — select and copy the text below:',
    undoNotice: 'Inputs updated.',
    undoBtn: 'Undo',
    conflictNotice: 'Saved data was modified in another tab.',
    reloadLatest: 'Reload latest',
    overwriteSaved: 'Overwrite saved',
    corruptNotice: 'Saved browser data is unreadable or corrupted.',
    recoverDefaults: 'Recover',
    clearCorruptOnly: 'Clear corrupt data only',
    resetInputsToo: 'Clear data & reset inputs',
    clearFailedNotice: 'Could not clear browser storage — retry below.',
    retryClear: 'Retry clear'
  },
  'zh-TW': {
    title: '英國 £20k ISA 與 LISA 配額試算 (2026–27)',
    skipToMain: '跳至試算表單',
    appName: '英國 £20k ISA 與 LISA 2026–27',
    appSub: '成人 £20k 上限 · LISA £4k (+25% 紅利) · IFISA · 獨立 £9k 兒童 JISA',
    langLabel: '語言',
    offlineSave: '離線單檔版',
    offlineTitle: '下載單檔離線 HTML',
    about: '關於',
    close: '關閉',
    lawBadge: '英國 HMRC 2026–27 稅務年度（2026/04/06–2027/04/05）· 成人 £20,000 · LISA £4,000 (+25% 紅利) · 獨立 £9,000 JISA',
    msAdult: '成人已用',
    msBonus: 'LISA 紅利',
    msRemain: '剩餘額度',
    inputsHeading: '2026–27 年度 ISA 投入金額（英鎊 GBP）',
    resetBtn: '重設',
    presetBalanced: '均衡 £20k',
    presetLisaStocks: '£4k LISA + £16k 股',
    presetFamily: '£20k + £9k 兒童',
    presetFourWay: '四帳 + 兒童',
    lblCash: 'Cash ISA 現金帳戶（£）',
    hintCash: '免稅現金定存／活存，計入成人 £20,000 合併上限（勿填千分位逗號，最多 2 位小數）。',
    lblStocks: 'Stocks & Shares ISA 投資帳戶（£）',
    hintStocks: '股票、基金與 ETF 免稅投資，計入成人 £20,000 合併上限。',
    lblIfIsa: 'Innovative Finance ISA（IFISA，£）',
    hintIfIsa: 'P2P 借貸與債權群募免稅帳戶，計入成人 £20,000 合併上限。',
    lblLisa: 'Lifetime ISA — LISA 終身帳戶（£）',
    hintLisa: '年度子上限 £4,000（享 25% 最高 £1,000 政府紅利），計入 £20k；超過 £4,000 將明確警示。',
    lblJisa: 'Junior ISA — 未滿 18 歲兒童帳戶（£）',
    hintJisa: '每位符合資格兒童獨立享有 £9,000 年度上限，不占用成人 £20,000 額度。',
    saveToggle: '在此瀏覽器保存',
    clearSaved: '清除已存資料',
    confirmClear: '確定清除？',
    cancelBtn: '取消',
    resultsHeading: '2026–27 ISA 配額與政府紅利試算',
    copyBtn: '複製摘要',
    csvBtn: '匯出 CSV',
    shareBtn: '分享',
    printBtn: '列印 A4',
    kpiAdultUsed: '成人 ISA 已用額度',
    kpiAdultRemain: '成人剩餘免稅額',
    kpiLisaBonus: 'LISA +25% 政府紅利',
    kpiTotalPot: '免稅總投入（含紅利/JISA）',
    breakdownHeading: '2026–27 HMRC 各項 ISA 配額與超額明細',
    rowCash: 'Cash ISA（現金）',
    rowStocks: 'Stocks & Shares ISA（股票基金）',
    rowIfIsa: 'Innovative Finance ISA（IFISA）',
    rowLisa: 'Lifetime ISA（LISA）',
    rowAdultTotal: '成人 ISA 合計（上限 £20,000）',
    rowAdultRemain: '成人年度剩餘額度',
    rowAdultExcess: '成人額度超標（>£20,000）',
    rowLisaExcess: 'LISA 子上限超標（>£4,000）',
    rowLisaBonus: 'LISA 25% 政府紅利（上限 £1,000）',
    rowJisa: 'Junior ISA（獨立 £9,000 上限）',
    rowJisaStatus: 'Junior ISA 剩餘／超標',
    rowTotalPot: '免稅總規模（成人＋紅利＋兒童 JISA）',
    jisaRemainLbl: '剩餘',
    jisaExcessLbl: '超出 £9,000 上限',
    stAllValid: '所有投入皆符合英國 HMRC 2026–27 年度 ISA 法定上限。',
    stAllValidFull: '已完整配置成人 £20,000 免稅額，所有帳戶皆符合 HMRC 2026–27 法定上限。',
    stJisaNote: ' 兒童 Junior ISA 採獨立 £9,000 上限計算，不影響成人額度。',
    stOverPrefix: '法定上限超標警示：',
    stAdultOverPart: '成人 ISA 超額 ',
    stLisaOverPart: 'LISA 子上限（>£4,000）超額 ',
    stJisaOverPart: '兒童 JISA（>£9,000）超額 ',
    errInvalidInput: '請檢查標示欄位 — 請輸入正確且不含逗號的英鎊金額（0.00–1000000.00，最多 2 位小數）。',
    sourcesHeading: '2026–27 法源依據與適用範圍',
    caveatText: '依據英國 HMRC 2026–27 稅務年度 ISA 規範離線試算（成人 £20,000 合併上限含 Cash、Stocks & Shares、IFISA 與 £4,000 LISA 享 25% 最高 £1,000 紅利；兒童獨立 £9,000 JISA 上限）。不含 LISA 開戶年齡／£450,000 首購屋價檢核、Flexible ISA 回存與跨年度轉移，非正式稅務或理財建議。',
    aboutBody: '100% 離線運作之英國 2026–27 ISA、LISA、IFISA 與兒童 JISA 配額試算工具。採用精確整數便士運算，明確警示 £20,000 成人上限、£4,000 LISA 子上限與獨立 £9,000 JISA 上限超標，零網路追蹤。',
    browserUpdates: '線上自動檢查更新',
    checkUpdate: '檢查更新',
    checking: '正在檢查更新…',
    latest: '目前已是最新版本。',
    updated: '已下載新版 — 重新整理即可套用。',
    updateFailed: '檢查更新失敗（目前離線）。',
    fixedVersion: '單檔離線 HTML 快照（不自動連線更新）。',
    copied: '已複製試算摘要。',
    shared: '已複製乾淨連結。',
    csvDone: '已匯出 CSV。',
    copyFailed: '剪貼簿受限 — 請於下方手動複製。',
    manualCopyLabel: '剪貼簿受限 — 請選取並複製下方文字：',
    undoNotice: '已更新欄位。',
    undoBtn: '復原',
    conflictNotice: '其他分頁已修改已存資料。',
    reloadLatest: '重新載入最新資料',
    overwriteSaved: '覆蓋已存資料',
    corruptNotice: '瀏覽器已存資料損毀或無法讀取。',
    recoverDefaults: '修復',
    clearCorruptOnly: '僅清除損毀資料',
    resetInputsToo: '清除資料並重設欄位',
    clearFailedNotice: '無法清除瀏覽器儲存資料 — 請重試。',
    retryClear: '重試清除'
  }
};


/* taione-brand-footer */
;(function(){
  var _b = {"en":{"author":"TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.","moreApps":"More apps by TaiOne ↗","feedback":"Report issue / suggestion / wish"},"zh-TW":{"author":"TaiOne，諧音「臺灣」。希望你喜歡這些小工具，也因此多喜歡臺灣一點。","moreApps":"查看 TaiOne 的其他應用程式 ↗","feedback":"回報問題／建議／敲碗"},"zh-CN":{"author":"TaiOne，谐音“台湾”。希望你喜欢这些小工具，也因此多喜欢台湾一点。","moreApps":"查看 TaiOne 的其他应用 ↗","feedback":"反馈问题／建议／许愿"},"ja":{"author":"TaiOne は「台湾」と響きが似ています。この小さなツールを気に入って、台湾のことも少し好きになってくれたらうれしいです。","moreApps":"TaiOne の他のアプリを見る ↗","feedback":"不具合報告・ご提案・リクエスト"},"ko":{"author":"TaiOne은 대만의 영어 이름인 Taiwan과 발음이 비슷해요. 이 작은 도구들이 마음에 드셨다면 대만도 조금 더 좋아해 주시면 좋겠어요.","moreApps":"TaiOne의 다른 앱 보기 ↗","feedback":"문제 신고 / 제안 / 새 앱 요청"},"es":{"author":"TaiOne suena a Taiwán. Si te gustan estas pequeñas herramientas, espero que también le tomes un poco más de cariño a Taiwán.","moreApps":"Más apps de TaiOne ↗","feedback":"Reportar problema / sugerencia / idea"},"pt":{"author":"TaiOne soa como Taiwan. Se você gostar destas pequenas ferramentas, espero que goste um pouquinho mais de Taiwan também.","moreApps":"Mais apps de TaiOne ↗","feedback":"Relatar problema / sugestão / ideia"},"fr":{"author":"TaiOne se prononce presque comme Taïwan. Si ces petits outils vous plaisent, j’espère qu’ils vous feront aimer Taïwan un peu plus.","moreApps":"Plus d’apps de TaiOne ↗","feedback":"Signaler un bug / suggestion / idée"},"de":{"author":"TaiOne klingt wie Taiwan. Wenn dir diese kleinen Helfer gefallen, hoffe ich, dass dir auch Taiwan ein wenig mehr ans Herz wächst.","moreApps":"Weitere Apps von TaiOne ↗","feedback":"Problem melden / Vorschlag / Wunsch"},"it":{"author":"TaiOne suona come Taiwan. Se questi piccoli strumenti ti piacciono, spero che ti facciano amare un po’ di più anche Taiwan.","moreApps":"Altre app di TaiOne ↗","feedback":"Segnala problema / suggerimento / idea"},"ru":{"author":"TaiOne созвучно слову «Тайвань». Надеюсь, если вам понравятся эти маленькие инструменты, Тайвань тоже станет вам чуточку ближе.","moreApps":"Другие приложения TaiOne ↗","feedback":"Сообщить о проблеме / идея / пожелание"},"tr":{"author":"TaiOne, Tayvan gibi okunuyor. Umarım bu küçük araçları beğenir ve Tayvan’ı da biraz daha seversiniz.","moreApps":"TaiOne’un diğer uygulamaları ↗","feedback":"Sorun bildir / öneri / yeni uygulama isteği"},"ar":{"author":"يُشبه نطق TaiOne اسم تايوان. إذا أعجبتك هذه الأدوات الصغيرة، فأتمنى أن تحبّ تايوان أكثر قليلًا أيضًا.","moreApps":"المزيد من تطبيقات TaiOne ↗","feedback":"الإبلاغ عن مشكلة / اقتراح / أمنية"},"hi":{"author":"TaiOne सुनने में ताइवान जैसा लगता है। उम्मीद है कि अगर आपको ये छोटे-छोटे टूल पसंद आएँ, तो ताइवान भी थोड़ा और प्यारा लगेगा।","moreApps":"TaiOne के अन्य ऐप ↗","feedback":"समस्या रिपोर्ट / सुझाव / नए ऐप का अनुरोध"},"bn":{"author":"TaiOne নামটি শুনতে তাইওয়ানের মতো। আশা করি এই ছোট ছোট টুলগুলো আপনার ভালো লাগলে তাইওয়ানকেও আরেকটু বেশি ভালো লাগবে।","moreApps":"TaiOne-এর অন্যান্য অ্যাপ ↗","feedback":"সমস্যা জানান / পরামর্শ / নতুন অ্যাপের অনুরোধ"},"id":{"author":"TaiOne terdengar seperti Taiwan. Jika Anda menyukai alat-alat kecil ini, semoga Anda juga makin menyukai Taiwan.","moreApps":"Aplikasi TaiOne lainnya ↗","feedback":"Laporkan masalah / saran / ide aplikasi"},"vi":{"author":"TaiOne nghe gần giống Taiwan, tên tiếng Anh của Đài Loan. Nếu bạn thích những công cụ nhỏ này, hy vọng bạn cũng sẽ yêu Đài Loan thêm một chút.","moreApps":"Ứng dụng khác của TaiOne ↗","feedback":"Báo lỗi / góp ý / đề xuất ứng dụng"},"th":{"author":"TaiOne ออกเสียงคล้ายกับคำว่าไต้หวัน ถ้าคุณชอบเครื่องมือเล็ก ๆ เหล่านี้ ก็หวังว่าคุณจะชอบไต้หวันมากขึ้นอีกนิดด้วย","moreApps":"แอปอื่น ๆ ของ TaiOne ↗","feedback":"แจ้งปัญหา / ข้อเสนอแนะ / ขอแอปใหม่"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _b[_k] || _b[_k.split('-')[0]] || _b.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.author) _add.author = _src.author;
      if (!_o.moreApps) _add.moreApps = _src.moreApps;
      if (!_o.feedback) _add.feedback = _src.feedback;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-AU":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-CA":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-GB":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-NZ":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-SG":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-US":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-AT":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-CH":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-BE":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CA":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CH":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"es-MX":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Partilhar resultado","shareCopied":"Resultado e link copiados"},"pt-BR":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"nl-BE":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"tl":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _src.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _src.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { messages };
}
