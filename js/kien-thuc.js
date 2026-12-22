/*
 * Trang Kiến thức. Địa chỉ kien-thuc.html là bản đồ, kien-thuc.html#docker là bài có id "docker".
 * Dữ liệu ở js/bai-hoc.js, khuôn mẫu ở kien-thuc.html.
 */
const BAI = LESSONS_BASE.concat(lessonsExtra);
const THU_TU = CHANG.flatMap((c) => c.bai);
const TIEU_DE = document.title;
const LAM_MOI = { sl: 0, lenh: 0, chep: '', doc: -1, qi: 0, qpick: -1, score: 0, qdone: false };
const baiTuDiaChi = () => { const id = window.location.hash.slice(1); return THU_TU.includes(id) ? id : ''; };
// `mã` và **đậm** trong đoạn văn
const tach = (s) => s.split(/(`[^`]+`|\*\*[^*]+\*\*)/).filter(Boolean).map((x) => x[0] === '`' ? { c: x.slice(1, -1) } : x.startsWith('**') ? { b: x.slice(2, -2) } : { t: x });

class Component extends DCLogic {
  constructor(props) {
    super(props);
    let done = {}; try { done = JSON.parse(window.localStorage.getItem('az_kt_done')) || {}; } catch (e) { done = {}; }
    this.state = { ...LAM_MOI, bai: baiTuDiaChi(), lo: '', done };
  }
  componentDidMount() {
    this.datTieuDe();
    window.addEventListener('hashchange', () => {
      const cu = this.state.bai, bai = baiTuDiaChi();
      this.setState({ ...LAM_MOI, bai });
      this.datTieuDe();
      window.scrollTo(0, 0);
      if (cu !== bai) document.querySelector('h1').focus({ preventScroll: true });
    });
  }
  datTieuDe() {
    const L = BAI.find((l) => l.id === this.state.bai);
    document.title = L ? L.title + ' – AZ App Studio' : TIEU_DE;
  }
  renderVals() {
    const st = this.state, done = st.done, lo = LO_TRINH.find((r) => r.id === st.lo);
    const xong = THU_TU.filter((id) => done[id] !== undefined).length;
    const chung = {
      laBanDo: !st.bai, laBai: !!st.bai, soBai: BAI.length, capNhat,
      tienDo: xong ? 'Bạn đã xong ' + xong + ' trên ' + BAI.length + ' bài' : 'Bạn chưa làm bài nào', phanTram: Math.round(xong / BAI.length * 100) + '%',
      loTrinh: LO_TRINH.map((r) => ({ ten: r.ten, chon: r.id === st.lo, bam: () => this.setState({ lo: r.id === st.lo ? '' : r.id }) })),
      chang: CHANG.map((c) => ({ ...c, ds: c.bai.map((id) => {
        const da = done[id] !== undefined, vt = lo ? lo.bai.indexOf(id) : -1;
        return { ten: TEN_NGAN[id][0], tom: TEN_NGAN[id][1], href: '#' + id, xong: da, day: id === st.bai ? 'page' : null,
          diem: da ? 'Đã xong, đúng ' + done[id] + '/' + BAI.find((l) => l.id === id).quiz.length + ' câu' : '',
          so: vt >= 0 ? vt + 1 : da && !lo ? '✓' : '', lop: lo ? (vt >= 0 ? 'trong' : 'ngoai') : da ? 'xong' : '' };
      }) }))
    };
    if (!st.bai) return chung;

    const L = BAI.find((l) => l.id === st.bai), c = CHANG.find((x) => x.bai.includes(L.id));
    const slides = L.slides || [], thu = L.thu || [], T = thu[st.lenh], quiz = L.quiz, Q = quiz[st.qi], daChon = st.qpick >= 0;
    const doc = L.readings || [], sau = THU_TU[THU_TU.indexOf(L.id) + 1];
    const den = (id) => () => document.getElementById(id).scrollIntoView();
    const nhay = [[slides.length, 'p-slide', 'Slide'], [L.phan, 'p-noidung', 'Nội dung'], [thu.length, 'p-lenh', 'Lệnh hay dùng'], [1, 'p-nho', 'Ghi nhớ'], [1, 'p-quiz', 'Trắc nghiệm'], [1, 'p-link', 'Tài liệu']];
    return {
      ...chung, L, mau: c.mau, tenChang: c.ten,
      nhay: nhay.filter((x) => x[0]).map(([, id, ten]) => ({ ten, di: den(id) })),
      coSoDo: !!L.soDo, coPhan: !!L.phan, coThu: thu.length > 0, coSlide: slides.length > 0, coMeo: (L.tips || []).length > 0, coDoc: doc.length > 0,
      phan: (L.phan || []).map((s) => ({ h: s.h, ma: s.ma, p: (s.p || []).map(tach), ds: (s.ds || []).map(tach), coDs: !!s.ds, p2: (s.p2 || []).map(tach) })),
      slide: slides[st.sl], slideAlt: 'Slide ' + (st.sl + 1) + ': ' + L.title, slideSo: (st.sl + 1) + ' / ' + slides.length,
      lui: () => this.setState({ sl: (st.sl - 1 + slides.length) % slides.length }), toi: () => this.setState({ sl: (st.sl + 1) % slides.length }),
      thu: thu.map((t, i) => ({ ten: t.ten, chon: i === st.lenh, bam: () => this.setState({ lenh: i, chep: '' }) })), T,
      nutChep: st.chep || 'Chép',
      chep: () => {
        const bao = (chep) => { if (this.state.bai === L.id && this.state.lenh === st.lenh) this.setState({ chep }); };
        if (!navigator.clipboard) { bao('Hãy bôi đen để chép'); return; }
        navigator.clipboard.writeText(T.lenh).then(() => bao('Đã chép'), () => bao('Hãy bôi đen để chép'));
      },
      doc: doc.map((d, i) => ({ ...d, mo: i === st.doc, nut: i === st.doc ? 'Thu gọn' : 'Đọc bài', bam: () => this.setState({ doc: i === st.doc ? -1 : i }) })),
      dangLam: !st.qdone, lamXong: st.qdone, Q, cauSo: st.qi + 1, soCau: quiz.length, diem: st.score, daChon,
      quizPt: Math.round((st.qi + (daChon ? 1 : 0)) / quiz.length * 100) + '%',
      luaChon: Q.o.map((chu, k) => ({ chu, lop: !daChon ? '' : k === Q.a ? 'dung' : k === st.qpick ? 'sai' : '',
        bam: () => { if (this.state.qpick < 0) this.setState({ qpick: k, score: st.score + (k === Q.a ? 1 : 0) }); } })),
      nhanXet: st.qpick === Q.a ? 'Đúng rồi.' : 'Chưa đúng.',
      nutCau: st.qi + 1 < quiz.length ? 'Câu tiếp theo' : 'Xem kết quả',
      cauSau: () => {
        if (st.qi + 1 < quiz.length) { this.setState({ qi: st.qi + 1, qpick: -1 }); return; }
        const d = { ...done, [L.id]: Math.max(st.score, done[L.id] || 0) };
        try { window.localStorage.setItem('az_kt_done', JSON.stringify(d)); } catch (e) { /* trình duyệt chặn lưu: vẫn hiện kết quả */ }
        this.setState({ qdone: true, done: d });
      },
      lamLai: () => this.setState({ qi: 0, qpick: -1, score: 0, qdone: false }),
      loiKet: st.score >= quiz.length - 1 ? 'Bạn đã nắm chắc bài này.' : st.score >= quiz.length * 0.6 ? 'Khá tốt. Xem lại phần Ghi nhớ cho những câu sai.' : 'Hãy đọc lại nội dung và phần Ghi nhớ rồi thử lại.',
      baiSau: sau ? { href: '#' + sau, ten: TEN_NGAN[sau][0] } : null
    };
  }
}

window.mountPage(Component, document.getElementById('app'), document.getElementById('tpl'));
