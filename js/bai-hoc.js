/*
 * Bài học của trang Kiến thức. LESSONS_BASE (4 bài đầu, có slide ảnh) nằm trên một dòng rất dài.
 * Bài mới thêm vào lessonsExtra. Trong đoạn văn: `chữ` thành mã, **chữ** thành in đậm.
 */
const LESSONS_BASE = [{"id": "github", "n": 1, "title": "GitHub từ cơ bản đến quản lý dự án", "tag": "GitHub", "desc": "Hiểu Git, GitHub, branch, Pull Request và cách làm việc an toàn khi lập trình cùng AI.", "slides": ["assets/slides/bai1/01.jpg", "assets/slides/bai1/02.jpg", "assets/slides/bai1/03.jpg", "assets/slides/bai1/04.jpg", "assets/slides/bai1/05.jpg", "assets/slides/bai1/06.jpg", "assets/slides/bai1/07.jpg", "assets/slides/bai1/08.jpg", "assets/slides/bai1/09.jpg", "assets/slides/bai1/10.jpg", "assets/slides/bai1/11.jpg", "assets/slides/bai1/12.jpg", "assets/slides/bai1/13.jpg", "assets/slides/bai1/14.jpg", "assets/slides/bai1/15.jpg", "assets/slides/bai1/16.jpg", "assets/slides/bai1/17.jpg", "assets/slides/bai1/18.jpg", "assets/slides/bai1/19.jpg", "assets/slides/bai1/20.jpg", "assets/slides/bai1/21.jpg", "assets/slides/bai1/22.jpg", "assets/slides/bai1/23.jpg", "assets/slides/bai1/24.jpg", "assets/slides/bai1/25.jpg"], "pdf": "assets/tai-lieu/Bai-1.pdf", "pptx": "assets/tai-lieu/Bai-1.pptx", "recap": ["Git ghi lịch sử thay đổi trên máy; GitHub lưu kho mã nguồn trên Internet và hỗ trợ làm việc nhóm.", "Chu trình cơ bản: sửa code → commit → push; lấy thay đổi về bằng pull.", "GitHub Flow: branch → commit → push → Pull Request → review → merge. Không thử nghiệm trên main.", "Không bao giờ commit mật khẩu, API key, file .env. Lỡ lộ thì thu hồi khóa ngay.", "Lập trình cùng AI: commit điểm an toàn trước, xem git diff sau mỗi lần AI sửa.", "GitHub không phải bản sao lưu duy nhất: luôn có backup độc lập."], "tips": [{"title": "Commit nhỏ, thông điệp rõ ràng", "body": "Mỗi commit chỉ làm một việc, mô tả bằng một câu ngắn. Có lỗi là biết ngay thay đổi nào gây ra.", "code": "git commit -m \"Sửa lỗi tính tổng tiền hóa đơn\""}, {"title": "Xem kỹ trước khi push", "body": "Chạy git status và git diff để chắc chắn không có file .env hay dữ liệu khách hàng.", "code": "git status\ngit diff"}, {"title": "Lưu điểm an toàn trước khi nhờ AI sửa code", "body": "Nếu AI làm hỏng, chỉ cần quay về điểm đã commit.", "code": "git add .\ngit commit -m \"Checkpoint trước khi sửa\""}], "quiz": [{"q": "Câu nào mô tả đúng nhất sự khác nhau giữa Git và GitHub?", "o": ["Git và GitHub là cùng một phần mềm", "Git quản lý phiên bản trên máy; GitHub lưu repository trên Internet và hỗ trợ cộng tác", "GitHub chỉ dùng để chạy website", "Git là dịch vụ trả phí của GitHub"], "a": 1, "why": "Git ghi lại lịch sử thay đổi ngay trên máy, làm việc được cả khi offline. GitHub là nền tảng trực tuyến lưu repository và bổ sung review, Issues, Actions, bảo mật."}, {"q": "Lệnh nào gửi các commit từ máy tính lên GitHub?", "o": ["git pull", "git clone", "git push", "git status"], "a": 2, "why": "git push đẩy commit lên remote. git pull lấy thay đổi về, git clone tải repo về máy, git status xem trạng thái."}, {"q": "Muốn thử một tính năng mới mà không ảnh hưởng nhánh chính, bạn nên làm gì?", "o": ["Sửa thẳng trên nhánh main", "Tạo branch riêng cho tính năng đó", "Xóa repository rồi tạo lại", "Gửi file qua email cho đồng nghiệp"], "a": 1, "why": "Theo GitHub Flow: tạo branch, sửa, commit, push, mở Pull Request rồi mới merge vào main."}, {"q": "Lỡ đẩy API key lên GitHub, việc cần làm ĐẦU TIÊN là gì?", "o": ["Xóa commit đó là đủ", "Đổi tên repository", "Thu hồi hoặc đổi key đó ngay lập tức", "Chuyển repo sang Public"], "a": 2, "why": "Khóa đã lộ thì coi như bị lộ: thu hồi hoặc đổi ngay. Xóa khỏi lịch sử Git không thay thế được việc thu hồi."}, {"q": "File nào khai báo những file Git không theo dõi, ví dụ .env?", "o": ["README.md", ".gitignore", "package.json", "LICENSE"], "a": 1, "why": ".gitignore liệt kê file, thư mục không đưa lên Git như .env, file chứa mật khẩu, thư mục build."}, {"q": "Pull Request dùng để làm gì?", "o": ["Tải toàn bộ repo về máy", "Đề xuất thay đổi từ một nhánh để mọi người xem lại trước khi hợp nhất", "Xóa nhánh cũ", "Đổi mật khẩu GitHub"], "a": 1, "why": "Pull Request mô tả thay đổi từ nhánh nguồn sang nhánh đích, là nơi review và chạy kiểm tra trước khi merge."}, {"q": "Trước khi nhờ AI sửa một đoạn code lớn, nên làm gì?", "o": ["Tắt Git đi cho nhanh", "Commit trạng thái đang chạy tốt làm điểm an toàn", "Xóa file README", "Push thẳng lên main"], "a": 1, "why": "Có điểm an toàn thì nếu AI làm hỏng, bạn quay về ngay. Sau khi AI sửa, xem lại git diff."}, {"q": "Câu nào ĐÚNG về sao lưu?", "o": ["GitHub là bản sao lưu duy nhất cần có", "Nên có bản sao lưu độc lập cho dữ liệu quan trọng", "Không cần sao lưu nếu repo là Private", "Chỉ cần sao lưu một lần khi tạo repo"], "a": 1, "why": "Bộ slide nhấn mạnh: không xem GitHub là bản backup duy nhất; hãy có backup độc lập."}], "sources": [{"t": "GitHub Docs: Tổng quan về Git", "d": "Git là gì, hoạt động ra sao.", "url": "https://docs.github.com/en/get-started/using-git/about-git"}, {"t": "GitHub Docs: Repositories", "d": "Tạo và quản lý repository.", "url": "https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories"}, {"t": "GitHub Docs: Kết nối với GitHub", "d": "Các cách kết nối máy tính với GitHub.", "url": "https://docs.github.com/en/get-started/using-github/connecting-to-github"}, {"t": "GitHub Docs: GitHub Flow", "d": "Quy trình branch – Pull Request – merge.", "url": "https://docs.github.com/en/get-started/using-github/github-flow"}, {"t": "GitHub Docs: GitHub Actions", "d": "Tự động kiểm thử, build, triển khai.", "url": "https://docs.github.com/en/actions"}, {"t": "GitHub Docs: Bảo mật mã nguồn", "d": "Secret scanning, Dependabot, code scanning.", "url": "https://docs.github.com/en/code-security"}, {"t": "Git documentation & sách Pro Git", "d": "Tài liệu gốc của Git, có sách miễn phí.", "url": "https://git-scm.com/doc"}], "readings": []}, {"id": "ai", "n": 2, "title": "AI tạo sinh và cách viết câu lệnh hiệu quả", "tag": "AI", "desc": "AI như ChatGPT, Gemini, Claude hoạt động thế nào, giới hạn ở đâu và cách ra lệnh để có kết quả đúng ý.", "slides": ["assets/slides/bai2/01.jpg", "assets/slides/bai2/02.jpg", "assets/slides/bai2/03.jpg", "assets/slides/bai2/04.jpg", "assets/slides/bai2/05.jpg", "assets/slides/bai2/06.jpg", "assets/slides/bai2/07.jpg", "assets/slides/bai2/08.jpg", "assets/slides/bai2/09.jpg"], "pdf": "assets/tai-lieu/Bai-2.pdf", "pptx": "assets/tai-lieu/Bai-2.pptx", "recap": ["AI tạo sinh tạo ra nội dung mới: văn bản, code, hình ảnh, phân tích.", "AI hoạt động bằng cách dự đoán chữ tiếp theo, nên có thể sai dù viết rất tự tin.", "Prompt tốt có 4 phần: vai trò, bối cảnh, việc cần làm, định dạng kết quả.", "Dán ví dụ mẫu giúp AI làm đúng giọng văn, đúng biểu mẫu.", "Góp ý cụ thể để AI sửa, thay vì hỏi lại từ đầu.", "Không đưa mật khẩu, số tài khoản, dữ liệu cá nhân vào AI; luôn kiểm tra số liệu và quy định."], "tips": [{"title": "Dán ví dụ mẫu vào câu lệnh", "body": "Muốn AI viết đúng giọng văn, đúng mẫu biểu, hãy dán một ví dụ và nói “làm theo mẫu này”.", "code": ""}, {"title": "Góp ý cụ thể thay vì hỏi lại từ đầu", "body": "Nói rõ cần sửa gì: ngắn hơn, thêm bảng, bỏ phần mở đầu. AI giữ phần đã tốt và chỉnh phần còn lại.", "code": ""}], "quiz": [{"q": "AI tạo sinh tạo ra câu trả lời chủ yếu bằng cách nào?", "o": ["Tra cứu một cơ sở dữ liệu đáp án có sẵn", "Dự đoán lần lượt chữ phù hợp tiếp theo dựa trên những gì đã học", "Gọi điện hỏi chuyên gia", "Sao chép nguyên văn một trang web"], "a": 1, "why": "Mô hình ngôn ngữ dự đoán từng chữ tiếp theo, từng chút một, cho đến khi thành câu trả lời hoàn chỉnh."}, {"q": "Vì sao AI đôi khi trả lời sai dù rất tự tin?", "o": ["Vì AI cố tình nói dối", "Vì nó dự đoán nội dung nghe hợp lý, không tự kiểm chứng sự thật", "Vì mạng Internet chậm", "Vì câu hỏi quá ngắn nên AI luôn sai"], "a": 1, "why": "Dự đoán cho ra câu văn trôi chảy nhưng không bảo đảm đúng, nhất là với số liệu và thông tin mới."}, {"q": "Một prompt tốt nên có những phần nào?", "o": ["Càng ngắn càng tốt, một từ là đủ", "Vai trò, bối cảnh, việc cần làm và định dạng kết quả", "Viết hoàn toàn bằng chữ in hoa", "Mật khẩu để AI đăng nhập thay"], "a": 1, "why": "Bốn phần này giúp AI hiểu rõ bạn cần gì, cho ai, và kết quả trông ra sao."}, {"q": "Muốn AI viết đúng giọng văn của công ty, cách hiệu quả nhất là?", "o": ["Dán một ví dụ mẫu và yêu cầu làm theo", "Hỏi lại nhiều lần cùng một câu", "Viết prompt bằng tiếng Anh", "Không thể làm được"], "a": 0, "why": "AI bắt chước ví dụ rất tốt; một mẫu cụ thể hiệu quả hơn mô tả dài dòng."}, {"q": "Kết quả AI chưa đúng ý, bạn nên làm gì tiếp?", "o": ["Xóa cuộc trò chuyện và hỏi lại y hệt", "Góp ý cụ thể điều cần sửa: ngắn hơn, thêm bảng, đổi giọng…", "Bỏ cuộc", "Trả lời “sai rồi” mà không giải thích"], "a": 1, "why": "Góp ý cụ thể giúp AI giữ phần đã tốt và chỉ sửa phần còn thiếu."}, {"q": "Thông tin nào KHÔNG nên đưa vào câu lệnh gửi AI?", "o": ["Mô tả công việc cần làm", "Ví dụ mẫu về giọng văn", "Mật khẩu, số tài khoản, dữ liệu cá nhân khách hàng", "Định dạng kết quả mong muốn"], "a": 2, "why": "Không đưa thông tin nhạy cảm vào AI nếu không thật sự cần và chưa được phép."}, {"q": "AI đưa ra mức thuế suất rất chi tiết. Bạn nên làm gì?", "o": ["Dùng ngay vì AI luôn đúng", "Kiểm tra lại với văn bản chính thức hoặc người có chuyên môn", "Hỏi lại AI đến khi nó đồng ý với mình", "Không bao giờ dùng AI nữa"], "a": 1, "why": "Với số liệu và quy định, luôn đối chiếu nguồn chính thức. AI là bản nháp, quyết định là của bạn."}, {"q": "Việc nào AI tạo sinh làm TỐT nhất?", "o": ["Ký hợp đồng thay bạn", "Làm nhanh bản nháp văn bản, tóm tắt, gợi ý ý tưởng", "Chịu trách nhiệm pháp lý cho quyết định", "Bảo đảm 100% số liệu chính xác"], "a": 1, "why": "AI rất mạnh ở bản nháp, tóm tắt, ý tưởng và code; trách nhiệm cuối cùng vẫn là của con người."}], "sources": [{"t": "Anthropic (Claude): Tổng quan prompt engineering", "d": "Khi nào cần tối ưu prompt, kỹ thuật và bài học tương tác.", "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview"}, {"t": "Anthropic: Best practices for prompt engineering", "d": "Bài viết các nguyên tắc viết prompt chung.", "url": "https://claude.com/blog/best-practices-for-prompt-engineering"}, {"t": "OpenAI: Prompt engineering", "d": "Chiến lược và kỹ thuật viết prompt của OpenAI.", "url": "https://developers.openai.com/api/docs/guides/prompt-engineering"}, {"t": "Google Gemini: Prompt design strategies", "d": "Hướng dẫn viết prompt rõ ràng, cụ thể, có ví dụ.", "url": "https://ai.google.dev/gemini-api/docs/prompting-strategies"}], "readings": [{"tag": "AI", "title": "AI tạo sinh hoạt động như thế nào?", "sum": "Các mô hình như ChatGPT, Gemini, Claude học từ lượng văn bản khổng lồ để dự đoán chữ tiếp theo – từ đó viết bài, trả lời câu hỏi, viết code.", "body": ["AI tạo sinh (generative AI) là loại AI có thể tạo ra nội dung mới: văn bản, hình ảnh, âm thanh, mã lập trình. Các trợ lý trò chuyện phổ biến hiện nay đều thuộc nhóm này.", "Ở mức đơn giản, mô hình ngôn ngữ được huấn luyện trên rất nhiều văn bản để học cách các từ thường đi với nhau. Khi bạn đặt câu hỏi, nó lần lượt dự đoán từ phù hợp tiếp theo, từng chút một, cho đến khi thành câu trả lời hoàn chỉnh.", "Vì hoạt động theo cách dự đoán, AI có thể viết rất trôi chảy nhưng đôi khi vẫn sai, nhất là với số liệu, luật mới hoặc thông tin nó không được cung cấp. Vì vậy với kế toán, thuế, hợp đồng, luôn cần người có chuyên môn kiểm tra lại.", "Cách dùng AI hiệu quả nhất là coi nó như một trợ lý làm nhanh bản nháp: soạn văn bản, tóm tắt tài liệu, gợi ý ý tưởng, viết code – còn quyết định cuối cùng vẫn là của bạn."], "img": "assets/img/ai-chip.jpg"}, {"tag": "AI", "title": "Cách viết câu lệnh (prompt) để AI trả lời đúng ý", "sum": "Một prompt tốt có 4 phần: vai trò, bối cảnh, việc cần làm và định dạng kết quả. Thêm ví dụ mẫu thì càng chính xác.", "body": ["Câu hỏi càng chung chung thì câu trả lời càng chung chung. Thay vì “viết bài về thuế”, hãy nói rõ bạn là ai, viết cho ai đọc, mục đích gì.", "Công thức dễ nhớ: Vai trò (bạn là kế toán trưởng 10 năm kinh nghiệm) – Bối cảnh (khách hàng là hộ kinh doanh mới mở) – Việc cần làm (giải thích các loại thuế phải nộp) – Định dạng (gạch đầu dòng, dưới 300 chữ, giọng thân thiện).", "Nếu có mẫu sẵn, hãy dán vào và nói “viết theo phong cách này”. AI bắt chước ví dụ rất tốt. Khi kết quả chưa đúng ý, đừng hỏi lại từ đầu mà hãy góp ý cụ thể: ngắn hơn, thêm ví dụ, bỏ phần mở đầu.", "Cuối cùng, đừng đưa thông tin nhạy cảm như mật khẩu, số tài khoản hay dữ liệu cá nhân của khách hàng vào câu lệnh nếu không thật sự cần thiết."], "img": "assets/img/minh-hoa-2.jpg"}]}, {"id": "webapp", "n": 3, "title": "Web app cho doanh nghiệp nhỏ", "tag": "Web app", "desc": "Web app là gì, khi nào nên bỏ Excel, tên miền – hosting – SSL và bảo mật cơ bản.", "slides": ["assets/slides/bai3/01.jpg", "assets/slides/bai3/02.jpg", "assets/slides/bai3/03.jpg", "assets/slides/bai3/04.jpg", "assets/slides/bai3/05.jpg", "assets/slides/bai3/06.jpg", "assets/slides/bai3/07.jpg", "assets/slides/bai3/08.jpg"], "pdf": "assets/tai-lieu/Bai-3.pdf", "pptx": "assets/tai-lieu/Bai-3.pptx", "recap": ["Web app chạy trên trình duyệt, không cần cài, nhiều người dùng chung một dữ liệu.", "Nên bỏ Excel khi số liệu lệch, tổng hợp tốn giờ, khó phân quyền, cần xem trên điện thoại.", "Bắt đầu nhỏ: số hóa một quy trình trước, rồi mở rộng.", "Tên miền là địa chỉ, hosting là nơi đặt dữ liệu, SSL là ổ khóa mã hóa (https).", "Đăng ký tên miền bằng tài khoản của chính bạn và bật tự động gia hạn.", "Bảo mật cơ bản: mật khẩu mạnh, xác thực 2 lớp, phân quyền, sao lưu 3-2-1."], "tips": [{"title": "Sao lưu theo quy tắc 3-2-1", "body": "Giữ 3 bản dữ liệu, trên 2 loại thiết bị, 1 bản ở nơi khác. Định kỳ thử khôi phục một lần.", "code": ""}, {"title": "Bật xác thực hai lớp cho tài khoản quan trọng", "body": "Email, GitHub, hosting, tên miền và ngân hàng nên bật xác thực hai lớp.", "code": ""}, {"title": "Đặt tên file theo năm-tháng-ngày", "body": "Thư mục sẽ tự sắp xếp đúng thứ tự thời gian, tìm lại rất nhanh.", "code": "2026-12-21_Bao-gia_Khach-A.pdf"}], "quiz": [{"q": "Điểm khác biệt lớn nhất của web app so với phần mềm cài máy?", "o": ["Web app chỉ dùng được khi không có Internet", "Web app mở bằng trình duyệt, không cần cài, nhiều người dùng chung dữ liệu", "Web app không lưu được dữ liệu", "Web app chỉ chạy trên điện thoại"], "a": 1, "why": "Web app chạy ngay trên trình duyệt, cập nhật một lần là mọi người dùng bản mới."}, {"q": "Dấu hiệu nào cho thấy nên chuyển từ Excel sang phần mềm?", "o": ["Chỉ có một người dùng một file nhỏ", "Nhiều người giữ nhiều bản file, số liệu lệch nhau", "File Excel có màu đẹp", "Máy tính mới mua"], "a": 1, "why": "Nhiều bản file, tổng hợp tốn thời gian, khó phân quyền là lúc nên có phần mềm."}, {"q": "Cách bắt đầu số hóa hợp lý nhất là?", "o": ["Làm tất cả mọi quy trình cùng lúc", "Chọn một quy trình tốn thời gian nhất để số hóa trước", "Bỏ hẳn Excel ngay hôm nay", "Chờ đến khi có ngân sách lớn"], "a": 1, "why": "Bắt đầu nhỏ giúp thấy hiệu quả nhanh và ít rủi ro."}, {"q": "Hosting là gì?", "o": ["Địa chỉ web khách gõ vào trình duyệt", "Nơi lưu trữ file và dữ liệu của website", "Biểu tượng ổ khóa trên trình duyệt", "Phần mềm diệt virus"], "a": 1, "why": "Tên miền là địa chỉ, hosting là nơi đặt dữ liệu, SSL là ổ khóa."}, {"q": "Biểu tượng ổ khóa và địa chỉ https cho biết điều gì?", "o": ["Website miễn phí", "Website có chứng chỉ SSL, dữ liệu truyền đi được mã hóa", "Website không có quảng cáo", "Website chỉ dành cho thành viên"], "a": 1, "why": "SSL mã hóa dữ liệu giữa trình duyệt và máy chủ; trang thiếu SSL bị cảnh báo không an toàn."}, {"q": "Nên đăng ký tên miền thế nào cho an toàn?", "o": ["Nhờ người quen đứng tên hộ", "Bằng tài khoản của chính bạn và bật tự động gia hạn", "Không cần gia hạn", "Đổi tên miền mỗi năm"], "a": 1, "why": "Tên miền hết hạn có thể bị người khác đăng ký mất, kéo theo cả thương hiệu."}, {"q": "Quy tắc sao lưu 3-2-1 là gì?", "o": ["3 mật khẩu, 2 email, 1 điện thoại", "3 bản dữ liệu, trên 2 loại thiết bị, 1 bản để ở nơi khác", "Sao lưu 3 lần mỗi ngày", "3 người cùng giữ 1 file"], "a": 1, "why": "Và nhớ thử khôi phục: bản sao lưu chưa thử khôi phục thì chưa chắc dùng được."}, {"q": "Khi một nhân viên nghỉ việc, nên làm gì với tài khoản của họ?", "o": ["Để nguyên cho tiện", "Khóa tài khoản ngay trong ngày", "Đưa mật khẩu cho người mới dùng chung", "Xóa toàn bộ dữ liệu công ty"], "a": 1, "why": "Phân quyền đúng việc và khóa tài khoản kịp thời là nguyên tắc bảo mật cơ bản."}], "sources": [{"t": "MDN: What is a domain name?", "d": "Tên miền là gì, hoạt động ra sao.", "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name"}, {"t": "MDN: What is a web server?", "d": "Máy chủ web, hosting tĩnh và động.", "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_web_server"}, {"t": "Let’s Encrypt: How it works", "d": "Chứng chỉ SSL miễn phí và cách HTTPS được cấp.", "url": "https://letsencrypt.org/how-it-works/"}, {"t": "OWASP Top 10 (2025)", "d": "Danh sách rủi ro bảo mật web phổ biến nhất.", "url": "https://owasp.org/Top10/2025/0x00_2025-Introduction/"}], "readings": [{"tag": "Web app", "title": "Web app là gì? Khác gì website và phần mềm cài máy", "sum": "Web app là phần mềm chạy ngay trên trình duyệt: không cần cài đặt, mở được trên máy tính lẫn điện thoại, dữ liệu dùng chung cho cả nhóm.", "body": ["Website thông thường chủ yếu để đọc: giới thiệu công ty, đăng bài viết, bảng giá. Phần mềm cài máy (như các phần mềm kế toán đời cũ) thì làm được nhiều việc nhưng phải cài trên từng máy, dữ liệu nằm riêng ở máy đó.", "Web app nằm ở giữa: bạn mở bằng trình duyệt như mở một trang web, nhưng bên trong là một phần mềm thật sự – nhập liệu, tính toán, lưu trữ, phân quyền, xuất báo cáo. Gmail, Google Sheets hay các phần mềm bán hàng online đều là web app.", "Ưu điểm lớn nhất với doanh nghiệp nhỏ: không phải cài đặt, cập nhật một lần là mọi người dùng bản mới, làm việc ở đâu cũng được, và nhiều người cùng xem một dữ liệu thay vì gửi qua lại hàng chục file.", "Nếu công việc của bạn đang xoay quanh vài file Excel được nhiều người cùng sửa, đó thường là dấu hiệu nên chuyển thành một web app nhỏ."], "img": "assets/img/hero.jpg"}, {"tag": "Chuyển đổi số", "title": "Khi nào nên chuyển từ Excel sang phần mềm riêng?", "sum": "Excel rất tốt để bắt đầu, nhưng khi nhiều người cùng sửa, số liệu bắt đầu lệch và việc tổng hợp tốn hàng giờ, đó là lúc nên có phần mềm.", "body": ["Excel linh hoạt, ai cũng biết dùng, nên hầu hết doanh nghiệp đều bắt đầu từ đây. Vấn đề chỉ xuất hiện khi quy mô tăng lên.", "Năm dấu hiệu nên chuyển: nhiều người giữ nhiều bản file khác nhau; mất thời gian gộp số liệu cuối tháng; công thức bị ai đó sửa nhầm mà không biết; khó phân quyền ai được xem, ai được sửa; và cần xem số liệu trên điện thoại khi đi ra ngoài.", "Phần mềm riêng không có nghĩa là bỏ Excel. Một web app tốt vẫn cho nhập dữ liệu từ Excel và xuất báo cáo ra Excel, chỉ là phần lưu trữ, tính toán và phân quyền được làm chặt chẽ hơn.", "Hãy bắt đầu nhỏ: chọn một quy trình gây mất thời gian nhất (bảng lương, công nợ, kho, hợp đồng) và số hóa nó trước. Khi đã quen, mở rộng dần sang các phần khác."], "img": "assets/img/minh-hoa-8.jpg"}, {"tag": "Web app", "title": "Tên miền, hosting và SSL: hiểu đúng trước khi làm web", "sum": "Tên miền là địa chỉ, hosting là mảnh đất đặt nhà, SSL là ổ khóa bảo vệ. Thiếu một trong ba, website không thể hoạt động an toàn.", "body": ["Tên miền (domain) là địa chỉ khách gõ vào trình duyệt, ví dụ tencongty.com. Bạn thuê tên miền theo năm và cần gia hạn đúng hạn, nếu không người khác có thể đăng ký mất.", "Hosting là nơi lưu trữ các file và dữ liệu của website, giống như mảnh đất để xây nhà. Website giới thiệu đơn giản có thể dùng hosting rất rẻ hoặc miễn phí; web app có cơ sở dữ liệu và nhiều người dùng thì cần gói mạnh hơn.", "SSL là chứng chỉ bảo mật, thể hiện bằng biểu tượng ổ khóa và địa chỉ bắt đầu bằng https. Nó mã hóa dữ liệu giữa trình duyệt và máy chủ, và trình duyệt sẽ cảnh báo “không an toàn” với trang không có SSL.", "Lời khuyên: đăng ký tên miền bằng tài khoản của chính bạn, giữ thông tin đăng nhập cẩn thận, và bật tự động gia hạn để không bao giờ mất địa chỉ đã xây dựng thương hiệu."], "img": "assets/img/minh-hoa-5.jpg"}, {"tag": "Bảo mật", "title": "Bảo mật cơ bản cho web app của doanh nghiệp nhỏ", "sum": "Mật khẩu mạnh, xác thực hai lớp, phân quyền rõ ràng và sao lưu định kỳ là bốn việc đơn giản giúp tránh phần lớn sự cố.", "body": ["Phần lớn sự cố mất dữ liệu ở doanh nghiệp nhỏ không đến từ tin tặc tinh vi mà từ những lỗi rất cơ bản: mật khẩu dễ đoán, dùng chung một tài khoản, hoặc không có bản sao lưu.", "Việc đầu tiên: mỗi người một tài khoản riêng, mật khẩu đủ dài và không dùng lại ở nơi khác. Nếu phần mềm hỗ trợ xác thực hai lớp (mã gửi về điện thoại hoặc ứng dụng xác thực), hãy bật ngay.", "Thứ hai: phân quyền theo đúng công việc. Nhân viên nhập liệu không cần quyền xóa dữ liệu, cộng tác viên không cần xem báo cáo lương. Khi có người nghỉ việc, khóa tài khoản của họ trong ngày.", "Thứ ba: sao lưu định kỳ và thử khôi phục ít nhất một lần. Một bản sao lưu chưa từng được thử khôi phục thì chưa chắc đã dùng được khi cần."], "img": "assets/img/minh-hoa-6.jpg"}]}, {"id": "web", "n": 4, "title": "Lập trình web cơ bản: HTML, CSS, JavaScript, JSON", "tag": "Lập trình", "desc": "Bốn khái niệm nền tảng của mọi trang web, giúp bạn mô tả yêu cầu rõ ràng khi làm web hoặc nhờ AI viết code.", "slides": ["assets/slides/bai4/01.jpg", "assets/slides/bai4/02.jpg", "assets/slides/bai4/03.jpg", "assets/slides/bai4/04.jpg", "assets/slides/bai4/05.jpg", "assets/slides/bai4/06.jpg", "assets/slides/bai4/07.jpg"], "pdf": "assets/tai-lieu/Bai-4.pdf", "pptx": "assets/tai-lieu/Bai-4.pptx", "recap": ["HTML dựng khung nội dung: tiêu đề, đoạn văn, ảnh, nút, ô nhập.", "CSS lo phần trình bày: màu sắc, phông chữ, bố cục, hiển thị trên điện thoại.", "JavaScript xử lý tương tác: bấm nút, tính toán, lọc, gửi dữ liệu.", "JSON là định dạng dữ liệu tên – giá trị, dùng để trao đổi giữa các phần mềm.", "Mô tả yêu cầu theo 3 lớp (màn hình – giao diện – xử lý) giúp làm đúng ý.", "Công cụ khởi đầu: trình duyệt + F12, VS Code, Git/GitHub."], "tips": [{"title": "Nhấn F12 để \"soi\" mọi trang web", "body": "Trên Chrome, Edge: F12 mở công cụ nhà phát triển, xem HTML, CSS và lỗi JavaScript của trang.", "code": "F12   (Mac: Cmd + Option + I)"}, {"title": "Mở lại tab vừa lỡ tay đóng", "body": "Trên Chrome, Edge, Firefox: nhấn để mở lại tab vừa đóng.", "code": "Ctrl + Shift + T   (Mac: Cmd + Shift + T)"}], "quiz": [{"q": "Phần nào của trang web phụ trách màu sắc, phông chữ và bố cục?", "o": ["HTML", "CSS", "JavaScript", "JSON"], "a": 1, "why": "CSS lo phần trình bày; HTML dựng khung, JavaScript xử lý, JSON là dữ liệu."}, {"q": "HTML dùng để làm gì?", "o": ["Mã hóa mật khẩu", "Dựng khung nội dung: tiêu đề, đoạn văn, ảnh, nút, ô nhập", "Tính toán tổng tiền", "Lưu trữ tên miền"], "a": 1, "why": "HTML cho trình duyệt biết trên trang có những thành phần nào."}, {"q": "Khi bấm nút \"Tính tổng\", phần nào xử lý phép tính?", "o": ["HTML", "CSS", "JavaScript", "Ảnh nền"], "a": 2, "why": "Mọi thứ “động” trên trang như tính toán, lọc, gửi dữ liệu đều do JavaScript."}, {"q": "JSON thường được dùng để làm gì?", "o": ["Thiết kế logo", "Lưu và trao đổi dữ liệu dạng tên – giá trị giữa các phần mềm", "Tăng tốc Internet", "Diệt virus"], "a": 1, "why": "JSON đơn giản, dễ đọc và được hầu hết ngôn ngữ, hệ thống hỗ trợ."}, {"q": "Đâu là một đoạn JSON hợp lệ?", "o": ["{ \"khach\": \"Công ty A\", \"tong\": 12500000 }", "<khach>Công ty A</khach>", "khach = Công ty A;", "h1 { color: red; }"], "a": 0, "why": "JSON dùng ngoặc nhọn, tên trường trong dấu nháy kép, cặp tên – giá trị cách nhau bằng dấu hai chấm."}, {"q": "Muốn xem HTML, CSS và lỗi JavaScript của một trang web, bạn nhấn phím gì trên Chrome/Edge (Windows)?", "o": ["F1", "F5", "F12", "Esc"], "a": 2, "why": "F12 mở công cụ nhà phát triển của trình duyệt."}, {"q": "Cách mô tả yêu cầu web app rõ ràng nhất là?", "o": ["“Làm cho tôi một app đẹp”", "Mô tả theo 3 lớp: màn hình/ô nhập, giao diện mong muốn, bấm vào thì xử lý gì", "Gửi tên một app nổi tiếng và nói “làm giống vậy”", "Không cần mô tả, người làm sẽ tự biết"], "a": 1, "why": "Mô tả rõ ba lớp giúp người làm web hay AI làm đúng ý ngay từ đầu."}, {"q": "VS Code là gì?", "o": ["Một trình duyệt web", "Trình soạn thảo code miễn phí", "Một ngôn ngữ lập trình", "Một dịch vụ hosting"], "a": 1, "why": "VS Code là trình soạn thảo code miễn phí, dùng được cùng Git và các trợ lý AI."}], "sources": [{"t": "MDN: Learn web development", "d": "Chương trình học web miễn phí, từ người mới đến thành thạo.", "url": "https://developer.mozilla.org/en-US/docs/Learn"}, {"t": "MDN: Core learning modules", "d": "HTML, CSS, JavaScript theo từng mô-đun.", "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core"}, {"t": "MDN: Working with JSON", "d": "Đọc, ghi và dùng dữ liệu JSON.", "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON"}, {"t": "MDN Curriculum", "d": "Lộ trình kỹ năng cho lập trình viên web.", "url": "https://developer.mozilla.org/en-US/curriculum/"}], "readings": [{"tag": "Lập trình", "title": "HTML, CSS, JavaScript: ba viên gạch của mọi trang web", "sum": "HTML dựng khung, CSS trang trí, JavaScript làm cho trang “sống”. Hiểu ba thứ này giúp bạn trao đổi với người làm web dễ hơn nhiều.", "body": ["HTML là bộ khung: nó cho trình duyệt biết đâu là tiêu đề, đâu là đoạn văn, hình ảnh, nút bấm, ô nhập liệu. Giống như phần móng và tường của một ngôi nhà.", "CSS là phần trang trí: màu sắc, phông chữ, khoảng cách, bố cục, và cách trang tự co giãn cho vừa màn hình điện thoại. Cùng một khung HTML, đổi CSS là trang có thể trông khác hẳn.", "JavaScript là phần xử lý: bấm nút thì làm gì, tính tổng tiền ra sao, lọc danh sách, gửi dữ liệu lên máy chủ. Mọi thứ “động” trên trang web đều do JavaScript đảm nhận.", "Khi bạn đặt làm một web app, hãy mô tả theo ba lớp này: cần những màn hình và ô nhập nào (HTML), muốn trông thế nào (CSS), và bấm vào thì phải xử lý gì (JavaScript). Yêu cầu sẽ rõ ràng hơn rất nhiều."], "img": "assets/img/minh-hoa-7.jpg"}, {"tag": "Lập trình", "title": "JSON là gì và vì sao web app nào cũng dùng", "sum": "JSON là cách ghi dữ liệu dạng “tên – giá trị” đơn giản, dễ đọc cho cả người lẫn máy, là ngôn ngữ chung để các phần mềm trao đổi dữ liệu.", "body": ["JSON (JavaScript Object Notation) ghi dữ liệu thành từng cặp tên và giá trị, ví dụ: tên khách hàng, số điện thoại, tổng tiền. Nhiều cặp gom lại thành một bản ghi, nhiều bản ghi gom thành một danh sách.", "Vì cấu trúc đơn giản, JSON được gần như mọi ngôn ngữ lập trình và mọi hệ thống hiểu được. Khi web app gửi dữ liệu lên máy chủ, khi phần mềm kết nối với hóa đơn điện tử hay ngân hàng, dữ liệu thường đi dưới dạng JSON.", "Với người dùng, JSON còn là cách sao lưu và chuyển dữ liệu rất tiện: một file JSON có thể chứa toàn bộ danh mục khách hàng, chứng từ hay cấu hình của phần mềm, và nhập lại sang máy khác chỉ trong vài giây.", "Nói ngắn gọn: nếu HTML là khung nhà thì JSON là “thùng hàng” chở dữ liệu qua lại giữa các phần mềm."], "img": "assets/img/minh-hoa-1.jpg"}]}];

