/* TopikLight — Beta MVP prototype (static, no backend, no external calls)
   Languages: 繁體中文 (default) · Tiếng Việt · English · 日本語 · 한국어
   All sample questions and model answers are original (not NIIED past exam texts).
   Result screen: free teaser (grade band, counts, 1st correction) + locked full feedback. */
(function () {
  'use strict';

  /* =========================================================
     i18n — interface strings
     ========================================================= */
  var I18N = {
    'zh-TW': {
      'doc.title': 'TopikLight｜TOPIK II 寫作 51～54 免費寫作診斷（Beta）',
      'hero.badge': '免費寫作診斷 ・ TOPIK II 寫作 51–54',
      'hero.title': '寫完 51～54 題，<br><em>1 分鐘</em>免費看懂<br>預估級數與失分點',
      'hero.sub': '不用註冊、不用付費。貼上或上傳你的作答，馬上看到預估級數、可修正的句子與高分詞彙預覽；完整批改、母語講解與範文解鎖後就能看。',
      'hero.b1': '5 種語言介面與母語講解',
      'hero.b2': '原稿紙字數自動計算',
      'hero.b3': '免註冊・免費看預估級數',
      'hero.cta1': '免費寫作診斷',
      'hero.cta2': '領取免費 1 次解鎖',
      'hero.note': 'Beta 原型：本頁的分數與批改為示範資料。',
      'hero.cardBand': '預估 TOPIK 4 級水準 · 5 級還差一點點',
      'hero.cardSum': '發現 12 句可修正 · 7 個高分詞彙！',
      'hero.cardLock': '解鎖看完整批改',
      'demo.kicker': '免費寫作診斷 DEMO',
      'demo.h2': '選一題，馬上免費試試看',
      'demo.sub': '先按「填入範例答案」→「看我的預估級數」，30 秒看懂免費摘要和鎖住的完整批改長什麼樣子。',
      'tab.s51': '實用文', 'tab.s52': '說明文', 'tab.s53': '圖表描述', 'tab.s54': '論述文',
      'chip.own': '自製範例題（非考古題）',
      'qmeta.51': '第 51 題 · 10 分',
      'qmeta.52': '第 52 題 · 10 分',
      'qmeta.53': '第 53 題 · 30 分',
      'qmeta.54': '第 54 題 · 50 分',
      'editor.label': '你的答案',
      'editor.placeholder': '在這裡貼上或輸入你的韓文作答…',
      'editor.fill': '填入範例答案',
      'editor.withSpace': '含空格',
      'editor.noSpace': '不含空格',
      'editor.unit': '字',
      'editor.gridToggle': '原稿紙格線預覽（每行 20 格）',
      'editor.gridEmpty': '開始輸入答案後，這裡會即時顯示原稿紙格線。',
      'editor.uploadTitle': '上傳作答照片',
      'editor.uploadHint': '拖曳照片到這裡，或點一下選擇檔案',
      'editor.uploadNote': 'Beta：照片 OCR 與 AI 批改將在下一階段串接（目前只在本機預覽）。',
      'editor.uploadReady': '照片已載入（僅本機預覽，不會上傳）',
      'editor.removePhoto': '移除',
      'editor.submit': '看我的預估級數與批改',
      'editor.clear': '清除',
      'editor.range': '建議 {a}～{b} 字',
      'editor.rangeOk': '字數剛好',
      'editor.rangeLow': '還差 {n} 字',
      'editor.rangeOver': '超出 {n} 字',
      'report.kicker': '預估分數（僅供參考）',
      'report.demoBadge': '示範結果 DEMO',
      'report.waiting': '輸入答案或按「填入範例答案」，再按「看我的預估級數與批改」，就能看到示範結果。',
      'report.band': '還可再拿 {n} 分',
      'report.lockedPill': '解鎖後顯示',
      'report.summary': '發現 {a} 句可修正 · {b} 個高分詞彙！',
      'report.strengthLabel': '做得好的地方',
      'report.diffTitle': '原文 vs 修正後',
      'report.legendDelShort': '刪除',
      'report.legendDel': '紅字刪除線＝刪除的原文',
      'report.legendInsShort': '修正',
      'report.legendIns': '綠字底線＝修正內容',
      'report.explainTitle': '母語講解',
      'report.vocabTitle': '高分詞彙・句型',
      'report.modelTitle': '範文（韓文原文）',
      'report.modelCount': '範文字數：{n} 字（含空格）',
      'report.note': '※ 這是依「範例答案」預先製作好的示範批改，不是即時 AI 評分。分數與各項最高分僅供參考；正式版會依你輸入的答案產生。',
      'crit.content': '內容及任務執行',
      'crit.structure': '文章結構展開',
      'crit.language': '語言使用',
      'grade.band': '預估 TOPIK {n} 級水準',
      'grade.next': '{n} 級還差一點點',
      'grade.top': '已達最高級水準',
      'unlock.title': '你的預估分數與完整批改已準備好',
      'unlock.hook': '解鎖查看 ??/{max} 與全部修正',
      'unlock.more': '還有 {a} 處修正・{b} 項母語講解・{c} 個高分詞彙與範文',
      'unlock.ctaMain': '$1.99 單次完整解鎖',
      'unlock.ctaPass': '30 天衝刺通行證 $9.99',
      'unlock.passTag': '推薦',
      'unlock.passNote': '期限內最多 30 次・不會自動續訂',
      'unlock.ctaFree': 'Beta 期間 · 輸入 Email 免費解鎖 1 次',
      'unlock.preview': '示範用：預覽解鎖後',
      'unlock.unlocked': '已解鎖（示範預覽）',
      'unlock.relock': '重新上鎖',
      'toast.beta': 'Beta 準備中 — 先往下填 Email，免費解鎖 1 次開放時第一個通知你。',
      'pricing.kicker': '完整解鎖方案',
      'pricing.h2': '完整批改的解鎖方式',
      'pricing.sub': '沒有訂閱、不會自動續訂。Beta 期間先用 Email 免費解鎖 1 次；正式開放後只有這兩種選擇。',
      'pricing.p1name': '單次完整解鎖',
      'pricing.p1desc': '解鎖 1 篇的完整批改、母語講解與範文。',
      'pricing.p2name': '30 天衝刺通行證',
      'pricing.p2desc': '30 天內最多 30 次・不會自動續訂。',
      'pricing.best': '推薦',
      'pricing.soon': 'Beta 期間尚未開放付款，想先試的人請往上填 Email，申請免費解鎖 1 次。',
      'beta.kicker': 'BETA 免費解鎖',
      'beta.h2': 'Beta 期間 · 免費解鎖完整批改 1 次',
      'beta.sub': '留下信箱與目標級數，Beta 開放時我們會寄給你免費解鎖 1 次的連結。',
      'beta.email': '電子郵件',
      'beta.lang': '母語',
      'beta.level': '目標級數',
      'beta.qno': '想批改的題目',
      'beta.optLangTw': '繁體中文（臺灣）', 'beta.optLangCn': '中文（中國大陸）', 'beta.optLangVi': '越南語',
      'beta.optLangJa': '日語', 'beta.optLangEn': '英語', 'beta.optLangKo': '韓語', 'beta.optLangOther': '其他',
      'beta.optChoose': '請選擇',
      'beta.optQ51': '第 51 題（實用文）', 'beta.optQ52': '第 52 題（說明文）',
      'beta.optQ53': '第 53 題（圖表描述）', 'beta.optQ54': '第 54 題（論述文）',
      'beta.errEmail': '請輸入正確的電子郵件格式。',
      'beta.errRequired': '請填寫這個欄位。',
      'beta.submit': '送出申請',
      'beta.note': '送出後資料會安全保存，Beta 開放時我們會寄到你的信箱。',
      'beta.sending': '送出中…',
      'beta.successTitle': '申請完成！',
      'beta.successBody': '我們已收到你的 Beta 申請。Beta 開放時，會用你填的信箱寄送免費解鎖 1 次的連結。',
      'beta.errSubmit': '送出失敗，請檢查網路後再試一次。',
      'beta.again': '再填一次',
      'exp53.kicker': '53 題必備表達',
      'exp53.title': '圖表描述核心句型（53 題）',
      'exp53.free': '免費參考',
      'exp53.lead': '寫 53 題時可以直接套用的句型。點「複製」就能貼到你的答案裡。',
      'exp53.copy': '複製',
      'exp53.copied': '已複製 ✓',
      'exp53.aria': '複製句型 {p}',
      'exp53.exLabel': '例句',
      'exp53.note': '免費參考資料，與分數、批改結果無關。例句皆為自製示例，非考古題。',
      'upsell.kicker': '下一步 NEXT STEP',
      'upsell.h2': '想更快拿到 5 級？搭配這些一起用',
      'up1.tag': 'TOPIK 5 級以上',
      'up1.title': '高級韓語｜時事・新聞・口筆譯實戰包',
      'up1.desc': '用真實新聞與時事文章練高級詞彙、翻譯與寫作，把 54 題的論述深度補起來。（$19.99）',
      'up1.cta': '查看方案 $19.99 →',
      'up2.tag': '1:1 老師',
      'up2.title': '還是卡關？讓老師 1:1 批改你的寫作',
      'up2.desc': 'WITHMATE KOREAN 1:1 韓語課：老師直接看你的 53、54 題，逐句改到好，可用中文上課。',
      'up2.cta': '前往 WITHMATE KOREAN →',
      'footer.links': 'Link Hub',
      'footer.disc': '「預估分數」僅供學習參考，與官方 TOPIK 成績無關。本頁 51～54 題皆為自製範例題，未使用國立國際教育院考古題。'
    },

    'vi': {
      'doc.title': 'TopikLight｜Chẩn đoán miễn phí bài viết TOPIK II câu 51～54 (Beta)',
      'hero.badge': 'CHẨN ĐOÁN MIỄN PHÍ ・ TOPIK II Viết 51–54',
      'hero.title': 'Viết xong <span class="nw">câu 51～54</span>, <em>trong 1 phút</em> xem miễn phí trình độ dự đoán và chỗ bị trừ điểm',
      'hero.sub': 'Không cần đăng ký, không mất phí. Dán hoặc tải ảnh bài làm lên là thấy ngay trình độ dự đoán, những câu cần sửa và phần xem trước từ vựng ăn điểm. Phần chấm chi tiết, giải thích bằng tiếng mẹ đẻ và bài văn mẫu sẽ mở sau khi giải khóa.',
      'hero.b1': 'Giao diện và giải thích bằng 5 ngôn ngữ',
      'hero.b2': 'Tự đếm số chữ trên giấy thi',
      'hero.b3': 'Không cần đăng ký・xem trình độ dự đoán miễn phí',
      'hero.cta1': 'Chẩn đoán bài viết miễn phí',
      'hero.cta2': 'Nhận 1 lần giải khóa miễn phí',
      'hero.note': 'Bản Beta: điểm và nhận xét trên trang này là dữ liệu minh họa.',
      'hero.cardBand': 'Dự đoán trình độ TOPIK 4 · còn thiếu chút nữa lên 5',
      'hero.cardSum': 'Phát hiện 12 câu cần sửa · 7 từ vựng ăn điểm!',
      'hero.cardLock': 'Giải khóa xem nhận xét đầy đủ',
      'demo.kicker': 'CHẨN ĐOÁN MIỄN PHÍ DEMO',
      'demo.h2': 'Chọn một câu và thử miễn phí ngay',
      'demo.sub': 'Bấm «Điền bài mẫu» → «Xem trình độ dự đoán và nhận xét» để hiểu trong 30 giây phần tóm tắt miễn phí và phần nhận xét đầy đủ đang khóa.',
      'tab.s51': 'Văn thực dụng', 'tab.s52': 'Văn thuyết minh', 'tab.s53': 'Mô tả bảng số liệu', 'tab.s54': 'Văn nghị luận',
      'chip.own': 'Câu mẫu tự biên soạn (không phải đề thi thật)',
      'qmeta.51': 'Câu 51 · 10 điểm',
      'qmeta.52': 'Câu 52 · 10 điểm',
      'qmeta.53': 'Câu 53 · 30 điểm',
      'qmeta.54': 'Câu 54 · 50 điểm',
      'editor.label': 'Bài làm của bạn',
      'editor.placeholder': 'Dán hoặc gõ bài viết tiếng Hàn của bạn vào đây…',
      'editor.fill': 'Điền bài mẫu',
      'editor.withSpace': 'Kể cả dấu cách',
      'editor.noSpace': 'Không kể dấu cách',
      'editor.unit': 'chữ',
      'editor.gridToggle': 'Xem trước giấy thi ô vuông (20 ô/dòng)',
      'editor.gridEmpty': 'Khi bạn gõ bài làm, lưới giấy thi sẽ hiện ra ngay tại đây.',
      'editor.uploadTitle': 'Tải ảnh bài làm',
      'editor.uploadHint': 'Kéo ảnh vào đây hoặc bấm để chọn tệp',
      'editor.uploadNote': 'Beta: OCR ảnh và chấm AI sẽ được kết nối ở giai đoạn sau (hiện chỉ xem trước trên máy).',
      'editor.uploadReady': 'Đã tải ảnh (chỉ xem trước trên máy, không gửi đi)',
      'editor.removePhoto': 'Xóa',
      'editor.submit': 'Xem trình độ dự đoán và nhận xét',
      'editor.clear': 'Xóa hết',
      'editor.range': 'Đề nghị {a}～{b} chữ',
      'editor.rangeOk': 'Đúng số chữ',
      'editor.rangeLow': 'Còn thiếu {n} chữ',
      'editor.rangeOver': 'Vượt {n} chữ',
      'report.kicker': 'ĐIỂM DỰ ĐOÁN (CHỈ ĐỂ THAM KHẢO)',
      'report.demoBadge': 'KẾT QUẢ MINH HỌA DEMO',
      'report.waiting': 'Nhập bài làm hoặc bấm «Điền bài mẫu», rồi bấm «Xem trình độ dự đoán và nhận xét» để xem kết quả minh họa.',
      'report.band': 'Có thể lấy thêm {n} điểm',
      'report.lockedPill': 'Hiện sau khi giải khóa',
      'report.summary': 'Phát hiện {a} câu cần sửa · {b} từ vựng ăn điểm!',
      'report.strengthLabel': 'Điểm bạn làm tốt',
      'report.diffTitle': 'Bài gốc vs bài sửa',
      'report.legendDelShort': 'Bỏ',
      'report.legendDel': 'Chữ đỏ gạch ngang = phần bị xóa',
      'report.legendInsShort': 'Sửa',
      'report.legendIns': 'Chữ xanh = phần được sửa',
      'report.explainTitle': 'Giải thích bằng tiếng mẹ đẻ',
      'report.vocabTitle': 'Từ vựng・mẫu câu ăn điểm',
      'report.modelTitle': 'Bài văn mẫu (tiếng Hàn)',
      'report.modelCount': 'Bài mẫu: {n} chữ (kể cả dấu cách)',
      'report.note': '※ Đây là bản chấm minh họa làm sẵn theo «bài mẫu», không phải AI chấm trực tiếp. Điểm và thang điểm từng mục chỉ để tham khảo; bản chính thức sẽ chấm theo bài bạn nhập.',
      'crit.content': 'Nội dung & thực hiện đề bài',
      'crit.structure': 'Triển khai bố cục',
      'crit.language': 'Sử dụng ngôn ngữ',
      'grade.band': 'Dự đoán trình độ TOPIK {n}',
      'grade.next': 'còn thiếu chút nữa lên {n}',
      'grade.top': 'Trình độ cao nhất',
      'unlock.title': 'Điểm dự đoán và nhận xét đầy đủ đã sẵn sàng',
      'unlock.hook': 'Giải khóa để xem ??/{max} và toàn bộ phần sửa',
      'unlock.more': 'Còn {a} chỗ sửa · {b} mục giải thích tiếng mẹ đẻ · {c} từ vựng ăn điểm và bài văn mẫu',
      'unlock.ctaMain': '$1.99 giải khóa trọn vẹn 1 lần',
      'unlock.ctaPass': 'Gói thông hành 30 ngày $9.99',
      'unlock.passTag': 'Đề xuất',
      'unlock.passNote': 'Tối đa 30 lần trong 30 ngày · không tự động gia hạn',
      'unlock.ctaFree': 'Thời gian Beta · nhập Email để giải khóa miễn phí 1 lần',
      'unlock.preview': 'Dành cho demo: xem trước khi mở khóa',
      'unlock.unlocked': 'Đã mở khóa (xem trước demo)',
      'unlock.relock': 'Khóa lại',
      'toast.beta': 'Beta đang chuẩn bị — để lại Email ở bên dưới để được báo đầu tiên khi mở 1 lần giải khóa miễn phí.',
      'pricing.kicker': 'CÁCH GIẢI KHÓA ĐẦY ĐỦ',
      'pricing.h2': 'Cách mở khóa nhận xét đầy đủ',
      'pricing.sub': 'Không đăng ký định kỳ, không tự động gia hạn. Trong thời gian Beta, nhập Email để giải khóa miễn phí 1 lần; sau khi chính thức mở sẽ chỉ có hai lựa chọn này.',
      'pricing.p1name': 'Giải khóa trọn vẹn 1 lần',
      'pricing.p1desc': 'Mở khóa nhận xét đầy đủ, giải thích tiếng mẹ đẻ và bài văn mẫu cho 1 bài.',
      'pricing.p2name': 'Gói thông hành 30 ngày',
      'pricing.p2desc': 'Tối đa 30 lần trong 30 ngày · không tự động gia hạn.',
      'pricing.best': 'Đề xuất',
      'pricing.soon': 'Thời gian Beta chưa mở thanh toán. Muốn dùng thử trước, hãy nhập Email ở phía trên để đăng ký 1 lần giải khóa miễn phí.',
      'beta.kicker': 'GIẢI KHÓA MIỄN PHÍ BETA',
      'beta.h2': 'Thời gian Beta · giải khóa miễn phí 1 lần toàn bộ nhận xét',
      'beta.sub': 'Để lại email và cấp độ mục tiêu, khi Beta mở chúng tôi sẽ gửi link giải khóa miễn phí 1 lần.',
      'beta.email': 'Email',
      'beta.lang': 'Tiếng mẹ đẻ',
      'beta.level': 'Cấp độ mục tiêu',
      'beta.qno': 'Câu muốn chấm',
      'beta.optLangTw': 'Tiếng Trung phồn thể (Đài Loan)', 'beta.optLangCn': 'Tiếng Trung (Trung Quốc đại lục)',
      'beta.optLangVi': 'Tiếng Việt', 'beta.optLangJa': 'Tiếng Nhật', 'beta.optLangEn': 'Tiếng Anh',
      'beta.optLangKo': 'Tiếng Hàn', 'beta.optLangOther': 'Khác',
      'beta.optChoose': 'Chọn',
      'beta.optQ51': 'Câu 51 (văn thực dụng)', 'beta.optQ52': 'Câu 52 (văn thuyết minh)',
      'beta.optQ53': 'Câu 53 (mô tả bảng số liệu)', 'beta.optQ54': 'Câu 54 (văn nghị luận)',
      'beta.errEmail': 'Email chưa đúng định dạng.',
      'beta.errRequired': 'Vui lòng điền mục này.',
      'beta.submit': 'Gửi đăng ký',
      'beta.note': 'Sau khi gửi, thông tin được lưu an toàn; khi Beta mở chúng tôi sẽ gửi email cho bạn.',
      'beta.sending': 'Đang gửi…',
      'beta.successTitle': 'Đã gửi đăng ký!',
      'beta.successBody': 'Chúng tôi đã nhận đơn Beta của bạn. Khi Beta mở, link giải khóa miễn phí 1 lần sẽ được gửi tới email bạn điền.',
      'beta.errSubmit': 'Gửi không thành công. Vui lòng kiểm tra kết nối và thử lại.',
      'beta.again': 'Điền lại',
      'exp53.kicker': 'CỤM TỪ CẦN CÓ CÂU 53',
      'exp53.title': 'Mẫu câu chính khi mô tả bảng số liệu (Câu 53)',
      'exp53.free': 'Tham khảo miễn phí',
      'exp53.lead': 'Các mẫu câu dùng ngay khi viết câu 53. Bấm «Sao chép» để dán vào bài làm.',
      'exp53.copy': 'Sao chép',
      'exp53.copied': 'Đã chép ✓',
      'exp53.aria': 'Sao chép mẫu câu {p}',
      'exp53.exLabel': 'Ví dụ',
      'exp53.note': 'Tài liệu tham khảo miễn phí, không liên quan đến điểm số hay kết quả chấm. Ví dụ tự biên soạn, không phải đề thi thật.',
      'upsell.kicker': 'BƯỚC TIẾP THEO',
      'upsell.h2': 'Muốn nhanh đạt cấp 5? Dùng kèm những thứ này',
      'up1.tag': 'TOPIK cấp 5 trở lên',
      'up1.title': 'Tiếng Hàn cao cấp｜Gói thực chiến thời sự・báo chí・biên phiên dịch',
      'up1.desc': 'Luyện từ vựng cao cấp, dịch và viết bằng bài báo thời sự thật, bù chiều sâu cho câu 54. ($19.99)',
      'up1.cta': 'Xem gói $19.99 →',
      'up2.tag': 'Giáo viên 1:1',
      'up2.title': 'Vẫn còn vướng? Để giáo viên chấm 1:1 bài viết của bạn',
      'up2.desc': 'Lớp tiếng Hàn 1:1 WITHMATE KOREAN: giáo viên xem trực tiếp bài 53, 54 và sửa từng câu, có thể học bằng tiếng Trung.',
      'up2.cta': 'Đến WITHMATE KOREAN →',
      'footer.links': 'Link Hub',
      'footer.disc': '«Điểm dự đoán» chỉ để tham khảo, không liên quan đến điểm TOPIK chính thức. Các câu 51～54 trên trang này đều là câu mẫu tự biên soạn, không dùng đề thi của NIIED.'
    },

    'en': {
      'doc.title': 'TopikLight｜Free TOPIK II Writing Q51–54 Diagnosis (Beta)',
      'hero.badge': 'FREE WRITING CHECK ・ TOPIK II Q51–54',
      'hero.title': 'Finish your <span class="nw">Q51–54</span> TOPIK II answers and see <em>your estimated level and lost points free in 1 minute</em>',
      'hero.sub': 'No sign-up, no payment. Paste or upload your answer to see your estimated level, sentences to fix and a preview of high-score vocabulary. Full corrections, native-language explanations and the model answer unlock after.',
      'hero.b1': 'Interface and explanations in 5 languages',
      'hero.b2': 'Automatic manuscript character count',
      'hero.b3': 'No sign-up · free estimated level',
      'hero.cta1': 'Free writing check',
      'hero.cta2': 'Claim 1 free unlock',
      'hero.note': 'Beta prototype: scores and feedback on this page are sample data.',
      'hero.cardBand': 'Est. TOPIK Level 4 · just short of Level 5',
      'hero.cardSum': '12 sentences to fix · 7 high-score phrases found!',
      'hero.cardLock': 'Unlock the full feedback',
      'demo.kicker': 'FREE WRITING CHECK DEMO',
      'demo.h2': 'Pick a question and try it free',
      'demo.sub': 'Press “Fill sample answer” → “See my estimated level” to see the free summary and the locked full feedback in 30 seconds.',
      'tab.s51': 'Practical text', 'tab.s52': 'Expository text', 'tab.s53': 'Chart description', 'tab.s54': 'Argumentative essay',
      'chip.own': 'Original sample question (not a past exam)',
      'qmeta.51': 'Question 51 · 10 pts',
      'qmeta.52': 'Question 52 · 10 pts',
      'qmeta.53': 'Question 53 · 30 pts',
      'qmeta.54': 'Question 54 · 50 pts',
      'editor.label': 'Your answer',
      'editor.placeholder': 'Paste or type your Korean answer here…',
      'editor.fill': 'Fill sample answer',
      'editor.withSpace': 'with spaces',
      'editor.noSpace': 'without spaces',
      'editor.unit': 'chars',
      'editor.gridToggle': 'Manuscript grid preview (20 cells per line)',
      'editor.gridEmpty': 'Start typing and the manuscript grid will appear here in real time.',
      'editor.uploadTitle': 'Upload a photo of your answer',
      'editor.uploadHint': 'Drag a photo here, or click to choose a file',
      'editor.uploadNote': 'Beta: photo OCR and AI grading will be connected in the next stage (local preview only for now).',
      'editor.uploadReady': 'Photo loaded (local preview only, not uploaded)',
      'editor.removePhoto': 'Remove',
      'editor.submit': 'See my estimated level & feedback',
      'editor.clear': 'Clear',
      'editor.range': 'Recommended {a}–{b} chars',
      'editor.rangeOk': 'Right on target',
      'editor.rangeLow': '{n} chars short',
      'editor.rangeOver': '{n} chars over',
      'report.kicker': 'PREDICTED SCORE (FOR REFERENCE)',
      'report.demoBadge': 'SAMPLE RESULT DEMO',
      'report.waiting': 'Type an answer or press “Fill sample answer”, then press “See my estimated level & feedback” to see the sample result.',
      'report.band': '{n} more points available',
      'report.lockedPill': 'Unlocks to show',
      'report.summary': '{a} sentences to fix · {b} high-score phrases found!',
      'report.strengthLabel': 'What you did well',
      'report.diffTitle': 'Original vs corrected',
      'report.legendDelShort': 'Removed',
      'report.legendDel': 'Red strikethrough = text removed',
      'report.legendInsShort': 'Fixed',
      'report.legendIns': 'Green underline = corrected text',
      'report.explainTitle': 'Explanation in your language',
      'report.vocabTitle': 'High-score vocabulary & patterns',
      'report.modelTitle': 'Model answer (in Korean)',
      'report.modelCount': 'Model answer: {n} chars (with spaces)',
      'report.note': '※ This is a prepared sample review based on the sample answer, not live AI grading. Scores and per-criterion maxima are for reference only; the live version will grade what you type.',
      'crit.content': 'Content & task fulfilment',
      'crit.structure': 'Organization',
      'crit.language': 'Language use',
      'grade.band': 'Est. TOPIK Level {n}',
      'grade.next': 'just short of Level {n}',
      'grade.top': 'Top level reached',
      'unlock.title': 'Your estimated score and full feedback are ready',
      'unlock.hook': 'Unlock to see ??/{max} and every correction',
      'unlock.more': '{a} more corrections · {b} explanations · {c} high-score phrases and a model answer inside',
      'unlock.ctaMain': '$1.99 one-time full unlock',
      'unlock.ctaPass': '30-Day Sprint Pass $9.99',
      'unlock.passTag': 'BEST',
      'unlock.passNote': 'Up to 30 reviews in 30 days · no auto-renewal',
      'unlock.ctaFree': 'During Beta · enter your email for 1 free unlock',
      'unlock.preview': 'Demo: preview unlocked',
      'unlock.unlocked': 'Unlocked (demo preview)',
      'unlock.relock': 'Lock again',
      'toast.beta': 'Beta is being prepared — leave your email below and you will be first in line when the free unlock opens.',
      'pricing.kicker': 'FULL UNLOCK OPTIONS',
      'pricing.h2': 'How to unlock the full feedback',
      'pricing.sub': 'No subscription, no auto-renewal. During Beta, unlock once free by entering your email; after launch there are only these two options.',
      'pricing.p1name': 'One-time full unlock',
      'pricing.p1desc': 'Unlock full feedback, explanations and the model answer for 1 essay.',
      'pricing.p2name': '30-Day Sprint Pass',
      'pricing.p2desc': 'Up to 30 reviews in 30 days · no auto-renewal.',
      'pricing.best': 'BEST',
      'pricing.soon': 'Payments are not open during Beta yet. To try first, leave your email above for 1 free unlock.',
      'beta.kicker': 'FREE BETA UNLOCK',
      'beta.h2': 'During Beta · 1 free full-feedback unlock',
      'beta.sub': 'Leave your email and target level and we will send you the link for one free unlock when Beta opens.',
      'beta.email': 'Email',
      'beta.lang': 'Native language',
      'beta.level': 'Target level',
      'beta.qno': 'Question to review',
      'beta.optLangTw': 'Traditional Chinese (Taiwan)', 'beta.optLangCn': 'Chinese (Mainland)',
      'beta.optLangVi': 'Vietnamese', 'beta.optLangJa': 'Japanese', 'beta.optLangEn': 'English',
      'beta.optLangKo': 'Korean', 'beta.optLangOther': 'Other',
      'beta.optChoose': 'Choose',
      'beta.optQ51': 'Question 51 (practical text)', 'beta.optQ52': 'Question 52 (expository text)',
      'beta.optQ53': 'Question 53 (chart description)', 'beta.optQ54': 'Question 54 (argumentative essay)',
      'beta.errEmail': 'Enter a valid email address.',
      'beta.errRequired': 'Please fill in this field.',
      'beta.submit': 'Submit application',
      'beta.note': 'Your details are saved securely — we will email you when Beta opens.',
      'beta.sending': 'Sending…',
      'beta.successTitle': 'Application received!',
      'beta.successBody': 'We have received your Beta application. When Beta opens, we will email the one-time free unlock link to the address you entered.',
      'beta.errSubmit': 'Could not send. Please check your connection and try again.',
      'beta.again': 'Fill in again',
      'exp53.kicker': 'Q53 MUST-KNOW EXPRESSIONS',
      'exp53.title': 'Core patterns for describing a chart (Q53)',
      'exp53.free': 'Free reference',
      'exp53.lead': 'Patterns you can use right away on Q53. Press “Copy” to paste one into your answer.',
      'exp53.copy': 'Copy',
      'exp53.copied': 'Copied ✓',
      'exp53.aria': 'Copy pattern {p}',
      'exp53.exLabel': 'Example',
      'exp53.note': 'Free reference only — not part of your score or feedback. All examples are original, not past exam material.',
      'upsell.kicker': 'NEXT STEP',
      'upsell.h2': 'Want level 5 sooner? Pair it with these',
      'up1.tag': 'TOPIK level 5+',
      'up1.title': 'Advanced Korean｜News, Current Affairs & Translation Pack',
      'up1.desc': 'Build advanced vocabulary, translation and writing with real news articles to deepen your Q54 essays. ($19.99)',
      'up1.cta': 'View the pack $19.99 →',
      'up2.tag': '1:1 teacher',
      'up2.title': 'Still stuck? Get 1:1 writing feedback from a teacher',
      'up2.desc': 'WITHMATE KOREAN 1:1 classes: a teacher reads your Q53 and Q54 essays and fixes them line by line — lessons available in Chinese.',
      'up2.cta': 'Go to WITHMATE KOREAN →',
      'footer.links': 'Link Hub',
      'footer.disc': '“Predicted score” is for study reference only and is unrelated to official TOPIK results. Questions 51–54 on this page are original samples, not past exam material from NIIED.'
    },

    'ja': {
      'doc.title': 'TopikLight｜TOPIK II 作文 51～54 無料ライティング診断（Beta）',
      'hero.badge': '無料ライティング診断 ・ TOPIK II 作文 51–54',
      'hero.title': 'TOPIK 作文 51～54 問を書き終えたら、<em><span class="nw">1 分で</span></em>予想級と失点ポイントを無料チェック',
      'hero.sub': '登録も支払いも不要。解答を貼り付けるかアップロードするだけで、予想級・直すべき文・高得点語彙のプレビューがすぐ見られます。詳しい添削・母語での解説・模範解答はロック解除後に見られます。',
      'hero.b1': '5 言語の画面と母語での解説',
      'hero.b2': '原稿用紙の文字数を自動計算',
      'hero.b3': '登録不要・予想級を無料チェック',
      'hero.cta1': '無料ライティング診断',
      'hero.cta2': '無料 1 回のロック解除を受け取る',
      'hero.note': 'Beta 版：このページの点数と添削はデモ用のデータです。',
      'hero.cardBand': '予想 TOPIK 4 級レベル・5 級まであと少し',
      'hero.cardSum': '直すべき文 12 文・高得点語彙 7 個を発見！',
      'hero.cardLock': 'ロックを解除して添削を見る',
      'demo.kicker': '無料ライティング診断 DEMO',
      'demo.h2': '問題を選んで、無料ですぐ試す',
      'demo.sub': '「例文を入力」→「予想級と添削を見る」の順に押すと、30 秒で無料の要約とロックされた詳しい添削がわかります。',
      'tab.s51': '実用文', 'tab.s52': '説明文', 'tab.s53': 'グラフの説明', 'tab.s54': '論述文',
      'chip.own': '自作サンプル問題（過去問ではありません）',
      'qmeta.51': '第 51 問・10 点',
      'qmeta.52': '第 52 問・10 点',
      'qmeta.53': '第 53 問・30 点',
      'qmeta.54': '第 54 問・50 点',
      'editor.label': 'あなたの解答',
      'editor.placeholder': 'ここに韓国語の解答を貼り付けるか入力してください…',
      'editor.fill': '例文を入力',
      'editor.withSpace': '空白あり',
      'editor.noSpace': '空白なし',
      'editor.unit': '字',
      'editor.gridToggle': '原稿用紙プレビュー（1 行 20 マス）',
      'editor.gridEmpty': '解答を入力すると、ここに原稿用紙のマス目がリアルタイムで表示されます。',
      'editor.uploadTitle': '解答の写真をアップロード',
      'editor.uploadHint': '写真をここにドラッグ、またはクリックしてファイルを選択',
      'editor.uploadNote': 'Beta：写真の OCR と AI 添削は次の段階で接続します（今は端末内プレビューのみ）。',
      'editor.uploadReady': '写真を読み込みました（端末内プレビューのみ・送信されません）',
      'editor.removePhoto': '削除',
      'editor.submit': '予想級と添削を見る',
      'editor.clear': 'クリア',
      'editor.range': '推奨 {a}～{b} 字',
      'editor.rangeOk': '文字数ぴったり',
      'editor.rangeLow': 'あと {n} 字',
      'editor.rangeOver': '{n} 字オーバー',
      'report.kicker': '予想点数（参考値）',
      'report.demoBadge': 'デモ結果 DEMO',
      'report.waiting': '解答を入力するか「例文を入力」を押し、「予想級と添削を見る」を押すとデモ結果が表示されます。',
      'report.band': 'あと {n} 点アップ可能',
      'report.lockedPill': 'ロック解除後に表示',
      'report.summary': '直すべき文 {a} 文・高得点語彙 {b} 個を発見！',
      'report.strengthLabel': 'よくできているところ',
      'report.diffTitle': '原文 vs 修正後',
      'report.legendDelShort': '削除',
      'report.legendDel': '赤字取り消し線＝削除した原文',
      'report.legendInsShort': '修正',
      'report.legendIns': '緑字下線＝修正した内容',
      'report.explainTitle': '母語での解説',
      'report.vocabTitle': '高得点の語彙・文型',
      'report.modelTitle': '模範解答（韓国語）',
      'report.modelCount': '模範解答：{n} 字（空白を含む）',
      'report.note': '※ これは例文をもとに作ったデモ添削で、リアルタイムの AI 採点ではありません。点数と各項目の配点は参考例で、正式版では入力した解答をもとに採点します。',
      'crit.content': '内容・課題遂行',
      'crit.structure': '文章の展開',
      'crit.language': '言語使用',
      'grade.band': '予想 TOPIK {n} 級レベル',
      'grade.next': '{n} 級まであと少し',
      'grade.top': '最高級レベル',
      'unlock.title': '予想点数と詳しい添削ができています',
      'unlock.hook': 'ロックを解除して ??/{max} とすべての修正を見る',
      'unlock.more': 'ほかに修正 {a} か所・母語の解説 {b} 項目・高得点語彙 {c} 個と模範解答',
      'unlock.ctaMain': '$1.99 1 回だけ完全ロック解除',
      'unlock.ctaPass': '30 日集中パス $9.99',
      'unlock.passTag': 'おすすめ',
      'unlock.passNote': '期間内最大 30 回・自動更新なし',
      'unlock.ctaFree': 'Beta 期間・メール入力で無料ロック解除 1 回',
      'unlock.preview': 'デモ用：解除後をプレビュー',
      'unlock.unlocked': 'ロック解除済み（デモプレビュー）',
      'unlock.relock': 'もう一度ロック',
      'toast.beta': 'Beta 準備中 — 下のメール欄に先に登録すると、無料ロック解除 1 回が始まるときに一番先にお知らせします。',
      'pricing.kicker': '完全ロック解除の方法',
      'pricing.h2': '詳しい添削のロック解除方法',
      'pricing.sub': 'サブスクなし・自動更新なし。Beta 期間はメール入力で無料 1 回を先に開放し、正式公開後はこの 2 つだけです。',
      'pricing.p1name': '1 回だけ完全ロック解除',
      'pricing.p1desc': '1 本分の詳しい添削・母語の解説・模範解答をロック解除。',
      'pricing.p2name': '30 日集中パス',
      'pricing.p2desc': '期間内最大 30 回・自動更新なし。',
      'pricing.best': 'おすすめ',
      'pricing.soon': 'Beta 期間中はまだ支払いを開放していません。先に試したい方は上でメールを入力して無料 1 回のロック解除を申し込んでください。',
      'beta.kicker': 'BETA 無料ロック解除',
      'beta.h2': 'Beta 期間・詳しい添削を無料ロック解除 1 回',
      'beta.sub': 'メールアドレスと目標級を記入してください。Beta 公開時に無料ロック解除 1 回のリンクをお送りします。',
      'beta.email': 'メールアドレス',
      'beta.lang': '母語',
      'beta.level': '目標級',
      'beta.qno': '添削してほしい問題',
      'beta.optLangTw': '繁体字中国語（台湾）', 'beta.optLangCn': '中国語（中国大陸）',
      'beta.optLangVi': 'ベトナム語', 'beta.optLangJa': '日本語', 'beta.optLangEn': '英語',
      'beta.optLangKo': '韓国語', 'beta.optLangOther': 'その他',
      'beta.optChoose': '選択してください',
      'beta.optQ51': '第 51 問（実用文）', 'beta.optQ52': '第 52 問（説明文）',
      'beta.optQ53': '第 53 問（グラフの説明）', 'beta.optQ54': '第 54 問（論述文）',
      'beta.errEmail': 'メールアドレスの形式が正しくありません。',
      'beta.errRequired': 'この項目を入力してください。',
      'beta.submit': '申し込む',
      'beta.note': '送信した内容は安全に保存され、Beta 公開時にメールでご連絡します。',
      'beta.sending': '送信中…',
      'beta.successTitle': '申し込み完了！',
      'beta.successBody': 'Beta のお申し込みを受け付けました。Beta 公開時に、入力いただいたメールアドレスへ無料ロック解除 1 回のリンクをお送りします。',
      'beta.errSubmit': '送信に失敗しました。通信環境を確認してもう一度お試しください。',
      'beta.again': 'もう一度入力',
      'exp53.kicker': '53問 必携表現',
      'exp53.title': 'グラフ説明の核心文型（53問）',
      'exp53.free': '無料参考',
      'exp53.lead': '53問でそのまま使える文型です。「コピー」を押すと解答欄に貼り付けられます。',
      'exp53.copy': 'コピー',
      'exp53.copied': 'コピーしました ✓',
      'exp53.aria': '文型 {p} をコピー',
      'exp53.exLabel': '例文',
      'exp53.note': '無料の参考資料で、点数や添削結果とは関係ありません。例文はすべて自作で、過去問ではありません。',
      'upsell.kicker': '次のステップ',
      'upsell.h2': '5 級を早く取りたいなら、これらを併用',
      'up1.tag': 'TOPIK 5 級以上',
      'up1.title': '高級韓国語｜時事・ニュース・通訳翻訳 実戦パック',
      'up1.desc': '実際のニュース記事で上級語彙・翻訳・作文を練習し、54 問の論述を深める。（$19.99）',
      'up1.cta': 'パックを見る $19.99 →',
      'up2.tag': '1:1 先生',
      'up2.title': 'まだ詰まっている？先生に 1:1 で作文添削を',
      'up2.desc': 'WITHMATE KOREAN の 1:1 韓国語レッスン。先生が 53・54 問を直接読み、一文ずつ直します。中国語での受講も可能。',
      'up2.cta': 'WITHMATE KOREAN へ →',
      'footer.links': 'Link Hub',
      'footer.disc': '「予想点数」は学習の参考値で、公式 TOPIK の成績とは関係ありません。このページの 51～54 問はすべて自作サンプルで、国立国際教育院の過去問は使用していません。'
    },

    'ko': {
      'doc.title': 'TopikLight｜TOPIK II 쓰기 51~54 무료 쓰기 진단 (Beta)',
      'hero.badge': '무료 쓰기 진단 ・ TOPIK II 쓰기 51–54',
      'hero.title': 'TOPIK 쓰기 51~54번을 다 쓰면 <span class="nw"><em>1분 만에</em></span> 무료로 보는 예상 급수와 감점 포인트',
      'hero.sub': '가입도 결제도 없이 시작해요. 답안을 붙여넣거나 사진으로 올리면 예상 급수, 교정할 문장, 고득점 어휘를 바로 보여 주고, 전체 교정과 모국어 해설·모범 답안은 잠금을 풀면 볼 수 있어요.',
      'hero.b1': '5개 언어 인터페이스와 모국어 해설',
      'hero.b2': '원고지 글자 수 자동 계산',
      'hero.b3': '가입 없이 무료로 예상 급수 확인',
      'hero.cta1': '무료 쓰기 진단',
      'hero.cta2': '무료 1회 잠금 해제 받기',
      'hero.note': '베타 프로토타입: 이 페이지의 점수와 첨삭은 시연용 예시입니다.',
      'hero.cardBand': '예상 TOPIK 4급 수준 · 5급까지 조금 부족',
      'hero.cardSum': '교정할 문장 12개 · 고득점 어휘 7개 발견!',
      'hero.cardLock': '잠금을 풀고 전체 첨삭 보기',
      'demo.kicker': '무료 쓰기 진단 DEMO',
      'demo.h2': '문항을 고르고 바로 무료로 체험해 보세요',
      'demo.sub': '「예시 답안 채우기」 → 「예상 급수와 첨삭 보기」를 누르면 30초 만에 무료 요약과 잠긴 전체 첨삭을 볼 수 있어요.',
      'tab.s51': '실용문', 'tab.s52': '설명문', 'tab.s53': '표 설명', 'tab.s54': '논술',
      'chip.own': '자체 제작 예시 문항 (기출 아님)',
      'qmeta.51': '51번 · 10점',
      'qmeta.52': '52번 · 10점',
      'qmeta.53': '53번 · 30점',
      'qmeta.54': '54번 · 50점',
      'editor.label': '내 답안',
      'editor.placeholder': '여기에 한국어 답안을 붙여넣거나 입력하세요…',
      'editor.fill': '예시 답안 채우기',
      'editor.withSpace': '공백 포함',
      'editor.noSpace': '공백 제외',
      'editor.unit': '자',
      'editor.gridToggle': '원고지 격자 미리보기 (한 줄 20칸)',
      'editor.gridEmpty': '답안을 입력하면 여기에 원고지 격자가 실시간으로 표시됩니다.',
      'editor.uploadTitle': '답안 사진 업로드',
      'editor.uploadHint': '사진을 여기로 끌어다 놓거나 눌러서 파일을 고르세요',
      'editor.uploadNote': 'Beta: 사진 OCR과 AI 채점은 다음 단계에서 연결합니다 (지금은 기기 안 미리보기만).',
      'editor.uploadReady': '사진을 불러왔습니다 (기기 안 미리보기만, 전송 안 됨)',
      'editor.removePhoto': '삭제',
      'editor.submit': '예상 급수와 첨삭 보기',
      'editor.clear': '지우기',
      'editor.range': '권장 {a}~{b}자',
      'editor.rangeOk': '딱 맞아요',
      'editor.rangeLow': '{n}자 부족',
      'editor.rangeOver': '{n}자 초과',
      'report.kicker': '예상 점수 (참고용)',
      'report.demoBadge': '시연 예시 DEMO',
      'report.waiting': '답안을 입력하거나 「예시 답안 채우기」를 누른 뒤 「예상 급수와 첨삭 보기」를 누르면 시연 결과가 나타납니다.',
      'report.band': '{n}점 더 받을 수 있어요',
      'report.lockedPill': '잠금 해제 후 표시',
      'report.summary': '교정할 문장 {a}개 · 고득점 어휘 {b}개 발견!',
      'report.strengthLabel': '잘하고 있는 점',
      'report.diffTitle': '원문 vs 교정문',
      'report.legendDelShort': '삭제',
      'report.legendDel': '빨간 취소선 = 삭제한 원문',
      'report.legendInsShort': '수정',
      'report.legendIns': '초록 밑줄 = 수정한 내용',
      'report.explainTitle': '모국어 해설',
      'report.vocabTitle': '고득점 어휘・표현',
      'report.modelTitle': '모범 답안 (한국어)',
      'report.modelCount': '모범 답안: {n}자 (공백 포함)',
      'report.note': '※ 예시 답안으로 미리 만든 시연 첨삭이며 실시간 AI 채점이 아닙니다. 점수와 항목별 배점은 참고용 예시이고, 정식 버전은 입력한 답안을 바탕으로 채점합니다.',
      'crit.content': '내용 및 과제 수행',
      'crit.structure': '글의 전개 구조',
      'crit.language': '언어 사용',
      'grade.band': '예상 TOPIK {n}급 수준',
      'grade.next': '{n}급까지 조금 부족',
      'grade.top': '최고 급수 수준',
      'unlock.title': '예상 점수와 전체 첨삭이 준비됐어요',
      'unlock.hook': '잠금을 풀고 ??/{max}과 모든 교정 확인하기',
      'unlock.more': '교정 {a}곳 · 모국어 해설 {b}개 · 고득점 어휘 {c}개와 모범 답안이 더 있어요',
      'unlock.ctaMain': '$1.99 1회 전체 잠금 해제',
      'unlock.ctaPass': '30일 집중 패스 $9.99',
      'unlock.passTag': '추천',
      'unlock.passNote': '기간 내 최대 30회 · 자동결제 없음',
      'unlock.ctaFree': 'Beta 기간 · Email 입력하고 무료 1회 잠금 해제',
      'unlock.preview': '시연용: 잠금 해제 미리보기',
      'unlock.unlocked': '잠금 해제됨 (시연 미리보기)',
      'unlock.relock': '다시 잠금',
      'toast.beta': '베타 준비 중 — 아래에서 Email을 먼저 남기면 무료 1회 잠금 해제가 열릴 때 가장 먼저 알려 드려요.',
      'pricing.kicker': '전체 잠금 해제 방법',
      'pricing.h2': '전체 첨삭 잠금 해제 방법',
      'pricing.sub': '구독 없음, 자동결제 없음. 베타 기간에는 Email로 무료 1회를 먼저 열어 드리고, 정식 오픈 후에는 이 두 가지뿐이에요.',
      'pricing.p1name': '1회 단건 잠금 해제',
      'pricing.p1desc': '1편의 전체 첨삭과 모국어 해설, 모범 답안까지 잠금 해제.',
      'pricing.p2name': '30일 집중 패스',
      'pricing.p2desc': '기간 내 최대 30회 · 자동결제 없음.',
      'pricing.best': '추천',
      'pricing.soon': '베타 기간에는 아직 결제를 열지 않았어요. 먼저 써 보려면 위에서 Email을 남기고 무료 1회 잠금 해제를 신청하세요.',
      'beta.kicker': '베타 무료 잠금 해제',
      'beta.h2': '베타 기간 · 전체 첨삭 무료 잠금 해제 1회',
      'beta.sub': '이메일과 목표 급수를 남겨 주시면 베타가 열릴 때 무료 잠금 해제 1회 링크를 보내 드립니다.',
      'beta.email': '이메일',
      'beta.lang': '모국어',
      'beta.level': '목표 급수',
      'beta.qno': '첨삭받을 문항',
      'beta.optLangTw': '번체중국어 (대만)', 'beta.optLangCn': '중국어 (중국 본토)',
      'beta.optLangVi': '베트남어', 'beta.optLangJa': '일본어', 'beta.optLangEn': '영어',
      'beta.optLangKo': '한국어', 'beta.optLangOther': '기타',
      'beta.optChoose': '선택하세요',
      'beta.optQ51': '51번 (실용문)', 'beta.optQ52': '52번 (설명문)',
      'beta.optQ53': '53번 (표 설명)', 'beta.optQ54': '54번 (논술)',
      'beta.errEmail': '올바른 이메일 형식을 입력해 주세요.',
      'beta.errRequired': '이 항목을 입력해 주세요.',
      'beta.submit': '신청하기',
      'beta.note': '보내 주신 정보는 안전하게 저장되며, 베타가 열릴 때 이메일로 안내해 드려요.',
      'beta.sending': '보내는 중…',
      'beta.successTitle': '신청 완료!',
      'beta.successBody': 'Beta 신청을 받았어요. 베타가 열리면 입력하신 이메일로 무료 1회 잠금 해제 링크를 보내 드립니다.',
      'beta.errSubmit': '전송에 실패했어요. 네트워크를 확인하고 다시 시도해 주세요.',
      'beta.again': '다시 작성',
      'exp53.kicker': '53번 필수 표현',
      'exp53.title': '표 설명 핵심 문형 (53번)',
      'exp53.free': '무료 참고',
      'exp53.lead': '53번 답안에 바로 쓸 수 있는 표현입니다. 「복사」를 누르면 답안에 붙여 넣을 수 있어요.',
      'exp53.copy': '복사',
      'exp53.copied': '복사됨 ✓',
      'exp53.aria': '문형 {p} 복사',
      'exp53.exLabel': '예문',
      'exp53.note': '무료 참고 자료이며 점수·첨삭 결과와는 관계없습니다. 예문은 모두 자체 제작 예시이며 기출이 아닙니다.',
      'upsell.kicker': '다음 단계',
      'upsell.h2': '5급을 더 빨리 받고 싶다면, 이것들을 함께',
      'up1.tag': 'TOPIK 5급 이상',
      'up1.title': '高級韓語｜時事・新聞・口筆譯 실전팩',
      'up1.desc': '실제 뉴스와 시사 기사로 고급 어휘·번역·쓰기를 연습해 54번 논술의 깊이를 채웁니다. ($19.99)',
      'up1.cta': '패키지 보기 $19.99 →',
      'up2.tag': '1:1 선생님',
      'up2.title': '막힌다면? 선생님 1:1 쓰기 첨삭·수업',
      'up2.desc': 'WITHMATE KOREAN 1:1 한국어 수업: 선생님이 53·54번을 직접 읽고 한 문장씩 고쳐 드립니다. 중국어로도 수업 가능합니다.',
      'up2.cta': 'WITHMATE KOREAN으로 이동 →',
      'footer.links': '링크 허브',
      'footer.disc': '「예상 점수」는 학습 참고용이며 공식 TOPIK 성적과 무관합니다. 이 페이지의 51~54번은 모두 자체 제작 예시 문항이며 국립국제교육원 기출을 사용하지 않았습니다.'
    }
  };

  var HTML_LANG = { 'zh-TW': 'zh-Hant', 'vi': 'vi', 'en': 'en', 'ja': 'ja', 'ko': 'ko' };

  /* =========================================================
     Sample questions — 100% original, demo report data
     ========================================================= */
  var QDATA = {
    '51': {
      max: 10,
      range: null,
      demo: '㉠：다 봤으면 금요일까지 줘. ㉡：양념장을 만들고 싶으면 와.',
      corrected: '㉠：다 봤으면 금요일까지 제게 돌려주세요. ㉡：같이 와서 양념장을 만들어 줄 수 있어요?',
      model: '㉠：다 봤으면 금요일까지 제게 돌려주세요.\n㉡：같이 와서 양념장을 만들어 줄 수 있어요?',
      cats: [ { k: 'content', got: 3, max: 4 }, { k: 'structure', got: 3, max: 3 }, { k: 'language', got: 2, max: 3 } ],
      total: 8,
      strength: {
        'zh-TW': '兩個空格的情境都讀懂了，也各用一句話作答。',
        'vi': 'Đã hiểu đúng tình huống của cả hai chỗ trống và trả lời mỗi chỗ một câu.',
        'en': 'You understood both blank situations and answered each in one sentence.',
        'ja': '2 つの空欄の状況を正しく読み取り、それぞれ一文で答えています。',
        'ko': '두 빈칸의 상황을 정확히 읽고 각각 한 문장으로 답했어요.'
      },
      explain: {
        'zh-TW': [
          { t: '㉠ 要用敬語，不是半語', d: '要請對方把借走的筆記本還回來，用「줘」太隨便。就算是寫給朋友的訊息，也要用「해요體」的請求「제게 돌려주세요（請還給我）」。' },
          { t: '㉡ 要寫出「拜託的事情」', d: '這則訊息的目的是請 하영 做年糕醬。只寫「만들고 싶으면 와（想做的話就來）」變成對方的意願，沒有把請求說清楚；要寫「같이 와서 양념장을 만들어 줄 수 있어요?（可以來一起做醬料嗎？）」。' },
          { t: '兩格各一句，語尾統一', d: '㉠、㉡ 各寫一句，語尾都用「해요體」，答案卷會更乾淨，也不會被當成語法錯誤。' }
        ],
        'vi': [
          { t: '㉠ phải dùng kính ngữ, không dùng câu suồng sã', d: 'Đây là lời nhờ bạn trả lại vở đã mượn nên viết «줘» là quá suồng sã. Dù nhắn cho bạn thân cũng nên dùng đuôi «해요»: «제게 돌려주세요» (xin hãy trả lại cho mình).' },
          { t: '㉡ phải nêu rõ điều đang nhờ', d: 'Mục đích của tin nhắn là nhờ Ha-yeong làm nước sốt. Nếu chỉ viết «만들고 싶으면 와» (muốn thì đến) thì không thành lời nhờ; hãy viết «같이 와서 양념장을 만들어 줄 수 있어요?» (đến cùng làm nước sốt giúp mình được không?).' },
          { t: 'Mỗi chỗ một câu, thống nhất đuôi câu', d: 'Mỗi chỗ trống viết một câu và đều dùng đuôi «해요» cho gọn gàng.' }
        ],
        'en': [
          { t: '㉠ needs a polite request, not casual speech', d: 'You are asking for the notebook back, so «줘» is too casual. Even in a message to a friend, use the polite 해요-form: «제게 돌려주세요» (please return it to me).' },
          { t: '㉡ must state what you are asking for', d: 'The purpose of the message is to ask Ha-yeong to make the sauce. «만들고 싶으면 와» (come if you want to) does not actually make a request; write «같이 와서 양념장을 만들어 줄 수 있어요?» (could you come and make the sauce with us?).' },
          { t: 'One sentence per blank, same speech level', d: 'Write one sentence in each blank and keep both in the 해요-form.' }
        ],
        'ja': [
          { t: '㉠ は敬語で。タメ口は減点', d: '借りたノートを返してほしい依頼なので「줘」はカジュアルすぎます。友達へのメッセージでも「해요」体の依頼「제게 돌려주세요（私に返してください）」を使いましょう。' },
          { t: '㉡ は「お願いの中身」を書く', d: 'このメッセージの目的はハヨンさんに薬味だれを作ってもらうこと。「만들고 싶으면 와（作りたければおいで）」では依頼になっていません。「같이 와서 양념장을 만들어 줄 수 있어요?（一緒に来て薬味だれを作ってくれませんか）」と書きましょう。' },
          { t: '空欄ごとに一文、語尾をそろえる', d: '㉠・㉡ はそれぞれ一文で書き、「해요」体に統一すると整います。' }
        ],
        'ko': [
          { t: '㉠은 공손한 부탁 표현으로', d: '빌려 간 공책을 돌려달라는 부탁이므로 \'줘\'는 너무 반말입니다. 친구에게 쓰는 메시지라도 \'해요\'체 부탁인 \'제게 돌려주세요\'를 써야 합니다.' },
          { t: '㉡은 부탁의 내용을 분명하게', d: '이 글의 목적은 하영 씨에게 양념장을 부탁하는 것입니다. \'만들고 싶으면 와\'는 부탁이 아니라 상대의 의향만 묻는 말이 됩니다. \'같이 와서 양념장을 만들어 줄 수 있어요?\'처럼 부탁을 담아야 합니다.' },
          { t: '빈칸마다 한 문장, 어미 통일', d: '㉠, ㉡ 각각 한 문장으로 쓰고 \'해요\'체로 통일하면 깔끔합니다.' }
        ]
      },
      vocab: {
        'zh-TW': ['돌려주세요 請還給我', '갖다 드리다 拿過去給', '건네주다 交給', '~해 줄 수 있어요? 可以請你…嗎？'],
        'vi': ['돌려주세요 — xin hãy trả lại', '갖다 드리다 — mang đến (cho người khác)', '건네주다 — trao tận tay', '~해 줄 수 있어요? — bạn có thể … giúp tôi không?'],
        'en': ['돌려주세요 — please return it', '갖다 드리다 — bring/hand over', '건네주다 — hand over', '~해 줄 수 있어요? — could you ... for me?'],
        'ja': ['돌려주세요 — 返してください', '갖다 드리다 — 持って行ってあげる', '건네주다 — 手渡す', '~해 줄 수 있어요? — 〜してくれますか？'],
        'ko': ['돌려주다 원래 주인에게 주다', '갖다 드리다 가져다가 건네다', '건네주다 손으로 넘겨주다', '~해 줄 수 있어요? 부탁 표현']
      }
    },

    '52': {
      max: 10,
      range: null,
      demo: '㉠：오래되지 않았다. ㉡：아주 멋있는 곳이다.',
      corrected: '㉠：1867년에 다시 지은 건물이다. ㉡：왕이 외국 사신을 맞이하던 곳이다.',
      model: '㉠：1867년에 다시 지었다.\n㉡：왕이 외국 사신을 맞이하던 곳이다.',
      cats: [ { k: 'content', got: 3, max: 4 }, { k: 'structure', got: 3, max: 3 }, { k: 'language', got: 2, max: 3 } ],
      total: 8,
      strength: {
        'zh-TW': '每個空格都用一句話簡潔作答。',
        'vi': 'Trả lời gọn gàng mỗi chỗ trống bằng một câu.',
        'en': 'You answered each blank concisely in one sentence.',
        'ja': '空欄ごとに一文で簡潔に答えています。',
        'ko': '빈칸마다 한 문장으로 간결하게 답했어요.'
      },
      explain: {
        'zh-TW': [
          { t: '㉠ 要接住「때문에」前面的內容', d: '題目說「임진왜란 때 불에 타서 사라졌다. 1867년에 다시 지어졌기 때문에」，所以 ㉠ 要寫出「現在這座宮殿是 1867 年重建的」。只寫「오래되지 않았다（不舊）」沒有用到題目給的事實。' },
          { t: '㉡ 要抓「때문에」前面的理由', d: '「왕이 외국 사신을 맞이했기 때문에」是理由，答案應是「왕이 외국 사신을 맞이하던 곳（國王接待外國使臣的地方）」。' },
          { t: '說明文不加個人感想', d: '「아주 멋있는 곳이다（很帥氣的地方）」是主觀感想，和前面的理由接不上，會失分。要寫出文章要你推論的內容。' }
        ],
        'vi': [
          { t: '㉠ phải nối với ý «때문에» phía trước', d: 'Đề viết «임진왜란 때 불에 타서 사라졌다. 1867년에 다시 지어졌기 때문에», nên ㉠ cần nêu «cung điện hiện nay được xây lại năm 1867». Chỉ viết «오래되지 않았다» (không cũ) là bỏ mất dữ kiện đề cho.' },
          { t: '㉡ phải lấy lý do đứng sau «때문에»', d: '«왕이 외국 사신을 맞이했기 때문에» là lý do, nên đáp án phải là «왕이 외국 사신을 맞이하던 곳» (nơi nhà vua tiếp đón sứ thần nước ngoài).' },
          { t: 'Văn thuyết minh không thêm cảm nghĩ cá nhân', d: '«아주 멋있는 곳이다» (nơi rất đẹp) là cảm nghĩ chủ quan, không nối được với lý do phía trước nên bị trừ điểm.' }
        ],
        'en': [
          { t: '㉠ must follow the «때문에» clause', d: 'The text says «임진왜란 때 불에 타서 사라졌다. 1867년에 다시 지어졌기 때문에», so ㉠ should state that the present palace was rebuilt in 1867. «오래되지 않았다» (it is not old) ignores the fact given.' },
          { t: '㉡ comes from the reason before «때문에»', d: '«왕이 외국 사신을 맞이했기 때문에» is the reason, so the answer is «왕이 외국 사신을 맞이하던 곳» (where the king received foreign envoys).' },
          { t: 'No personal opinions in expository text', d: '«아주 멋있는 곳이다» (it is a very cool place) is subjective and does not connect to the reason, so it loses points.' }
        ],
        'ja': [
          { t: '㉠ は「때문에」の前の内容を受ける', d: '「임진왜란 때 불에 타서 사라졌다. 1867년에 다시 지어졌기 때문에」とあるので、㉠ には「今の景福宮は 1867 年に建て直されたものだ」と書きます。「오래되지 않았다（古くない）」だけでは与えられた事実を使えていません。' },
          { t: '㉡ は「때문에」の前の理由から', d: '「왕이 외국 사신을 맞이했기 때문에」が理由なので、答えは「왕이 외국 사신을 맞이하던 곳（王が外国の使臣を迎えた場所）」です。' },
          { t: '説明文に主観は入れない', d: '「아주 멋있는 곳이다（とても素敵な所だ）」は主観的な感想で、前の理由とつながらず減点になります。' }
        ],
        'ko': [
          { t: '㉠은 \'때문에\' 앞의 내용을 이어받아', d: '\'임진왜란 때 불에 타서 사라졌다. 1867년에 다시 지어졌기 때문에\'라는 내용이 있으므로 ㉠에는 \'지금의 경복궁은 1867년에 다시 지은 것이다\'가 들어가야 합니다. \'오래되지 않았다\'만 쓰면 제시된 사실을 활용하지 못한 것입니다.' },
          { t: '㉡은 \'때문에\' 앞의 이유에서', d: '\'왕이 외국 사신을 맞이했기 때문에\'가 이유이므로 답은 \'왕이 외국 사신을 맞이하던 곳\'입니다.' },
          { t: '설명문에는 주관적 감상을 넣지 않기', d: '\'아주 멋있는 곳이다\'는 주관적 감상이라 앞의 이유와 이어지지 않아 감점됩니다.' }
        ]
      },
      vocab: {
        'zh-TW': ['맞이하다 迎接', '사신 使臣', '접대하다 接待', '지어지다 被建造', '~기 때문에 因為…'],
        'vi': ['맞이하다 — đón tiếp', '사신 — sứ thần', '접대하다 — tiếp đãi', '지어지다 — được xây dựng', '~기 때문에 — vì…'],
        'en': ['맞이하다 — to receive/welcome', '사신 — envoy', '접대하다 — to host', '지어지다 — to be built', '~기 때문에 — because…'],
        'ja': ['맞이하다 — 迎える', '사신 — 使臣', '접대하다 — 接待する', '지어지다 — 建てられる', '~기 때문에 — 〜なので'],
        'ko': ['맞이하다 손님을 받다', '사신 외국에서 온 관리', '접대하다 손님을 대접하다', '지어지다 건물이 만들어지다', '~기 때문에 이유 표현']
      }
    },

    '53': {
      max: 30,
      range: [200, 300],
      demo: '2026년 서울시 대학생 1,000명을 조사한 결과 하루 평균 스마트폰 사용 시간은 7시간 30분이었다. 2024년에는 6시간이었다. 영상 시청이 2시간 50분으로 제일 많고 게임이 40분으로 가장 적었다. 2024년과 비교하면 영상 시청과 SNS·메신저 그리고 공부·업무도 늘었지만 게임은 줄었다. 스마트폰 사용 시간이 점점 더 늘고 있는 것을 알 수 있다.',
      corrected: '2026년 서울시 대학생 1,000명을 대상으로 조사한 결과, 하루 평균 스마트폰 사용 시간은 7시간 30분으로 2024년의 6시간보다 1시간 30분 증가하였다. 2026년에는 영상 시청이 2시간 50분으로 가장 많았고, 게임이 40분으로 가장 적었다. 2024년과 비교하면 영상 시청, SNS·메신저, 공부·업무 시간은 모두 늘어난 반면 게임 시간은 50분에서 40분으로 줄었다.',
      model: '서울시 대학생 1,000명을 대상으로 조사한 결과, 2026년 하루 평균 스마트폰 사용 시간은 7시간 30분으로 2024년의 6시간보다 1시간 30분 증가하였다. 2026년에는 영상 시청이 2시간 50분으로 가장 많았고 게임이 40분으로 가장 적었다. 영상 시청(2시간 10분→2시간 50분), SNS·메신저(1시간 40분→2시간 10분), 공부·업무(1시간 20분→1시간 50분)는 모두 늘어난 반면 게임(50분→40분)은 유일하게 감소하였다.',
      cats: [ { k: 'content', got: 9, max: 12 }, { k: 'structure', got: 6, max: 9 }, { k: 'language', got: 6, max: 9 } ],
      total: 21,
      strength: {
        'zh-TW': '有比較 2024 年與 2026 年，也寫到了合計（6 小時→7 小時 30 分）。',
        'vi': 'Có so sánh năm 2024 với 2026 và nêu cả tổng cộng (6 giờ → 7 giờ 30 phút).',
        'en': 'You compared 2024 with 2026 and included the total (6 h → 7 h 30 min).',
        'ja': '2024 年と 2026 年を比較し、合計（6 時間→7 時間 30 分）にも触れています。',
        'ko': '2024년과 2026년을 비교하고 합계(6시간→7시간 30분)까지 언급했어요.'
      },
      explain: {
        'zh-TW': [
          { t: '表格每一項都要寫到', d: '53 題要求說明表格內容：影像觀看、SNS・通訊軟體、讀書・工作、遊戲，以及合計（6 小時→7 小時 30 分）都要涵蓋；只挑幾項會被失內容分。' },
          { t: '用對比句型取代「그리고」', d: '「늘었지만」和「그리고」用得太多，文章會像列清單。用「~은 늘어난 반면 ~은 줄었다（…增加，相反…減少）」對比，結構分更高。' },
          { t: '書面語與正確助詞', d: '開頭寫「~명을 대상으로 조사한 결과（以…名為對象調查）」；「제일」偏口語，書面用「가장」；「줄었다」用「감소하였다／줄어들었다」更正式。' },
          { t: '不要加表格沒有的推測', d: '「점점 더 늘고 있는 것을 알 수 있다（可以看出越來越多）」是表格裡沒有的推測；53 題只要描述表格，加了會失內容分。' }
        ],
        'vi': [
          { t: 'Nêu đủ mọi mục trong bảng', d: 'Câu 53 yêu cầu mô tả bảng: xem video, SNS・tin nhắn, học tập・công việc, chơi game và tổng cộng (6 giờ → 7 giờ 30 phút) đều phải có; bỏ mục nào cũng bị trừ điểm nội dung.' },
          { t: 'Dùng cấu trúc so sánh thay cho «그리고»', d: 'Lạm dụng «늘었지만» và «그리고» khiến bài như liệt kê. Hãy dùng «~은 늘어난 반면 ~은 줄었다» (…tăng, ngược lại …giảm) để làm nổi bật sự đối lập.' },
          { t: 'Văn viết và trợ từ chính xác', d: 'Mở đầu bằng «~명을 대상으로 조사한 결과» (kết quả khảo sát trên … người); «제일» thiên khẩu ngữ, dùng «가장»; «줄었다» nên viết «감소하였다／줄어들었다».' },
          { t: 'Không thêm suy đoán ngoài bảng', d: '«점점 더 늘고 있는 것을 알 수 있다» là suy đoán không có trong bảng; câu 53 chỉ mô tả bảng nên sẽ bị trừ điểm nội dung.' }
        ],
        'en': [
          { t: 'Cover every row of the table', d: 'Q53 asks you to describe the table: video, SNS・messenger, study・work, gaming and the total (6 h → 7 h 30 min) must all appear; leaving rows out loses content points.' },
          { t: 'Use comparison structures instead of «그리고»', d: 'Repeating «늘었지만» and «그리고» reads like a list. «~은 늘어난 반면 ~은 줄었다» (…increased, while …decreased) contrasts the items and scores higher on organization.' },
          { t: 'Formal wording and correct particles', d: 'Start with «~명을 대상으로 조사한 결과» (a survey of N people); «제일» is colloquial, use «가장»; «줄었다» is better as «감소하였다／줄어들었다».' },
          { t: 'No guesses beyond the table', d: '«점점 더 늘고 있는 것을 알 수 있다» (we can see it keeps rising) is not in the data; Q53 should only describe the table.' }
        ],
        'ja': [
          { t: '表の全項目に触れる', d: '53 問は表の説明なので、動画視聴、SNS・メッセンジャー、勉強・仕事、ゲーム、合計（6 時間→7 時間 30 分）まですべて書く必要があります。項目を落とすと内容点が減ります。' },
          { t: '「그리고」の代わりに対比の構文', d: '「늘었지만」「그리고」ばかりだと箇条書きのようになります。「~은 늘어난 반면 ~은 줄었다（〜は増えた一方、〜は減った）」で対比すると展開点が上がります。' },
          { t: '書き言葉と正しい助詞', d: '冒頭は「~명을 대상으로 조사한 결과（〜人を対象に調査した結果）」、「제일」は口語なので「가장」、「줄었다」は「감소하였다／줄어들었다」が書き言葉です。' },
          { t: '表にない推測を入れない', d: '「점점 더 늘고 있는 것을 알 수 있다（ますます増えていると分かる）」は表にない推測です。53 問は表の説明だけを書きます。' }
        ],
        'ko': [
          { t: '표의 모든 항목을 포함', d: '53번은 표 설명이므로 영상 시청, SNS·메신저, 공부·업무, 게임, 합계(6시간→7시간 30분)를 모두 써야 합니다. 항목을 빼면 내용 점수가 깎입니다.' },
          { t: '\'그리고\' 대신 대조 구문', d: '\'늘었지만\'과 \'그리고\'를 반복하면 나열처럼 보입니다. \'~은 늘어난 반면 ~은 줄었다\'로 대조하면 전개 점수가 올라갑니다.' },
          { t: '격식 있는 표현과 정확한 조사', d: '\'~명을 대상으로 조사한 결과\'로 시작하고, \'제일\'은 \'가장\'으로, \'줄었다\'는 \'감소하였다/줄어들었다\'로 쓰세요.' },
          { t: '표에 없는 추측은 넣지 않기', d: '\'점점 더 늘고 있는 것을 알 수 있다\'는 표에 없는 추측입니다. 53번은 표의 내용만 설명해야 합니다.' }
        ]
      },
      vocab: {
        'zh-TW': ['증가하다 增加', '감소하다 減少', '줄어들다 減少', '~은 반면에 相反地', '가장 最', '~을 대상으로 以…為對象'],
        'vi': ['증가하다 — tăng', '감소하다 — giảm', '줄어들다 — giảm đi', '~은 반면에 — ngược lại thì', '가장 — nhất', '~을 대상으로 — với đối tượng là'],
        'en': ['증가하다 — to increase', '감소하다 — to decrease', '줄어들다 — to shrink', '~은 반면에 — whereas', '가장 — most', '~을 대상으로 — targeting'],
        'ja': ['증가하다 — 増加する', '감소하다 — 減少する', '줄어들다 — 減る', '~은 반면에 — 〜の一方で', '가장 — 最も', '~을 대상으로 — 〜を対象に'],
        'ko': ['증가하다 수가 늘다', '감소하다 수가 줄다', '줄어들다 양이 적어지다', '~은 반면에 대조', '가장 최고로', '~을 대상으로 조사 대상']
      }
    },

    '54': {
      max: 50,
      range: [600, 700],
      demo: '요즘 사람들은 스마트폰이 없으면 하루도 살기 어렵다. 길을 찾을 때도, 친구와 이야기할 때도, 모르는 것이 있으면 바로 검색할 때도 스마트폰을 사용하기 때문이다. 친구를 만날 때도 약속 장소를 스마트폰으로 확인한다. 이렇게 디지털 기기에 의존하게 된 원인은 정보를 빠르게 얻을 수 있고 편리하기 때문이라고 생각한다. 예전에는 책에서 답을 찾아야 했지만 지금은 몇 초면 충분하다.\n디지털 기기를 쓰는 것이 기억과 사고력에 좋은 점도 있다. 우리는 외우지 않아도 되고 더 많은 정보를 쉽게 얻을 수 있다. 하지만 나쁜 점이 더 많다. 스마트폰만 보면 뇌가 게을러진다. 그리고 검색 결과를 그대로 믿어서 스스로 생각하는 능력이 줄어든다. 기억력도 나빠져서 전화번호를 하나도 외우지 못한다. 길도 한 번 가 본 곳이 아니면 기억하지 못한다. 또 인공 지능이 글을 대신 써 주기 때문에 내가 직접 생각하고 표현하는 시간도 줄어들었다.\n그래서 우리는 스마트폰을 바르게 써야 한다. 스마트폰을 잠깐 멀리 두고 책을 읽어야 한다. 그리고 검색한 것을 무조건 믿지 말고 내가 한번 더 생각해야 한다. 학교에서도 스마트폰 대신 종이에 직접 써 보는 시간이 필요하다. 나는 디지털 기기를 편리하게 쓰되 스스로 생각하는 습관을 지켜야 한다고 생각한다.',
      corrected: '요즘 사람들은 스마트폰이 없으면 일상생활이 어려울 정도로 디지털 기기에 의존하고 있다. 길을 찾을 때도, 친구와 이야기할 때도, 모르는 것이 있으면 바로 검색할 때도 스마트폰을 사용하기 때문이다. 친구를 만날 때도 약속 장소를 스마트폰으로 확인한다. 이렇게 디지털 기기에 의존하게 된 원인은 정보를 빠르게 얻을 수 있고 편리하기 때문이다. 예전에는 책에서 답을 찾아야 했지만 지금은 몇 초면 충분하다.\n디지털 기기를 쓰는 것이 기억과 사고력에 긍정적인 영향도 미친다. 우리는 외우지 않아도 되고 더 많은 정보를 쉽게 얻을 수 있다. 하지만 부정적인 영향이 더 크다. 스마트폰만 들여다보면 사고력이 둔해질 수 있다. 또한 검색 결과를 그대로 믿으면 스스로 생각하는 능력이 줄어든다. 기억력도 나빠져서 전화번호를 하나도 외우지 못한다. 길도 한 번 가 본 곳이 아니면 기억하지 못한다. 또 인공 지능이 글을 대신 써 주기 때문에 직접 생각하고 표현하는 시간도 줄어들었다.\n따라서 우리는 스마트폰을 바르게 활용해야 한다. 스마트폰을 잠깐 멀리 두고 책을 읽어야 한다. 그리고 검색한 것을 무조건 믿지 말고 스스로 한 번 더 생각해 보아야 한다. 학교에서도 스마트폰 대신 종이에 직접 써 보는 시간이 필요하다. 나는 디지털 기기를 편리하게 쓰되 스스로 생각하는 습관을 지켜야 한다고 생각한다.',
      model: '최근 스마트폰과 인공 지능 검색 서비스의 발달로 우리는 언제 어디서든 즉시 정보를 얻는다. 사람들이 디지털 기기에 의존하게 된 가장 큰 원인은 편리함과 속도이다. 길 안내, 번역, 금융, 쇼핑까지 하나의 기기로 해결할 수 있어 스마트폰은 이제 생활의 필수품이 되었다.\n이러한 의존은 기억과 사고력에 긍정적인 영향과 부정적인 영향을 동시에 미친다. 긍정적으로는 필요한 정보를 빠르게 찾아 더 많은 지식을 접할 수 있고, 반복적인 암기에서 벗어나 창의적인 활동에 시간을 쓸 수 있다. 그러나 지나친 의존은 기억력 저하로 이어진다. 전화번호나 약속을 직접 외우지 않고 기기에 저장하면 뇌는 정보를 기억할 필요를 느끼지 못한다. 또한 검색 결과를 비판 없이 받아들이면 스스로 질문하고 추론하는 힘이 약해지고, 인공 지능이 써 준 글을 그대로 쓰면서 표현력도 떨어질 수 있다.\n따라서 디지털 기기는 기억을 대신하는 도구가 아니라 생각을 돕는 도구로 써야 한다. 먼저 검색하기 전에 스스로 답을 생각해 보고, 중요한 내용은 직접 메모하거나 반복해서 기억하려는 노력이 필요하다. 또한 여러 출처를 비교하며 정보를 비판적으로 읽는 습관을 길러야 한다. 나는 편리함을 누리되 스스로 생각하는 힘을 잃지 않기 위해 디지털 기기를 절제해서 사용해야 한다고 생각한다.',
      cats: [ { k: 'content', got: 16, max: 20 }, { k: 'structure', got: 11, max: 15 }, { k: 'language', got: 11, max: 15 } ],
      total: 38,
      strength: {
        'zh-TW': '原因、正反影響、活用方案到自己的見解，54 題的三個提示全都寫到了。',
        'vi': 'Đã đề cập đủ cả ba gợi ý của câu 54: nguyên nhân, tác động tích cực・tiêu cực, cách sử dụng và quan điểm cá nhân.',
        'en': 'You covered all three prompts of Q54: causes, positive・negative effects, sensible use and your own view.',
        'ja': '原因・プラスとマイナスの影響・望ましい活用と自分の見解まで、54 問の三つの指示をすべて書けています。',
        'ko': '원인, 긍정·부정 영향, 바람직한 활용 방안과 자신의 견해까지 54번의 세 가지 지시를 모두 다뤘어요.'
      },
      explain: {
        'zh-TW': [
          { t: '把口語改成書面論述語氣', d: '「뇌가 게을러진다（頭腦會變懶）」、「나쁜 점이 더 많다（壞處比較多）」太口語；54 題要用「사고력이 둔해질 수 있다（思考力可能遲鈍）」、「부정적인 영향이 더 크다（負面影響更大）」。' },
          { t: '原因句用「원인은 ~ 때문이다」', d: '「~편리하기 때문이라고 생각한다」是口語混合；寫成「원인은 … 때문이다」或「…에서 비롯된다」更正式，立場也更清楚。' },
          { t: '連接詞要多樣', d: '「그리고」連續出現會失結構分；換成「또한、또、뿐만 아니라、그러나、따라서」，段落之間用「반면에／그러나／따라서」撐起邏輯。' },
          { t: '三個提示都要寫，還要寫出自己的見解', d: '54 題依內容評分：原因、正反影響、活用方案與自己的見解缺一不可；最後一段明確寫「나는 ~ 생각한다」，立場才會被看到。' }
        ],
        'vi': [
          { t: 'Đổi khẩu ngữ thành văn viết', d: '«뇌가 게을러진다» (não trở nên lười), «나쁜 점이 더 많다» (điểm xấu nhiều hơn) quá khẩu ngữ; câu 54 nên viết «사고력이 둔해질 수 있다» (tư duy có thể chậm chạp đi), «부정적인 영향이 더 크다» (tác động tiêu cực lớn hơn).' },
          { t: 'Câu nêu nguyên nhân dùng «원인은 ~ 때문이다»', d: '«~편리하기 때문이라고 생각한다» là cách nói pha khẩu ngữ; viết «원인은 … 때문이다» hoặc «…에서 비롯된다» sẽ trang trọng và rõ lập trường hơn.' },
          { t: 'Đa dạng từ nối', d: 'Lặp «그리고» nhiều lần sẽ mất điểm bố cục; thay bằng «또한, 또, 뿐만 아니라, 그러나, 따라서», giữa các đoạn dùng «반면에／그러나／따라서» để nối logic.' },
          { t: 'Đủ ba gợi ý và nêu rõ quan điểm', d: 'Câu 54 chấm theo nội dung: nguyên nhân, tác động tích cực・tiêu cực, cách sử dụng và quan điểm cá nhân — thiếu ý nào cũng mất điểm; đoạn cuối nên viết rõ «나는 ~ 생각한다».' }
        ],
        'en': [
          { t: 'Replace casual speech with formal essay style', d: '«뇌가 게을러진다» (the brain gets lazy) and «나쁜 점이 더 많다» (there are more bad points) are casual; Q54 wants «사고력이 둔해질 수 있다» (thinking can become dull) and «부정적인 영향이 더 크다» (the negative impact is greater).' },
          { t: 'Use «원인은 ~ 때문이다» for the cause', d: '«~편리하기 때문이라고 생각한다» mixes casual phrasing; «원인은 … 때문이다» or «…에서 비롯된다» is more formal and makes your position clearer.' },
          { t: 'Vary your connectives', d: 'Repeating «그리고» costs organization marks; use «또한, 또, 뿐만 아니라, 그러나, 따라서» and link paragraphs with «반면에／그러나／따라서».' },
          { t: 'Hit all three prompts and state your view', d: 'Q54 is scored on content: cause, positive・negative effects, sensible use and your own view are all required; end with «나는 ~ 생각한다» so your stance is clear.' }
        ],
        'ja': [
          { t: '口語を書き言葉の論述調に', d: '「뇌가 게을러진다（脳が怠ける）」「나쁜 점이 더 많다（悪い点の方が多い）」は口語的です。54 問では「사고력이 둔해질 수 있다（思考力が鈍りかねない）」「부정적인 영향이 더 크다（負の影響の方が大きい）」と書きましょう。' },
          { t: '原因は「원인은 ~ 때문이다」で', d: '「~편리하기 때문이라고 생각한다」は口語の混ざった形です。「원인은 … 때문이다」や「…에서 비롯된다（〜に由来する）」の方が正式で、立場も明確になります。' },
          { t: '接続詞を多彩に', d: '「그리고」の連続は展開点を落とします。「또한、또、뿐만 아니라、그러나、따라서」に置き換え、段落の間は「반면에／그러나／따라서」で論理をつなぎます。' },
          { t: '三つの指示を全部書き、自分の見解を明示', d: '54 問は内容で採点されます。原因・肯定と否定の影響・望ましい活用と自分の見解がすべて必要で、最後の段落に「나는 ~ 생각한다」と立場を書きましょう。' }
        ],
        'ko': [
          { t: '구어체를 논술 문어체로', d: '\'뇌가 게을러진다\', \'나쁜 점이 더 많다\'는 구어적입니다. 54번에서는 \'사고력이 둔해질 수 있다\', \'부정적인 영향이 더 크다\'처럼 격식 있는 표현을 쓰세요.' },
          { t: '원인은 \'원인은 ~ 때문이다\'로', d: '\'~편리하기 때문이라고 생각한다\'는 구어가 섞인 표현입니다. \'원인은 … 때문이다\' 또는 \'…에서 비롯된다\'로 쓰면 더 격식 있고 입장도 분명해집니다.' },
          { t: '접속어를 다양하게', d: '\'그리고\'를 반복하면 전개 점수가 깎입니다. \'또한, 또, 뿐만 아니라, 그러나, 따라서\'로 바꾸고 문단 사이는 \'반면에/그러나/따라서\'로 논리를 이어 주세요.' },
          { t: '세 가지 지시를 모두 쓰고 자신의 견해를 분명히', d: '54번은 내용으로 채점합니다. 원인, 긍정·부정 영향, 바람직한 활용 방안과 자신의 견해가 모두 필요하며 마지막 문단에 \'나는 ~ 생각한다\'로 입장을 밝히세요.' }
        ]
      },
      vocab: {
        'zh-TW': ['의존하다 依賴', '둔해지다 變遲鈍', '비판적으로 批判性地', '절제하다 節制', '~에서 비롯되다 源自', '따라서 因此', '뿐만 아니라 不僅…而且'],
        'vi': ['의존하다 — phụ thuộc', '둔해지다 — trở nên chậm chạp', '비판적으로 — một cách phê phán', '절제하다 — tiết chế', '~에서 비롯되다 — bắt nguồn từ', '따라서 — vì vậy', '뿐만 아니라 — không chỉ… mà còn'],
        'en': ['의존하다 — to depend on', '둔해지다 — to become dull', '비판적으로 — critically', '절제하다 — to restrain/modulate', '~에서 비롯되다 — to stem from', '따라서 — therefore', '뿐만 아니라 — not only … but also'],
        'ja': ['의존하다 — 依存する', '둔해지다 — 鈍くなる', '비판적으로 — 批判的に', '절제하다 — 節制する', '~에서 비롯되다 — 〜に由来する', '따라서 — したがって', '뿐만 아니라 — 〜だけでなく'],
        'ko': ['의존하다 다른 것에 기대다', '둔해지다 반응이 느려지다', '비판적으로 따져 가며', '절제하다 알맞게 줄이다', '~에서 비롯되다 …에서 시작되다', '따라서 그러므로', '뿐만 아니라 게다가']
      }
    }
  };

  /* =========================================================
     53번 핵심 표현 — free reference (all examples original, not past exams)
     ========================================================= */
  var EXP53 = [
    {
      name: { 'zh-TW': '比例・佔比', vi: 'Tỷ lệ・Chiếm', en: 'Share & proportion', ja: '割合・占める', ko: '비율·점유' },
      items: [
        { p: '~을/를 차지하다',
          d: { 'zh-TW': '表示某項在整體中所佔的比例，常接「整體的 N%」。',
               vi: 'Diễn tả mục đó chiếm bao nhiêu phần trăm trong tổng thể.',
               en: 'States the share of an item in the whole — often “N% of the total”.',
               ja: '全体の中でその項目が占める割合を表します。',
               ko: '전체에서 어떤 항목이 차지하는 비율을 말할 때 씁니다.' },
          ex: '주말에 운동을 하는 학생이 전체의 40%를 차지했다.' },
        { p: '~에 달하다',
          d: { 'zh-TW': '數量、金額、比率「達到」某個數字。',
               vi: 'Đạt tới một con số (số lượng, tiền, tỷ lệ).',
               en: 'Reaches a figure — a number, amount or percentage.',
               ja: '数量・金額・割合がある数値に達することを表します。',
               ko: '수량·금액·비율이 어느 수치에 이르렀다는 뜻입니다.' },
          ex: '2026년에는 하루 평균 사용 시간이 7시간에 달했다.' },
        { p: '~로 나타나다 / ~로 나타났다',
          d: { 'zh-TW': '調查或資料「顯示為…」，用來帶出結果。',
               vi: 'Kết quả khảo sát, số liệu “cho thấy là…”.',
               en: 'The survey or data “shows / turns out to be…”.',
               ja: '調査やデータの結果が「〜という結果になる」と示します。',
               ko: '조사나 자료의 결과가 ~로 드러났다는 뜻입니다.' },
          ex: '가장 많이 이용한 교통수단은 버스로 나타났다.' }
      ]
    },
    {
      name: { 'zh-TW': '最高・最低', vi: 'Cao nhất・Thấp nhất', en: 'Highest & lowest', ja: '最高・最低', ko: '최고·최저' },
      items: [
        { p: '가장 높다 / 가장 낮다',
          d: { 'zh-TW': '直接說某項「最高／最低」。',
               vi: 'Nói trực tiếp mục nào cao nhất / thấp nhất.',
               en: 'Says directly which item is the highest / lowest.',
               ja: 'その項目が最も高い・最も低いと直接述べます。',
               ko: '어떤 항목이 가장 높거나 낮다고 직접 말합니다.' },
          ex: '만족도가 가장 높은 항목은 식비였다.' },
        { p: '~이/가 가장 많다 / 가장 적다',
          d: { 'zh-TW': '以「數量」比較時用最多／最少。',
               vi: 'Dùng khi so sánh số lượng: nhiều nhất / ít nhất.',
               en: 'Use for counts: the most / the fewest.',
               ja: '数量を比べるときに「最も多い／最も少ない」。',
               ko: '수를 비교할 때 가장 많은지 적은지를 말합니다.' },
          ex: '참여자가 가장 많은 연령대는 20대였다.' },
        { p: '~로 가장 높게 나타났다',
          d: { 'zh-TW': '「顯示為最高」，比「가장 높다」更書面。',
               vi: '“Cho thấy là cao nhất” — văn viết hơn «가장 높다».',
               en: '“Appeared highest” — more formal than 가장 높다.',
               ja: '「最も高いという結果になった」と文語的に述べます。',
               ko: '‘가장 높다’보다 문어적인 표현입니다.' },
          ex: '20대의 이용률이 38%로 가장 높게 나타났다.' },
        { p: '그 뒤를 이었다',
          d: { 'zh-TW': '緊接在第一名後面，表示第二高。',
               vi: 'Đứng ngay sau vị trí đầu tiên (thứ hai).',
               en: 'Came right after the top item — the second highest.',
               ja: '1位に続く2番目であることを表します。',
               ko: '1위 바로 뒤를 이어 2위라는 뜻입니다.' },
          ex: '이어서 30대가 25%로 그 뒤를 이었다.' }
      ]
    },
    {
      name: { 'zh-TW': '增減', vi: 'Tăng・Giảm', en: 'Increases & decreases', ja: '増減', ko: '증감' },
      items: [
        { p: '증가하다 / 늘어나다',
          d: { 'zh-TW': '數字上升、「增加」。',
               vi: 'Số liệu đi lên — tăng.',
               en: 'A figure goes up — to increase.',
               ja: '数値が上がる「増加する」。',
               ko: '수치가 오르는 것을 말합니다.' },
          ex: '지난해에는 이용자가 20% 증가했다.' },
        { p: '감소하다 / 줄어들다',
          d: { 'zh-TW': '數字下降、「減少」。',
               vi: 'Số liệu đi xuống — giảm.',
               en: 'A figure goes down — to decrease.',
               ja: '数値が下がる「減少する」。',
               ko: '수치가 내려가는 것을 말합니다.' },
          ex: '게임 시간은 50분에서 40분으로 줄어들었다.' },
        { p: '~에서 ~로 (크게) 증가했다',
          d: { 'zh-TW': '「從…增加到…」，把變化的前後數字寫清楚。',
               vi: '«Từ … lên …» — nêu rõ số trước và số sau.',
               en: '“From … to …” — shows the before and after figures.',
               ja: '「〜から〜へ（大きく）増えた」と前後の数値を示します。',
               ko: '변화 전과 후의 수치를 함께 씁니다.' },
          ex: '이용률은 2024년 30%에서 2026년 45%로 크게 증가했다.' },
        { p: '~에 비해',
          d: { 'zh-TW': '「與…相比」，拿來對照兩個對象。',
               vi: '«So với …» — dùng để so sánh hai đối tượng.',
               en: '“Compared to …” — sets two groups side by side.',
               ja: '「〜に比べて」と二つの対象を比べます。',
               ko: '두 대상을 견줄 때 씁니다.' },
          ex: '남성에 비해 여성의 참여율이 더 높았다.' }
      ]
    },
    {
      name: { 'zh-TW': '比較・對照', vi: 'So sánh・Đối chiếu', en: 'Comparison & contrast', ja: '比較・対照', ko: '비교·대조' },
      items: [
        { p: '~보다 (훨씬) 높다 / 낮다',
          d: { 'zh-TW': '「比…（高／低）」，可以加「훨씬」強調差距。',
               vi: '«…hơn (nhiều)» — thêm «훨씬» để nhấn mạnh khoảng cách.',
               en: '“Higher / lower than …” — add 훨씬 to stress the gap.',
               ja: '「〜より（ずっと）高い／低い」。「훨씬」で差を強調します。',
               ko: '‘훨씬’을 넣으면 차이가 크다는 점을 강조합니다.' },
          ex: '비용이 지난달보다 (훨씬) 높았다.' },
        { p: '반면에',
          d: { 'zh-TW': '「相反地、另一方面」，帶出對比的結果。',
               vi: '«Ngược lại» — mở ra ý đối lập.',
               en: '“On the other hand / whereas” — introduces the opposite result.',
               ja: '「一方で・これに対して」と対照を導きます。',
               ko: '반대되는 결과를 이어 줍니다.' },
          ex: '공부 시간은 늘었다. 반면에 게임 시간은 줄었다.' },
        { p: '~와/과 달리',
          d: { 'zh-TW': '「與…不同」，指出和另一項的差別。',
               vi: '«Khác với …» — nêu sự khác biệt so với mục kia.',
               en: '“Unlike …” — points out the difference from another item.',
               ja: '「〜と違って」と他との違いを示します。',
               ko: '다른 항목과 다르다는 점을 나타냅니다.' },
          ex: '지난해와 달리 올해는 참여율이 낮았다.' }
      ]
    },
    {
      name: { 'zh-TW': '導入・收尾', vi: 'Mở bài・Kết bài', en: 'Opening & closing', ja: '導入・まとめ', ko: '도입·마무리' },
      items: [
        { p: '~에 대한 조사 결과이다',
          d: { 'zh-TW': '開頭交代「這是關於…的調查結果」。',
               vi: 'Mở đầu: «Đây là kết quả khảo sát về …».',
               en: 'Opens with “This is the result of a survey on …”.',
               ja: '書き出しで「〜に関する調査結果である」と示します。',
               ko: '글의 시작에서 무엇에 대한 조사인지 밝힙니다.' },
          ex: '이번 글은 대학생의 운동 습관에 대한 조사 결과이다.' },
        { p: '이 조사 결과를 보면',
          d: { 'zh-TW': '「從調查結果來看」，用來引出圖表的重點。',
               vi: '«Nhìn vào kết quả khảo sát này…» — dẫn vào điểm chính của bảng.',
               en: '“Looking at this survey result…” — leads into the key point.',
               ja: '「この調査結果を見ると」とグラフの要点へつなぎます。',
               ko: '표의 핵심으로 넘어갈 때 씁니다.' },
          ex: '이 조사 결과를 보면, 식비가 가장 큰 비중을 차지한다.' },
        { p: '따라서 ~라고 할 수 있다',
          d: { 'zh-TW': '結尾「因此可以說…」，把結論收好。',
               vi: 'Kết bài: «Vì vậy có thể nói rằng …».',
               en: 'Closes with “Therefore, we can say that …”.',
               ja: 'まとめで「したがって〜と言える」と結論を締めます。',
               ko: '결론을 정리하며 글을 마무리합니다.' },
          ex: '따라서 온라인 학습이 늘고 있다고 할 수 있다.' }
      ]
    }
  ];

  /* =========================================================
     v2 — app-shell interface strings (preferred over I18N when present)
     ========================================================= */
  var I18N2 = {
    'zh-TW': {
      'nav.home': '首頁', 'nav.write': '寫作', 'nav.phrases': '表達', 'nav.report': '報告',
      'home.kicker': 'TOPIK II 寫作 51–54',
      'home.title': '寫完一篇，<em>1 分鐘</em>看懂你的預估級數',
      'home.sub': '不用註冊、不用付費。輸入或上傳你的韓文作答，馬上看到預估級數、可修正的句子與高分詞彙。',
      'home.start': '免費開始診斷',
      'home.streakLabel': '連續練習', 'home.streakUnit': '天',
      'home.countLabel': '累計診斷', 'home.countUnit': '次',
      'home.localNote': '練習紀錄只保存在這臺裝置。',
      'home.missionKicker': '今日推薦寫作', 'home.missionCta': '開始寫作',
      'home.quickTitle': '直接選題練習', 'home.quickSub': '四題皆為自製範例題（非考古題）',
      'home.f1': '5 種語言介面', 'home.f2': '20 格原稿紙即時預覽', 'home.f3': '免費看預估級數',
      'home.mDesc51': '用一句話補上訊息裡的兩個空格，練習敬語與拜託說法。',
      'home.mDesc52': '讀完說明文，用文章給的線索補上兩個空格。',
      'home.mDesc53': '用 200～300 字說明表格的變化，附上核心句型。',
      'home.mDesc54': '600～700 字論述文：原因、正反影響、活用方案與自己的見解。',
      'qshort.51': '實用文', 'qshort.52': '說明文', 'qshort.53': '圖表描述', 'qshort.54': '論述文',
      'qpts.51': '10 分', 'qpts.52': '10 分', 'qpts.53': '30 分', 'qpts.54': '50 分',
      'write.step1': '選題目', 'write.step2': '寫答案', 'write.step3': '看報告',
      'write.photo': '上傳照片', 'write.gridBtn': '原稿紙',
      'write.goPhrases': '看 53 題核心句型', 'write.goGuide': '看 54 題 4 格骨架',
      'write.submit': '免費看我的診斷報告', 'write.empty': '請先輸入答案，或按「填入範例答案」。', 'write.live': '即時',
      'an.title': '正在分析你的作答',
      'an.1': '原稿紙辨識', 'an.2': '文法檢查', 'an.3': '詞彙分析', 'an.4': '預估級數計算',
      'an.note': 'Beta 示範：分數與批改為示範資料。',
      'report.emptyTitle': '還沒有診斷報告',
      'report.emptyDesc': '到「寫作」輸入答案（或按「填入範例答案」），送出後就能看到免費摘要。',
      'report.emptyCta': '開始寫作',
      'report.barsTitle': '各項評分', 'report.scoreLabel': '總分',
      'report.unlockCta': '解鎖完整批改報告',
      'report.demoOn': '示範：已解鎖預覽', 'report.demoOff': '示範：預覽解鎖後',
      'sheet.pill': '完整批改報告', 'sheet.title': '解鎖完整批改報告',
      'sheet.sub': '一次看懂確切分數、每個失分點、母語講解與範文。',
      'sheet.plan1Name': '單次完整解鎖', 'sheet.plan1Desc': '1 篇完整批改：分數、逐句修正、母語講解與範文。', 'sheet.plan1Meta': '一次使用・不用訂閱',
      'sheet.plan2Name': '30 天衝刺通行證', 'sheet.plan2Desc': '30 天內最多 30 次完整批改，考前衝刺最划算。', 'sheet.plan2Meta': '平均 $0.33／次・不會自動續訂',
      'sheet.best': '最划算 BEST',
      'sheet.noAuto': '不會自動扣款・不會自動續訂・沒有隱藏費用',
      'sheet.freeCta': 'Beta 期間・填 Email 免費解鎖 1 次',
      'sheet.demoCta': '示範用：預覽解鎖後',
      'sheet.fine': 'Beta 期間尚未開放付款。本頁分數與批改為示範資料，不是即時 AI 評分。',
      'sheet.close': '關閉',
      'phrases.kicker': '免費表達庫', 'phrases.title': '核心表達・句型',
      'phrases.sub': '免費參考資料，與分數無關。點一下就能複製，或直接放進你的答案。',
      'phrases.tapLead': '點「複製」貼上，或點「放入」直接加進你的答案。',
      'phrases.all': '全部', 'phrases.insert': '放入答案', 'phrases.inserted': '已加進 {q} 題的答案',
      'phrases.copiedToast': '已複製到剪貼簿',
      'g54.kicker': '54 題高分結構', 'g54.title': '4 格寫作骨架',
      'g54.lead': '600～700 字論述文，照這 4 格填寫就不會漏掉評分點。',
      'g54.s1': '開頭', 'g54.s1d': '點出主題與現況，說明為什麼現在要談這個問題。', 'g54.s1c': '主題＋現況＋為什麼',
      'g54.s2': '原因', 'g54.s2d': '寫出 1～2 個原因，再用具體例子撐起來。', 'g54.s2c': '原因＋예를 들면（例如）',
      'g54.s3': '影響', 'g54.s3d': '分別寫出正面與負面影響，用對比句型讓立場更清楚。', 'g54.s3c': '肯定影響＋반면에 否定影響',
      'g54.s4': '見解', 'g54.s4d': '提出具體的活用方案，並用「나는 ~ 생각한다」明確表態。', 'g54.s4c': '方案＋그래서／따라서＋자신의 견해',
      'g54.askLabel': '寫的時候問自己', 'g54.ask1': '為什麼', 'g54.ask2': '比如說', 'g54.ask3': '所以呢',
      'g54.connLabel': '接續詞替換', 'g54.foot': '骨架卡免費公開，與分數、批改結果無關。',
      'rail.title': '1:1 老師批改你的寫作', 'rail.desc': '53、54 題逐句改到好，可用中文上課。',
      'up2.cta': '預約 1:1 課程 →',
      'sheet.plan3Badge': 'PRO · 老師親批',
      'sheet.plan3Name': '老師親自精批',
      'sheet.plan3Desc': '現職韓語老師親自檢查邏輯、不自然的表達，並附上模範答案（可選 1:1 Zoom 回饋）。',
      'sheet.plan3Meta': '1 篇 · 24 小時內回覆 · Beta 尚未開放付款',
      'sheet.teacherCta': '預約老師親批・前往預約頁 →',
      'teacher.title': '老師親自精批',
      'teacher.b1': '邏輯・結構全面檢查',
      'teacher.b2': '母語老師的自然表達',
      'teacher.b3': '24 小時內回覆・可接 1:1 課程',
      'teacher.cta': '預約老師親批 $12.99 →',
      'teacher.note': 'Beta：付款尚未開放。按下按鈕會帶你到預約頁，由老師直接確認。',
      'home.step1': '寫下答案',
      'home.step2': '1 分鐘看預估級數',
      'home.step3': '解鎖完整批改',
      'home.micro': '5 種語言介面・免註冊・Beta 免費',
      'editor.gridFoot': '每行 20 格・共 {r} 行・{n} 格',
      'footer.privacy': '隱私政策',
      'footer.terms': '服務條款',
      'footer.deletion': '資料刪除',
      'sheet.selNote': '已選擇：{plan}。Beta 期間尚未開放付款，可先填 Email 免費解鎖 1 次。',
      'sheet.selTeacher': '已選擇：老師親自精批 $12.99 — 前往預約頁，由老師確認時段與付款。'
    },

    'vi': {
      'nav.home': 'Trang chủ', 'nav.write': 'Viết', 'nav.phrases': 'Mẫu câu', 'nav.report': 'Báo cáo',
      'home.kicker': 'TOPIK II Viết 51–54',
      'home.title': 'Viết một bài, xem <em>trình độ dự đoán</em> trong 1 phút',
      'home.sub': 'Không cần đăng ký, không mất phí. Nhập hoặc tải ảnh bài làm tiếng Hàn để thấy ngay trình độ dự đoán, các câu cần sửa và từ vựng ăn điểm.',
      'home.start': 'Bắt đầu chẩn đoán miễn phí',
      'home.streakLabel': 'Chuỗi ngày', 'home.streakUnit': 'ngày',
      'home.countLabel': 'Lượt chẩn đoán', 'home.countUnit': 'lần',
      'home.localNote': 'Lịch sử luyện tập chỉ lưu trên thiết bị này.',
      'home.missionKicker': 'Đề viết gợi ý hôm nay', 'home.missionCta': 'Bắt đầu viết',
      'home.quickTitle': 'Chọn đề luyện ngay', 'home.quickSub': 'Cả bốn đề đều là đề mẫu tự biên soạn (không phải đề thi thật)',
      'home.f1': 'Giao diện 5 ngôn ngữ', 'home.f2': 'Xem trước giấy ô vuông 20 ô', 'home.f3': 'Xem trình độ dự đoán miễn phí',
      'home.mDesc51': 'Điền hai chỗ trống trong tin nhắn, mỗi chỗ một câu — luyện cách nhờ vả lịch sự.',
      'home.mDesc52': 'Đọc đoạn thuyết minh và điền hai chỗ trống dựa vào gợi ý trong bài.',
      'home.mDesc53': 'Mô tả bảng số liệu trong 200–300 chữ, kèm mẫu câu chủ lực.',
      'home.mDesc54': 'Bài nghị luận 600–700 chữ: nguyên nhân, tác động tích cực/tiêu cực, giải pháp và quan điểm.',
      'qshort.51': 'Thực dụng', 'qshort.52': 'Thuyết minh', 'qshort.53': 'Biểu đồ', 'qshort.54': 'Nghị luận',
      'qpts.51': '10 điểm', 'qpts.52': '10 điểm', 'qpts.53': '30 điểm', 'qpts.54': '50 điểm',
      'write.step1': 'Chọn đề', 'write.step2': 'Viết bài', 'write.step3': 'Xem báo cáo',
      'write.photo': 'Ảnh', 'write.gridBtn': 'Giấy ô',
      'write.goPhrases': 'Xem mẫu câu câu 53', 'write.goGuide': 'Xem khung 4 ô câu 54',
      'write.submit': 'Xem báo cáo chẩn đoán miễn phí', 'write.empty': 'Hãy nhập bài làm trước, hoặc bấm «Điền bài mẫu».', 'write.live': 'Trực tiếp',
      'an.title': 'Đang phân tích bài làm',
      'an.1': 'Nhận dạng giấy thi', 'an.2': 'Kiểm tra ngữ pháp', 'an.3': 'Phân tích từ vựng', 'an.4': 'Tính trình độ dự đoán',
      'an.note': 'Bản Beta: điểm và nhận xét là dữ liệu minh họa.',
      'report.emptyTitle': 'Chưa có báo cáo chẩn đoán',
      'report.emptyDesc': 'Vào mục Viết, nhập bài làm (hoặc bấm «Điền bài mẫu») rồi gửi để xem phần tóm tắt miễn phí.',
      'report.emptyCta': 'Bắt đầu viết',
      'report.barsTitle': 'Điểm từng tiêu chí', 'report.scoreLabel': 'Tổng điểm',
      'report.unlockCta': 'Mở khóa báo cáo chấm đầy đủ',
      'report.demoOn': 'Demo: đã mở khóa xem trước', 'report.demoOff': 'Demo: xem trước sau khi mở khóa',
      'sheet.pill': 'Báo cáo chấm đầy đủ', 'sheet.title': 'Mở khóa báo cáo chấm đầy đủ',
      'sheet.sub': 'Xem điểm chính xác, từng chỗ mất điểm, giải thích tiếng mẹ đẻ và bài văn mẫu.',
      'sheet.plan1Name': 'Mở khóa 1 bài', 'sheet.plan1Desc': 'Chấm đầy đủ 1 bài: điểm, sửa từng câu, giải thích tiếng mẹ đẻ và bài mẫu.', 'sheet.plan1Meta': 'Dùng một lần · không đăng ký gói',
      'sheet.plan2Name': 'Thẻ 30 ngày tăng tốc', 'sheet.plan2Desc': 'Tối đa 30 lần chấm đầy đủ trong 30 ngày — tiết kiệm nhất trước kỳ thi.', 'sheet.plan2Meta': 'Khoảng $0.33/lần · không tự động gia hạn',
      'sheet.best': 'ĐÁNG NHẤT BEST',
      'sheet.noAuto': 'Không tự trừ tiền · không tự gia hạn · không phí ẩn',
      'sheet.freeCta': 'Trong Beta · nhập Email để được mở khóa miễn phí 1 lần',
      'sheet.demoCta': 'Demo: xem trước sau khi mở khóa',
      'sheet.fine': 'Giai đoạn Beta chưa mở thanh toán. Điểm và nhận xét trên trang này là dữ liệu minh họa, không phải AI chấm trực tiếp.',
      'sheet.close': 'Đóng',
      'phrases.kicker': 'Kho mẫu câu miễn phí', 'phrases.title': 'Mẫu câu & cấu trúc chủ lực',
      'phrases.sub': 'Tài liệu tham khảo miễn phí, không liên quan đến điểm. Bấm để sao chép hoặc đưa thẳng vào bài làm.',
      'phrases.tapLead': 'Bấm «Sao chép» để dán, hoặc «Đưa vào bài» để thêm ngay vào bài làm.',
      'phrases.all': 'Tất cả', 'phrases.insert': 'Đưa vào bài', 'phrases.inserted': 'Đã thêm vào bài câu {q}',
      'phrases.copiedToast': 'Đã sao chép',
      'g54.kicker': 'Cấu trúc ăn điểm câu 54', 'g54.title': 'Khung viết 4 ô',
      'g54.lead': 'Bài nghị luận 600–700 chữ: điền đủ 4 ô này là không bỏ sót tiêu chí nào.',
      'g54.s1': 'Mở bài', 'g54.s1d': 'Nêu chủ đề và thực trạng, nói vì sao bây giờ phải bàn đến vấn đề này.', 'g54.s1c': 'Chủ đề + thực trạng + vì sao',
      'g54.s2': 'Nguyên nhân', 'g54.s2d': 'Nêu 1–2 nguyên nhân rồi chống đỡ bằng ví dụ cụ thể.', 'g54.s2c': 'Nguyên nhân + 예를 들면 (ví dụ)',
      'g54.s3': 'Ảnh hưởng', 'g54.s3d': 'Nêu cả ảnh hưởng tích cực và tiêu cực, dùng câu đối lập để làm rõ lập trường.', 'g54.s3c': 'Tích cực + 반면에 tiêu cực',
      'g54.s4': 'Quan điểm', 'g54.s4d': 'Đề xuất giải pháp cụ thể và nêu rõ lập trường bằng «나는 ~ 생각한다».', 'g54.s4c': 'Giải pháp + 그래서/따라서 + quan điểm',
      'g54.askLabel': 'Tự hỏi khi viết', 'g54.ask1': 'Vì sao?', 'g54.ask2': 'Ví dụ?', 'g54.ask3': 'Rồi sao?',
      'g54.connLabel': 'Thay từ nối', 'g54.foot': 'Khung này miễn phí, không liên quan đến điểm hay kết quả chấm.',
      'rail.title': 'Giáo viên chấm bài 1:1', 'rail.desc': 'Sửa từng câu câu 53, 54 — học bằng tiếng Trung được.',
      'up2.cta': 'Đặt lớp 1:1 →',
      'sheet.plan3Badge': 'PRO · GIÁO VIÊN 1:1',
      'sheet.plan3Name': 'Giáo viên chấm kỹ trực tiếp',
      'sheet.plan3Desc': 'Giáo viên tiếng Hàn hiện tại trực tiếp xem logic, cách diễn đạt thiếu tự nhiên và gửi bài mẫu (+ chọn nhận xét qua Zoom 1:1).',
      'sheet.plan3Meta': '1 bài · phản hồi trong 24 giờ · Beta: chưa mở thanh toán',
      'sheet.teacherCta': 'Đặt giáo viên chấm bài →',
      'teacher.title': 'Giáo viên chấm kỹ trực tiếp',
      'teacher.b1': 'Kiểm tra logic & bố cục',
      'teacher.b2': 'Cách diễn đạt tự nhiên như người bản xứ',
      'teacher.b3': 'Phản hồi trong 24 giờ · kết nối lớp 1:1',
      'teacher.cta': 'Đặt giáo viên chấm $12.99 →',
      'teacher.note': 'Beta: chưa mở thanh toán. Nút này đưa bạn đến trang đặt lịch để giáo viên xác nhận trực tiếp.',
      'home.step1': 'Viết hoặc dán bài làm',
      'home.step2': 'Xem trình độ dự đoán trong 1 phút',
      'home.step3': 'Mở khóa nhận xét đầy đủ',
      'home.micro': '5 ngôn ngữ · Không cần đăng ký · Miễn phí giai đoạn Beta',
      'editor.gridFoot': '20 ô mỗi dòng · {r} dòng · {n} ô',
      'footer.privacy': 'Chính sách riêng tư',
      'footer.terms': 'Điều khoản dịch vụ',
      'footer.deletion': 'Xóa dữ liệu',
      'sheet.selNote': 'Đã chọn: {plan}. Giai đoạn Beta chưa mở thanh toán — hãy để lại email để được mở khóa miễn phí 1 lần.',
      'sheet.selTeacher': 'Đã chọn: Giáo viên chấm kỹ $12.99 — trang đặt lịch để giáo viên xác nhận thời gian và thanh toán.'
    },

    'en': {
      'nav.home': 'Home', 'nav.write': 'Write', 'nav.phrases': 'Phrases', 'nav.report': 'Report',
      'home.kicker': 'TOPIK II Writing 51–54',
      'home.title': 'Write one answer — see your <em>estimated level</em> in 1 minute',
      'home.sub': 'No sign-up, no payment. Type or upload your Korean answer and instantly see your estimated level, fixable sentences and high-score vocabulary.',
      'home.start': 'Start free diagnosis',
      'home.streakLabel': 'Streak', 'home.streakUnit': 'days',
      'home.countLabel': 'Diagnoses', 'home.countUnit': 'total',
      'home.localNote': 'Practice history is saved only on this device.',
      'home.missionKicker': 'Today’s writing prompt', 'home.missionCta': 'Start writing',
      'home.quickTitle': 'Pick a question', 'home.quickSub': 'All four prompts are original samples (not past exams)',
      'home.f1': 'Interface in 5 languages', 'home.f2': 'Live 20-cell manuscript grid', 'home.f3': 'Free level estimate',
      'home.mDesc51': 'Fill two blanks in a short message with one sentence each — polite requests in action.',
      'home.mDesc52': 'Read the passage and complete both blanks using the clues it gives.',
      'home.mDesc53': 'Describe a data table in 200–300 characters, with key sentence patterns.',
      'home.mDesc54': '600–700 character essay: causes, positive/negative effects, solutions and your view.',
      'qshort.51': 'Practical', 'qshort.52': 'Expository', 'qshort.53': 'Chart', 'qshort.54': 'Essay',
      'qpts.51': '10 pts', 'qpts.52': '10 pts', 'qpts.53': '30 pts', 'qpts.54': '50 pts',
      'write.step1': 'Pick prompt', 'write.step2': 'Write answer', 'write.step3': 'See report',
      'write.photo': 'Photo', 'write.gridBtn': 'Wongoji',
      'write.goPhrases': 'See Q53 key patterns', 'write.goGuide': 'See Q54 4-block outline',
      'write.submit': 'See my free diagnosis report', 'write.empty': 'Type an answer first, or tap “Fill sample answer”.', 'write.live': 'Live',
      'an.title': 'Analyzing your answer',
      'an.1': 'Reading your manuscript', 'an.2': 'Checking grammar', 'an.3': 'Analyzing vocabulary', 'an.4': 'Calculating estimated level',
      'an.note': 'Beta demo: scores and feedback are sample data.',
      'report.emptyTitle': 'No diagnosis report yet',
      'report.emptyDesc': 'Go to Write, enter your answer (or tap “Fill sample answer”), and submit to see the free summary.',
      'report.emptyCta': 'Start writing',
      'report.barsTitle': 'Score breakdown', 'report.scoreLabel': 'Total',
      'report.unlockCta': 'Unlock the full feedback report',
      'report.demoOn': 'Demo: preview unlocked', 'report.demoOff': 'Demo: preview after unlock',
      'sheet.pill': 'Full feedback report', 'sheet.title': 'Unlock your full feedback report',
      'sheet.sub': 'See your exact score, every point lost, native-language explanations and a model answer.',
      'sheet.plan1Name': 'Single full unlock', 'sheet.plan1Desc': 'Full feedback for 1 answer: score, sentence-by-sentence fixes, explanations and a model answer.', 'sheet.plan1Meta': 'One-time use · no subscription',
      'sheet.plan2Name': '30-day sprint pass', 'sheet.plan2Desc': 'Up to 30 full feedbacks within 30 days — best value before the exam.', 'sheet.plan2Meta': 'About $0.33 each · never auto-renews',
      'sheet.best': 'BEST VALUE',
      'sheet.noAuto': 'No auto-charge · no auto-renewal · no hidden fees',
      'sheet.freeCta': 'During Beta · enter your email for 1 free unlock',
      'sheet.demoCta': 'Demo: preview the unlocked report',
      'sheet.fine': 'Payments are not open during Beta. Scores and feedback on this page are sample data, not live AI grading.',
      'sheet.close': 'Close',
      'phrases.kicker': 'Free phrase bank', 'phrases.title': 'Key expressions & patterns',
      'phrases.sub': 'Free reference, not linked to your score. Tap to copy, or drop it straight into your answer.',
      'phrases.tapLead': 'Tap “Copy” to paste it, or “Add” to drop it into your answer.',
      'phrases.all': 'All', 'phrases.insert': 'Add to answer', 'phrases.inserted': 'Added to your Q{q} answer',
      'phrases.copiedToast': 'Copied to clipboard',
      'g54.kicker': 'Q54 scoring structure', 'g54.title': 'The 4-block essay outline',
      'g54.lead': 'For a 600–700 character essay, fill these four blocks and you will not miss a scoring point.',
      'g54.s1': 'Introduction', 'g54.s1d': 'State the topic and the current situation, and why it matters now.', 'g54.s1c': 'Topic + situation + why',
      'g54.s2': 'Causes', 'g54.s2d': 'Give 1–2 causes, then back them up with a concrete example.', 'g54.s2c': 'Cause + 예를 들면 (for example)',
      'g54.s3': 'Effects', 'g54.s3d': 'Cover both positive and negative effects; contrast them to sharpen your stance.', 'g54.s3c': 'Positive effect + 반면에 negative effect',
      'g54.s4': 'Your view', 'g54.s4d': 'Offer a concrete plan of use and state your position with “나는 ~ 생각한다”.', 'g54.s4c': 'Solution + 그래서/따라서 + your view',
      'g54.askLabel': 'Ask yourself as you write', 'g54.ask1': 'Why?', 'g54.ask2': 'For example?', 'g54.ask3': 'So what?',
      'g54.connLabel': 'Swap your connectors', 'g54.foot': 'This outline is free and not linked to your score or feedback.',
      'rail.title': '1:1 writing feedback', 'rail.desc': 'Q53 and Q54 fixed sentence by sentence. Classes in Chinese available.',
      'up2.cta': 'Book a 1:1 lesson →',
      'sheet.plan3Badge': 'PRO · TEACHER REVIEW',
      'sheet.plan3Name': 'Teacher precision review',
      'sheet.plan3Desc': 'A Korean teacher checks your logic and awkward phrasing and gives a model answer (+ optional 1:1 Zoom feedback).',
      'sheet.plan3Meta': '1 essay · reply within 24h · Beta: payments not open yet',
      'sheet.teacherCta': 'Book a teacher review →',
      'teacher.title': 'Teacher precision review',
      'teacher.b1': 'Logic & structure check',
      'teacher.b2': 'Natural native phrasing',
      'teacher.b3': 'Reply within 24h · 1:1 lesson available',
      'teacher.cta': 'Book teacher review $12.99 →',
      'teacher.note': 'Beta: payments are not open yet. The button takes you to the booking page so the teacher can confirm directly.',
      'home.step1': 'Write or paste your answer',
      'home.step2': 'See your estimated level in 1 min',
      'home.step3': 'Unlock the full review',
      'home.micro': '5 languages · No sign-up · Free in Beta',
      'editor.gridFoot': '20 cells per line · {r} lines · {n} cells',
      'footer.privacy': 'Privacy Policy',
      'footer.terms': 'Terms of Service',
      'footer.deletion': 'Data Deletion',
      'sheet.selNote': 'Selected: {plan}. Payments aren\'t open during Beta — leave your email for one free unlock.',
      'sheet.selTeacher': 'Selected: Teacher review $12.99 — the booking page lets the teacher confirm the time and payment.'
    },

    'ja': {
      'nav.home': 'ホーム', 'nav.write': '書く', 'nav.phrases': '表現', 'nav.report': 'レポート',
      'home.kicker': 'TOPIK II 作文 51–54',
      'home.title': '1 本書いたら、<em>1 分</em>で予想級数がわかる',
      'home.sub': '登録も支払いも不要。韓国語の解答を入力または写真でアップロードすると、予想級数・直せる文・高得点の語彙がすぐ見られます。',
      'home.start': '無料で診断スタート',
      'home.streakLabel': '連続練習', 'home.streakUnit': '日',
      'home.countLabel': '累計診断', 'home.countUnit': '回',
      'home.localNote': '練習記録はこの端末にだけ保存されます。',
      'home.missionKicker': '今日のおすすめ作文', 'home.missionCta': '書きはじめる',
      'home.quickTitle': '問題を選んで練習', 'home.quickSub': '4 問とも自作の例題です（過去問ではありません）',
      'home.f1': '5 言語インターフェース', 'home.f2': '20 マス原稿用紙プレビュー', 'home.f3': '予想級数を無料で',
      'home.mDesc51': 'メッセージの空欄 2 つを一文ずつで埋める。敬語と依頼の言い方を練習。',
      'home.mDesc52': '説明文を読み、書かれている手がかりから空欄 2 つを埋める。',
      'home.mDesc53': '200〜300 字で表の変化を説明。核心表現つき。',
      'home.mDesc54': '600〜700 字の論述：原因、肯定・否定の影響、活用案、自分の見解。',
      'qshort.51': '実用文', 'qshort.52': '説明文', 'qshort.53': 'グラフ', 'qshort.54': '論述文',
      'qpts.51': '10 点', 'qpts.52': '10 点', 'qpts.53': '30 点', 'qpts.54': '50 点',
      'write.step1': '問題を選ぶ', 'write.step2': '解答を書く', 'write.step3': '結果を見る',
      'write.photo': '写真', 'write.gridBtn': '原稿用紙',
      'write.goPhrases': '53 問の核心表現へ', 'write.goGuide': '54 問の 4 ブロック骨組みへ',
      'write.submit': '無料で診断レポートを見る', 'write.empty': '先に解答を入力するか、「例文を入れる」を押してください。', 'write.live': 'リアルタイム',
      'an.title': '解答を分析中',
      'an.1': '原稿用紙を認識', 'an.2': '文法をチェック', 'an.3': '語彙を分析', 'an.4': '予想級数を計算',
      'an.note': 'Beta デモ：点数と添削はサンプルデータです。',
      'report.emptyTitle': 'まだ診断レポートがありません',
      'report.emptyDesc': '「書く」で解答を入力（または「例文を入れる」）して送信すると、無料の要約が見られます。',
      'report.emptyCta': '書きはじめる',
      'report.barsTitle': '項目別スコア', 'report.scoreLabel': '合計',
      'report.unlockCta': '添削レポートをすべて見る',
      'report.demoOn': 'デモ：プレビュー解除中', 'report.demoOff': 'デモ：解除後をプレビュー',
      'sheet.pill': '添削レポート', 'sheet.title': '添削レポートをすべて見る',
      'sheet.sub': '正確な点数、失点ポイント、母語での解説、模範解答まで。',
      'sheet.plan1Name': '1 回だけ完全添削', 'sheet.plan1Desc': '1 本の完全添削：点数、一文ずつの修正、母語解説、模範解答。', 'sheet.plan1Meta': '1 回限り・サブスクなし',
      'sheet.plan2Name': '30 日間スプリントパス', 'sheet.plan2Desc': '30 日間で最大 30 回の完全添削。試験前の追い込みに最適。', 'sheet.plan2Meta': '1 回あたり約 $0.33・自動更新なし',
      'sheet.best': '一番お得 BEST',
      'sheet.noAuto': '自動課金なし・自動更新なし・隠れた料金なし',
      'sheet.freeCta': 'Beta 期間・メール登録で 1 回無料解除',
      'sheet.demoCta': 'デモ用：解除後をプレビュー',
      'sheet.fine': 'Beta 期間は支払い未対応です。このページの点数と添削はサンプルデータで、リアルタイム AI 採点ではありません。',
      'sheet.close': '閉じる',
      'phrases.kicker': '無料表現バンク', 'phrases.title': '核心表現・文型',
      'phrases.sub': '無料の参考資料で、点数とは関係ありません。タップでコピー、そのまま解答に入れることもできます。',
      'phrases.tapLead': '「コピー」で貼り付け、「入れる」で解答に直接追加。',
      'phrases.all': 'すべて', 'phrases.insert': '解答に入れる', 'phrases.inserted': '第 {q} 問の解答に入れました',
      'phrases.copiedToast': 'コピーしました',
      'g54.kicker': '54 問 高得点の構成', 'g54.title': '4 ブロック作文の骨組み',
      'g54.lead': '600〜700 字の論述文は、この 4 ブロックを埋めれば評価点を落としません。',
      'g54.s1': '導入', 'g54.s1d': 'テーマと現状を述べ、なぜ今この問題を論じるのかを示す。', 'g54.s1c': 'テーマ＋現状＋なぜ',
      'g54.s2': '原因', 'g54.s2d': '原因を 1〜2 個挙げ、具体例で裏づける。', 'g54.s2c': '原因＋예를 들면（例えば）',
      'g54.s3': '影響', 'g54.s3d': '肯定・否定の影響を両方書き、対比の文型で立場をはっきりさせる。', 'g54.s3c': '肯定＋반면에 否定',
      'g54.s4': '見解', 'g54.s4d': '具体的な活用案を示し、「나는 ~ 생각한다」ではっきり立場を述べる。', 'g54.s4c': '案＋그래서/따라서＋自分の見解',
      'g54.askLabel': '書くときに自問する', 'g54.ask1': 'なぜ？', 'g54.ask2': '例えば？', 'g54.ask3': 'だから？',
      'g54.connLabel': '接続詞の言い換え', 'g54.foot': 'この骨組みカードは無料で、点数や添削結果とは関係ありません。',
      'rail.title': '1:1 で作文を添削', 'rail.desc': '53・54 問を一文ずつ添削。中国語での受講も可能。',
      'up2.cta': '1:1 レッスンを予約 →',
      'sheet.plan3Badge': 'PRO · 先生が直接添削',
      'sheet.plan3Name': '先生による直接添削',
      'sheet.plan3Desc': '現役の韓国語講師が論理・不自然な表現・模範解答まで直接添削します（1:1 Zoom フィードバック選択可）。',
      'sheet.plan3Meta': '1 本・24 時間以内に返信・Beta：支払い未開放',
      'sheet.teacherCta': '先生の添削を予約する →',
      'teacher.title': '先生による直接添削',
      'teacher.b1': '論理・構成をチェック',
      'teacher.b2': 'ネイティブらしい自然な表現',
      'teacher.b3': '24 時間以内に返信・1:1 レッスン相談可',
      'teacher.cta': '先生の添削を予約 $12.99 →',
      'teacher.note': 'Beta：支払いはまだ未開放です。ボタンを押すと予約ページに移動し、先生が直接確認します。',
      'home.step1': '解答を入力・貼り付け',
      'home.step2': '1 分で予想級数をチェック',
      'home.step3': '添削全文を解放',
      'home.micro': '5 言語対応・登録不要・Beta 無料',
      'editor.gridFoot': '1 行 20 マス・全 {r} 行・{n} マス',
      'footer.privacy': 'プライバシーポリシー',
      'footer.terms': '利用規約',
      'footer.deletion': 'データ削除',
      'sheet.selNote': '選択中：{plan}。Beta 期間は支払い未開放です。メールを残すと無料で 1 回解放できます。',
      'sheet.selTeacher': '選択中：先生の添削 $12.99 — 予約ページで先生が日時と支払いを確認します。'
    },

    'ko': {
      'nav.home': '홈', 'nav.write': '쓰기', 'nav.phrases': '표현', 'nav.report': '리포트',
      'home.kicker': 'TOPIK II 쓰기 51–54',
      'home.title': '한 편 쓰면, <em>1분</em> 만에 예상 등급이 보여요',
      'home.sub': '가입도 결제도 필요 없어요. 한국어 답안을 입력하거나 사진을 올리면 예상 등급, 고칠 수 있는 문장, 고득점 어휘가 바로 나옵니다.',
      'home.start': '무료 진단 시작하기',
      'home.streakLabel': '연속 연습', 'home.streakUnit': '일',
      'home.countLabel': '누적 진단', 'home.countUnit': '회',
      'home.localNote': '연습 기록은 이 기기에만 저장돼요.',
      'home.missionKicker': '오늘의 추천 쓰기', 'home.missionCta': '쓰기 시작',
      'home.quickTitle': '문제 골라 바로 연습', 'home.quickSub': '네 문제 모두 자체 제작 예시 (기출 아님)',
      'home.f1': '5개 언어 인터페이스', 'home.f2': '20칸 원고지 실시간 미리보기', 'home.f3': '예상 등급 무료 확인',
      'home.mDesc51': '메시지의 빈칸 두 곳을 한 문장씩 채우며 높임말과 부탁 표현을 연습해요.',
      'home.mDesc52': '설명문을 읽고 글에 나온 단서로 빈칸 두 곳을 채워요.',
      'home.mDesc53': '200~300자로 표의 변화를 설명해요. 핵심 표현 포함.',
      'home.mDesc54': '600~700자 논술: 원인, 긍정·부정 영향, 활용 방안, 자신의 견해.',
      'qshort.51': '실용문', 'qshort.52': '설명문', 'qshort.53': '표 설명', 'qshort.54': '논술',
      'qpts.51': '10점', 'qpts.52': '10점', 'qpts.53': '30점', 'qpts.54': '50점',
      'write.step1': '문제 선택', 'write.step2': '답안 작성', 'write.step3': '리포트 보기',
      'write.photo': '사진', 'write.gridBtn': '원고지',
      'write.goPhrases': '53번 핵심 표현 보기', 'write.goGuide': '54번 4칸 뼈대 보기',
      'write.submit': '무료 진단 리포트 보기', 'write.empty': '먼저 답안을 입력하거나 「예시 답안 채우기」를 눌러 주세요.', 'write.live': '실시간',
      'an.title': '답안을 분석하고 있어요',
      'an.1': '원고지 인식', 'an.2': '문법 점검', 'an.3': '어휘 분석', 'an.4': '예상 등급 산출',
      'an.note': 'Beta 데모: 점수와 첨삭은 예시 데이터예요.',
      'report.emptyTitle': '아직 진단 리포트가 없어요',
      'report.emptyDesc': '「쓰기」에서 답안을 입력하거나 「예시 답안 채우기」를 누른 뒤 제출하면 무료 요약을 볼 수 있어요.',
      'report.emptyCta': '쓰기 시작',
      'report.barsTitle': '항목별 점수', 'report.scoreLabel': '총점',
      'report.unlockCta': '전체 첨삭 리포트 잠금 해제',
      'report.demoOn': '데모: 해제 미리보기 중', 'report.demoOff': '데모: 해제 후 미리보기',
      'sheet.pill': '전체 첨삭 리포트', 'sheet.title': '전체 첨삭 리포트 잠금 해제',
      'sheet.sub': '정확한 점수, 감점 포인트마다의 설명, 모국어 해설, 모범 답안을 한 번에.',
      'sheet.plan1Name': '1회 전체 첨삭', 'sheet.plan1Desc': '답안 1개 전체 첨삭: 점수, 문장별 수정, 모국어 해설, 모범 답안.', 'sheet.plan1Meta': '1회 사용 · 구독 없음',
      'sheet.plan2Name': '30일 집중 패스', 'sheet.plan2Desc': '30일 내 최대 30회 전체 첨삭, 시험 전 벼락치기에 가장 이득.', 'sheet.plan2Meta': '회당 약 $0.33 · 자동 갱신 없음',
      'sheet.best': '가장 이득 BEST',
      'sheet.noAuto': '자동 결제 없음 · 자동 갱신 없음 · 숨은 비용 없음',
      'sheet.freeCta': 'Beta 기간 · Email 쓰면 무료 1회 잠금 해제',
      'sheet.demoCta': '데모용: 해제 후 미리보기',
      'sheet.fine': 'Beta 기간에는 결제가 열리지 않았어요. 이 페이지의 점수와 첨삭은 예시 데이터이며 실시간 AI 채점이 아니에요.',
      'sheet.close': '닫기',
      'phrases.kicker': '무료 표현 모음', 'phrases.title': '핵심 표현·문형',
      'phrases.sub': '점수와 무관한 무료 참고 자료예요. 눌러서 복사하거나 답안에 바로 넣어 보세요.',
      'phrases.tapLead': '「복사」로 붙여넣고, 「넣기」로 답안에 바로 추가하세요.',
      'phrases.all': '전체', 'phrases.insert': '답안에 넣기', 'phrases.inserted': '{q}번 답안에 넣었어요',
      'phrases.copiedToast': '복사했어요',
      'g54.kicker': '54번 고득점 구조', 'g54.title': '4칸 글쓰기 뼈대',
      'g54.lead': '600~700자 논술문, 이 4칸을 채우면 채점 포인트를 놓치지 않아요.',
      'g54.s1': '서론', 'g54.s1d': '주제와 현황을 짚고, 왜 지금 이 문제를 다루는지 밝혀요.', 'g54.s1c': '주제＋현황＋왜',
      'g54.s2': '원인', 'g54.s2d': '원인 1~2가지를 쓰고 구체적인 예로 뒷받침해요.', 'g54.s2c': '원인＋예를 들면',
      'g54.s3': '영향', 'g54.s3d': '긍정·부정 영향을 모두 쓰고 대조 문형으로 입장을 분명히 해요.', 'g54.s3c': '긍정＋반면에 부정',
      'g54.s4': '견해', 'g54.s4d': '구체적인 활용 방안을 제시하고 「나는 ~ 생각한다」로 입장을 밝혀요.', 'g54.s4c': '방안＋그래서/따라서＋자신의 견해',
      'g54.askLabel': '쓰면서 스스로 묻기', 'g54.ask1': '왜?', 'g54.ask2': '예를 들면?', 'g54.ask3': '그래서?',
      'g54.connLabel': '접속어 바꿔 쓰기', 'g54.foot': '뼈대 카드는 무료이며 점수·첨삭 결과와 무관해요.',
      'rail.title': '1:1 선생님 쓰기 첨삭', 'rail.desc': '53·54번을 한 문장씩 고쳐 드려요. 중국어 수업 가능.',
      'up2.cta': '1:1 수업 예약 →',
      'sheet.plan3Badge': 'PRO · 1:1 선생님',
      'sheet.plan3Name': '선생님 직접 정밀 첨삭',
      'sheet.plan3Desc': '현직 한국어 강사가 논리·어색한 표현·모범 답안까지 직접 첨삭합니다 (+ 선택 시 1:1 Zoom 피드백).',
      'sheet.plan3Meta': '1회 · 24시간 내 회신 · Beta 결제 미오픈',
      'sheet.teacherCta': '선생님 첨삭 예약하기 →',
      'teacher.title': '선생님 직접 정밀 첨삭',
      'teacher.b1': '논리·구조 점검',
      'teacher.b2': '원어민 자연스러운 표현',
      'teacher.b3': '24시간 내 회신 · 1:1 수업 연결',
      'teacher.cta': '선생님 첨삭 예약 $12.99 →',
      'teacher.note': 'Beta: 아직 결제 전이에요. 버튼을 누르면 예약 페이지로 이동해 선생님이 직접 확인합니다.',
      'home.step1': '답안 쓰기·붙여넣기',
      'home.step2': '1분 만에 예상 등급 보기',
      'home.step3': '전체 첨삭 잠금 해제',
      'home.micro': '5개 언어 · 가입 없음 · Beta 무료',
      'editor.gridFoot': '한 줄 20칸 · 총 {r}행 · {n}칸',
      'footer.privacy': '개인정보처리방침',
      'footer.terms': '이용약관',
      'footer.deletion': '데이터 삭제',
      'sheet.selNote': '선택: {plan}. Beta 기간에는 결제가 열려 있지 않아요. 이메일을 남기면 무료로 1회 잠금 해제됩니다.',
      'sheet.selTeacher': '선택: 선생님 직접 첨삭 $12.99 — 예약 페이지에서 선생님이 일정과 결제를 확인합니다.'
    }
  };

  /* =========================================================
     State (v2 app shell)
     ========================================================= */
  var lang = 'zh-TW';
  var currentQ = '51';
  var answers = { '51': '', '52': '', '53': '', '54': '' };
  var reportQ = null;                 // question whose demo report is shown
  var previewUnlocked = { '51': false, '52': false, '53': false, '54': false };
  var currentView = 'home';
  var activeFilter = 'all';
  var missionQ = '53';

  var $ = function (id) { return document.getElementById(id); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }

  function t(key) {
    var p2 = I18N2[lang] || I18N2['zh-TW'];
    if (has(p2, key)) return p2[key];
    var pack = I18N[lang] || I18N['zh-TW'];
    if (has(pack, key)) return pack[key];
    var p0 = I18N['zh-TW'];
    if (has(p0, key)) return p0[key];
    return key;
  }
  function fmt(str, vars) {
    return str.replace(/\{(\w+)\}/g, function (m, k) { return vars && k in vars ? vars[k] : m; });
  }
  function countChars(s) {
    var clean = s.replace(/\r/g, '');
    var all = 0, noSpace = 0;
    for (var i = 0; i < clean.length; i++) {
      var ch = clean[i];
      if (ch === '\n') continue;
      all++;
      if (!/\s/.test(ch)) noSpace++;
    }
    return { all: all, noSpace: noSpace };
  }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  /* =========================================================
     Toast
     ========================================================= */
  var toastTimer = null;
  function showToast(msg) {
    var el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2600);
  }

  /* =========================================================
     Local practice stats (honest: device-only)
     ========================================================= */
  var STATS_KEY = 'topiklight.stats.v2';
  function dateKey(d) {
    var y = d.getFullYear(), m = ('0' + (d.getMonth() + 1)).slice(-2), dd = ('0' + d.getDate()).slice(-2);
    return y + '-' + m + '-' + dd;
  }
  function loadStats() {
    try {
      var raw = localStorage.getItem(STATS_KEY);
      if (raw) {
        var s = JSON.parse(raw);
        if (s && Object.prototype.toString.call(s.log) === '[object Array]') return s;
      }
    } catch (e) {}
    return { log: [] };
  }
  function saveStats(s) {
    try { localStorage.setItem(STATS_KEY, JSON.stringify(s)); } catch (e) {}
  }
  function computeStreak(log) {
    var set = {};
    log.forEach(function (item) { set[String(item).split(':')[0]] = 1; });
    var d = new Date();
    if (!set[dateKey(d)]) {
      d.setDate(d.getDate() - 1);
      if (!set[dateKey(d)]) return 0;
    }
    var n = 0;
    while (set[dateKey(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function recordPractice(q) {
    var s = loadStats();
    var key = dateKey(new Date()) + ':' + q;
    if (s.log.indexOf(key) === -1) { s.log.push(key); saveStats(s); }
    renderStats();
  }
  function renderStats() {
    var s = loadStats();
    $('statStreak').textContent = computeStreak(s.log);
    $('statCount').textContent = s.log.length;
  }

  /* =========================================================
     Today's mission (rotates daily, skips what you already did today)
     ========================================================= */
  function pickMission() {
    var now = new Date();
    var today = dateKey(now);
    var s = loadStats();
    if (!s.log.length) { missionQ = '53'; return; }   // first visit: start with the Q53 chart prompt
    var order = ['53', '54', '52', '51'];
    var days = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
    var start = ((days % order.length) + order.length) % order.length;
    var pick = null;
    for (var i = 0; i < order.length; i++) {
      var q = order[(start + i) % order.length];
      if (s.log.indexOf(today + ':' + q) === -1) { pick = q; break; }
    }
    missionQ = pick || order[start];
  }
  function renderMission() {
    if (!missionQ) pickMission();
    $('missionBadge').textContent = missionQ;
    $('missionTitle').textContent = missionQ + ' · ' + t('qshort.' + missionQ);
    $('missionDesc').textContent = t('home.mDesc' + missionQ);
    $('missionMeta').textContent = t('qmeta.' + missionQ);
  }

  /* =========================================================
     Views (bottom tab bar / desktop rail)
     ========================================================= */
  function setDot(on) { $('tabDot').hidden = !on; }

  function showView(name) {
    currentView = name;
    $$('.view').forEach(function (v) {
      var on = v.getAttribute('data-view') === name;
      if (on) v.removeAttribute('hidden'); else v.setAttribute('hidden', '');
      v.classList.toggle('is-active', on);
    });
    $$('.tab-btn').forEach(function (b) {
      var on = b.getAttribute('data-view') === name;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    if (name === 'home') { pickMission(); renderMission(); renderStats(); }
    if (name === 'write') { updateCounter(); }
    if (name === 'phrases') { renderExp53(); }
    if (name === 'report') { setDot(false); renderReport(); }
    window.scrollTo(0, 0);
  }

  /* =========================================================
     Language
     ========================================================= */
  var BOOK_LANG = { 'zh-TW': 'zh-Hant', 'vi': 'vi', 'en': 'en', 'ja': 'ja', 'ko': 'ko' };
  function bookUrl() {
    return 'https://withmatekorean.com/book/?lang=' + (BOOK_LANG[lang] || 'zh-Hant');
  }
  function syncBookLinks() {
    var u = bookUrl();
    $$('[data-book-link]').forEach(function (a) { a.setAttribute('href', u); });
  }
  function syncLegalLinks() {
    $$('.footer-legal a').forEach(function (a) {
      var base = a.getAttribute('data-href') || (a.getAttribute('href') || '').split('?')[0];
      if (!base) return;
      a.setAttribute('data-href', base);
      a.setAttribute('href', base + '?lang=' + encodeURIComponent(lang));
    });
  }

  function applyLang(next) {
    lang = next;
    document.documentElement.lang = HTML_LANG[lang] || 'zh-Hant';
    document.title = t('doc.title');
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-html]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n-html')); });
    $$('[data-i18n-placeholder]').forEach(function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder'))); });
    $('uploadImg').alt = t('editor.uploadTitle');
    $('langSelect').value = lang;
    $('sheetClose').setAttribute('aria-label', t('sheet.close'));
    syncBookLinks();
    syncLegalLinks();
    updateQMeta();
    updateHint();
    renderMission();
    renderStats();
    renderExp53();
    updateCounter();
    updateSteps();
    renderSheetSelection();
    if (reportQ) renderReport(); else renderEmpty();
  }

  /* =========================================================
     Question selection + problem panel
     ========================================================= */
  function updateQMeta() {
    $('qMeta').textContent = t('qmeta.' + currentQ);
  }
  function updateHint() {
    var hint = $('hintLink'), txt = $('hintLinkText');
    if (currentQ === '53') {
      txt.textContent = t('write.goPhrases');
      hint.setAttribute('data-target', '53');
      hint.hidden = false;
    } else if (currentQ === '54') {
      txt.textContent = t('write.goGuide');
      hint.setAttribute('data-target', '54');
      hint.hidden = false;
    } else {
      hint.hidden = true;
    }
  }
  function updateSteps() {
    $$('.step-pill').forEach(function (el) {
      var n = el.getAttribute('data-step-pill');
      var on = (n === '1' || n === '2') ? true : (n === '3' && !!reportQ);
      el.classList.toggle('is-on', on);
    });
  }
  function setQ(q) {
    if (!QDATA[q]) return;
    if (q !== currentQ) {
      answers[currentQ] = $('answer').value;
      currentQ = q;
      $('answer').value = answers[q];
    }
    $$('.tab').forEach(function (b) {
      var on = b.getAttribute('data-q') === q;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.tabIndex = on ? 0 : -1;
    });
    $$('.tabpanel').forEach(function (p) { p.hidden = p.id !== 'panel-' + q; });
    updateQMeta();
    updateHint();
    updateSteps();
    updateCounter();
  }

  /* =========================================================
     Counter + gauge + real-time 20-cell wongoji grid
     ========================================================= */
  function updateCounter() {
    var text = $('answer').value;
    var c = countChars(text);
    $('countAll').textContent = c.all;
    $('countNoSpace').textContent = c.noSpace;

    var qd = QDATA[currentQ];
    var wrap = $('gaugeWrap'), note = $('rangeNote'), fill = $('gaugeFill'), zone = $('gaugeZone');

    if (!qd.range) {
      wrap.hidden = true;
    } else {
      var min = qd.range[0], max = qd.range[1];
      var scale = max * 1.35;
      wrap.hidden = false;
      zone.style.left = (min / scale * 100) + '%';
      zone.style.width = ((max - min) / scale * 100) + '%';
      fill.style.width = Math.min(100, c.all / scale * 100) + '%';
      fill.className = 'gauge-fill' + (c.all > max ? ' over' : (c.all >= min ? ' ok' : ''));
      var state = 'low';
      var label;
      if (c.all > max) { state = 'over'; label = fmt(t('editor.rangeOver'), { n: c.all - max }); }
      else if (c.all >= min) { state = 'ok'; label = t('editor.rangeOk'); }
      else if (c.all === 0) { label = fmt(t('editor.range'), { a: min, b: max }); }
      else { label = fmt(t('editor.rangeLow'), { n: min - c.all }); }
      note.className = 'range-note ' + state;
      note.textContent = label + (c.all === 0 ? '' : ' · ' + fmt(t('editor.range'), { a: min, b: max }));
    }

    renderManuscript(text);
  }

  function renderManuscript(text) {
    var host = $('manuscript');
    var empty = $('msEmpty');
    var foot = $('msFoot');
    var clean = text.replace(/\r/g, '');
    if (!clean.trim()) {
      host.innerHTML = '';
      host.style.display = 'none';
      empty.style.display = '';
      if (foot) { foot.hidden = true; foot.textContent = ''; }
      return;
    }
    host.style.display = '';
    empty.style.display = 'none';

    var rows = [];
    var cur = [];
    var maxRows = 60;
    var curCol = 0;
    for (var i = 0; i < clean.length && rows.length < maxRows; i++) {
      var ch = clean[i];
      if (ch === '\n') { rows.push(cur); cur = []; curCol = 0; continue; }
      cur.push(ch);
      curCol++;
      if (cur.length === 20) { rows.push(cur); cur = []; curCol = 0; }
    }
    if (cur.length) rows.push(cur);

    // cursor = the next empty cell right after the last character
    var cursorRow, cursorCol;
    if (curCol === 0) { cursorRow = rows.length; cursorCol = 0; }
    else { cursorRow = rows.length - 1; cursorCol = curCol; }
    var totalRows = Math.min(maxRows, rows.length + (cursorRow >= rows.length ? 1 : 0));

    var html = '';
    for (var r = 0; r < totalRows; r++) {
      var row = rows[r] || [];
      html += '<div class="ms-row"><div class="ms-num">' + (r * 20 + 1) + '</div>';
      for (var c = 0; c < 20; c++) {
        var elem = row[c];
        var cls = 'ms-cell';
        var content = '';
        if (elem === undefined) cls += ' blank';
        else if (elem === ' ' || elem === '\u3000') { cls += ' blank'; content = ' '; }
        else content = escapeHtml(elem);
        if (r === cursorRow && c === cursorCol) cls += ' is-cursor';
        html += '<div class="' + cls + '">' + content + '</div>';
      }
      html += '</div>';
    }
    host.innerHTML = html;

    if (foot) {
      foot.textContent = fmt(t('editor.gridFoot'), { r: rows.length, n: countChars(clean).all });
      foot.hidden = false;
    }
  }

  /* =========================================================
     Word-level diff (LCS) for original vs corrected
     ========================================================= */
  function tokenize(s) {
    return s.match(/\s+|[^\s]+/g) || [];
  }
  function diffTokens(a, b) {
    var A = tokenize(a), B = tokenize(b);
    var n = A.length, m = B.length;
    var dp = [];
    for (var i = 0; i <= n; i++) dp.push(new Uint16Array(m + 1));
    for (var i2 = n - 1; i2 >= 0; i2--) {
      for (var j2 = m - 1; j2 >= 0; j2--) {
        dp[i2][j2] = A[i2] === B[j2] ? dp[i2 + 1][j2 + 1] + 1 : Math.max(dp[i2 + 1][j2], dp[i2][j2 + 1]);
      }
    }
    var ops = [];
    var x = 0, y = 0;
    while (x < n && y < m) {
      if (A[x] === B[y]) { ops.push({ t: 'same', s: A[x] }); x++; y++; }
      else if (dp[x + 1][y] >= dp[x][y + 1]) { ops.push({ t: 'del', s: A[x] }); x++; }
      else { ops.push({ t: 'ins', s: B[y] }); y++; }
    }
    while (x < n) ops.push({ t: 'del', s: A[x++] });
    while (y < m) ops.push({ t: 'ins', s: B[y++] });

    var blocks = [];
    var k = 0;
    while (k < ops.length) {
      if (ops[k].t === 'same') {
        var sameStr = '';
        while (k < ops.length && ops[k].t === 'same') { sameStr += ops[k].s; k++; }
        var prevB = blocks[blocks.length - 1];
        if (/^\s+$/.test(sameStr) && prevB && prevB.t === 'block' && k < ops.length) {
          prevB.pending = sameStr;
        } else {
          if (prevB && prevB.t === 'same') prevB.s += sameStr;
          else blocks.push({ t: 'same', s: sameStr });
        }
        continue;
      }
      var dels = '', inss = '';
      while (k < ops.length && ops[k].t !== 'same') {
        if (ops[k].t === 'del') dels += ops[k].s; else inss += ops[k].s;
        k++;
      }
      var prev = blocks[blocks.length - 1];
      if (prev && prev.t === 'block' && prev.pending !== undefined) {
        prev.del += prev.pending + dels;
        prev.ins += prev.pending + inss;
        delete prev.pending;
      } else {
        blocks.push({ t: 'block', del: dels, ins: inss });
      }
    }
    var merged = [];
    blocks.forEach(function (b) {
      if (b.t === 'same') { merged.push({ t: 'same', s: b.s }); return; }
      if (b.del) merged.push({ t: 'del', s: b.del });
      if (b.ins) merged.push({ t: 'ins', s: b.ins });
    });
    return merged;
  }

  function fillDiff(box, segs) {
    box.innerHTML = '';
    segs.forEach(function (seg) {
      var node;
      if (seg.t === 'same') {
        node = document.createTextNode(seg.s);
      } else {
        node = document.createElement('span');
        node.className = seg.t === 'del' ? 'del' : 'ins';
        node.textContent = seg.s;
      }
      box.appendChild(node);
    });
  }

  function splitSentences(text) {
    var out = [];
    var re = /[^.!?\n]+(?:[.!?]+|\n|$)\s*/g, m;
    while ((m = re.exec(text))) {
      if (m[0] === '') { re.lastIndex++; continue; }
      out.push(m[0]);
    }
    return out;
  }

  function splitDiffText(qd) {
    var dS = splitSentences(qd.demo);
    var cS = splitSentences(qd.corrected);
    var n = Math.min(dS.length, cS.length);
    var i0 = -1;
    for (var i = 0; i < n; i++) {
      if (dS[i] !== cS[i]) { i0 = i; break; }
    }
    if (i0 < 0) return { free: diffTokens(qd.demo, qd.corrected), locked: [] };
    var free = diffTokens(dS.slice(0, i0 + 1).join(''), cS.slice(0, i0 + 1).join(''));
    var restD = dS.slice(i0 + 1).join('');
    var restC = cS.slice(i0 + 1).join('');
    var locked = (restD || restC) ? diffTokens(restD, restC) : [];
    return { free: free, locked: locked };
  }

  function countGroups(segs) {
    var n = 0, inRun = false;
    segs.forEach(function (s) {
      if (s.t !== 'same') { if (!inRun) n++; inRun = true; }
      else inRun = false;
    });
    return n;
  }

  function countChangedSentences(qd) {
    var segs = diffTokens(qd.demo, qd.corrected);
    var text = qd.demo;
    var mark = [];
    for (var i = 0; i < text.length; i++) mark.push(false);
    var pos = 0;
    segs.forEach(function (s) {
      if (s.t === 'same') { pos += s.s.length; }
      else if (s.t === 'del') {
        for (var j = 0; j < s.s.length; j++) { if (pos + j < text.length) mark[pos + j] = true; }
        pos += s.s.length;
      } else {
        var at = Math.min(pos, text.length - 1);
        if (at >= 0) mark[at] = true;
      }
    });
    var re = /[^.!?\n]+[.!?]*/g, m, count = 0;
    while ((m = re.exec(text))) {
      if (!m[0].trim()) continue;
      var a = m.index, b = m.index + m[0].length;
      for (var k = a; k < b; k++) { if (mark[k]) { count++; break; } }
    }
    return count;
  }

  /* =========================================================
     Report — MBTI-style partial reveal
     ========================================================= */
  function gradeLevel(qd) {
    var pct = qd.total / qd.max * 100;
    if (pct >= 88) return 6;
    if (pct >= 78) return 5;
    if (pct >= 58) return 4;
    if (pct >= 42) return 3;
    return 2;
  }
  function gradeText(qd) {
    var lvl = gradeLevel(qd);
    return {
      band: fmt(t('grade.band'), { n: lvl }),
      next: lvl >= 6 ? t('grade.top') : fmt(t('grade.next'), { n: lvl + 1 })
    };
  }

  function renderEmpty() {
    $('reportEmpty').hidden = false;
    $('reportContent').hidden = true;
  }

  function renderBars(qd, unlocked) {
    var bars = $('scoreBars');
    bars.innerHTML = '';
    bars.classList.toggle('is-masked', !unlocked);
    var maskW = [72, 64, 58];
    qd.cats.forEach(function (cat, idx) {
      var item = document.createElement('div');
      item.className = 'bar-item';
      var top = document.createElement('div');
      top.className = 'bar-top';
      var lab = document.createElement('span');
      lab.className = 'bar-label';
      lab.textContent = t('crit.' + cat.k);
      var num = document.createElement('span');
      num.className = 'bar-num' + (unlocked ? '' : ' is-masked');
      num.textContent = unlocked ? (cat.got + ' / ' + cat.max) : ('?? / ' + cat.max);
      top.appendChild(lab); top.appendChild(num);
      var track = document.createElement('div');
      track.className = 'bar-track';
      var fillEl = document.createElement('div');
      fillEl.className = 'bar-fill' + (unlocked ? '' : ' is-masked');
      track.appendChild(fillEl);
      item.appendChild(top); item.appendChild(track);
      bars.appendChild(item);
      var pct = unlocked ? Math.round(cat.got / cat.max * 100) : maskW[idx % 3];
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { fillEl.style.width = pct + '%'; });
      });
    });
  }

  function renderReport() {
    var q = reportQ;
    if (!q) { renderEmpty(); updateSteps(); return; }
    $('reportEmpty').hidden = true;
    $('reportContent').hidden = false;

    var qd = QDATA[q];
    var unlocked = !!previewUnlocked[q];

    $('scoreTotal').textContent = unlocked ? qd.total : '??';
    $('scoreTotal').classList.toggle('is-locked', !unlocked);
    $('scoreMax').textContent = '/ ' + qd.max;
    var band = $('scoreBand');
    if (unlocked) {
      band.textContent = fmt(t('report.band'), { n: qd.max - qd.total });
      band.className = 'score-comment';
    } else {
      band.textContent = t('report.lockedPill');
      band.className = 'score-comment is-muted';
    }

    renderBars(qd, unlocked);
    $('barsLockChip').hidden = unlocked;

    // free teaser: estimated level band + counts + strength
    var g = gradeText(qd);
    var gb = $('gradeBadge');
    gb.innerHTML = '';
    var gb1 = document.createElement('b'); gb1.textContent = g.band;
    var gbi = document.createElement('i'); gbi.textContent = '·';
    var gb2 = document.createElement('span'); gb2.textContent = g.next;
    gb.appendChild(gb1); gb.appendChild(gbi); gb.appendChild(gb2);

    var vocabList = qd.vocab[lang] || qd.vocab['zh-TW'];
    $('summaryBadge').textContent = fmt(t('report.summary'), { a: countChangedSentences(qd), b: vocabList.length });
    $('strengthLine').textContent = qd.strength[lang] || qd.strength['zh-TW'];

    // diff: first sentence pair free, rest locked
    var parts = splitDiffText(qd);
    fillDiff($('diffFree'), parts.free);
    var lockedDiff = $('diffLocked');
    if (parts.locked.length) {
      lockedDiff.style.display = '';
      fillDiff(lockedDiff, parts.locked);
    } else {
      lockedDiff.style.display = 'none';
    }

    // explanations (locked zone)
    var ex = $('explainList');
    ex.innerHTML = '';
    var list = (qd.explain[lang] || qd.explain['zh-TW']);
    list.forEach(function (item, idx) {
      var wrap = document.createElement('div');
      wrap.className = 'ex-item';
      var num = document.createElement('div');
      num.className = 'ex-num';
      num.textContent = idx + 1;
      var body = document.createElement('div');
      var h = document.createElement('h4');
      h.textContent = item.t;
      var p = document.createElement('p');
      p.textContent = item.d;
      body.appendChild(h); body.appendChild(p);
      wrap.appendChild(num); wrap.appendChild(body);
      ex.appendChild(wrap);
    });

    // vocab
    var vb = $('vocabList');
    vb.innerHTML = '';
    vocabList.forEach(function (w) {
      var li = document.createElement('li');
      li.textContent = w;
      vb.appendChild(li);
    });

    // model answer
    $('modelBody').textContent = qd.model;
    $('modelCount').textContent = fmt(t('report.modelCount'), { n: countChars(qd.model).all });

    // lock state
    $('lockedZone').classList.toggle('is-unlocked', unlocked);
    $('lockedInner').setAttribute('aria-hidden', unlocked ? 'false' : 'true');
    $('unlockedBar').hidden = !unlocked;

    // unlock overlay strings
    $('unlockTitle').textContent = t('unlock.title');
    $('unlockHook').textContent = fmt(t('unlock.hook'), { max: qd.max });
    $('unlockMore').textContent = fmt(t('unlock.more'), {
      a: countGroups(parts.locked), b: list.length, c: vocabList.length
    });
    $('btnRelock').textContent = t('unlock.relock');

    // demo toggle (only visible while locked)
    var dt = $('btnDemoToggle');
    dt.textContent = unlocked ? t('report.demoOn') : t('report.demoOff');
    dt.parentNode.hidden = unlocked;

    // honest note
    $('reportNote').textContent = t('report.note');
    updateSteps();
  }

  /* =========================================================
     Phrases — Q54 4-block outline + Q53 chart expressions
     ========================================================= */
  function exp53Text(obj) {
    if (!obj) return '';
    return obj[lang] || obj['zh-TW'] || '';
  }

  function renderExp53() {
    var chips = $('filterChips');
    var host = $('exp53List');
    if (!chips || !host) return;

    chips.innerHTML = '';
    var defs = [{ id: 'all', label: t('phrases.all') }];
    EXP53.forEach(function (g, i) { defs.push({ id: 'g' + i, label: exp53Text(g.name) }); });
    if (activeFilter !== 'all' && !/^g\d+$/.test(activeFilter)) activeFilter = 'all';
    defs.forEach(function (d) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'fchip' + (activeFilter === d.id ? ' is-active' : '');
      b.textContent = d.label;
      b.setAttribute('aria-pressed', activeFilter === d.id ? 'true' : 'false');
      b.addEventListener('click', function () { activeFilter = d.id; renderExp53(); });
      chips.appendChild(b);
    });

    host.innerHTML = '';
    EXP53.forEach(function (group, gi) {
      if (activeFilter !== 'all' && activeFilter !== 'g' + gi) return;
      var wrap = document.createElement('div');
      wrap.className = 'exp-group';
      var h = document.createElement('h3');
      h.className = 'exp-gname';
      h.textContent = exp53Text(group.name);
      wrap.appendChild(h);

      group.items.forEach(function (item) {
        var card = document.createElement('article');
        card.className = 'exp-card';

        var pat = document.createElement('code');
        pat.className = 'exp-pat';
        pat.textContent = item.p;
        card.appendChild(pat);

        var desc = document.createElement('p');
        desc.className = 'exp-desc';
        desc.textContent = exp53Text(item.d);
        card.appendChild(desc);

        var ex = document.createElement('p');
        ex.className = 'exp-ex';
        var lab = document.createElement('span');
        lab.className = 'exp-exlabel';
        lab.textContent = t('exp53.exLabel');
        ex.appendChild(lab);
        var ko = document.createElement('span');
        ko.className = 'exp-exko';
        ko.setAttribute('lang', 'ko');
        ko.textContent = item.ex;
        ex.appendChild(ko);
        card.appendChild(ex);

        var row = document.createElement('div');
        row.className = 'exp-actions';

        var copyBtn = document.createElement('button');
        copyBtn.type = 'button';
        copyBtn.className = 'exp-btn exp-btn-copy';
        copyBtn.setAttribute('aria-label', fmt(t('exp53.aria'), { p: item.p }));
        copyBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg><span></span>';
        copyBtn.querySelector('span').textContent = t('exp53.copy');
        copyBtn.addEventListener('click', function () { copyPhrase(item.p, copyBtn); });
        row.appendChild(copyBtn);

        var addBtn = document.createElement('button');
        addBtn.type = 'button';
        addBtn.className = 'exp-btn exp-btn-add';
        addBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg><span></span>';
        addBtn.querySelector('span').textContent = t('phrases.insert');
        addBtn.addEventListener('click', function () { insertPhrase(item.p); });
        row.appendChild(addBtn);

        card.appendChild(row);
        wrap.appendChild(card);
      });
      host.appendChild(wrap);
    });
  }

  function phraseCopyFallback(text) {
    var tmp = document.createElement('textarea');
    tmp.value = text;
    tmp.setAttribute('readonly', '');
    tmp.style.position = 'fixed';
    tmp.style.top = '-1000px';
    tmp.style.opacity = '0';
    document.body.appendChild(tmp);
    tmp.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(tmp);
    return ok;
  }

  function copyPhrase(text, btn) {
    var done = function () {
      if (btn) {
        btn.classList.add('is-copied');
        var lbl = btn.querySelector('span');
        if (lbl) lbl.textContent = t('exp53.copied');
        if (btn._t) clearTimeout(btn._t);
        btn._t = setTimeout(function () {
          btn.classList.remove('is-copied');
          if (lbl) lbl.textContent = t('exp53.copy');
        }, 1600);
      }
      showToast(t('phrases.copiedToast'));
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () {
        if (phraseCopyFallback(text)) done();
      });
    } else if (phraseCopyFallback(text)) {
      done();
    }
  }

  function insertPhrase(p) {
    var taEl = $('answer');
    answers[currentQ] = taEl.value;
    var cur = answers[currentQ];
    var sep = (cur && !/\s$/.test(cur)) ? ' ' : '';
    answers[currentQ] = cur + sep + p + ' ';
    taEl.value = answers[currentQ];
    if (reportQ === currentQ) {
      reportQ = null;
      previewUnlocked[currentQ] = false;
      setDot(false);
      updateSteps();
    }
    updateCounter();
    showToast(fmt(t('phrases.inserted'), { q: currentQ }));
  }

  /* =========================================================
     Analysis overlay (1.2s) → report
     ========================================================= */
  var ARC = 2 * Math.PI * 34;
  var analysisBusy = false;

  function runAnalysis(done) {
    if (analysisBusy) return;
    analysisBusy = true;
    var ov = $('analysisOverlay');
    var pctEl = $('analysisPct');
    var steps = $$('.analysis-steps li', ov);
    var arc = ov.querySelector('.ao-arc');
    if (arc) { arc.style.strokeDasharray = ARC.toFixed(2); arc.style.strokeDashoffset = ARC.toFixed(2); }
    steps.forEach(function (li) { li.classList.remove('is-on', 'is-done'); });
    pctEl.textContent = '0%';
    ov.hidden = false;
    document.body.classList.add('is-locked');
    var total = 1200;
    var stepTimes = [0, 300, 600, 900];
    var start = null;
    function frame(now) {
      if (start === null) start = now;
      var elapsed = Math.min(total, now - start);
      var el = elapsed / total;
      pctEl.textContent = Math.round(el * 100) + '%';
      if (arc) arc.style.strokeDashoffset = (ARC * (1 - el)).toFixed(2);
      steps.forEach(function (li, i) {
        var on = elapsed >= stepTimes[i];
        var next = i < 3 ? stepTimes[i + 1] : total + 1;
        li.classList.toggle('is-on', on);
        li.classList.toggle('is-done', elapsed >= next);
      });
      if (elapsed < total) {
        requestAnimationFrame(frame);
      } else {
        setTimeout(function () {
          ov.hidden = true;
          document.body.classList.remove('is-locked');
          analysisBusy = false;
          done();
        }, 60);
      }
    }
    requestAnimationFrame(frame);
  }

  /* =========================================================
     Paywall bottom sheet
     ========================================================= */
  var sheetLastFocus = null;
  function openSheet() {
    if (!reportQ) return;
    setTeacherSelected(false);
    var b = $('sheetBackdrop');
    if (!b.hidden) return;
    sheetLastFocus = document.activeElement;
    b.hidden = false;
    document.body.classList.add('sheet-open');
    requestAnimationFrame(function () { b.classList.add('show'); });
    setTimeout(function () {
      try { $('sheetClose').focus({ preventScroll: true }); } catch (e) {}
    }, 60);
  }
  function closeSheet() {
    var b = $('sheetBackdrop');
    if (b.hidden) return;
    b.classList.remove('show');
    document.body.classList.remove('sheet-open');
    setTimeout(function () { if (!b.classList.contains('show')) b.hidden = true; }, 220);
    if (sheetLastFocus && sheetLastFocus.focus) {
      try { sheetLastFocus.focus({ preventScroll: true }); } catch (e) {}
    }
  }
  function closeSheetNow() {
    var b = $('sheetBackdrop');
    b.classList.remove('show');
    b.hidden = true;
    document.body.classList.remove('sheet-open');
  }

  function goBeta() {
    if (currentView !== 'report') showView('report');
    var el = $('beta');
    if (el && el.scrollIntoView) {
      setTimeout(function () { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 30);
    }
    setTimeout(function () {
      try { $('bEmail').focus({ preventScroll: true }); } catch (e) {}
    }, 520);
  }

  /* =========================================================
     Teacher precision review tier (3rd plan)
     ========================================================= */
  var selectedPlan = null;   // null | 'single' | 'pass' | 'teacher'
  var PLAN_IDS = { single: 'planSingle', pass: 'planPass', teacher: 'planTeacher' };
  function planLabel(plan) {
    if (plan === 'single') return t('sheet.plan1Name') + ' $1.99';
    if (plan === 'pass') return t('sheet.plan2Name') + ' $9.99';
    if (plan === 'teacher') return t('sheet.plan3Name') + ' $12.99';
    return '';
  }
  function renderSheetSelection() {
    Object.keys(PLAN_IDS).forEach(function (k) {
      var card = $(PLAN_IDS[k]);
      if (!card) return;
      var on = selectedPlan === k;
      card.classList.toggle('is-selected', on);
      card.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var teacher = selectedPlan === 'teacher';
    $('sheetFree').hidden = teacher;
    $('sheetDemo').hidden = teacher;
    $('sheetTeacherGo').hidden = !teacher;
    var note = $('sheetSelNote');
    if (note) {
      if (selectedPlan) {
        note.textContent = teacher ? t('sheet.selTeacher') : fmt(t('sheet.selNote'), { plan: planLabel(selectedPlan) });
        note.hidden = false;
      } else {
        note.textContent = '';
        note.hidden = true;
      }
    }
  }
  function setSelectedPlan(plan) {
    selectedPlan = (selectedPlan === plan) ? null : plan;
    renderSheetSelection();
  }
  function setTeacherSelected(on) {
    selectedPlan = on ? 'teacher' : null;
    renderSheetSelection();
  }

  /* =========================================================
     Events — navigation
     ========================================================= */
  $$('.tab-btn').forEach(function (b) {
    b.addEventListener('click', function () { showView(b.getAttribute('data-view')); });
  });
  $('homeStart').addEventListener('click', function () { showView('write'); });
  $('missionStart').addEventListener('click', function () {
    setQ(missionQ);
    showView('write');
  });
  $('btnEmptyGo').addEventListener('click', function () { showView('write'); });
  $$('.quick-card').forEach(function (b) {
    b.addEventListener('click', function () {
      setQ(b.getAttribute('data-q'));
      showView('write');
    });
  });

  /* =========================================================
     Events — question tabs
     ========================================================= */
  $$('.tab').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setQ(btn.getAttribute('data-q'));
    });
    btn.addEventListener('keydown', function (e) {
      var order = ['51', '52', '53', '54'];
      var idx = order.indexOf(currentQ);
      if (e.key === 'ArrowRight') { var nx = order[(idx + 1) % 4]; setQ(nx); $('tab-' + nx).focus(); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { var pv = order[(idx + 3) % 4]; setQ(pv); $('tab-' + pv).focus(); e.preventDefault(); }
    });
  });

  $('hintLink').addEventListener('click', function () {
    var target = $('hintLink').getAttribute('data-target');
    activeFilter = 'all';
    showView('phrases');
    renderExp53();
    var el = target === '54' ? $('guide54') : $('exp53Section');
    if (el && el.scrollIntoView) {
      setTimeout(function () { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60);
    }
  });

  /* =========================================================
     Events — editor
     ========================================================= */
  var ta = $('answer');
  ta.addEventListener('input', function () {
    answers[currentQ] = ta.value;
    if (reportQ === currentQ) {
      reportQ = null;
      previewUnlocked[currentQ] = false;
      setDot(false);
      updateSteps();
    }
    updateCounter();
  });

  $('btnFill').addEventListener('click', function () {
    ta.value = QDATA[currentQ].demo;
    answers[currentQ] = ta.value;
    if (reportQ === currentQ) {
      reportQ = null;
      previewUnlocked[currentQ] = false;
      setDot(false);
      updateSteps();
    }
    updateCounter();
    try { ta.setSelectionRange(0, 0); } catch (e) {}
    ta.scrollTop = 0;
    ta.focus({ preventScroll: true });
  });

  $('btnClear').addEventListener('click', function () {
    ta.value = '';
    answers[currentQ] = '';
    if (reportQ === currentQ) {
      reportQ = null;
      previewUnlocked[currentQ] = false;
      setDot(false);
      updateSteps();
    }
    updateCounter();
    ta.focus();
  });

  var gridOpen = false;
  $('btnToggleGrid').addEventListener('click', function () {
    gridOpen = !gridOpen;
    $('msPanel').hidden = !gridOpen;
    $('btnToggleGrid').setAttribute('aria-expanded', gridOpen ? 'true' : 'false');
    $('btnToggleGrid').classList.toggle('is-on', gridOpen);
    if (gridOpen) renderManuscript(ta.value);
  });

  $('btnReport').addEventListener('click', function () {
    var text = ta.value.trim();
    if (!text) {
      showToast(t('write.empty'));
      try { ta.focus({ preventScroll: false }); } catch (e) { ta.focus(); }
      return;
    }
    var q = currentQ;
    answers[q] = ta.value;
    runAnalysis(function () {
      reportQ = q;
      previewUnlocked[q] = false;
      recordPractice(q);
      closeSheetNow();
      showView('report');
      renderReport();
      setDot(false);
      setTimeout(function () {
        if (currentView === 'report' && reportQ === q && !previewUnlocked[q] && $('sheetBackdrop').hidden) openSheet();
      }, 850);
    });
  });

  /* =========================================================
     Events — report actions
     ========================================================= */
  $('unlockOverlay').addEventListener('click', function () { openSheet(); });
  $('btnOpenSheet').addEventListener('click', function (e) { e.stopPropagation(); openSheet(); });
  $('btnDemoToggle').addEventListener('click', function () {
    if (!reportQ) return;
    previewUnlocked[reportQ] = true;
    renderReport();
  });
  $('btnRelock').addEventListener('click', function () {
    if (!reportQ) return;
    previewUnlocked[reportQ] = false;
    renderReport();
  });

  $('sheetClose').addEventListener('click', closeSheet);
  $('sheetBackdrop').addEventListener('click', function (e) {
    if (e.target === $('sheetBackdrop')) closeSheet();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !$('sheetBackdrop').hidden) closeSheet();
  });
  $('planSingle').addEventListener('click', function () {
    setSelectedPlan('single');
  });
  $('planPass').addEventListener('click', function () {
    setSelectedPlan('pass');
  });
  $('planTeacher').addEventListener('click', function () {
    setSelectedPlan('teacher');
  });
  $('sheetFree').addEventListener('click', function () {
    closeSheet();
    goBeta();
  });
  $('sheetDemo').addEventListener('click', function () {
    if (reportQ) previewUnlocked[reportQ] = true;
    closeSheet();
    renderReport();
  });

  /* =========================================================
     Events — photo upload preview (local only)
     ========================================================= */
  var photoInput = $('photoInput');
  var uploadZone = $('uploadZone');
  var preview = $('uploadPreview');
  var uploadImg = $('uploadImg');
  var uploadName = $('uploadName');
  var objectUrl = null;

  function showPhoto(file) {
    if (!file || !/^image\//.test(file.type)) return;
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    objectUrl = URL.createObjectURL(file);
    uploadImg.src = objectUrl;
    uploadName.textContent = file.name;
    preview.classList.add('show');
    showToast(t('editor.uploadReady'));
  }
  function clearPhoto() {
    if (objectUrl) { URL.revokeObjectURL(objectUrl); objectUrl = null; }
    uploadImg.removeAttribute('src');
    photoInput.value = '';
    preview.classList.remove('show');
  }

  photoInput.addEventListener('change', function () { showPhoto(photoInput.files && photoInput.files[0]); });
  $('btnRemovePhoto').addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); clearPhoto(); });

  ['dragenter', 'dragover'].forEach(function (ev) {
    uploadZone.addEventListener(ev, function (e) { e.preventDefault(); uploadZone.classList.add('drag'); });
  });
  ['dragleave', 'drop'].forEach(function (ev) {
    uploadZone.addEventListener(ev, function (e) { e.preventDefault(); uploadZone.classList.remove('drag'); });
  });
  uploadZone.addEventListener('drop', function (e) {
    var f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (f) showPhoto(f);
  });

  /* =========================================================
     Events — beta form (saves the signup to Supabase, insert-only)
     ========================================================= */
  var form = $('betaForm');
  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var BETA_API = 'https://fzgidwqczzsookivmjef.supabase.co/rest/v1/topiklight_beta';
  var BETA_KEY = 'sb_publishable_Y1pXg4hAzWoVJrpBR-5JaA_YyDlDgV0';
  var betaBusy = false;

  function setInvalid(id, bad) {
    var el = $(id);
    if (bad) el.classList.add('invalid'); else el.classList.remove('invalid');
  }

  function showBetaError(msg) {
    var el = $('betaError');
    if (!el) return;
    if (msg) { el.textContent = msg; el.hidden = false; }
    else { el.textContent = ''; el.hidden = true; }
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (betaBusy) return;
    var email = $('bEmail').value.trim();
    var emailOk = emailRe.test(email);
    var levelOk = $('bLevel').value !== '';
    var qnoOk = $('bQno').value !== '';
    setInvalid('f-email', !emailOk);
    setInvalid('f-level', !levelOk);
    setInvalid('f-qno', !qnoOk);
    if (!emailOk) { $('bEmail').focus(); return; }
    if (!levelOk) { $('bLevel').focus(); return; }
    if (!qnoOk) { $('bQno').focus(); return; }

    var btn = $('btnBetaSubmit');
    betaBusy = true;
    btn.disabled = true;
    btn.textContent = t('beta.sending');
    showBetaError('');

    fetch(BETA_API, {
      method: 'POST',
      headers: {
        'apikey': BETA_KEY,
        'Content-Type': 'application/json',
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify({
        email: email,
        lang: $('bLang').value || 'zh-TW',
        level: $('bLevel').value,
        qno: $('bQno').value,
        ui_lang: lang
      })
    }).then(function (res) {
      betaBusy = false;
      btn.disabled = false;
      btn.textContent = t('beta.submit');
      if (!res.ok) throw new Error('http ' + res.status);
      form.style.display = 'none';
      $('betaSuccess').classList.add('show');
    }).catch(function () {
      betaBusy = false;
      btn.disabled = false;
      btn.textContent = t('beta.submit');
      showBetaError(t('beta.errSubmit'));
    });
  });

  ['bEmail', 'bLevel', 'bQno'].forEach(function (id) {
    $(id).addEventListener('input', function () { setInvalid('f-' + id.replace('b', '').toLowerCase(), false); });
    $(id).addEventListener('change', function () { setInvalid('f-' + id.replace('b', '').toLowerCase(), false); });
  });

  $('btnBetaAgain').addEventListener('click', function () {
    $('betaSuccess').classList.remove('show');
    form.style.display = '';
    form.reset();
    setInvalid('f-email', false); setInvalid('f-level', false); setInvalid('f-qno', false);
    showBetaError('');
  });

  /* =========================================================
     Events — language selector
     ========================================================= */
  $('langSelect').addEventListener('change', function (e) {
    applyLang(e.target.value);
    try { localStorage.setItem('topiklight.lang', lang); } catch (err) {}
  });

  /* =========================================================
     Init
     ========================================================= */
  (function init() {
    var saved = null;
    try { saved = localStorage.getItem('topiklight.lang'); } catch (err) {}
    var fromQuery = null;
    try {
      var qp = new URLSearchParams(window.location.search).get('lang');
      if (qp) {
        var ql = qp.toLowerCase();
        if (ql === 'zh' || ql === 'zh-hant' || ql === 'zh-hans' || ql === 'zh-tw' || ql === 'zh_tw' || ql === 'tw') fromQuery = 'zh-TW';
        else if (ql === 'vi' || ql === 'vi-vn') fromQuery = 'vi';
        else if (ql === 'en' || ql === 'en-us') fromQuery = 'en';
        else if (ql === 'ja' || ql === 'ja-jp') fromQuery = 'ja';
        else if (ql === 'ko' || ql === 'kr') fromQuery = 'ko';
      }
    } catch (err) {}
    var initial = (fromQuery && I18N[fromQuery]) ? fromQuery : ((saved && I18N[saved]) ? saved : 'zh-TW');
    pickMission();
    setQ('51');
    applyLang(initial);
    renderStats();
    renderMission();
    renderExp53();
    updateCounter();
    renderEmpty();
    showView('home');
  })();
})();
