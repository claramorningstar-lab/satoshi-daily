// Ảnh chụp thật của công cụ. COVER: ảnh bìa theo id bài. FIG: ảnh chèn TRƯỚC tiêu đề h2 thứ n (tính từ 1) trong bài.
const COVER={
 'ai-tu-gui-email':['Tô Shi hoảng hốt khi thấy một email đã tự gửi đi','Tô Shi shocked to see an email that sent itself'],
 'plaud-lo-ghi-am':['Tô Shi mệt mỏi bên máy ghi âm và ổ khóa bị mở','A tired Tô Shi next to a voice recorder and an open lock'],
 'claude-chatgpt-gemini':['Tô Shi liếc nhìn ba thẻ giá của ChatGPT, Gemini và Claude','Tô Shi side-eyeing the price tags of ChatGPT, Gemini and Claude'],
 'chatbase-cho-shop':['Tô Shi mệt mỏi cầm ly cà phê cạnh các tin nhắn hỏi size, hỏi ship và bảng giá gói Hobby $40 của Chatbase','A tired Tô Shi with coffee, next to customer messages in Vietnamese and the $40 Chatbase Hobby plan'],
 'ai-goi-dien':['Tô Shi hoảng hốt vì điện thoại reo, bên cạnh là Gemini đang nhận việc gọi điện','Tô Shi startled by a ringing phone, next to Gemini taking a request to make a call'],
 'gamma-hay-canva':['Trang chủ và trang giá của Gamma, bên cạnh là Tô Shi uống cà phê','The Gamma home and pricing pages, next to Tô Shi with a coffee'],
 'huong-dan-tidio':['Trang giá của Tidio với nút chat ở góc phải, bên cạnh là Tô Shi','Tidio pricing page with its chat button in the corner, next to Tô Shi'],
 'elevenlabs-va-make':['Màn hình chọn giọng đọc của ElevenLabs và sơ đồ tự động hóa trong Make','The ElevenLabs voice list and an automation diagram in Make'],
 'what-is-an-agent':['Sơ đồ một AI agent trong Make đang nối với Notion và Google Docs','An AI agent in Make connected to Notion and Google Docs']
};
const FIG={
 'ai-tu-gui-email':{
  3:['google-linked-apps',834,470,['Trang trợ giúp của Google có nút xem các ứng dụng đang nối với tài khoản của bạn. Ảnh chụp 2/1/2027.','Google’s help page, shown in Vietnamese, has a button that lists the apps linked to your account. Screenshot: 2 January 2027.']]},
 'plaud-lo-ghi-am':{
  2:['plaud-notice',700,640,['Thông báo chính thức của Plaud, cập nhật 31/12/2026. Ảnh: security.plaud.ai.','Plaud’s official notice, updated 31 December 2026. Screenshot: security.plaud.ai.']]},
 'claude-chatgpt-gemini':{
  3:['gemini-gia-vn',1210,440,['Giá Gemini ở Việt Nam, từ trái qua: Miễn phí, Plus, Pro, Ultra. Bản miễn phí có tạo ảnh và Deep Research. Ảnh: gemini.google, 31/12/2026.','Gemini prices as shown in Vietnam, in dong. Left to right: Free, Plus, Pro, Ultra. The free plan includes image creation and Deep Research. Screenshot: gemini.google, 31 December 2026.']],
  4:['claude-gia',1080,470,['Claude chỉ có bản miễn phí rồi nhảy lên Pro. Giá $17 là khi trả cả năm. Ảnh: claude.com, 31/12/2026.','Claude goes from free straight to Pro. The $17 price needs a yearly payment. Screenshot: claude.com, 31 December 2026.']]},
 'chatbase-cho-shop':{
  2:['chatbase-builder',1200,1278,['Chỗ cài bot: lời dặn, giới hạn, việc được phép làm. Ví dụ của Chatbase trên chatbase.com.','Setting up a bot: instructions, limits and what it may do. Example shown by Chatbase on chatbase.com.']],
  3:['chatbase-credits',770,666,['Con số là credit tốn cho mỗi câu trả lời, tùy loại AI. Ảnh: tài liệu của Chatbase, 29/12/2026.','The number is the credits each reply costs, by AI model. Screenshot: Chatbase docs, 29 December 2026.']]},
 'ai-goi-dien':{
  2:['gemini-agent',1097,581,['Giao ba việc một lúc cho Gemini, việc đầu là gọi nhà thuốc hỏi giờ đóng cửa. Ảnh từ video của Google, 14/12/2026.','Three jobs handed to Gemini at once. The first is phoning a pharmacy about closing time. From a Google video, 14 December 2026.']],
  3:['gemini-help',658,400,['Những việc Gemini gọi giùm được, theo trang trợ giúp của Google. Ảnh chụp 29/12/2026.','What Gemini can phone about, from Google’s help page. Screenshot: 29 December 2026.']]},
 'gamma-hay-canva':{
  2:['gamma-home',1264,630,['Trang chủ Gamma với vài mẫu slide ở dưới. Ảnh: gamma.app, 28/12/2026.','The Gamma home page, with sample slides along the bottom. Screenshot: gamma.app, 28 December 2026.']],
  3:['gamma-pricing',1200,470,['Giá Gamma bằng tiền Việt, tính theo tháng khi trả cả năm. Ảnh: gamma.app, 28/12/2026.','Gamma prices as shown in Vietnam, per month when billed yearly. Screenshot: gamma.app, 28 December 2026.']]},
 'huong-dan-tidio':{
  2:['tidio-widget',1200,758,['Nút chat của Tidio nằm ở góc phải dưới, ngay trên website của họ. Khách sẽ thấy nút tương tự trên web của bạn. Ảnh: tidio.com, 27/12/2026.','Tidio’s chat button sits in the bottom-right corner of its own website. Visitors see a similar button on yours. Screenshot: tidio.com, 27 December 2026.']],
  5:['tidio-pricing',1200,503,['Giá khi trả từng tháng. Ảnh: tidio.com, 27/12/2026.','Prices with monthly billing. Screenshot: tidio.com, 27 December 2026.']]},
 'elevenlabs-va-make':{
  2:['elevenlabs-voices',1200,1105,['Danh sách giọng đọc để chọn và nghe thử. Ảnh: elevenlabs.io, 27/12/2026.','The list of voices you can pick and preview. Screenshot: elevenlabs.io, 27 December 2026.']],
  3:['make-builder',1200,805,['Mỗi vòng tròn trong Make là một ứng dụng hoặc một bước. Khung đỏ là AI agent. Ví dụ của Make trên make.com.','Each circle in Make is an app or a step. The red box marks the AI agent. Example shown by Make on make.com.']],
  4:['make-pricing',1200,404,['Giá Make khi trả từng tháng. Ảnh: make.com, 27/12/2026.','Make prices with monthly billing. Screenshot: make.com, 27 December 2026.']]},
 'what-is-an-agent':{
  2:['n8n-editor',1200,800,['Một agent trong n8n sau khi chạy: bước màu xanh là đã làm, bước màu xám là không làm vì cần người duyệt. Ví dụ của n8n trên n8n.io.','An agent in n8n after a run: green steps were done, the grey one was left for a person to approve. Example shown by n8n on n8n.io.']]}
};
const TOOLIMG={make:'make-builder',chatbase:'chatbase-tool',systeme:'systeme-tool',higgsfield:'higgsfield-tool',n8n:'n8n-editor',eleven:'elevenlabs-voices'};
module.exports={COVER,FIG,TOOLIMG};
