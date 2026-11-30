/**
 * MỤC LỤC SIDEBAR — sửa ở đây để thêm, bớt, đổi thứ tự các bài.
 *
 * Mỗi nhóm có `title` (chữ in hoa nhỏ trên sidebar) và `items`.
 * Một mục là { label, en, link, icon } hoặc một nhóm gập/mở:
 * { label, en, icon, children: [{ label, en, link }, …] }.
 *
 * - `label`: tên tiếng Việt; `en`: tên tiếng Anh (trang /en/…).
 * - `link`: đường dẫn bản tiếng Việt; bản tiếng Anh tự thêm /en ở đầu.
 * - `icon`: tên icon có sẵn của Starlight,
 *   xem https://starlight.astro.build/reference/icons/
 *
 * File này dùng cho CẢ sidebar lẫn nút "Trang trước / Trang sau" cuối bài,
 * nên thứ tự ở đây cũng là thứ tự đọc.
 */
export const navigation = [
	{
		"title": "Bắt đầu",
		"en": "Getting started",
		"items": [
			{
				"label": "Giới thiệu",
				"en": "Introduction",
				"link": "/",
				"icon": "star"
			},
			{
				"label": "Cài đặt tool",
				"en": "Install the tool",
				"link": "/bat-dau/cai-dat/",
				"icon": "laptop"
			},
			{
				"label": "Đăng nhập bản quyền",
				"en": "License sign-in",
				"link": "/bat-dau/dang-nhap/",
				"icon": "padlock"
			},
			{
				"label": "Cập nhật tool",
				"en": "Update the tool",
				"link": "/bat-dau/cap-nhat/",
				"icon": "cloud-download"
			},
			{
				"label": "Tour cửa sổ chính",
				"en": "Main window tour",
				"link": "/bat-dau/cua-so-chinh/",
				"icon": "puzzle"
			},
			{
				"label": "Bắt đầu nhanh",
				"en": "Quick start",
				"link": "/bat-dau/bat-dau-nhanh/",
				"icon": "rocket"
			}
		]
	},
	{
		"title": "Tài khoản",
		"en": "Accounts",
		"items": [
			{
				"label": "Tổng quan Quản lý acc",
				"en": "Account manager overview",
				"link": "/tai-khoan/tong-quan/",
				"icon": "open-book"
			},
			{
				"label": "Tạo profile (thêm một acc)",
				"en": "Create profile (add one account)",
				"link": "/tai-khoan/tao-profile/",
				"icon": "add-document"
			},
			{
				"label": "Thêm acc hàng loạt",
				"en": "Bulk add accounts",
				"link": "/tai-khoan/nhap-hang-loat/",
				"icon": "list-format"
			},
			{
				"label": "Bảng tài khoản",
				"en": "Account table",
				"icon": "seti:db",
				"children": [
					{
						"label": "Bảng acc và các cột",
						"en": "Account table and columns",
						"link": "/tai-khoan/bang-acc-cot/"
					},
					{
						"label": "Tìm, lọc và chọn acc",
						"en": "Search, filter and select",
						"link": "/tai-khoan/tim-loc-chon/"
					},
					{
						"label": "Quản lý nhóm",
						"en": "Managing groups",
						"link": "/tai-khoan/nhom/"
					},
					{
						"label": "Copy dữ liệu acc",
						"en": "Copy account data",
						"link": "/tai-khoan/copy-du-lieu/"
					}
				]
			},
			{
				"label": "Mở và quản lý profile",
				"en": "Open and manage profiles",
				"icon": "laptop",
				"children": [
					{
						"label": "Mở, đóng và xoá acc",
						"en": "Open, close and delete accounts",
						"link": "/tai-khoan/mo-dong-xoa/"
					},
					{
						"label": "Sửa thông tin acc",
						"en": "Editing account details",
						"link": "/tai-khoan/sua-acc/"
					},
					{
						"label": "Menu chuột phải",
						"en": "Right-click menu",
						"link": "/tai-khoan/menu-chuot-phai/"
					},
					{
						"label": "Thanh tác vụ và acc đang bận",
						"en": "The job bar and busy accounts",
						"link": "/tai-khoan/tac-vu/"
					}
				]
			},
			{
				"label": "Đăng nhập và lấy dữ liệu",
				"en": "Sign-in and data",
				"icon": "approve-check",
				"children": [
					{
						"label": "Đăng nhập bằng cookie",
						"en": "Signing in with a cookie",
						"link": "/tai-khoan/dang-nhap-cookie/"
					},
					{
						"label": "Đăng nhập Web (id, mật khẩu, 2FA)",
						"en": "Web sign-in (ID, password, 2FA)",
						"link": "/tai-khoan/dang-nhap-web/"
					},
					{
						"label": "Lấy thông tin, Token, chuyên nghiệp",
						"en": "Get info, Token, professional mode",
						"link": "/tai-khoan/lay-thong-tin-token/"
					},
					{
						"label": "Check tài khoản và trạng thái",
						"en": "Account check and status",
						"link": "/tai-khoan/check-trang-thai/"
					}
				]
			},
			{
				"label": "Proxy và dấu vân tay",
				"en": "Proxy and fingerprint",
				"icon": "setting",
				"children": [
					{
						"label": "Gán và đổi proxy",
						"en": "Assigning and changing proxies",
						"link": "/tai-khoan/proxy/"
					},
					{
						"label": "Kiểm tra proxy",
						"en": "Checking proxies",
						"link": "/tai-khoan/kiem-tra-proxy/"
					},
					{
						"label": "User Agent, múi giờ và ngôn ngữ",
						"en": "User Agent, time zone and language",
						"link": "/tai-khoan/user-agent/"
					}
				]
			},
			{
				"label": "Acc X.com",
				"en": "X.com accounts",
				"link": "/tai-khoan/acc-x/",
				"icon": "x.com"
			}
		]
	},
	{
		"title": "Auto đăng",
		"en": "Auto posting",
		"items": [
			{
				"label": "Tổng quan & tạo trang",
				"en": "Overview & creating pages",
				"link": "/auto-dang/tong-quan/",
				"icon": "open-book"
			},
			{
				"label": "Bảng điều khiển một trang",
				"en": "Control panel of one page",
				"link": "/auto-dang/bang-dieu-khien/",
				"icon": "setting"
			},
			{
				"label": "Acc đăng bài & luân phiên",
				"en": "Posting accounts & rotation",
				"link": "/auto-dang/acc-luan-phien/",
				"icon": "random"
			},
			{
				"label": "Mốc giờ & Tạo giờ đăng bài",
				"en": "Time slots & generating times",
				"link": "/auto-dang/moc-gio/",
				"icon": "list-format"
			},
			{
				"label": "Đăng fanpage",
				"en": "Fanpage posting",
				"icon": "seti:video",
				"children": [
					{
						"label": "Đăng fanpage (Công khai)",
						"en": "Fanpage posting (Public)",
						"link": "/auto-dang/dang-fanpage/"
					},
					{
						"label": "Đặt lịch fanpage",
						"en": "Scheduled fanpage posts",
						"link": "/auto-dang/dat-lich-fanpage/"
					}
				]
			},
			{
				"label": "Tiêu đề & AI",
				"en": "Titles & AI",
				"icon": "pencil",
				"children": [
					{
						"label": "Tiêu đề & caption (có AI)",
						"en": "Titles & captions (with AI)",
						"link": "/auto-dang/tieu-de/"
					},
					{
						"label": "Cấu hình AI (Gemini)",
						"en": "AI setup (Gemini)",
						"link": "/auto-dang/cau-hinh-ai/"
					}
				]
			},
			{
				"label": "Đăng nhóm & quét bài",
				"en": "Group posting & scanning",
				"icon": "comment-alt",
				"children": [
					{
						"label": "Đăng nhóm Facebook",
						"en": "Facebook group posting",
						"link": "/auto-dang/dang-nhom/"
					},
					{
						"label": "Hàng đợi Bài chờ đăng",
						"en": "Post queue",
						"link": "/auto-dang/hang-doi-bai/"
					},
					{
						"label": "AI Sáng tạo Content",
						"en": "AI content creation",
						"link": "/auto-dang/ai-sang-tao-noi-dung/"
					},
					{
						"label": "Quét bài",
						"en": "Scan posts",
						"link": "/auto-dang/quet-bai/"
					}
				]
			},
			{
				"label": "Thống kê, lịch sử & nhật ký",
				"en": "Stats, history & logs",
				"link": "/auto-dang/thong-ke-lich-su/",
				"icon": "document"
			},
			{
				"label": "Acc lỗi & Mở lại acc",
				"en": "Account errors & reopening",
				"link": "/auto-dang/acc-loi/",
				"icon": "warning"
			}
		]
	},
	{
		"title": "Auto đăng X",
		"en": "Auto posting on X",
		"items": [
			{
				"label": "Tổng quan Auto đăng X",
				"en": "Auto posting on X overview",
				"link": "/auto-x/tong-quan/",
				"icon": "twitter"
			},
			{
				"label": "Thêm acc X",
				"en": "Add X accounts",
				"link": "/auto-x/them-acc-x/",
				"icon": "add-document"
			},
			{
				"label": "Đăng nhập acc X (cookie)",
				"en": "Log in X accounts (cookie)",
				"link": "/auto-x/dang-nhap-cookie-x/",
				"icon": "approve-check"
			},
			{
				"label": "NordVPN cho acc X",
				"en": "NordVPN for X accounts",
				"link": "/auto-x/nordvpn/",
				"icon": "cloud-download"
			},
			{
				"label": "Tạo trang đăng X",
				"en": "Create an X posting page",
				"link": "/auto-x/tao-trang-dang-x/",
				"icon": "pencil"
			},
			{
				"label": "Thư mục video & nội dung bài",
				"en": "Video folder & post content",
				"link": "/auto-x/noi-dung-bai-x/",
				"icon": "document"
			},
			{
				"label": "Mốc giờ & lịch đăng",
				"en": "Times & schedule",
				"link": "/auto-x/lich-gio-dang-x/",
				"icon": "clock"
			},
			{
				"label": "Kịch bản X",
				"en": "X Scenario",
				"icon": "puzzle",
				"children": [
					{
						"label": "Mẫu và node",
						"en": "Templates and nodes",
						"link": "/auto-x/kich-ban-x-mau-node/"
					},
					{
						"label": "Chọn acc & list kênh riêng",
						"en": "Accounts & personal lists",
						"link": "/auto-x/kich-ban-x-acc-list/"
					},
					{
						"label": "Chạy kịch bản",
						"en": "Run a scenario",
						"link": "/auto-x/kich-ban-x-chay/"
					}
				]
			}
		]
	},
	{
		"title": "Tương tác",
		"en": "Engagement",
		"items": [
			{
				"label": "Tương tác Facebook",
				"en": "Facebook interaction",
				"link": "/tuong-tac/tuong-tac-facebook/",
				"icon": "facebook"
			},
			{
				"label": "Mẫu tương tác",
				"en": "Interaction templates",
				"link": "/tuong-tac/mau-tuong-tac/",
				"icon": "heart"
			},
			{
				"label": "Lịch sử tương tác",
				"en": "Interaction history",
				"link": "/tuong-tac/lich-su-tuong-tac/",
				"icon": "open-book"
			},
			{
				"label": "Tương tác X.com",
				"en": "X.com interaction",
				"link": "/tuong-tac/tuong-tac-x/",
				"icon": "twitter"
			}
		]
	},
	{
		"title": "Trợ lí AI",
		"en": "AI assistant",
		"items": [
			{
				"label": "Giới thiệu Trợ lí AI",
				"en": "Introducing the AI assistant",
				"link": "/tro-ly-ai/gioi-thieu-tro-ly-ai/",
				"icon": "comment-alt"
			},
			{
				"label": "Báo cáo & giám sát lịch đăng",
				"en": "Reports & schedule monitoring",
				"link": "/tro-ly-ai/bao-cao-giam-sat/",
				"icon": "analytics"
			},
			{
				"label": "Lệnh cần xác nhận",
				"en": "Commands needing confirmation",
				"link": "/tro-ly-ai/lenh-can-xac-nhan/",
				"icon": "approve-check-circle"
			},
			{
				"label": "Kết nối Gemini Cookie",
				"en": "Connect Gemini Cookie",
				"link": "/tro-ly-ai/ket-noi-gemini-cookie/",
				"icon": "star"
			},
			{
				"label": "Nối Antigravity (cổng MCP)",
				"en": "Connect Antigravity (MCP port)",
				"link": "/tro-ly-ai/noi-antigravity-mcp/",
				"icon": "server"
			}
		]
	},
	{
		"title": "Cài đặt",
		"en": "Settings",
		"items": [
			{
				"label": "Trang Cài đặt",
				"en": "The Settings page",
				"link": "/cai-dat/tong-quan/",
				"icon": "setting"
			},
			{
				"label": "Trình duyệt & profile",
				"en": "Browser & profile",
				"link": "/cai-dat/trinh-duyet-profile/",
				"icon": "laptop"
			},
			{
				"label": "Giao diện & hiệu năng",
				"en": "Appearance & performance",
				"icon": "moon",
				"children": [
					{
						"label": "Giao diện & số luồng",
						"en": "Appearance & threads",
						"link": "/cai-dat/giao-dien-hieu-nang/"
					},
					{
						"label": "Ẩn trình duyệt",
						"en": "Hide the browser",
						"link": "/cai-dat/an-trinh-duyet/"
					}
				]
			},
			{
				"label": "Windows & tắt máy",
				"en": "Windows & shutdown",
				"icon": "rocket",
				"children": [
					{
						"label": "Khởi động cùng Windows",
						"en": "Start with Windows",
						"link": "/cai-dat/khoi-dong-windows/"
					},
					{
						"label": "Hẹn giờ tắt máy",
						"en": "Shutdown timer",
						"link": "/cai-dat/hen-gio-tat-may/"
					},
					{
						"label": "Cổng MCP",
						"en": "MCP gateway",
						"link": "/cai-dat/cong-mcp/"
					}
				]
			},
			{
				"label": "Cập nhật & giấy phép",
				"en": "Updates & license",
				"icon": "approve-check-circle",
				"children": [
					{
						"label": "Cập nhật & giấy phép",
						"en": "Updates & license",
						"link": "/cai-dat/cap-nhat-giay-phep/"
					},
					{
						"label": "Chuyển máy",
						"en": "Transfer computer",
						"link": "/cai-dat/chuyen-may/"
					}
				]
			}
		]
	},
	{
		"title": "Hỗ trợ",
		"en": "Support",
		"items": [
			{
				"label": "Nhật ký hoạt động",
				"en": "Activity log",
				"link": "/ho-tro/nhat-ky/",
				"icon": "information"
			},
			{
				"label": "Lỗi thường gặp",
				"en": "Troubleshooting",
				"link": "/ho-tro/loi-thuong-gap/",
				"icon": "warning"
			},
			{
				"label": "Liên hệ hỗ trợ",
				"en": "Contact support",
				"link": "/ho-tro/lien-he/",
				"icon": "phone"
			}
		]
	}
];

/** Đường dẫn của một bài theo ngôn ngữ ('en' thêm /en ở đầu). */
export function localizedLink(link, locale) {
	return locale === 'en' ? `/en${link}` : link;
}

/** '/bat-dau/cai-dat/' -> 'bat-dau/cai-dat', '/' -> 'index' (slug của Starlight). */
const toSlug = (link) => link.replace(/^\/|\/$/g, '') || 'index';

/**
 * Cùng mục lục, đổi sang dạng `sidebar` của Starlight — chỉ dùng cho nút
 * Trang trước / Trang sau. Dùng `slug` để Starlight tự trỏ đúng bản ngôn ngữ.
 */
export function toStarlightSidebar(nav = navigation) {
	const entry = (item) => ({ slug: toSlug(item.link), label: item.label, translations: { en: item.en } });
	return nav.map((section) => ({
		label: section.title,
		translations: { en: section.en },
		items: section.items.map((item) =>
			item.children
				? { label: item.label, translations: { en: item.en }, items: item.children.map(entry) }
				: entry(item),
		),
	}));
}

export const SUPPORT_LINK = 'https://www.facebook.com/profile.php?id=100092372321965';
