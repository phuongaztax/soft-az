/*
 * Dữ liệu và xử lý của trang chính: mẫu landing page, web app dùng thử, dự án, dịch vụ, hỏi đáp, form.
 * Bài học nằm ở js/bai-hoc.js, trang Kiến thức ở kien-thuc.html và js/kien-thuc.js.
 */
// Mẫu landing page. Ảnh chụp 800x600 đặt trong assets/img/mau/, mã nguồn mẫu tự làm ở mau/<id>/, đăng riêng tại az-landing-mau.vercel.app
const MAU_LP = [
  { id: 'ke-toan', name: 'Kế toán hộ kinh doanh', desc: 'Có công cụ ước tính thuế và bảng giá. Hợp với dịch vụ kế toán, tư vấn.', url: 'https://dichvuketoanhokinhdoanh.vercel.app/', img: 'assets/img/mau/ke-toan.jpg' },
  { id: 'spa', name: 'Spa', desc: 'Tông trầm sang trọng, bảng dịch vụ và đặt lịch. Hợp với spa, salon, thẩm mỹ.', url: 'https://ngocuyenspa.vercel.app/', img: 'assets/img/mau/spa.jpg' },
  { id: 'nha-khoa', name: 'Nha khoa', desc: 'Khách chọn triệu chứng và xem nên làm gì. Hợp với phòng khám.', url: 'https://az-landing-mau.vercel.app/nha-khoa/', img: 'assets/img/mau/nha-khoa.jpg' },
  { id: 'ca-phe', name: 'Quán cà phê', desc: 'Thực đơn theo nhóm món và giữ chỗ. Hợp với quán ăn, quán nước.', url: 'https://az-landing-mau.vercel.app/ca-phe/', img: 'assets/img/mau/ca-phe.jpg' },
  { id: 'dien-lanh', name: 'Sửa máy lạnh', desc: 'Tra lỗi nhanh, bảng giá và hẹn thợ. Hợp với dịch vụ sửa chữa tại nhà.', url: 'https://az-landing-mau.vercel.app/dien-lanh/', img: 'assets/img/mau/dien-lanh.jpg' },
  { id: 'lop-ve', name: 'Lớp học thiếu nhi', desc: 'Chọn tuổi của bé để xem lớp, lịch và học phí. Hợp với trung tâm, lớp năng khiếu.', url: 'https://az-landing-mau.vercel.app/lop-ve/', img: 'assets/img/mau/lop-ve.jpg' },
  { id: 'bat-dong-san', name: 'Bất động sản', desc: 'Thông tin căn nhà và công cụ tính tiền trả góp. Hợp với bán nhà, căn hộ, đất nền.', url: 'https://az-landing-mau.vercel.app/bat-dong-san/', img: 'assets/img/mau/bat-dong-san.jpg' },
  { id: 'giao-duc', name: 'Trung tâm đào tạo', desc: 'Bài thử 3 câu để xếp lớp, lịch khai giảng. Hợp với trung tâm ngoại ngữ, dạy nghề.', url: 'https://az-landing-mau.vercel.app/giao-duc/', img: 'assets/img/mau/giao-duc.jpg' },
  { id: 'quang-cao', name: 'Dịch vụ quảng cáo', desc: 'Khách nhập ngân sách, xem ước tính số khách. Hợp với agency, marketing.', url: 'https://az-landing-mau.vercel.app/quang-cao/', img: 'assets/img/mau/quang-cao.jpg' },
  { id: 'ban-san-pham', name: 'Bán sản phẩm', desc: 'Chọn loại, số lượng và tự tính tiền. Hợp với đặc sản, mỹ phẩm, đồ thủ công.', url: 'https://az-landing-mau.vercel.app/ban-san-pham/', img: 'assets/img/mau/ban-san-pham.jpg' },
  { id: 'don-nha', name: 'Dọn dẹp nhà cửa', desc: 'Kéo để lau sạch căn phòng, ước tính số giờ và giá. Hợp với giúp việc, vệ sinh.', url: 'https://az-landing-mau.vercel.app/don-nha/', img: 'assets/img/mau/don-nha.jpg' },
  { id: 'van-chuyen', name: 'Vận chuyển', desc: 'Chọn loại nhà, xem xe và giá. Hợp với chuyển nhà, chở hàng.', url: 'https://az-landing-mau.vercel.app/van-chuyen/', img: 'assets/img/mau/van-chuyen.jpg' },
  { id: 'the-thao', name: 'Sân thể thao', desc: 'Bảng giờ trống, chọn giờ và tính tiền. Hợp với sân bóng, phòng tập, câu lạc bộ.', url: 'https://az-landing-mau.vercel.app/the-thao/', img: 'assets/img/mau/the-thao.jpg' },
  { id: 'me-be', name: 'Chăm sóc mẹ và bé', desc: 'Kéo theo tuần tuổi để xem được giúp gì. Hợp với dịch vụ sau sinh, giữ trẻ.', url: 'https://az-landing-mau.vercel.app/me-be/', img: 'assets/img/mau/me-be.jpg' }
];