/* BAI_HOC_START */
const capNhat = 'Cập nhật 23/12/2026';
const lessonsExtra = [
  {
    id: 'live-server', n: 5, title: 'Live Server: sửa file, trang tự cập nhật', tag: 'Live Server',
    desc: 'Tiện ích miễn phí của VS Code, giúp bạn xem trang web đang làm ngay trên máy và tự tải lại mỗi khi lưu file.',
    soDo: [
      { t: 'Bạn lưu file', d: 'Nhấn Ctrl + S trong VS Code' },
      { t: 'Live Server nhận ra', d: 'Nó theo dõi thư mục đang mở' },
      { t: 'Trình duyệt tải lại', d: 'Bạn thấy kết quả ngay' }
    ],
    phan: [
      { h: 'Vì sao không bấm đúp vào file cho nhanh?', p: [
        'Bấm đúp vào `index.html` thì trang vẫn mở, nhưng địa chỉ bắt đầu bằng `file://`. Ở chế độ này trình duyệt chặn một số việc, chẳng hạn đọc file JSON bằng JavaScript. Trang có thể hỏng dù mã của bạn không sai.',
        'Live Server mở trang qua `http://`, giống cách khách xem trang thật. Nó còn tự tải lại trang khi bạn lưu file, nên đỡ phải bấm F5 hàng trăm lần một ngày.' ] },
      { h: 'Cài và chạy lần đầu', ds: [
        'Mở VS Code, bấm Ctrl + Shift + X để vào phần tiện ích, tìm “Live Server” của tác giả Ritwick Dey rồi bấm Install.',
        'Chọn File, Open Folder và mở **cả thư mục** dự án, đừng chỉ mở một file lẻ.',
        'Bấm chuột phải vào `index.html`, chọn Open with Live Server. Hoặc bấm Go Live ở góc dưới bên phải.',
        'Sửa một chữ, bấm Ctrl + S và nhìn trình duyệt tự đổi.' ] },
      { h: 'Xem thử trên điện thoại', p: [
        'Cho điện thoại dùng chung Wi-Fi với máy tính. Trên máy tính, mở Command Prompt, gõ `ipconfig` để xem dòng IPv4 Address. Trên điện thoại, mở địa chỉ đó kèm số cổng, ví dụ `http://192.168.1.20:5500`.',
        'Nếu điện thoại không mở được, thường là do tường lửa của Windows đang chặn.' ] },
      { h: 'Những gì Live Server không làm được', p: [
        'Live Server chỉ chạy trên máy của bạn. Tắt máy là hết, và người ở nơi khác không xem được. Địa chỉ `127.0.0.1` nghĩa là “chính máy này”, nên gửi link đó cho khách thì khách chỉ thấy lỗi.',
        'Nó cũng không chạy được mã phía máy chủ như PHP hay lưu dữ liệu giúp bạn. Khi trang đã ưng ý, hãy đưa lên Vercel, Netlify hoặc Cloudflare để có link thật.' ] }
    ],
    thu: [
      { ten: 'Cài đặt', lenh: 'ext install ritwickdey.liveserver', kq: 'Mở ô Quick Open bằng Ctrl + P, dán dòng trên rồi nhấn Enter.\nVS Code mở trang tiện ích, bạn bấm Install.' },
      { ten: 'Đổi cổng', lenh: '// .vscode/settings.json\n{\n  "liveServer.settings.port": 4500\n}', kq: 'Lần chạy sau, trang mở ở http://127.0.0.1:4500\nHữu ích khi cổng 5500 đang có chương trình khác dùng.' },
      { ten: 'Không dùng VS Code', lenh: 'python -m http.server 5500', kq: 'Serving HTTP on :: port 5500 (http://[::]:5500/) ...\n\nXem được trang nhưng không tự tải lại. Nhấn Ctrl + C để dừng.' }
    ],
    recap: [
      'Live Server mở trang qua http:// ngay trên máy, giống trang thật hơn là bấm đúp vào file.',
      'Mỗi lần lưu file, trình duyệt tự tải lại.',
      'Hãy mở cả thư mục dự án trong VS Code, không mở một file lẻ.',
      'Địa chỉ 127.0.0.1 chỉ dùng được trên chính máy của bạn.',
      'Điện thoại chung Wi-Fi có thể xem qua địa chỉ IPv4 của máy tính.',
      'Muốn khách xem được, phải đưa trang lên dịch vụ lưu trữ web.'
    ],
    tips: [
      { title: 'Phím tắt bật và tắt', body: 'Nhấn liên tiếp hai tổ hợp phím để bật. Đổi O thành C ở tổ hợp sau để tắt.', code: 'Alt + L, rồi Alt + O' },
      { title: 'Sửa rồi mà trang không đổi?', body: 'Kiểm tra bạn đã lưu file chưa (tên file có dấu chấm tròn là chưa lưu). Sau đó thử tải lại và bỏ qua bộ nhớ đệm.', code: 'Ctrl + F5' }
    ],
    quiz: [
      { q: 'Live Server giúp gì khi bạn làm web?', o: ['Viết mã thay bạn', 'Tự tải lại trang khi bạn lưu file', 'Đăng trang lên Internet', 'Sao lưu mã nguồn'], a: 1, why: 'Live Server mở trang trên máy bạn và tự tải lại khi file thay đổi.' },
      { q: 'Bạn gửi link http://127.0.0.1:5500 cho khách. Khách sẽ thấy gì?', o: ['Trang của bạn, nhưng chậm', 'Trang của bạn, thiếu ảnh', 'Màn hình đăng nhập', 'Báo lỗi không kết nối được'], a: 3, why: '127.0.0.1 luôn trỏ về chính máy đang mở nó, tức là máy của khách chứ không phải máy bạn.' },
      { q: 'Địa chỉ bắt đầu bằng file:// cho biết điều gì?', o: ['Trang được mở thẳng từ ổ đĩa', 'Trang đã được mã hóa', 'Trang đang chạy trên Vercel', 'Trang bị nhiễm virus'], a: 0, why: 'Bấm đúp vào file HTML thì trình duyệt mở bằng file://, và một số tính năng bị chặn.' },
      { q: 'Nên mở gì trong VS Code trước khi bấm Go Live?', o: ['Chỉ file index.html', 'File ảnh lớn nhất', 'Cả thư mục dự án', 'Trang chủ của Google'], a: 2, why: 'Mở cả thư mục thì Live Server mới tìm được CSS, ảnh và JavaScript của trang.' },
      { q: 'Điện thoại muốn xem trang đang chạy trên máy tính thì cần gì?', o: ['Cài VS Code trên điện thoại', 'Dùng chung mạng Wi-Fi với máy tính', 'Mua tên miền', 'Cắm cáp USB'], a: 1, why: 'Hai máy chung mạng thì điện thoại mở được địa chỉ IPv4 của máy tính kèm số cổng.' },
      { q: 'Số 5500 trong http://127.0.0.1:5500 là gì?', o: ['Số người đang xem', 'Dung lượng trang', 'Số cổng của chương trình', 'Phiên bản Live Server'], a: 2, why: 'Một máy chạy được nhiều chương trình mạng cùng lúc, số cổng để phân biệt chúng.' },
      { q: 'Bạn sửa chữ nhưng trình duyệt không đổi. Nên kiểm tra gì trước?', o: ['File đã được lưu chưa', 'Tên miền còn hạn không', 'Máy in có bật không', 'Đã trả phí Live Server chưa'], a: 0, why: 'Live Server chỉ tải lại khi file được lưu. Quên bấm Ctrl + S là lỗi hay gặp nhất.' },
      { q: 'Việc nào Live Server KHÔNG làm được?', o: ['Mở trang HTML', 'Hiển thị ảnh trong thư mục', 'Tải lại khi sửa CSS', 'Chạy mã PHP'], a: 3, why: 'PHP cần máy chủ riêng để chạy. Live Server chỉ gửi file có sẵn tới trình duyệt.' }
    ],
    sources: [
      { t: 'Live Server trên VS Code Marketplace', d: 'Trang cài đặt chính thức của tiện ích.', url: 'https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer' },
      { t: 'Live Server: câu hỏi thường gặp', d: 'Cách đổi cấu hình và xem trên điện thoại.', url: 'https://github.com/ritwickdey/vscode-live-server/blob/master/docs/faqs.md' },
      { t: 'MDN: Set up a local testing server', d: 'Vì sao cần máy chủ thử nghiệm và các cách khác để chạy.', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Tools_and_setup/set_up_a_local_testing_server' }
    ]
  },
  {
    id: 'graphify', n: 6, title: 'Graphify: vẽ bản đồ cho mã nguồn', tag: 'Graphify',
    desc: 'Công cụ mã nguồn mở đọc cả dự án rồi vẽ thành sơ đồ liên kết, để bạn và trợ lý AI hiểu nhanh phần nào nối với phần nào.',
    soDo: [
      { t: 'Thư mục dự án', d: 'Mã nguồn, tài liệu, ảnh' },
      { t: 'Graphify đọc', d: 'Tìm hàm, file và liên kết' },
      { t: 'Sơ đồ tri thức', d: 'Xem bằng mắt hoặc đặt câu hỏi' },
      { t: 'Trợ lý AI dùng', d: 'Đỡ phải mở lại từng file' }
    ],
    phan: [
      { h: 'Vấn đề Graphify giải quyết', p: [
        'Dự án lớn dần lên vài trăm file. Bạn muốn sửa cách tính giảm giá nhưng không nhớ có bao nhiêu chỗ đang dùng nó. Trợ lý AI cũng vậy: mỗi phiên mới, nó lại phải tìm và đọc file từ đầu.',
        'Graphify đọc dự án một lần và lưu lại thành **sơ đồ tri thức**: mỗi hàm, file hay khái niệm là một điểm, mỗi mối liên hệ là một đường nối. Sau đó bạn hỏi trên sơ đồ thay vì lục từng file.' ] },
      { h: 'Cài đặt', p: [
        'Bạn cần Python từ 3.11.5 đến 3.14 và công cụ `uv`. Trên Windows, cài uv bằng `winget install astral-sh.uv`.',
        'Tên gói cài đặt là `graphifyy`, có **hai chữ y**. Các gói khác tên gần giống trên kho Python không phải của nhóm làm Graphify. Cài xong thì lệnh để chạy vẫn là `graphify`.' ] },
      { h: 'Bạn nhận được gì', ds: [
        '`graph.html`: sơ đồ mở bằng trình duyệt, bấm vào từng điểm để xem, lọc và tìm kiếm.',
        '`GRAPH_REPORT.md`: bản tóm tắt các phần quan trọng nhất và những mối liên hệ đáng chú ý.',
        '`graph.json`: dữ liệu đầy đủ, để hỏi lại bất cứ lúc nào mà không cần đọc lại dự án.' ],
        p2: ['Mỗi đường nối có nhãn. `EXTRACTED` nghĩa là đọc thấy rõ trong mã. `INFERRED` nghĩa là Graphify suy ra, nên bạn cần kiểm tra lại trước khi tin.'] },
      { h: 'Dữ liệu của bạn đi đâu?', p: [
        'Phần **mã nguồn** được phân tích ngay trên máy, không gửi đi đâu và không tốn tiền gọi AI.',
        'Phần **tài liệu, PDF, ảnh, video** thì khác: Graphify nhờ mô hình AI của trợ lý bạn đang dùng để hiểu nội dung. Vì vậy đừng để hợp đồng hay dữ liệu khách hàng trong thư mục trước khi chạy, nếu bạn không muốn chúng được gửi tới dịch vụ AI.' ] },
      { h: 'Khi nào chưa cần', p: [
        'Trang giới thiệu chỉ có vài file thì đọc thẳng còn nhanh hơn. Graphify đáng dùng khi bạn nhận một dự án lạ, sửa phần dùng chung ở nhiều nơi, hoặc quay lại dự án cũ sau vài tháng.' ] }
    ],
    thu: [
      { ten: 'Cài', lenh: 'uv tool install graphifyy\ngraphify install', kq: 'Dòng 1 cài công cụ.\nDòng 2 gắn Graphify vào Claude Code (mặc định).\n\nDùng Cursor thì thay dòng 2 bằng: graphify cursor install' },
      { ten: 'Vẽ sơ đồ', lenh: '/graphify .', kq: 'Gõ trong khung chat của trợ lý AI. Kết quả nằm ở:\n\ngraphify-out/\n├── graph.html\n├── GRAPH_REPORT.md\n└── graph.json' },
      { ten: 'Hỏi một phần', lenh: 'graphify explain "tinhGiamGia"', kq: 'Node: tinhGiamGia\n  Source:    don-hang.js L42\n\nConnections (3):\n  <-- taoDonHang  [calls] [EXTRACTED]\n  <-- inHoaDon    [calls] [EXTRACTED]\n  --> bangGia     [uses]  [INFERRED]' },
      { ten: 'Tìm đường nối', lenh: 'graphify path "inHoaDon" "bangGia"', kq: 'Shortest path (2 hops):\n  inHoaDon --calls--> tinhGiamGia --uses--> bangGia\n\nNghĩa là sửa bangGia có thể làm hóa đơn in ra thay đổi.' }
    ],
    recap: [
      'Graphify biến dự án thành sơ đồ các phần và mối liên hệ giữa chúng.',
      'Gói cài đặt đúng tên là graphifyy (hai chữ y), lệnh chạy là graphify.',
      'Kết quả gồm graph.html để xem, GRAPH_REPORT.md để đọc và graph.json để hỏi.',
      'EXTRACTED là đọc thấy trong mã, INFERRED là suy ra và cần kiểm tra lại.',
      'Mã nguồn được xử lý trên máy; tài liệu và ảnh được gửi qua mô hình AI.',
      'Dự án nhỏ vài file thì chưa cần đến Graphify.'
    ],
    tips: [
      { title: 'Hỏi trước khi sửa phần dùng chung', body: 'Trước khi đổi một hàm, xem những nơi nào đang gọi nó để khỏi làm hỏng chỗ khác.', code: 'graphify explain "tenHam"' },
      { title: 'Đọc báo cáo trước, xem sơ đồ sau', body: 'Sơ đồ của dự án lớn rất rối mắt. Mở GRAPH_REPORT.md để biết các phần chính rồi mới tìm chúng trong graph.html.', code: '' }
    ],
    quiz: [
      { q: 'Graphify tạo ra thứ gì từ dự án của bạn?', o: ['Một trang web bán hàng', 'Một bản sao lưu', 'Sơ đồ các phần và mối liên hệ', 'Bộ ảnh minh họa'], a: 2, why: 'Mỗi hàm, file hay khái niệm là một điểm; các mối liên hệ là đường nối giữa chúng.' },
      { q: 'Tên gói cài đặt chính thức là gì?', o: ['graphifyy', 'graphify-ai', 'graphify', 'pygraphify'], a: 0, why: 'Gói tên graphifyy, có hai chữ y. Các gói tên gần giống không thuộc nhóm làm Graphify.' },
      { q: 'Nhãn INFERRED trên một đường nối nhắc bạn điều gì?', o: ['Mã đang bị lỗi', 'Đường nối này đã cũ', 'Phải trả phí để xem', 'Đây là suy luận, cần kiểm tra lại'], a: 3, why: 'EXTRACTED là đọc thấy rõ trong mã. INFERRED là suy ra nên có thể sai.' },
      { q: 'Muốn xem sơ đồ bằng mắt, bạn mở file nào?', o: ['graph.json', 'graph.html', 'README.md', 'package.json'], a: 1, why: 'graph.html mở bằng trình duyệt, bấm được vào từng điểm.' },
      { q: 'Phần nào được phân tích hoàn toàn trên máy bạn?', o: ['Mã nguồn', 'File PDF', 'Ảnh chụp', 'Tài liệu Word'], a: 0, why: 'Mã nguồn được đọc tại chỗ. Tài liệu và ảnh cần mô hình AI để hiểu nội dung.' },
      { q: 'Trước khi chạy Graphify trong thư mục có hợp đồng khách hàng, bạn nên làm gì?', o: ['Đổi tên thư mục', 'Tắt màn hình', 'Chuyển các hợp đồng ra chỗ khác', 'Cài thêm phông chữ'], a: 2, why: 'Nội dung tài liệu có thể được gửi tới mô hình AI, nên hãy tách dữ liệu riêng tư ra trước.' },
      { q: 'Trường hợp nào Graphify hữu ích nhất?', o: ['Trang chỉ có 2 file', 'Nhận dự án lạ có hàng trăm file', 'Viết email cho khách', 'Đổi màu một nút bấm'], a: 1, why: 'Dự án càng lớn và càng lạ thì bản đồ càng đỡ tốn thời gian tìm.' },
      { q: 'Vì sao sơ đồ giúp ích cho trợ lý AI?', o: ['AI chạy nhanh hơn nhờ card đồ họa', 'AI không cần mạng nữa', 'AI được dùng miễn phí', 'AI tra sơ đồ thay vì đọc lại nhiều file'], a: 3, why: 'Sơ đồ được lưu lại, phiên làm việc sau vẫn dùng tiếp được.' }
    ],
    sources: [
      { t: 'Graphify trên GitHub', d: 'Mã nguồn và hướng dẫn chính thức, có bản tiếng Việt.', url: 'https://github.com/Graphify-Labs/graphify' },
      { t: 'Graphify: Quickstart', d: 'Các bước vẽ sơ đồ đầu tiên.', url: 'https://docs.graphify.com/quickstart' },
      { t: 'Gói graphifyy trên PyPI', d: 'Trang gói cài đặt chính thức, xem phiên bản mới nhất.', url: 'https://pypi.org/project/graphifyy/' }
    ]
  },
  {
    id: 'sql', n: 7, title: 'SQL: hỏi dữ liệu bằng câu lệnh', tag: 'SQL',
    desc: 'Ngôn ngữ để lấy, thêm, sửa, xóa dữ liệu trong hầu hết phần mềm quản lý. Biết lọc trong Excel là bạn đã hiểu được một nửa.',
    soDo: [
      { t: 'Câu hỏi của bạn', d: 'Khách nào mua nhiều nhất?' },
      { t: 'Câu lệnh SQL', d: 'SELECT … GROUP BY …' },
      { t: 'Cơ sở dữ liệu', d: 'Tìm và tính trên các bảng' },
      { t: 'Bảng kết quả', d: 'Chỉ có những gì bạn hỏi' }
    ],
    phan: [
      { h: 'Bảng, dòng và cột', p: [
        'Cơ sở dữ liệu gồm nhiều **bảng**, giống các sheet trong Excel. Mỗi dòng là một bản ghi, mỗi cột là một loại thông tin. Điểm khác là mỗi cột có kiểu cố định: cột số tiền chỉ nhận số, không ai gõ nhầm chữ vào được.',
        'Các ví dụ trong bài dùng hai bảng. Cột `khach_id` trong bảng đơn hàng cho biết đơn đó của khách nào.' ],
        ma: 'khach                don_hang\nid | ten             id | khach_id | ngay       | tien\n 1 | An Phát          1 |        1 | 2026-12-01 | 1200000\n 2 | Minh Long        2 |        2 | 2026-12-03 |  800000\n 3 | Hoa Mai          3 |        1 | 2026-12-10 | 2500000\n                      4 |        1 | 2026-12-15 |  300000\n                      5 |        2 | 2026-12-18 | 1500000' },
      { h: 'Đọc một câu lệnh', ds: [
        '`SELECT`: lấy những cột nào.',
        '`FROM`: lấy từ bảng nào.',
        '`WHERE`: chỉ giữ dòng thỏa điều kiện, giống bộ lọc của Excel.',
        '`ORDER BY`: sắp xếp. Thêm `DESC` để xếp từ lớn đến nhỏ.',
        '`GROUP BY`: gom nhóm để tính tổng, đếm, giống PivotTable.',
        '`JOIN`: ghép hai bảng theo cột chung, giống VLOOKUP.' ] },
      { h: 'Vì sao tách ra hai bảng?', p: [
        'Nếu ghi tên khách vào từng đơn hàng, khi khách đổi tên bạn phải sửa ở mọi đơn. Tách riêng thì chỉ sửa một dòng trong bảng `khach`, còn đơn hàng vẫn trỏ đúng nhờ `khach_id`.' ] },
      { h: 'Hai lệnh cần cẩn thận', p: [
        '`UPDATE` (sửa) và `DELETE` (xóa) tác động lên **mọi dòng** nếu bạn quên `WHERE`. Lệnh `DELETE FROM don_hang` xóa sạch bảng đơn hàng mà không hỏi lại.',
        'Thói quen an toàn: chạy `SELECT` với cùng điều kiện trước, xem đúng các dòng cần đổi rồi mới sửa hoặc xóa.' ] },
      { h: 'Lỗ hổng SQL injection', p: [
        'Nếu phần mềm ghép thẳng chữ người dùng gõ vào câu lệnh, kẻ xấu có thể gõ một đoạn SQL để xem hoặc xóa dữ liệu. Cách phòng là dùng **câu lệnh có tham số**: phần người dùng nhập được gửi riêng, chỉ được coi là dữ liệu. Khi nhờ AI hoặc thuê người viết phần mềm, hãy hỏi rõ điểm này.' ] }
    ],
    thu: [
      { ten: 'Lọc đơn lớn', lenh: 'SELECT id, ngay, tien\nFROM don_hang\nWHERE tien >= 1000000\nORDER BY tien DESC;', kq: 'id | ngay       | tien\n---+------------+--------\n 3 | 2026-12-10 | 2500000\n 5 | 2026-12-18 | 1500000\n 1 | 2026-12-01 | 1200000' },
      { ten: 'Tổng theo khách', lenh: 'SELECT khach.ten, SUM(don_hang.tien) AS tong\nFROM don_hang\nJOIN khach ON khach.id = don_hang.khach_id\nGROUP BY khach.id, khach.ten\nORDER BY tong DESC;', kq: 'ten       | tong\n----------+--------\nAn Phát   | 4000000\nMinh Long | 2300000' },
      { ten: 'Khách chưa mua', lenh: 'SELECT khach.ten\nFROM khach\nLEFT JOIN don_hang ON khach.id = don_hang.khach_id\nWHERE don_hang.id IS NULL;', kq: 'ten\n-------\nHoa Mai' },
      { ten: 'Sửa một dòng', lenh: 'UPDATE don_hang\nSET tien = 900000\nWHERE id = 2;', kq: 'Chỉ đơn số 2 đổi thành 900000.\nBỏ dòng WHERE thì cả 5 đơn đều thành 900000.' }
    ],
    recap: [
      'SQL là ngôn ngữ để hỏi và thay đổi dữ liệu trong các bảng.',
      'SELECT chọn cột, FROM chọn bảng, WHERE lọc dòng.',
      'GROUP BY gom nhóm để tính tổng; JOIN ghép hai bảng theo cột chung.',
      'Tách bảng khách và bảng đơn hàng để mỗi thông tin chỉ phải sửa ở một nơi.',
      'UPDATE và DELETE thiếu WHERE sẽ tác động lên toàn bộ bảng.',
      'Dùng câu lệnh có tham số để tránh SQL injection.'
    ],
    tips: [
      { title: 'Xem trước khi xóa', body: 'Chạy SELECT với cùng điều kiện. Thấy đúng những dòng cần xóa thì mới đổi SELECT * thành DELETE.', code: 'SELECT * FROM don_hang WHERE id = 4;' },
      { title: 'Nhờ AI viết SQL', body: 'Đưa cho AI tên bảng, tên cột và một vài dòng mẫu đã xóa thông tin thật. Có cấu trúc bảng thì AI mới viết đúng tên cột.', code: '' },
      { title: 'So sánh với giá trị trống', body: 'Ô trống trong SQL là NULL và không so sánh được bằng dấu bằng.', code: 'WHERE ghi_chu IS NULL' }
    ],
    quiz: [
      { q: 'Phần nào của câu lệnh dùng để lọc dòng?', o: ['SELECT', 'FROM', 'ORDER BY', 'WHERE'], a: 3, why: 'WHERE giữ lại những dòng thỏa điều kiện, giống bộ lọc trong Excel.' },
      { q: 'Muốn tính tổng tiền của từng khách, bạn cần gì?', o: ['GROUP BY và SUM', 'ORDER BY và DESC', 'DELETE và WHERE', 'Chỉ cần FROM'], a: 0, why: 'GROUP BY gom các đơn của cùng một khách, SUM cộng tiền trong từng nhóm.' },
      { q: 'JOIN giống thao tác nào trong Excel nhất?', o: ['Tô màu ô', 'In trang', 'VLOOKUP', 'Đổi tên sheet'], a: 2, why: 'Cả hai đều lấy thông tin từ bảng khác dựa vào một cột chung.' },
      { q: 'Chạy DELETE FROM khach; sẽ xảy ra chuyện gì?', o: ['Xóa dòng cuối cùng', 'Xóa mọi dòng trong bảng khach', 'Hỏi lại trước khi xóa', 'Chỉ xóa dòng trống'], a: 1, why: 'Không có WHERE thì lệnh áp dụng cho toàn bộ bảng.' },
      { q: 'ORDER BY tien DESC sắp xếp thế nào?', o: ['Từ lớn đến nhỏ', 'Từ nhỏ đến lớn', 'Theo bảng chữ cái', 'Ngẫu nhiên'], a: 0, why: 'DESC là giảm dần. Không ghi gì thì mặc định là tăng dần.' },
      { q: 'Vì sao bảng đơn hàng lưu khach_id thay vì tên khách?', o: ['Để giấu tên khách', 'Vì SQL không lưu được chữ', 'Để in nhanh hơn', 'Để đổi tên khách chỉ sửa một chỗ'], a: 3, why: 'Tên chỉ nằm ở bảng khach, các đơn hàng trỏ tới đó qua khach_id.' },
      { q: 'Cách phòng SQL injection đúng là gì?', o: ['Đặt tên bảng thật dài', 'Dùng câu lệnh có tham số', 'Đổi màu ô nhập', 'Bắt khách gõ chữ thường'], a: 1, why: 'Tham số giữ phần người dùng nhập luôn là dữ liệu, không trở thành câu lệnh.' },
      { q: 'Muốn tìm các dòng chưa có ghi chú, viết thế nào?', o: ['WHERE ghi_chu = NULL', 'WHERE ghi_chu = 0', 'WHERE ghi_chu IS NULL', 'WHERE NOT ghi_chu'], a: 2, why: 'NULL nghĩa là không có giá trị, phải kiểm tra bằng IS NULL.' }
    ],
    sources: [
      { t: 'SQLBolt', d: 'Bài tập SQL làm ngay trên trình duyệt, đi từng bước.', url: 'https://sqlbolt.com/' },
      { t: 'PostgreSQL: The SQL Language', d: 'Chương hướng dẫn SQL trong tài liệu PostgreSQL.', url: 'https://www.postgresql.org/docs/current/tutorial-sql.html' },
      { t: 'PostgreSQL: Queries', d: 'Tra cứu chi tiết về SELECT, JOIN, GROUP BY.', url: 'https://www.postgresql.org/docs/current/queries.html' },
      { t: 'OWASP: SQL Injection Prevention', d: 'Cách phòng SQL injection, dành cho người viết mã.', url: 'https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html' }
    ]
  },
  {
    id: 'postgresql', n: 8, title: 'PostgreSQL: nơi cất dữ liệu lâu dài', tag: 'PostgreSQL',
    desc: 'Hệ quản trị cơ sở dữ liệu miễn phí, mã nguồn mở, hợp với phần mềm có nhiều người cùng dùng và dữ liệu không được phép sai.',
    soDo: [
      { t: 'Người dùng', d: 'Bấm nút trên web app' },
      { t: 'Phần mềm máy chủ', d: 'Kiểm tra quyền, gửi SQL' },
      { t: 'PostgreSQL', d: 'Lưu và bảo vệ dữ liệu' },
      { t: 'Bản sao lưu', d: 'Cất ở một nơi khác' }
    ],
    phan: [
      { h: 'SQL và PostgreSQL khác nhau thế nào?', p: [
        '**SQL** là ngôn ngữ. **PostgreSQL** (thường gọi tắt là Postgres) là phần mềm hiểu ngôn ngữ đó và giữ dữ liệu của bạn. MySQL, SQL Server, SQLite cũng là những phần mềm như vậy. Phần lớn câu lệnh cơ bản dùng chung được, một số chi tiết thì mỗi nơi một khác.' ] },
      { h: 'Khi nào cần PostgreSQL thay cho file?', ds: [
        'Nhiều người cùng nhập một lúc mà không ghi đè lên nhau.',
        'Dữ liệu phải đúng quy tắc: đơn hàng luôn thuộc về một khách có thật, số tiền không được âm.',
        'Có việc phải xong trọn vẹn hoặc coi như chưa làm, ví dụ trừ kho và ghi doanh thu.',
        'Cần tìm nhanh trong hàng trăm nghìn dòng.' ],
        p2: ['Công cụ chỉ một người dùng trên một máy thì SQLite hoặc file JSON có khi đã đủ, và nhẹ hơn nhiều.'] },
      { h: 'Giao dịch: xong hết hoặc không làm gì', p: [
        'Bán một ly cà phê gồm hai việc: trừ kho và ghi tiền. Nếu mất điện ở giữa, kho đã trừ mà tiền chưa ghi thì sổ sách lệch. Đặt cả hai vào một **giao dịch** (transaction) thì PostgreSQL chỉ lưu khi cả hai cùng xong.' ],
        ma: 'BEGIN;\nUPDATE kho SET so_luong = so_luong - 1 WHERE mon_id = 5;\nINSERT INTO doanh_thu (mon_id, tien) VALUES (5, 35000);\nCOMMIT;' },
      { h: 'Chọn phiên bản', p: [
        'Mỗi năm PostgreSQL ra một phiên bản lớn và mỗi phiên bản được hỗ trợ 5 năm. Tính đến tháng 12/2026, bản mới nhất là 19, phát hành ngày 19/11/2026. Bản 14 đã hết hỗ trợ, nên nếu phần mềm của bạn còn dùng bản 14 trở xuống thì hãy lên kế hoạch nâng cấp.',
        'Nâng lên phiên bản lớn cần chuyển dữ liệu theo hướng dẫn. Luôn sao lưu trước khi làm.' ] },
      { h: 'Ba điều phải có khi chạy thật', ds: [
        '**Sao lưu tự động** mỗi ngày, cất ở máy khác, và thỉnh thoảng khôi phục thử. Bản sao lưu chưa từng khôi phục thử thì chưa chắc dùng được.',
        '**Không mở cổng 5432 ra Internet.** Chỉ để phần mềm máy chủ kết nối vào.',
        '**Không để mật khẩu trong mã nguồn.** Cất trong biến môi trường.' ] }
    ],
    thu: [
      { ten: 'Chạy thử bằng Docker', lenh: 'docker run --name pg-thu -e POSTGRES_PASSWORD=mat-khau-thu -p 127.0.0.1:5432:5432 -d postgres:18', kq: 'In ra một mã dài là container đã chạy.\nPhần 127.0.0.1 giữ cho chỉ máy này kết nối được.\n\nXóa container này thì dữ liệu bên trong cũng mất.' },
      { ten: 'Vào gõ SQL', lenh: 'docker exec -it pg-thu psql -U postgres', kq: 'postgres=#\n\nGõ câu lệnh SQL rồi kết thúc bằng dấu chấm phẩy.\nGõ \\dt để xem các bảng, \\q để thoát.' },
      { ten: 'Tạo bảng có quy tắc', lenh: "CREATE TABLE don_hang (\n  id    BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  khach TEXT NOT NULL,\n  tien  NUMERIC(12,0) NOT NULL CHECK (tien >= 0)\n);\n\nINSERT INTO don_hang (khach, tien) VALUES ('An Phát', -5000);", kq: 'CREATE TABLE\nERROR:  new row for relation "don_hang" violates check constraint "don_hang_tien_check"\n\nPostgreSQL từ chối số tiền âm, dù phần mềm có quên kiểm tra.' },
      { ten: 'Sao lưu', lenh: 'pg_dump -U postgres -Fc -f sao-luu.dump ten_du_lieu', kq: 'Không hiện gì nghĩa là đã xong, file sao-luu.dump được tạo ra.\nKhôi phục bằng lệnh pg_restore.' }
    ],
    recap: [
      'SQL là ngôn ngữ, PostgreSQL là phần mềm giữ dữ liệu và hiểu ngôn ngữ đó.',
      'PostgreSQL miễn phí, mã nguồn mở, hợp khi nhiều người dùng cùng lúc.',
      'Giao dịch bảo đảm một nhóm việc xong hết hoặc không lưu gì.',
      'Quy tắc đặt ngay trong bảng chặn được dữ liệu sai.',
      'Mỗi phiên bản lớn được hỗ trợ 5 năm; bản 14 đã hết hỗ trợ.',
      'Sao lưu, đóng cổng 5432 với Internet và giấu mật khẩu là ba việc bắt buộc.'
    ],
    tips: [
      { title: 'Lưu tiền bằng kiểu NUMERIC', body: 'Kiểu số thực như REAL có thể lệch vài đồng khi cộng nhiều lần. NUMERIC tính chính xác.', code: 'tien NUMERIC(12,0)' },
      { title: 'Lưu giờ kèm múi giờ', body: 'TIMESTAMPTZ giúp giờ không bị lệch khi máy chủ đặt ở nước khác.', code: 'tao_luc TIMESTAMPTZ DEFAULT now()' },
      { title: 'Không muốn tự quản lý máy chủ?', body: 'Nhiều dịch vụ cho thuê PostgreSQL có sẵn sao lưu và cập nhật. Khi chọn, hãy hỏi giá, nơi đặt dữ liệu và cách lấy dữ liệu về.', code: '' }
    ],
    quiz: [
      { q: 'Câu nào mô tả đúng?', o: ['SQL là phần mềm, PostgreSQL là ngôn ngữ', 'SQL là ngôn ngữ, PostgreSQL là phần mềm', 'Hai tên của cùng một thứ', 'Cả hai là trình duyệt web'], a: 1, why: 'PostgreSQL là phần mềm lưu dữ liệu và nhận các câu lệnh viết bằng SQL.' },
      { q: 'Giao dịch (transaction) dùng để làm gì?', o: ['Đổi tiền tệ', 'Gửi email tự động', 'Bảo đảm nhóm việc xong hết hoặc không lưu gì', 'Nén dữ liệu cho nhẹ'], a: 2, why: 'Nhờ vậy sự cố giữa chừng không để lại dữ liệu làm dở.' },
      { q: 'Tháng 12/2026, bạn thấy phần mềm chạy PostgreSQL 14. Nên làm gì?', o: ['Lên kế hoạch nâng cấp', 'Không cần làm gì', 'Hạ xuống bản 12', 'Xóa dữ liệu cũ'], a: 0, why: 'Bản 14 đã hết hỗ trợ nên không còn được vá lỗi bảo mật.' },
      { q: 'Cột số tiền nên dùng kiểu nào?', o: ['TEXT', 'BOOLEAN', 'REAL', 'NUMERIC'], a: 3, why: 'NUMERIC tính chính xác, còn REAL có thể sai số nhỏ khi cộng dồn.' },
      { q: 'CHECK (tien >= 0) có tác dụng gì?', o: ['Tự đổi số âm thành dương', 'Từ chối dòng có số tiền âm', 'Tô đỏ số âm', 'Đếm số dòng'], a: 1, why: 'Đây là quy tắc nằm ngay trong bảng, dữ liệu sai không lưu được.' },
      { q: 'Vì sao nên thỉnh thoảng khôi phục thử bản sao lưu?', o: ['Để dữ liệu nhẹ hơn', 'Để đổi mật khẩu', 'Để tăng tốc máy chủ', 'Để chắc bản sao lưu dùng được'], a: 3, why: 'File sao lưu hỏng hoặc thiếu thường chỉ lộ ra khi bạn cần đến nó.' },
      { q: 'Cổng 5432 của máy chủ dữ liệu nên để thế nào?', o: ['Chỉ phần mềm máy chủ kết nối được', 'Mở cho mọi người trên Internet', 'Dán lên trang liên hệ', 'Đổi mỗi giờ một lần'], a: 0, why: 'Mở ra Internet là mời người lạ dò mật khẩu.' },
      { q: 'Trường hợp nào có thể CHƯA cần PostgreSQL?', o: ['Quán có 5 máy cùng bán hàng', 'Phần mềm kho nhiều chi nhánh', 'Công cụ một người dùng trên một máy', 'Hệ thống đặt lịch trực tuyến'], a: 2, why: 'Một người trên một máy thì SQLite hoặc file JSON thường đã đủ.' }
    ],
    sources: [
      { t: 'PostgreSQL: Tutorial', d: 'Hướng dẫn nhập môn trong tài liệu chính thức.', url: 'https://www.postgresql.org/docs/current/tutorial.html' },
      { t: 'PostgreSQL: Versioning Policy', d: 'Các phiên bản còn hỗ trợ và ngày hết hạn.', url: 'https://www.postgresql.org/support/versioning/' },
      { t: 'PostgreSQL: Backup and Restore', d: 'Các cách sao lưu và khôi phục.', url: 'https://www.postgresql.org/docs/current/backup.html' },
      { t: 'Docker Hub: postgres', d: 'Cách chạy PostgreSQL bằng Docker và giữ lại dữ liệu.', url: 'https://hub.docker.com/_/postgres' }
    ]
  },
  {
    id: 'docker', n: 9, title: 'Docker: đóng gói phần mềm để chạy ở đâu cũng giống nhau', tag: 'Docker',
    desc: 'Gói phần mềm cùng mọi thứ nó cần vào một “thùng” chuẩn, để máy bạn, máy đồng nghiệp và máy chủ chạy ra cùng một kết quả.',
    soDo: [
      { t: 'Dockerfile', d: 'Bản ghi các bước đóng gói' },
      { t: 'Image', d: 'Gói đã đóng, không thay đổi' },
      { t: 'Container', d: 'Gói đang chạy' }
    ],
    phan: [
      { h: '“Máy tôi chạy được mà!”', p: [
        'Phần mềm chạy tốt trên máy người viết nhưng lỗi trên máy chủ, thường vì hai máy khác phiên bản Node.js, thiếu thư viện hoặc khác cấu hình. Docker gói luôn các thứ đó đi cùng phần mềm.',
        'Hãy nghĩ đến container chở hàng: cảng nào, tàu nào cũng nhận được vì thùng có kích thước chuẩn, không cần biết bên trong chứa gì.' ] },
      { h: 'Ba từ cần phân biệt', ds: [
        '**Dockerfile**: file chữ ghi các bước đóng gói, giống công thức nấu ăn.',
        '**Image**: kết quả sau khi đóng gói, giống suất ăn đông lạnh. Một image tạo được nhiều container.',
        '**Container**: image đang chạy, giống suất ăn đã hâm nóng. Tắt hay xóa container không làm mất image.' ] },
      { h: 'Một Dockerfile đơn giản', p: ['Ví dụ cho một phần mềm viết bằng Node.js:'],
        ma: 'FROM node:24-slim\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY . .\nUSER node\nEXPOSE 3000\nCMD ["node", "server.js"]',
        p2: ['Đọc từ trên xuống: lấy sẵn môi trường Node.js, vào thư mục `/app`, cài thư viện, chép mã vào, chuyển sang tài khoản ít quyền rồi khởi động.'] },
      { h: 'Dữ liệu nằm ở đâu?', p: [
        'Xóa container là mất mọi thứ ghi bên trong nó. Dữ liệu cần giữ phải đặt trong **volume**, một vùng lưu trữ nằm ngoài container. Quên volume khi chạy cơ sở dữ liệu là lỗi đắt giá nhất của người mới.' ] },
      { h: 'Chạy nhiều phần cùng lúc', p: [
        'Phần mềm thật thường có web và cơ sở dữ liệu. **Docker Compose** mô tả tất cả trong một file `compose.yaml`, rồi bật cả cụm bằng một lệnh.' ],
        ma: 'services:\n  web:\n    build: .\n    ports: ["3000:3000"]\n    depends_on: [db]\n  db:\n    image: postgres:18\n    environment:\n      POSTGRES_PASSWORD: ${DB_PASSWORD}\n    volumes: ["du-lieu:/var/lib/postgresql"]\nvolumes:\n  du-lieu:' },
      { h: 'Có mất tiền không?', p: [
        'Trên Windows và Mac, bạn thường cài Docker Desktop. Bản này miễn phí cho cá nhân, việc học và doanh nghiệp nhỏ có dưới 250 nhân viên **và** doanh thu dưới 10 triệu USD mỗi năm. Vượt một trong hai mức thì phải mua gói trả phí.',
        'Nếu chỉ làm trang giới thiệu tĩnh, bạn không cần Docker. Đưa thẳng lên Vercel, Netlify hoặc Cloudflare sẽ đơn giản hơn.' ] }
    ],
    thu: [
      { ten: 'Thử cài đặt', lenh: 'docker run hello-world', kq: 'Hello from Docker!\nThis message shows that your installation appears to be working correctly.\n...' },
      { ten: 'Đóng gói', lenh: 'docker build -t quan-ca-phe .', kq: 'Docker đọc Dockerfile trong thư mục hiện tại và tạo image tên quan-ca-phe.\nLần đầu mất vài phút, các lần sau nhanh hơn vì dùng lại phần không đổi.' },
      { ten: 'Chạy', lenh: 'docker run -d --name quan -p 8080:3000 quan-ca-phe', kq: 'Mở http://localhost:8080 để xem.\n\nSố bên trái (8080) là cổng trên máy bạn, bên phải (3000) là cổng trong container.' },
      { ten: 'Xem lỗi', lenh: 'docker ps -a\ndocker logs quan', kq: 'Lệnh 1 liệt kê mọi container, kể cả cái đã dừng.\nLệnh 2 in ra những gì phần mềm đã ghi. Lỗi thường nằm ở vài dòng cuối.' },
      { ten: 'Bật cả cụm', lenh: 'docker compose up -d', kq: 'Bật web và cơ sở dữ liệu theo compose.yaml.\n\nTắt bằng: docker compose down\nCẩn thận: thêm -v vào lệnh tắt sẽ xóa luôn dữ liệu trong volume.' }
    ],
    recap: [
      'Docker gói phần mềm cùng môi trường của nó để chạy ở đâu cũng như nhau.',
      'Dockerfile là công thức, image là gói đã đóng, container là gói đang chạy.',
      'Dữ liệu cần giữ phải nằm trong volume, không để trong container.',
      'Docker Compose bật nhiều phần như web và cơ sở dữ liệu bằng một lệnh.',
      'Docker Desktop miễn phí cho cá nhân và doanh nghiệp nhỏ theo điều kiện của Docker.',
      'Trang tĩnh đơn giản thì không cần Docker.'
    ],
    tips: [
      { title: 'Tạo file .dockerignore', body: 'Để file bí mật và thư mục nặng không lọt vào image. Ai có image cũng xem được bên trong.', code: '.env\n.git\nnode_modules' },
      { title: 'Ghi rõ phiên bản', body: 'Viết postgres:18 thay vì postgres:latest. Nếu không, một ngày nào đó phần mềm tự nhảy lên bản mới và lỗi.', code: 'image: postgres:18' },
      { title: 'Ổ đĩa đầy vì Docker?', body: 'Lệnh dưới dọn image, container và mạng không dùng. Nó không xóa volume, nhưng hãy đọc phần cảnh báo trước khi đồng ý.', code: 'docker system prune' }
    ],
    quiz: [
      { q: 'Docker giải quyết vấn đề chính nào?', o: ['Phần mềm chạy khác nhau giữa các máy', 'Máy tính thiếu phông chữ', 'Mạng Wi-Fi yếu', 'Giao diện chưa đẹp'], a: 0, why: 'Docker gói luôn môi trường nên máy nào cũng chạy ra cùng kết quả.' },
      { q: 'Container là gì?', o: ['File ghi các bước đóng gói', 'Kho lưu mã nguồn', 'Một loại tên miền', 'Image đang chạy'], a: 3, why: 'Image là gói đã đóng, khi chạy lên thì gọi là container.' },
      { q: 'Dữ liệu của cơ sở dữ liệu trong Docker nên đặt ở đâu?', o: ['Trong Dockerfile', 'Trong container', 'Trong volume', 'Trong tên image'], a: 2, why: 'Volume nằm ngoài container nên xóa container vẫn còn dữ liệu.' },
      { q: 'Trong -p 8080:3000, bạn mở trang ở cổng nào trên máy mình?', o: ['3000', '8080', '80', '5432'], a: 1, why: 'Số bên trái là cổng trên máy bạn, bên phải là cổng trong container.' },
      { q: 'Docker Compose dùng để làm gì?', o: ['Viết nhạc', 'Nén ảnh', 'Bật nhiều container bằng một file cấu hình', 'Dịch mã sang tiếng Việt'], a: 2, why: 'File compose.yaml mô tả web, cơ sở dữ liệu… và bật cùng lúc.' },
      { q: 'Vì sao cần file .dockerignore?', o: ['Để mật khẩu và file thừa không vào image', 'Để Docker chạy không cần mạng', 'Để đổi tên container', 'Để giảm độ sáng màn hình'], a: 0, why: 'Ai có image đều xem được file bên trong, nên không để lọt file .env.' },
      { q: 'Lệnh nào cho xem phần mềm trong container báo lỗi gì?', o: ['docker build', 'docker logs', 'docker pull', 'docker login'], a: 1, why: 'docker logs in ra nội dung phần mềm đã ghi khi chạy.' },
      { q: 'Lệnh nào có thể làm mất dữ liệu trong volume?', o: ['docker ps -a', 'docker compose up -d', 'docker logs quan', 'docker compose down -v'], a: 3, why: 'Tùy chọn -v yêu cầu xóa cả volume. Không có -v thì dữ liệu vẫn còn.' }
    ],
    sources: [
      { t: 'Docker: Get started', d: 'Hướng dẫn nhập môn chính thức.', url: 'https://docs.docker.com/get-started/' },
      { t: 'Docker: What is Docker?', d: 'Giải thích image, container và cách chúng hoạt động.', url: 'https://docs.docker.com/get-started/docker-overview/' },
      { t: 'Docker Compose', d: 'Chạy nhiều container bằng một file.', url: 'https://docs.docker.com/compose/' },
      { t: 'Docker Desktop license agreement', d: 'Ai được dùng miễn phí, ai phải trả phí.', url: 'https://docs.docker.com/subscription-billing/desktop-license/' }
    ]
  },
  {
    id: 'vercel', n: 10, title: 'Vercel: đẩy mã lên là có link xem ngay', tag: 'Vercel',
    desc: 'Dịch vụ đưa web lên mạng, mạnh nhất với Next.js. Mỗi lần thay đổi đều có link xem trước, và quay lại bản cũ rất nhanh.',
    soDo: [
      { t: 'Mã trên GitHub', d: 'Bạn đẩy thay đổi lên' },
      { t: 'Vercel dựng trang', d: 'Tự chạy, báo nếu có lỗi' },
      { t: 'Link xem trước', d: 'Gửi khách góp ý' },
      { t: 'Bản chính thức', d: 'Khách truy cập tên miền' }
    ],
    phan: [
      { h: 'Vercel làm giúp bạn việc gì?', p: [
        'Bình thường, đưa web lên mạng cần thuê máy chủ, cài phần mềm, chép file, cài chứng chỉ bảo mật. Vercel gom lại thành một bước: nối kho GitHub, từ đó mỗi lần bạn đẩy mã lên là trang tự cập nhật, có sẵn HTTPS.' ] },
      { h: 'Đưa trang đầu tiên lên', ds: [
        'Đăng ký tại vercel.com, có thể dùng tài khoản GitHub.',
        'Bấm Add New, Project rồi chọn kho mã của bạn.',
        'Kiểm tra Vercel nhận đúng loại dự án. Trang HTML thuần chọn Other và để trống lệnh build.',
        'Bấm Deploy. Xong bạn có địa chỉ dạng `ten-du-an.vercel.app`.' ] },
      { h: 'Xem trước và bản chính thức', p: [
        'Đẩy mã lên một nhánh phụ thì Vercel tạo **link xem trước** riêng cho nhánh đó. Khách góp ý trên link này, bản chính thức không bị ảnh hưởng. Khi nhánh được gộp vào nhánh chính, bản chính thức mới đổi.',
        'Lỡ đăng bản lỗi? Mỗi lần đăng đều được giữ lại, bạn chọn bản trước đó và quay về mà không cần sửa mã.' ] },
      { h: 'Biến môi trường: chỗ cất khóa bí mật', p: [
        'Mật khẩu và khóa API không được ghi trong mã. Hãy nhập ở phần Environment Variables trong cài đặt dự án, sau đó **đăng lại** thì giá trị mới có hiệu lực.',
        'Với Next.js, biến có tên bắt đầu bằng `NEXT_PUBLIC_` sẽ lộ ra trình duyệt, ai cũng xem được. Đừng đặt khóa bí mật vào đó.' ] },
      { h: 'Đọc kỹ điều kiện gói miễn phí', p: [
        'Gói miễn phí tên Hobby **chỉ dành cho mục đích cá nhân, phi thương mại**. Trang bán hàng hoặc trang dịch vụ của doanh nghiệp cần gói trả phí Pro. Nếu ngân sách hẹp, hãy so sánh với Cloudflare và Netlify trước khi chọn.' ] }
    ],
    thu: [
      { ten: 'Cài công cụ', lenh: 'npm install -g vercel\nvercel login', kq: 'Cần có Node.js trước.\nLệnh thứ hai mở trình duyệt để bạn đăng nhập.' },
      { ten: 'Đăng bản xem trước', lenh: 'vercel', kq: 'Lần đầu Vercel hỏi tên dự án và thư mục.\nXong sẽ in ra một link xem trước để bạn gửi người khác.' },
      { ten: 'Đăng bản chính thức', lenh: 'vercel --prod', kq: 'Trang chính thức đổi sang bản mới ngay khi dựng xong.' },
      { ten: 'Quay về bản trước', lenh: 'vercel rollback', kq: 'Tên miền trỏ lại bản chính thức trước đó.\nMã trong máy bạn không đổi, nên nhớ sửa lỗi rồi đăng lại.' }
    ],
    recap: [
      'Vercel nối với GitHub và tự đăng trang mỗi khi mã thay đổi.',
      'Mỗi nhánh có link xem trước riêng, tiện cho khách góp ý.',
      'Có thể quay về bản cũ nhanh khi bản mới bị lỗi.',
      'Khóa bí mật để trong Environment Variables, đổi xong phải đăng lại.',
      'Biến bắt đầu bằng NEXT_PUBLIC_ ai cũng xem được.',
      'Gói Hobby miễn phí chỉ cho dùng cá nhân, phi thương mại.'
    ],
    tips: [
      { title: 'Gắn tên miền riêng', body: 'Vào Settings, Domains, thêm tên miền rồi tạo bản ghi DNS đúng như Vercel hiển thị. Đừng chép giá trị từ bài viết cũ trên mạng.', code: '' },
      { title: 'Trang báo lỗi sau khi đăng?', body: 'Mở bản đăng đó và đọc phần Build Logs từ dưới lên. Dòng lỗi thật thường nằm gần cuối.', code: 'vercel inspect ten-du-an.vercel.app --logs' }
    ],
    quiz: [
      { q: 'Link xem trước (preview) dùng để làm gì?', o: ['Tăng tốc mạng', 'Cho người khác xem thử trước khi đăng chính thức', 'Lưu mật khẩu', 'Đăng ký tên miền'], a: 1, why: 'Bản xem trước tách riêng, góp ý và sửa thoải mái mà không đụng bản chính thức.' },
      { q: 'Gói Hobby của Vercel dùng cho trường hợp nào?', o: ['Dự án cá nhân, phi thương mại', 'Trang bán hàng của công ty', 'Mọi loại dự án', 'Chỉ dành cho trường học'], a: 0, why: 'Dùng cho mục đích kiếm tiền phải chuyển sang gói Pro hoặc Enterprise.' },
      { q: 'Khóa API bí mật nên để ở đâu?', o: ['Trong index.html', 'Trong README trên GitHub', 'Trong Environment Variables', 'Trong tên dự án'], a: 2, why: 'Biến môi trường tách khóa ra khỏi mã nguồn.' },
      { q: 'Biến tên NEXT_PUBLIC_GIA có đặc điểm gì?', o: ['Được mã hóa hai lần', 'Chỉ chủ trang xem được', 'Tự xóa sau 30 ngày', 'Ai mở trang cũng có thể xem được'], a: 3, why: 'Tiền tố NEXT_PUBLIC_ đưa giá trị vào mã chạy trên trình duyệt.' },
      { q: 'Bạn vừa đổi một biến môi trường nhưng trang không đổi. Vì sao?', o: ['Tên miền hết hạn', 'Chưa đăng lại trang', 'Máy khách quá cũ', 'Phải chờ 7 ngày'], a: 1, why: 'Giá trị mới chỉ áp dụng cho lần đăng sau khi bạn thay đổi.' },
      { q: 'Bản mới làm hỏng trang chính thức. Cách xử lý nhanh nhất?', o: ['Xóa dự án', 'Mua tên miền mới', 'Tắt máy tính', 'Quay về bản đăng trước đó'], a: 3, why: 'Vercel giữ các bản đã đăng, quay về trước rồi từ từ sửa lỗi.' },
      { q: 'Lệnh vercel --prod làm gì?', o: ['Đăng lên bản chính thức', 'Xóa bản chính thức', 'Chỉ kiểm tra lỗi chính tả', 'Tải trang về máy'], a: 0, why: 'Không có --prod thì lệnh vercel chỉ tạo bản xem trước.' },
      { q: 'Vercel hợp nhất với loại dự án nào?', o: ['Phần mềm cài trên máy in', 'File Excel dùng chung', 'Website và web app, nhất là Next.js', 'Trò chơi trên đĩa CD'], a: 2, why: 'Vercel là đơn vị phát triển Next.js nên hỗ trợ rất tốt, và vẫn chạy được nhiều loại web khác.' }
    ],
    sources: [
      { t: 'Vercel: Getting started', d: 'Các bước đưa dự án đầu tiên lên.', url: 'https://vercel.com/docs/getting-started-with-vercel' },
      { t: 'Vercel: Environment variables', d: 'Cách thêm và dùng biến môi trường.', url: 'https://vercel.com/docs/environment-variables' },
      { t: 'Vercel: Domains', d: 'Gắn tên miền riêng.', url: 'https://vercel.com/docs/domains' },
      { t: 'Vercel: Fair use guidelines', d: 'Quy định dùng gói Hobby và các giới hạn.', url: 'https://vercel.com/docs/limits/fair-use-guidelines' }
    ]
  },
  {
    id: 'netlify', n: 11, title: 'Netlify: kéo thả thư mục là có trang web', tag: 'Netlify',
    desc: 'Cách đưa trang tĩnh lên mạng dễ nhất cho người mới, có sẵn tính năng nhận form liên hệ mà không cần viết máy chủ.',
    soDo: [
      { t: 'Thư mục trang web', d: 'Có file index.html' },
      { t: 'Kéo vào Netlify Drop', d: 'Không cần gõ lệnh' },
      { t: 'Trang có địa chỉ', d: 'Dạng ten-trang.netlify.app' }
    ],
    phan: [
      { h: 'Đăng trang trong vài phút', ds: [
        'Kiểm tra thư mục có file tên đúng `index.html` (chữ thường) ở ngay lớp ngoài cùng.',
        'Mở app.netlify.com/drop và kéo cả thư mục vào.',
        'Netlify trả về một địa chỉ, mở thử trên điện thoại.',
        'Đăng ký tài khoản và nhận trang về tài khoản của mình, nếu không trang chỉ tồn tại tạm thời.' ] },
      { h: 'Kéo thả hay nối GitHub?', p: [
        '**Kéo thả** hợp với trang làm một lần, ít sửa. Muốn cập nhật, bạn mở mục Deploys của trang và kéo thư mục mới vào.',
        '**Nối GitHub** hợp với trang sửa thường xuyên. Mỗi lần đẩy mã lên, Netlify tự đăng, và mỗi yêu cầu gộp mã có link xem trước riêng.' ] },
      { h: 'Nhận form không cần máy chủ', p: [
        'Trang tĩnh thường không tự nhận được form liên hệ. Với Netlify, bạn bật tính năng Forms trong cài đặt trang và thêm thuộc tính `data-netlify="true"` vào thẻ form. Dữ liệu khách gửi sẽ hiện trong trang quản trị.' ],
        ma: '<form name="lien-he" method="POST" data-netlify="true">\n  <input name="ten" required>\n  <input name="dien-thoai" required>\n  <button>Gửi</button>\n</form>' },
      { h: 'Gói miễn phí tính bằng điểm', p: [
        'Gói miễn phí có **300 điểm (credit) mỗi tháng**. Theo bảng giá tháng 12/2026, mỗi lần đăng bản chính thức tốn 15 điểm và mỗi GB dữ liệu gửi cho khách tốn 20 điểm.',
        'Nghĩa là đăng 10 lần đã hết một nửa, còn 150 điểm tương đương 7,5 GB. Dùng hết điểm thì **các trang bị tạm dừng** đến kỳ sau hoặc đến khi bạn nâng gói. Vì vậy hãy sửa xong, xem kỹ trên máy bằng Live Server rồi mới đăng một lần, và nén ảnh cho nhẹ.' ] },
      { h: 'Khi nào nên chọn cái khác', p: [
        'Trang có nhiều ảnh, nhiều lượt xem thì cách tính điểm này có thể nhanh hết. Cloudflare không giới hạn lượt tải file tĩnh. Còn dự án Next.js thì Vercel hỗ trợ sát nhất.' ] }
    ],
    thu: [
      { ten: 'Cài công cụ', lenh: 'npm install -g netlify-cli\nnetlify login', kq: 'Cần có Node.js trước.\nTrình duyệt mở ra để bạn đăng nhập và cho phép.' },
      { ten: 'Đăng bản nháp', lenh: 'netlify deploy --dir=.', kq: 'Tạo link nháp để xem thử, trang chính thức chưa đổi.\nDấu chấm nghĩa là thư mục hiện tại.' },
      { ten: 'Đăng chính thức', lenh: 'netlify deploy --prod --dir=.', kq: 'Cập nhật trang chính thức.\nMỗi lần như vậy tốn 15 điểm.' },
      { ten: 'Chuyển hướng link cũ', lenh: '# file _redirects đặt cạnh index.html\n/bang-gia-cu  /bang-gia  301', kq: 'Khách mở /bang-gia-cu sẽ được đưa sang /bang-gia.\nSố 301 báo cho Google biết trang đã chuyển hẳn.' }
    ],
    recap: [
      'Netlify Drop cho phép đăng trang bằng cách kéo thả thư mục.',
      'File trang chủ phải tên index.html, nằm ở lớp ngoài cùng.',
      'Nối GitHub để trang tự cập nhật khi mã thay đổi.',
      'Netlify Forms nhận được form liên hệ mà không cần máy chủ.',
      'Gói miễn phí có 300 điểm mỗi tháng, mỗi lần đăng chính thức tốn 15 điểm.',
      'Hết điểm thì trang bị tạm dừng, nên thử kỹ rồi mới đăng.'
    ],
    tips: [
      { title: 'Đăng xong mà báo “Page not found”?', body: 'Thường do kéo nhầm thư mục cha, khiến index.html nằm sâu thêm một lớp. Kéo đúng thư mục chứa trực tiếp index.html.', code: '' },
      { title: 'Chặn form rác', body: 'Thêm một ô ẩn mà người thật không thấy. Robot thường điền vào đó và Netlify sẽ loại ra.', code: '<form netlify-honeypot="bay" ...>' }
    ],
    quiz: [
      { q: 'Cách đăng trang đơn giản nhất trên Netlify là gì?', o: ['Gửi email cho Netlify', 'Mua máy chủ riêng', 'Viết lại trang bằng Next.js', 'Kéo thả thư mục vào Netlify Drop'], a: 3, why: 'Netlify Drop nhận cả thư mục và trả về một địa chỉ web.' },
      { q: 'File trang chủ phải có tên gì?', o: ['trang-chu.docx', 'index.html', 'Home.pdf', 'main.jpg'], a: 1, why: 'Dịch vụ lưu trữ web tìm index.html để hiển thị khi khách mở địa chỉ gốc.' },
      { q: 'Gói miễn phí có 300 điểm, mỗi lần đăng chính thức tốn 15 điểm. Chỉ tính việc đăng thì được tối đa mấy lần?', o: ['20 lần', '10 lần', '15 lần', '300 lần'], a: 0, why: '300 chia 15 bằng 20. Thực tế ít hơn, vì lượt xem trang cũng tốn điểm.' },
      { q: 'Hết điểm trong tháng thì chuyện gì xảy ra?', o: ['Netlify xóa tài khoản', 'Trang chạy chậm lại', 'Trang bị tạm dừng', 'Không có gì'], a: 2, why: 'Trang dừng đến kỳ sau hoặc đến khi bạn nâng gói.' },
      { q: 'data-netlify="true" trong thẻ form có tác dụng gì?', o: ['Đổi màu nút', 'Kiểm tra chính tả', 'Khóa form lại', 'Nhờ Netlify nhận dữ liệu form'], a: 3, why: 'Khi đã bật Forms, dữ liệu gửi từ form này hiện trong trang quản trị Netlify.' },
      { q: 'Trang sửa mỗi ngày thì nên đăng kiểu nào?', o: ['Nối với GitHub', 'Kéo thả từng ảnh', 'Chụp màn hình gửi khách', 'Tạo tài khoản mới mỗi lần'], a: 0, why: 'Nối GitHub thì đẩy mã lên là trang tự cập nhật.' },
      { q: 'Cách tiết kiệm điểm hợp lý là gì?', o: ['Đăng lại sau mỗi chữ sửa', 'Dùng ảnh thật lớn', 'Thử kỹ trên máy rồi đăng một lần', 'Tắt HTTPS'], a: 2, why: 'Mỗi lần đăng chính thức đều tốn điểm, nên gom thay đổi lại.' },
      { q: 'Kéo thư mục lên mà báo “Page not found”. Nguyên nhân hay gặp?', o: ['Màn hình quá nhỏ', 'index.html nằm sâu thêm một thư mục', 'Trang có quá ít chữ', 'Chưa cài Docker'], a: 1, why: 'Netlify tìm index.html ở lớp ngoài cùng của thư mục bạn kéo vào.' }
    ],
    sources: [
      { t: 'Netlify Drop', d: 'Trang kéo thả để đăng web.', url: 'https://app.netlify.com/drop' },
      { t: 'Netlify: Create deploys', d: 'Các cách đăng trang: Git, dòng lệnh, kéo thả.', url: 'https://docs.netlify.com/deploy/create-deploys/' },
      { t: 'Netlify: Forms setup', d: 'Bật và cấu hình form.', url: 'https://docs.netlify.com/manage/forms/setup/' },
      { t: 'Netlify: Credit-based plans', d: 'Bảng điểm và mức tiêu tốn hiện hành.', url: 'https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/' }
    ]
  },
  {
    id: 'cloudflare', n: 12, title: 'Cloudflare: người gác cổng cho tên miền', tag: 'Cloudflare',
    desc: 'Quản lý tên miền, tăng tốc và chặn truy cập xấu trước khi tới máy chủ. Cloudflare còn cho đăng trang web ngay trên hệ thống của họ.',
    soDo: [
      { t: 'Khách truy cập', d: 'Gõ tên miền của bạn' },
      { t: 'Cloudflare', d: 'Chặn xấu, trả bản lưu sẵn' },
      { t: 'Máy chủ của bạn', d: 'Chỉ nhận phần còn lại' }
    ],
    phan: [
      { h: 'Cloudflare đứng ở đâu?', p: [
        'Khi tên miền đi qua Cloudflare, khách kết nối tới Cloudflare trước. Hệ thống này có máy chủ ở nhiều nước, giữ sẵn ảnh và file tĩnh để trả nhanh cho khách ở gần, lọc bớt truy cập xấu và giấu địa chỉ thật của máy chủ bạn.' ] },
      { h: 'Đưa tên miền về Cloudflare', ds: [
        'Tạo tài khoản, thêm tên miền và chọn gói Free.',
        'So lại danh sách bản ghi DNS mà Cloudflare tìm thấy với nơi quản lý cũ. **Đặc biệt kiểm tra bản ghi MX**, thiếu là mất email.',
        'Vào nơi bạn mua tên miền, thay hai nameserver bằng hai cái Cloudflare đưa.',
        'Chờ Cloudflare báo đã kích hoạt, có thể mất vài giờ.' ] },
      { h: 'Đám mây cam và đám mây xám', p: [
        'Cạnh mỗi bản ghi DNS có biểu tượng đám mây. **Màu cam**: truy cập đi qua Cloudflare, được bảo vệ và tăng tốc. **Màu xám**: Cloudflare chỉ chỉ đường, khách vào thẳng máy chủ.',
        'Bản ghi cho web thường để cam. Bản ghi dùng cho email hoặc để xác minh dịch vụ thì để xám.' ] },
      { h: 'Chọn đúng chế độ SSL', p: [
        'Hãy chọn **Full (strict)** khi máy chủ đã có chứng chỉ hợp lệ. Chế độ Flexible chỉ mã hóa đoạn từ khách tới Cloudflare, đoạn từ Cloudflare tới máy chủ thì không. Nó cũng hay gây lỗi trang chuyển hướng vòng vòng.' ] },
      { h: 'Đăng trang web trên Cloudflare', p: [
        'Cloudflare có hai sản phẩm: Pages và Workers. Hiện Cloudflare khuyên **dự án mới bắt đầu với Workers**; các trang đang chạy trên Pages vẫn dùng được.',
        'Lượt tải file tĩnh (HTML, ảnh, CSS) miễn phí và không giới hạn. Phần có mã chạy trên máy chủ thì gói miễn phí cho 100.000 lượt mỗi ngày. Đây là lựa chọn đáng cân nhắc cho trang giới thiệu của doanh nghiệp nhỏ.' ] },
      { h: 'So nhanh ba nơi đăng web', ds: [
        '**Netlify**: dễ nhất cho người mới nhờ kéo thả, có sẵn nhận form. Gói miễn phí tính điểm.',
        '**Vercel**: tốt nhất cho Next.js, xem trước rất tiện. Gói miễn phí không cho dùng thương mại.',
        '**Cloudflare**: file tĩnh không giới hạn, quản lý luôn tên miền. Phần cấu hình cần làm quen lâu hơn.' ] }
    ],
    thu: [
      { ten: 'Tạo trang mới', lenh: 'npm create cloudflare@latest -- trang-cua-toi', kq: 'Công cụ hỏi vài câu rồi tạo sẵn thư mục trang-cua-toi.\nCần có Node.js trước.' },
      { ten: 'Cấu hình trang tĩnh', lenh: '// wrangler.jsonc\n{\n  "name": "trang-cua-toi",\n  "compatibility_date": "2026-12-01",\n  "assets": { "directory": "./public" }\n}', kq: 'Báo cho Cloudflare biết các file của trang nằm trong thư mục public.\nChỉ để file cho khách xem trong đó, đừng để file .env.' },
      { ten: 'Xem thử trên máy', lenh: 'npx wrangler dev', kq: 'Mở địa chỉ được in ra, thường là http://localhost:8787' },
      { ten: 'Đăng lên', lenh: 'npx wrangler deploy', kq: 'Lần đầu sẽ mở trình duyệt để đăng nhập.\nXong bạn có địa chỉ dạng trang-cua-toi.<tai-khoan>.workers.dev' }
    ],
    recap: [
      'Cloudflare đứng giữa khách và máy chủ để tăng tốc và bảo vệ.',
      'Chuyển tên miền bằng cách đổi nameserver; nhớ kiểm tra bản ghi MX của email.',
      'Mây cam là đi qua Cloudflare, mây xám là vào thẳng máy chủ.',
      'Nên dùng SSL chế độ Full (strict), tránh Flexible.',
      'Dự án mới nên bắt đầu với Workers thay vì Pages.',
      'Tải file tĩnh miễn phí, không giới hạn số lượt.'
    ],
    tips: [
      { title: 'Sửa trang rồi mà khách vẫn thấy bản cũ?', body: 'Cloudflare có thể đang giữ bản lưu sẵn. Vào Caching, Configuration và xóa bộ nhớ đệm, chỉ xóa đúng đường dẫn vừa sửa nếu được.', code: '' },
      { title: 'Chụp lại DNS trước khi chuyển', body: 'Chụp màn hình toàn bộ bản ghi ở nơi cũ trước khi đổi nameserver. Có gì thiếu thì bạn còn chỗ để đối chiếu.', code: '' },
      { title: 'Bật xác thực hai lớp', body: 'Ai vào được tài khoản Cloudflare là điều khiển được tên miền và email của bạn. Đây là tài khoản cần bảo vệ kỹ nhất.', code: '' }
    ],
    quiz: [
      { q: 'Khi bật đám mây cam, truy cập đi thế nào?', o: ['Đi qua Cloudflare rồi tới máy chủ', 'Vào thẳng máy chủ', 'Bị chặn hoàn toàn', 'Chuyển sang Google'], a: 0, why: 'Cam nghĩa là Cloudflare đứng giữa để bảo vệ và tăng tốc.' },
      { q: 'Chuyển tên miền về Cloudflare mà quên bản ghi MX thì hỏng gì?', o: ['Ảnh trên trang', 'Màu của trang', 'Email theo tên miền', 'Máy in'], a: 2, why: 'Bản ghi MX cho biết email của tên miền gửi tới đâu.' },
      { q: 'Chế độ SSL nào nên chọn khi máy chủ có chứng chỉ hợp lệ?', o: ['Off', 'Flexible', 'Không cần chọn', 'Full (strict)'], a: 3, why: 'Full (strict) mã hóa cả hai đoạn và kiểm tra chứng chỉ của máy chủ.' },
      { q: 'Dự án mới, Cloudflare khuyên bắt đầu với gì?', o: ['Pages', 'Workers', 'Flexible', 'FTP'], a: 1, why: 'Tài liệu của Cloudflare hướng các trang mới sang Workers. Pages cũ vẫn chạy.' },
      { q: 'Vì sao Cloudflare giúp trang tải nhanh hơn?', o: ['Có bản lưu sẵn ở máy chủ gần khách', 'Xóa bớt ảnh của bạn', 'Tăng tốc Wi-Fi nhà khách', 'Giảm số chữ trên trang'], a: 0, why: 'File tĩnh được trả từ nơi gần khách, khỏi đi xa tới máy chủ gốc.' },
      { q: 'Bước nào làm tên miền thật sự chuyển sang Cloudflare?', o: ['Đổi mật khẩu email', 'Cài tiện ích trình duyệt', 'Thay nameserver ở nơi mua tên miền', 'Đăng bài lên Facebook'], a: 2, why: 'Nameserver quyết định ai quản lý DNS của tên miền.' },
      { q: 'Trang giới thiệu doanh nghiệp, nhiều ảnh, muốn miễn phí. Điểm nào của Cloudflare có lợi?', o: ['Tặng máy tính', 'Tải file tĩnh không giới hạn lượt', 'Tự viết nội dung', 'Không cần tên miền để có email'], a: 1, why: 'Lượt tải file tĩnh trên Workers miễn phí và không giới hạn.' },
      { q: 'Vì sao phải bật xác thực hai lớp cho tài khoản Cloudflare?', o: ['Để trang đẹp hơn', 'Để được giảm giá', 'Để tải ảnh nhanh hơn', 'Vì tài khoản này điều khiển cả tên miền'], a: 3, why: 'Kẻ xấu vào được có thể trỏ web và email của bạn sang nơi khác.' }
    ],
    sources: [
      { t: 'How Cloudflare works', d: 'Giải thích vị trí và vai trò của Cloudflare.', url: 'https://developers.cloudflare.com/fundamentals/concepts/how-cloudflare-works/' },
      { t: 'Cloudflare: Proxy status', d: 'Đám mây cam, đám mây xám và khi nào dùng.', url: 'https://developers.cloudflare.com/dns/proxy-status/' },
      { t: 'Cloudflare: SSL modes', d: 'So sánh các chế độ mã hóa.', url: 'https://developers.cloudflare.com/ssl/origin-configuration/ssl-modes/' },
      { t: 'Cloudflare Workers: Static assets', d: 'Đăng trang tĩnh trên Workers.', url: 'https://developers.cloudflare.com/workers/static-assets/' }
    ]
  }
];
/* BAI_HOC_END */

// Bốn chặng trên bản đồ học. Bài mới phải được đặt vào một chặng, thứ tự trong "bai" là thứ tự học.
const CHANG = [
  { id: 'hieu', ten: 'Hiểu', mo: 'Biết mình đang làm gì', mau: '#C6F432', bai: ['webapp', 'web', 'ai'] },
  { id: 'viet', ten: 'Viết', mo: 'Làm và xem thử trên máy', mau: '#8FB8FF', bai: ['github', 'live-server', 'graphify'] },
  { id: 'luu', ten: 'Lưu', mo: 'Giữ dữ liệu, đóng gói', mau: '#FFB38A', bai: ['sql', 'postgresql', 'docker'] },
  { id: 'dang', ten: 'Đăng', mo: 'Đưa lên mạng cho khách xem', mau: '#7FE0C3', bai: ['netlify', 'vercel', 'cloudflare'] }
];
// Tên ngắn và một câu tóm tắt hiện trên bản đồ
const TEN_NGAN = {
  webapp: ['Web app là gì', 'Khi nào nên bỏ Excel'], web: ['HTML, CSS, JavaScript', 'Ba phần của mọi trang web'], ai: ['AI tạo sinh', 'Ra lệnh để có kết quả đúng ý'],
  github: ['GitHub', 'Lưu mã và quay lại bản cũ'], 'live-server': ['Live Server', 'Sửa file, trang tự cập nhật'], graphify: ['Graphify', 'Bản đồ cho dự án nhiều file'],
  sql: ['SQL', 'Hỏi dữ liệu bằng câu lệnh'], postgresql: ['PostgreSQL', 'Nơi cất dữ liệu lâu dài'], docker: ['Docker', 'Đóng gói để chạy ở đâu cũng được'],
  netlify: ['Netlify', 'Kéo thả là có trang web'], vercel: ['Vercel', 'Đẩy mã lên là có link xem'], cloudflare: ['Cloudflare', 'Gác cổng cho tên miền']
};
// Lộ trình gợi ý theo mục đích của người học
const LO_TRINH = [
  { id: 'thue', ten: 'Tôi định thuê làm web', bai: ['webapp', 'web', 'cloudflare'] },
  { id: 'trang', ten: 'Tôi tự làm trang giới thiệu', bai: ['web', 'live-server', 'github', 'netlify'] },
  { id: 'app', ten: 'Tôi làm app có dữ liệu', bai: ['web', 'github', 'sql', 'postgresql', 'docker', 'vercel'] },
  { id: 'code', ten: 'Tôi lập trình cùng AI', bai: ['ai', 'github', 'live-server', 'graphify', 'vercel'] }
];
