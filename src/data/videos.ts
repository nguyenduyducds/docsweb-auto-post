/**
 * DANH SÁCH VIDEO HƯỚNG DẪN — chỉ cần sửa file này để thay video.
 *
 * Cách thay: dán link YouTube vào ô `url` (giữa hai dấu nháy '').
 * Dán kiểu nào cũng được:
 *   'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
 *   'https://youtu.be/dQw4w9WgXcQ'
 *   'https://www.youtube.com/shorts/dQw4w9WgXcQ'
 *   'dQw4w9WgXcQ'
 * Để trống '' thì trang hiện khung "Video hướng dẫn đang được cập nhật".
 *
 * `title` là dòng chú thích dưới video (tiếng Việt), `en` là bản tiếng Anh. Đừng đổi tên mã bên trái
 * (ví dụ `bat-dau-cai-dat`): các trang tài liệu gọi video bằng mã đó.
 */
export const videos = {
	"intro": { url: '', title: "Giới thiệu LVC Auto Post", en: "Introducing LVC Auto Post" },
	"bat-dau-cai-dat": { url: '', title: "Cài đặt tool và mở lần đầu", en: "Installing the tool and first launch" },
	"bat-dau-dang-nhap": { url: '', title: "Đăng nhập tài khoản và kích hoạt key", en: "Signing in and activating your key" },
	"bat-dau-cap-nhat": { url: '', title: "Cập nhật tool lên bản mới", en: "Updating the tool to a new version" },
	"bat-dau-cua-so-chinh": { url: '', title: "Tour cửa sổ chính của LVC Auto Post", en: "Tour of the LVC Auto Post main window" },
	"bat-dau-nhanh": { url: '', title: "Từ cài đặt đến bài đăng đầu tiên", en: "From installation to your first post" },
	"tai-khoan-tong-quan": { url: 'https://www.youtube.com/watch?v=1Of9tu74z4A', title: "Tổng quan tab Quản lý acc", en: "Overview of the Account manager tab" },
	"auto-dang-tong-quan": { url: '', title: "Tổng quan Auto đăng và tạo trang đăng bài đầu tiên", en: "Auto posting overview and creating your first posting page" },
	"auto-dang-bang-dieu-khien": { url: '', title: "Điền bảng điều khiển, lưu, đăng thử và bật tự động đăng", en: "Filling the control panel, saving, test-posting and turning on auto posting" },
	"auto-dang-acc-luan-phien": { url: '', title: "Chọn acc đăng, luân phiên và tạo nhanh nhiều trang", en: "Choosing posting accounts, rotation, and bulk-creating pages" },
	"auto-dang-moc-gio": { url: '', title: "Đặt mốc giờ, chạy bù và tạo giờ lệch dần", en: "Setting time slots, catching up and generating staggered times" },
	"auto-dang-fanpage": { url: '', title: "Auto đăng video lên fanpage", en: "Auto posting videos to a fanpage" },
	"auto-dang-dat-lich-fanpage": { url: '', title: "Đặt lịch fanpage theo múi giờ và số ngày đặt trước", en: "Scheduling fanpage posts by time zone and days ahead" },
	"auto-dang-tieu-de": { url: '', title: "Tiêu đề từ tên file, làm sạch và AI viết tiêu đề", en: "Titles from file names, cleaning up and AI-written titles" },
	"auto-dang-cau-hinh-ai": { url: '', title: "Nhập Gemini API key và dán Gemini Cookie", en: "Entering a Gemini API key and pasting a Gemini cookie" },
	"auto-dang-nhom": { url: 'https://youtu.be/IPkYzUVNK3k', title: "Auto đăng bài vào nhóm Facebook", en: "Auto posting to a Facebook group" },
	"auto-dang-hang-doi-bai": { url: '', title: "Thêm bài vào hàng đợi, xào caption và quản lý dòng", en: "Adding posts to the queue, rewriting captions and managing rows" },
	"auto-dang-ai-sang-tao": { url: '', title: "AI viết bài và vẽ lại ảnh từ ảnh sản phẩm và kịch bản", en: "AI writing posts and redrawing photos from product photos and a script" },
	"auto-dang-quet-bai": { url: '', title: "Quét bài từ nhóm Facebook, YouTube rồi gửi vào lịch nhóm", en: "Scanning posts from Facebook groups and YouTube, then sending them to a group page" },
	"auto-dang-thong-ke": { url: '', title: "Xem thống kê, lịch sử acc và nhật ký", en: "Viewing stats, account history and logs" },
	"auto-dang-acc-loi": { url: '', title: "Xử lý acc lỗi, checkpoint, spam và Mở lại acc", en: "Handling account errors, checkpoint, spam and reopening accounts" },
	"auto-x-tong-quan": { url: '', title: "Tổng quan Auto đăng X", en: "Auto posting on X overview" },
	"auto-x-them-acc": { url: '', title: "Thêm acc X bằng nhập hàng loạt", en: "Adding X accounts with bulk import" },
	"auto-x-dang-nhap-cookie": { url: '', title: "Đăng nhập acc X bằng cookie và Google", en: "Logging in X accounts with cookie and Google" },
	"auto-x-nordvpn": { url: '', title: "Cài NordVPN cho acc X", en: "Installing NordVPN for X accounts" },
	"auto-x-tao-trang": { url: '', title: "Tạo trang đăng X và chọn acc", en: "Creating an X posting page and picking accounts" },
	"auto-x-noi-dung": { url: '', title: "Thư mục video và tiêu đề bài X", en: "Video folder and X post titles" },
	"auto-x-lich-gio": { url: '', title: "Đặt mốc giờ và bật tự động đăng X", en: "Setting time slots and turning on X auto posting" },
	"auto-x-kich-ban-mau-node": { url: '', title: "Kịch bản X: mẫu và node", en: "X Scenario: templates and nodes" },
	"auto-x-kich-ban-acc-list": { url: '', title: "Kịch bản X: chọn acc và list kênh riêng", en: "X Scenario: picking accounts and personal channel lists" },
	"auto-x-kich-ban-chay": { url: '', title: "Chạy và chạy thử kịch bản X", en: "Running and test-running the X Scenario" },
	"tuong-tac-facebook": { url: '', title: "Tương tác Facebook: xem Reel và like", en: "Facebook interaction: watching Reels and liking" },
	"tuong-tac-mau": { url: '', title: "Lưu và áp dụng mẫu tương tác", en: "Saving and applying interaction templates" },
	"tuong-tac-lich-su": { url: '', title: "Xem lịch sử bài đã xem và đã Like", en: "Viewing the history of watched and liked posts" },
	"tro-ly-ai-gioi-thieu": { url: '', title: "Giới thiệu Trợ lí AI", en: "Introducing the AI assistant" },
	"tro-ly-ai-bao-cao": { url: '', title: "Báo cáo và giám sát lịch đăng bằng Trợ lí AI", en: "Reports and schedule monitoring with the AI assistant" },
	"tro-ly-ai-xac-nhan": { url: '', title: "Lệnh cần xác nhận: bật tắt lịch, gửi bài, quét bài", en: "Commands needing confirmation: schedules, sending and scanning posts" },
	"tro-ly-ai-gemini-cookie": { url: '', title: "Kết nối Gemini Cookie cho Trợ lí AI", en: "Connecting Gemini Cookie for the AI assistant" },
	"tro-ly-ai-antigravity-mcp": { url: '', title: "Nối Antigravity qua cổng MCP", en: "Connecting Antigravity through the MCP port" },
	"cai-dat-tong-quan": { url: '', title: "Tổng quan trang Cài đặt", en: "Overview of the Settings page" },
	"cai-dat-trinh-duyet": { url: '', title: "Cài đặt trình duyệt và nơi lưu profile", en: "Browser settings and where profiles are stored" },
	"cai-dat-giao-dien": { url: '', title: "Giao diện Sáng/Tối, số luồng, kiểu cửa sổ", en: "Light/Dark, thread count and window style" },
	"cai-dat-an-trinh-duyet": { url: '', title: "Ẩn trình duyệt theo từng tab", en: "Hiding the browser per tab" },
	"cai-dat-khoi-dong-windows": { url: '', title: "Cho tool tự mở cùng Windows", en: "Making the tool start with Windows" },
	"cai-dat-hen-tat-may": { url: '', title: "Hẹn giờ tắt máy", en: "Setting a shutdown timer" },
	"cai-dat-cong-mcp": { url: '', title: "Cổng MCP cho Antigravity", en: "The MCP gateway for Antigravity" },
	"cai-dat-giay-phep": { url: '', title: "Xem giấy phép và kiểm tra bản mới", en: "Viewing your license and checking for updates" },
	"cai-dat-chuyen-may": { url: '', title: "Chuyển máy: xuất và nhập gói", en: "Transferring computers: export and import a package" },
	"ho-tro-nhat-ky": { url: '', title: "Xem và chép nhật ký hoạt động", en: "Viewing and copying the activity log" },
} satisfies Record<string, { url: string; title: string; en: string }>;