// Web app dùng thử, mã nguồn ở demo/<id>/, đăng riêng tại az-webapp-demo.vercel.app
const DEMO_APP = [
  { id: 'bang-luong', loai: 'web app', name: 'Bảng lương', desc: 'Nhập công, tăng ca, tạm ứng. Tự tính bảo hiểm, thuế TNCN và in phiếu lương.', url: 'https://az-webapp-demo.vercel.app/bang-luong/', img: 'assets/img/mau/app-bang-luong.jpg' },
  { id: 'ban-hang', loai: 'web app', name: 'Bán hàng quán cà phê', desc: 'Lên đơn, thu tiền, chuyển sang quầy pha và xem doanh thu trong ngày.', url: 'https://az-webapp-demo.vercel.app/ban-hang/', img: 'assets/img/mau/app-ban-hang.jpg' },
  { id: 'dat-san', loai: 'web app', name: 'Quản lý sân cầu lông', desc: 'Lịch 6 sân theo giờ, thu cọc, hủy lượt và doanh thu 7 ngày.', url: 'https://az-webapp-demo.vercel.app/dat-san/', img: 'assets/img/mau/app-dat-san.jpg' }
];

class Component extends DCLogic {
  constructor(props) { super(props); this.state = { cat: 'all', open: 0, form: 'idle', formText: '' }; }
  // Form tư vấn: có formEndpoint thì gửi vào Google Sheet; không có (hoặc lỗi) thì chuyển sang Zalo.
  guiYeuCau(e) {
    e.preventDefault();
    if (this.state.form === 'sending') return;
    const form = e.target, cfg = window.AZ_CONFIG;
    const val = (k) => form.elements[k].value.trim();
    const d = { ten: val('ten'), dienThoai: val('dienThoai'), nhuCau: val('nhuCau') };
    const text = 'Yêu cầu tư vấn từ web\nHọ tên: ' + d.ten + '\nSĐT/Zalo: ' + d.dienThoai + '\nNhu cầu: ' + (d.nhuCau || '(chưa ghi)');
    if (!cfg.formEndpoint) {
      const copied = this.chep(text);
      this.setState({ form: copied ? 'zalo' : 'zalo-tay', formText: text });
      window.open('https://zalo.me/' + cfg.zalo, '_blank', 'noopener');
      return;
    }
    this.setState({ form: 'sending' });
    // Không đặt Content-Type JSON: Apps Script không trả lời được yêu cầu CORS preflight
    fetch(cfg.formEndpoint, { method: 'POST', body: JSON.stringify(d) })
      .then((r) => r.json())
      .then((r) => { if (!r.ok) throw new Error('Chưa lưu được'); form.reset(); this.setState({ form: 'sent' }); })
      .catch(() => this.setState({ form: 'error', formText: text }));
  }
  // Điền sẵn tên mẫu vào form; giữ nguyên phần khách đã tự viết
  chonMau(m) {
    const form = document.querySelector('#lien-he form'), o = form.elements.nhuCau;
    const rieng = o.value.replace(/^Tôi muốn làm (?:landing page|web app) theo mẫu "[^"]*"\.\n?/, '');
    o.value = 'Tôi muốn làm ' + (m.loai || 'landing page') + ' theo mẫu "' + m.name + '".' + (rieng ? '\n' + rieng : '');
    document.getElementById('lien-he').scrollIntoView();
    form.elements.ten.focus({ preventScroll: true });
  }
  // Trang vẽ bằng JS nên link dạng /#lien-he phải tự cuộn sau khi vẽ xong
  componentDidMount() {
    const el = window.location.hash.length > 1 && document.getElementById(window.location.hash.slice(1));
    if (el) el.scrollIntoView();
  }
  chep(text) {
    const t = document.createElement('textarea');
    t.value = text; t.style.cssText = 'position:fixed;top:0;opacity:0';
    document.body.appendChild(t); t.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    t.remove(); return ok;
  }
  renderVals() {
    const projects = [
      { cat: 'Giáo dục', bg: '#FFE07A', live: true, url: 'https://hoctienganheasy.com/', host: 'hoctienganheasy.com', name: 'Học Tiếng Anh Easy', desc: 'Học tiếng Anh miễn phí từ A1 đến C2: từ vựng có hình và âm thanh, ngữ pháp, luyện hội thoại, đề thi thử, TOEIC.' },
      { cat: 'Giáo dục', bg: '#7FE0C3', live: true, url: 'https://math.soft-az.online/', host: 'math.soft-az.online', name: 'Toán Vui', desc: 'Bé từ 3 tuổi học tư duy toán qua bài học bằng hình, trò chơi con số, hình khối, so sánh và quy luật.' },
      { cat: 'Giáo dục', bg: '#C9B6FF', live: true, url: 'https://codebe.soft-az.online/', host: 'codebe.soft-az.online', name: 'Bé Lập Trình', desc: 'Trò chơi dạy lập trình cho bé từ 5 tuổi: xếp khối lệnh điều khiển xe qua màn, nhận sao và hình dán.' },
      { cat: 'Kế toán', bg: '#C6F432', name: 'KẾ TOÁN 99', desc: 'Phần mềm kế toán nhiều công ty theo Thông tư 99/2025/TT-BTC.' },
      { cat: 'Kế toán', bg: '#8FB8FF', name: 'Bảng Lương AZ', desc: 'Lập bảng lương cho nhiều doanh nghiệp, nối thẳng sang quyết toán TNCN.' },
      { cat: 'Kế toán', bg: '#FFB38A', name: 'Khai thuế nhà thầu Meta', desc: 'Tải hóa đơn quảng cáo Facebook, tự tổng hợp số liệu kê khai.' },
      { cat: 'Kế toán', bg: '#C9B6FF', name: 'Tổng hợp quyết toán TNCN', desc: 'Gom lương cả năm để lập tờ khai 05/QTT-TNCN.' },
      { cat: 'Quản lý', bg: '#7FE0C3', name: 'Hợp Đồng Nhanh AZ', desc: 'Báo giá, hợp đồng, nghiệm thu, thanh lý từ một nơi.' },
      { cat: 'Quản lý', bg: '#FFE07A', name: 'Sổ việc kế toán', desc: 'Quản lý đầu việc, hạn nộp báo cáo cho từng khách hàng.' },
      { cat: 'Quản lý', bg: '#8FB8FF', name: 'Quản lý kho', desc: 'Nhập – xuất – tồn, phiếu kho, báo cáo tồn theo kỳ.' },
      { cat: 'Website', bg: '#FFB38A', name: 'Landing 2.99', desc: 'Web bán mẫu landing page, chọn mẫu và tải về.' },
      { cat: 'Website', bg: '#C9B6FF', name: 'Sổ tra cứu pháp luật', desc: 'Tra cứu văn bản luật nhanh cho người làm kế toán.' },
      { cat: 'Website', bg: '#7FE0C3', name: 'Sổ thu chi', desc: 'Ghi chép thu chi cá nhân, xem theo tháng.' }
    ];
    const imgs = {"Kế toán": "assets/img/du-an-ke-toan.jpg", "Quản lý": "assets/img/du-an-quan-ly.jpg", "Giáo dục": "assets/img/du-an-giao-duc.jpg", "Website": "assets/img/du-an-website.jpg"};
    projects.forEach((p) => { p.img = imgs[p.cat]; });
    const cats = [['all', 'Tất cả'], ['Kế toán', 'Kế toán – thuế'], ['Quản lý', 'Quản lý'], ['Giáo dục', 'Giáo dục'], ['Website', 'Website & app']];
    const cur = this.state.cat;
    const faqData = [
      ['Tôi không rành công nghệ, có làm được không?', 'Được. Bạn chỉ cần kể công việc bằng lời và gửi file Excel đang dùng; phần kỹ thuật chúng tôi lo hết, kể cả tên miền và đưa web lên mạng.'],
      ['Phần mềm được làm bằng công nghệ gì?', 'Web app viết bằng HTML, CSS, JavaScript, dữ liệu lưu dạng JSON hoặc cơ sở dữ liệu. Chạy trên mọi trình duyệt máy tính và điện thoại, mọi tính năng đều được kiểm tra với số liệu thật trước khi bàn giao.'],
      ['Bao lâu thì có bản dùng thử?', 'Tùy phạm vi công việc. Thời gian cụ thể được thống nhất với bạn khi báo giá, trước khi bắt đầu làm.'],
      ['Sau bàn giao muốn thêm tính năng thì sao?', 'Chúng tôi tiếp tục hỗ trợ, báo giá riêng cho từng phần bổ sung, không bắt buộc gói bảo trì.']
    ];
    const names = projects.map((p) => p.name);
    const st = this.state;
    const chang = CHANG.map((c) => ({ ...c, bai: c.bai.map((id) => ({ ten: TEN_NGAN[id][0], href: 'kien-thuc.html#' + id })) }));
    return {
      chang, soBai: LESSONS_BASE.concat(lessonsExtra).length,
      mauLP: (st.mauHet ? MAU_LP : MAU_LP.slice(0, 6)).map((m) => ({ ...m, chon: () => this.chonMau(m) })),
      demoApp: DEMO_APP.map((m) => ({ ...m, chon: () => this.chonMau(m) })),
      conMau: !st.mauHet && MAU_LP.length > 6, nutMau: 'Xem thêm ' + (MAU_LP.length - 6) + ' mẫu', hienMau: () => this.setState({ mauHet: true }),
      guiYeuCau: (e) => this.guiYeuCau(e),
      dangGui: st.form === 'sending', nutGui: st.form === 'sending' ? 'Đang gửi…' : 'Gửi yêu cầu – nhận tư vấn',
      formMsg: { zalo: 'Đã chép nội dung. Bạn dán vào khung chat Zalo rồi bấm gửi để hoàn tất.', 'zalo-tay': 'Bạn chép nội dung dưới đây, dán vào khung chat Zalo rồi bấm gửi để hoàn tất.', sent: 'Đã nhận yêu cầu. Chúng tôi sẽ liên hệ với bạn sớm.', error: 'Chưa gửi được. Bạn chép nội dung dưới đây và gửi qua Zalo giúp chúng tôi.' }[st.form] || '',
      formZalo: ['zalo', 'zalo-tay', 'error'].includes(st.form), formText: st.formText,
      zaloHref: 'https://zalo.me/' + window.AZ_CONFIG.zalo, zaloSo: window.AZ_CONFIG.zalo,
      marq: names.concat(names),
      shown: cur === 'all' ? projects : projects.filter((p) => p.cat === cur),
      filters: cats.map(([id, label]) => ({
        label,
        bg: id === cur ? '#C6F432' : 'transparent',
        fg: id === cur ? '#0B0D12' : '#E3E5DE',
        pick: () => this.setState({ cat: id })
      })),
      services: [
        { n: '01', title: 'Landing page', desc: 'Một trang giới thiệu dịch vụ, có form nhận khách, đẹp trên điện thoại. Chọn mẫu có sẵn rồi thay nội dung của bạn.', href: '#landing-page', link: 'Xem các mẫu' },
        { n: '02', title: 'Web app quản lý nội bộ', desc: 'Thay các file Excel rời rạc bằng một phần mềm dùng chung, có phân quyền.', href: '#web-app', link: 'Dùng thử 3 web app' },
        { n: '03', title: 'Phần mềm kế toán – thuế', desc: 'Sổ sách theo TT99, TT58, TT200; bảng lương, quyết toán TNCN, thuế nhà thầu.' },
        { n: '04', title: 'Tự động hóa công việc', desc: 'Đọc hóa đơn, tổng hợp số liệu, tự sinh mẫu biểu và hợp đồng.' },
        { n: '05', title: 'Nâng cấp dự án có sẵn', desc: 'Sửa lỗi, thêm tính năng, làm mới giao diện cho web đang chạy.' },
        { n: '06', title: 'Website, tên miền & hosting', desc: 'Website nhiều trang, tư vấn tên miền, đưa web lên mạng, tối ưu chi phí duy trì.' }
      ],
      faqs: faqData.map(([q, a], i) => ({
        q, a,
        open: this.state.open === i,
        sign: this.state.open === i ? '−' : '+',
        toggle: () => this.setState({ open: this.state.open === i ? -1 : i })
      }))
    };
  }
}

window.mountPage(Component, document.getElementById('app'), document.getElementById('tpl'));
