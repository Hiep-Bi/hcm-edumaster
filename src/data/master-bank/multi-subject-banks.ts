import type {
  MasterDifficulty,
  MasterGrade,
  MasterProblem,
  MasterSubject,
  MasterTopicMeta,
} from '@/types/master-bank'
import {
  buildPrimaryHumanities,
  buildSecondaryEnglish,
  buildSecondaryLiterature,
} from './multi-subject-humanities'

function diffForIndex(idx: number, total: number): MasterDifficulty {
  const ratio = idx / Math.max(1, total)
  if (ratio < 0.25) return 'NHAN_BIET'
  if (ratio < 0.6) return 'THONG_HIEU'
  if (ratio < 0.88) return 'VAN_DUNG'
  return 'VAN_DUNG_CAO'
}

function pad3(n: number): string {
  return String(n).padStart(3, '0')
}

function fmt(n: number, decimals = 2): string {
  const rounded = Number(n.toFixed(decimals))
  return String(rounded)
}

function acc(val: string): string[] {
  return val.includes('.') ? [val.replace('.', ',')] : []
}

export const MULTI_SUBJECT_COUNTS: Record<MasterGrade, Partial<Record<MasterSubject, number>>> = {
  1: { tieng_viet: 150, tieng_anh: 150 },
  2: { tieng_viet: 150, tieng_anh: 150 },
  3: { tieng_viet: 150, tieng_anh: 150 },
  4: { tieng_viet: 150, tieng_anh: 150 },
  5: { tieng_viet: 150, tieng_anh: 150 },
  6: { ngu_van: 500, tieng_anh: 500, khtn: 500 },
  7: { ngu_van: 500, tieng_anh: 500, khtn: 500 },
  8: { ngu_van: 500, tieng_anh: 500, khtn: 500 },
  9: { ngu_van: 500, tieng_anh: 500, khtn: 500 },
  10: { ngu_van: 800, tieng_anh: 800, vat_li: 800, hoa_hoc: 800, sinh_hoc: 800 },
  11: { ngu_van: 800, tieng_anh: 800, vat_li: 800, hoa_hoc: 800, sinh_hoc: 800 },
  12: { ngu_van: 800, tieng_anh: 800, vat_li: 800, hoa_hoc: 800, sinh_hoc: 800 },
}

export function getMultiSubjectTopics(grade: MasterGrade): MasterTopicMeta[] {
  if (grade <= 5) {
    return [
      {
        id: `ms-l${grade}-tv`,
        grade,
        subject: 'tieng_viet',
        title: `Tiếng Việt Lớp ${grade} · Chính tả, Từ loại & Thành phần câu`,
        shortLabel: 'Tiếng Việt',
        badge: '150 bài',
        description: 'Chính tả, danh – động – tính từ, đồng nghĩa – trái nghĩa, chủ – vị – trạng ngữ, so sánh – nhân hóa chuẩn SGK.',
      },
      {
        id: `ms-l${grade}-en`,
        grade,
        subject: 'tieng_anh',
        title: `Tiếng Anh Lớp ${grade} · Từ vựng, Giới từ & Ngữ pháp Tiểu học`,
        shortLabel: 'Tiếng Anh',
        badge: '150 bài',
        description: 'Giới từ in/on/at, động từ to be/have, chia thì cơ bản, câu hỏi Wh- & so sánh chuẩn Tiểu học.',
      },
    ]
  }

  if (grade <= 9) {
    const khtnMeta: Record<6 | 7 | 8 | 9, { ly: [string, string]; hoa: [string, string]; sinh: [string, string] }> = {
      6: {
        ly: ['KHTN 6 · Vật lí (Lực, Trọng lượng & Khối lượng riêng)', 'Trọng lượng P = 10m, độ dãn lò xo, hợp lực cùng phương, khối lượng riêng & đổi đơn vị đo.'],
        hoa: ['KHTN 6 · Hóa học (Không khí, Dung dịch & Tách chất)', 'Thành phần 21% oxygen trong không khí, pha dung dịch, tách hỗn hợp & thang nhiệt độ.'],
        sinh: ['KHTN 6 · Sinh học (Kính hiển vi & Tế bào)', 'Độ phóng đại kính hiển vi, phân chia tế bào a·2^k, đổi kích thước µm ↔ mm & quang hợp.'],
      },
      7: {
        ly: ['KHTN 7 · Vật lí (Tốc độ, Âm thanh & Phản xạ ánh sáng)', 'Tốc độ v = s/t, đổi km/h ↔ m/s, tần số âm f = N/t, đo độ sâu tiếng vang & gương phẳng.'],
        hoa: ['KHTN 7 · Hóa học (Nguyên tử, Phân tử & Hóa trị)', 'Đếm hạt nguyên tử 2p + n, khối lượng phân tử amu, phần trăm nguyên tố & công thức hóa học.'],
        sinh: ['KHTN 7 · Sinh học (Trao đổi chất & Năng lượng)', 'Nhịp tim – lưu lượng máu, nhu cầu nước 40 mL/kg, thoát hơi nước & tích lũy chất hữu cơ.'],
      },
      8: {
        ly: ['KHTN 8 · Vật lí (Áp suất, Archimedes & Đòn bẩy)', 'Khối lượng riêng D = m/V, áp suất rắn – lỏng, lực đẩy Archimedes F_A = d·V & moment đòn bẩy.'],
        hoa: ['KHTN 8 · Hóa học (Mol, Khí đkc, Tỉ khối & Nồng độ)', 'Số mol n = m/M, thể tích khí đkc V = 24,79n, tỉ khối khí, nồng độ C% & nồng độ mol C_M.'],
        sinh: ['KHTN 8 · Sinh học (Cơ thể người & Sinh thái)', 'Dung tích sống phổi, chu kì tim, khẩu phần dinh dưỡng kcal & mật độ quần thể sinh vật.'],
      },
      9: {
        ly: ['KHTN 9 · Vật lí (Cơ năng, Điện học & Quang học)', 'Động năng 1/2mv², định luật Ohm I = U/R, công suất P = U²/R, Joule–Lenz Q = I²Rt & kính lúp.'],
        hoa: ['KHTN 9 · Hóa học (Kim loại, Hydrocarbon, Alcohol & Ester)', 'Kim loại + HCl, đốt cháy hydrocarbon, độ cồn ethanol, acetic acid & phản ứng ester hóa.'],
        sinh: ['KHTN 9 · Sinh học (ADN, Dịch mã & Nguyên phân)', 'Liên kết H = 2A + 3G, chiều dài ADN 3,4 Å, dịch mã chuỗi polypeptide & nguyên phân a·2^k.'],
      },
    }
    const km = khtnMeta[grade as 6 | 7 | 8 | 9]
    return [
      {
        id: `ms-l${grade}-van`,
        grade,
        subject: 'ngu_van',
        title: `Ngữ văn Lớp ${grade} · Đọc hiểu, Tiếng Việt & Tu từ`,
        shortLabel: 'Ngữ văn',
        badge: '500 bài',
        description:
          grade === 9
            ? 'Bám sát cấu trúc Tuyển sinh 10 TP.HCM 2027 (ngữ liệu ngoài SGK, tu từ, Tiếng Việt, NLXH P-A-S-R).'
            : 'Đọc hiểu văn bản văn học, nghị luận, biện pháp tu từ & kiến thức Tiếng Việt chuẩn CV 7991.',
      },
      {
        id: `ms-l${grade}-en`,
        grade,
        subject: 'tieng_anh',
        title:
          grade === 9
            ? 'Tiếng Anh 9 · Chuẩn CV 14084 Tuyển sinh 10 TP.HCM'
            : `Tiếng Anh Lớp ${grade} · Ngữ âm, Ngữ pháp & Word Form`,
        shortLabel: 'Tiếng Anh',
        badge: '500 bài',
        description: 'Phát âm -s/-ed, trọng âm, chia thì, Word Form, câu bị động, tường thuật, điều kiện & từ điển.',
      },
      {
        id: `ms-l${grade}-khtn-ly`,
        grade,
        subject: 'khtn',
        title: km.ly[0],
        shortLabel: 'KHTN · Vật lí',
        badge: '170 bài',
        description: km.ly[1],
      },
      {
        id: `ms-l${grade}-khtn-hoa`,
        grade,
        subject: 'khtn',
        title: km.hoa[0],
        shortLabel: 'KHTN · Hóa học',
        badge: '170 bài',
        description: km.hoa[1],
      },
      {
        id: `ms-l${grade}-khtn-sinh`,
        grade,
        subject: 'khtn',
        title: km.sinh[0],
        shortLabel: 'KHTN · Sinh học',
        badge: '160 bài',
        description: km.sinh[1],
      },
    ]
  }

  const thptMeta: Record<
    10 | 11 | 12,
    {
      ly1: [string, string, string]
      ly2: [string, string, string]
      hoa1: [string, string, string]
      hoa2: [string, string, string]
      sinh1: [string, string, string]
      sinh2: [string, string, string]
    }
  > = {
    10: {
      ly1: ['Vật lí 10 · Động học, Newton & Cơ năng', 'Lý · Động học & Newton', 'Chuyển động biến đổi đều, rơi tự do, định luật II Newton, công cơ học & bảo toàn cơ năng.'],
      ly2: ['Vật lí 10 · Động lượng, Moment & Tròn đều', 'Lý · Động lượng & Moment', 'Va chạm mềm bảo toàn động lượng, công suất, hiệu suất, moment ngẫu lực & chuyển động tròn đều.'],
      hoa1: ['Hóa học 10 · Nguyên tử, Enthalpy & Oxi hóa – Khử', 'Hóa · Nguyên tử & Enthalpy', 'Cấu tạo nguyên tử, nguyên tử khối trung bình đồng vị, biến thiên Enthalpy, tốc độ phản ứng & bảo toàn e.'],
      hoa2: ['Hóa học 10 · Nhóm Halogen & Phản ứng Vô cơ', 'Hóa · Halogen & Muối', 'Phản ứng Halogen đẩy nhau, kết tủa AgCl, HCl tác dụng kim loại – đá vôi & nhiệt phân điều chế O₂.'],
      sinh1: ['Sinh học 10 · Năng lượng Tế bào & Nguyên phân', 'Sinh · Tế bào & Vi sinh', 'Hô hấp hiếu khí tạo ATP, quang hợp, nguyên phân a·2^k, NST môi trường cấp & sinh trưởng vi sinh vật.'],
      sinh2: ['Sinh học 10 · Giảm phân, Chu kì Tế bào & Lên men', 'Sinh · Giảm phân & Chu kì TB', 'Giảm phân tạo tinh trùng/trứng, chu kì tế bào, thoi phân bào, chromatid & lên men lactic/ethylic.'],
    },
    11: {
      ly1: ['Vật lí 11 · Dao động, Sóng cơ & Giao thoa Young', 'Lý · Dao động & Sóng', 'Dao động điều hòa, con lắc lò xo, bước sóng λ = v/f, giao thoa khe Young & định luật Coulomb.'],
      ly2: ['Vật lí 11 · Điện trường, Tụ điện & Dòng điện', 'Lý · Điện trường & Mạch kín', 'Cường độ điện trường E = U/d, điện tích & năng lượng tụ điện, định luật Ohm toàn mạch & sóng dừng.'],
      hoa1: ['Hóa học 11 · Cân bằng Hóa học, pH & Chuẩn độ', 'Hóa · Cân bằng & pH', 'Tính pH dung dịch acid/base mạnh, hằng số cân bằng Kc, chuẩn độ acid–base & hợp chất Nitrogen/Sulfur.'],
      hoa2: ['Hóa học 11 · Hữu cơ (Hydrocarbon, Alcohol, Aldehyde, Acid)', 'Hóa · Hữu cơ 11 & IUPAC', 'Đốt cháy alkane, alkene cộng Br₂, alkyne + AgNO₃/NH₃, alcohol + Na, tráng bạc aldehyde & acid hữu cơ.'],
      sinh1: ['Sinh học 11 · Trao đổi chất ở Thực vật & Động vật', 'Sinh · Quang hợp & Tuần hoàn', 'Năng suất quang hợp, lưu lượng tim Q = V·f, trao đổi khí, dinh dưỡng & vận tốc xung thần kinh.'],
      sinh2: ['Sinh học 11 · Cân bằng Nội môi & Sinh sản Sinh vật', 'Sinh · Nội môi & Sinh sản', 'Thông khí phổi, sinh trưởng thực vật, thụ tinh kép (2n/3n), vận tốc máu & tỉ lệ nảy mầm hạt giống.'],
    },
    12: {
      ly1: ['Vật lí 12 · Vật lí Nhiệt & Khí lí tưởng', 'Lý · Nhiệt & Khí lí tưởng', 'Nhiệt lượng Q = mcΔt, nóng chảy Q = λm, đẳng nhiệt Boyle, đẳng áp Charles & nguyên lí I NĐLH.'],
      ly2: ['Vật lí 12 · Từ trường, Cảm ứng Điện từ & Hạt nhân', 'Lý · Từ trường & Hạt nhân', 'Lực từ F = BIl sinα, từ thông, suất điện động cảm ứng, máy biến áp & phóng xạ hạt nhân.'],
      hoa1: ['Hóa học 12 · Pin Điện hóa, Điện phân & Kim loại', 'Hóa · Điện hóa & Kim loại', 'Suất điện động Pin Galvani E°pin, điện phân Faraday, luyện gang Hematite, chuẩn độ KMnO₄ & NPK.'],
      hoa2: ['Hóa học 12 · Ester, Carbohydrate, Amine & Peptide', 'Hóa · Hữu cơ 12 & IUPAC', 'Xà phòng hóa ester, tráng gương glucose, lên men rượu có hiệu suất, amine + HCl & amino acid/peptide.'],
      sinh1: ['Sinh học 12 · Di truyền Phân tử & Đột biến NST', 'Sinh · ADN – Dịch mã – ĐB', 'Chiều dài gen, liên kết H = 2A + 3G, nhân đôi bán bảo toàn 2^k - 2, dịch mã & đột biến số lượng NST.'],
      sinh2: ['Sinh học 12 · Hoán vị gen, Hardy–Weinberg & Sinh thái', 'Sinh · Hoán vị – QT – Sinh thái', 'Tỉ lệ giao tử hoán vị f/2, cân bằng Hardy–Weinberg, quy luật Mendel, đa alen & hiệu suất sinh thái.'],
    },
  }
  const tm = thptMeta[grade as 10 | 11 | 12]

  return [
    { id: `ms-l${grade}-ly-1`, grade, subject: 'vat_li', title: tm.ly1[0], shortLabel: tm.ly1[1], badge: '400 bài', description: tm.ly1[2] },
    { id: `ms-l${grade}-ly-2`, grade, subject: 'vat_li', title: tm.ly2[0], shortLabel: tm.ly2[1], badge: '400 bài', description: tm.ly2[2] },
    { id: `ms-l${grade}-hoa-1`, grade, subject: 'hoa_hoc', title: tm.hoa1[0], shortLabel: tm.hoa1[1], badge: '400 bài', description: tm.hoa1[2] },
    { id: `ms-l${grade}-hoa-2`, grade, subject: 'hoa_hoc', title: tm.hoa2[0], shortLabel: tm.hoa2[1], badge: '400 bài', description: tm.hoa2[2] },
    { id: `ms-l${grade}-sinh-1`, grade, subject: 'sinh_hoc', title: tm.sinh1[0], shortLabel: tm.sinh1[1], badge: '400 bài', description: tm.sinh1[2] },
    { id: `ms-l${grade}-sinh-2`, grade, subject: 'sinh_hoc', title: tm.sinh2[0], shortLabel: tm.sinh2[1], badge: '400 bài', description: tm.sinh2[2] },
    {
      id: `ms-l${grade}-van`,
      grade,
      subject: 'ngu_van',
      title: `Ngữ văn Lớp ${grade} · Đọc hiểu, Tu từ & Kỹ thuật Nghị luận`,
      shortLabel: 'Ngữ văn',
      badge: '800 bài',
      description: 'Thể thơ, biện pháp tu từ, thao tác lập luận, phong cách ngôn ngữ & khung P-A-S-R chuẩn TN THPT.',
    },
    {
      id: `ms-l${grade}-en`,
      grade,
      subject: 'tieng_anh',
      title: `Tiếng Anh Lớp ${grade} · Chuẩn Form TN THPT 2025–2027`,
      shortLabel: 'Tiếng Anh',
      badge: '800 bài',
      description: 'Ngữ âm, trọng âm, chia thì, Word Form, đảo ngữ, collocation, từ điển & sắp xếp đoạn văn.',
    },
  ]
}

// =====================================================================
// THCS KHTN GENERATORS (170 LÝ + 170 HÓA + 160 SINH = 500 / GRADE, 0 DUPS)
// =====================================================================

function buildKhtnGrade6(out: MasterProblem[]) {
  const grade = 6 as const
  const objs = ['thùng sách', 'bao gạo', 'khối gỗ', 'vali du lịch', 'tạ sắt']
  // 170 Lý 6 (5 × 34, grid 7 × 5)
  for (let i = 0; i < 170; i++) {
    const mode = i % 5
    const t = Math.floor(i / 5) // 0..33
    const p = t % 7 // 0..6
    const q = Math.floor(t / 7) // 0..4
    const id = `l6-khtn-ly-${pad3(i + 1)}`
    const code = `L6-KL-${pad3(i + 1)}`
    if (mode === 0) {
      const m = 2 + p + q * 8
      const P = m * 10
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l6-khtn-ly', topicTitle: 'KHTN 6 · Trọng lượng & Khối lượng',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 6 · Công thức P = 10m',
        title: `Tính trọng lượng ${objs[q]} nặng ${m} kg`,
        prompt: `Một ${objs[q]} có khối lượng $m = ${m}\\text{ kg}$. Tính trọng lượng $P$ của vật đó (lấy $P = 10\\cdot m$, đơn vị: **N**).`,
        answer: String(P), unit: 'N',
        hint: 'Công thức liên hệ trọng lượng và khối lượng: $P = 10\\cdot m$ (với $m$ tính theo $\\text{kg}$).',
        solutionSteps: [
          '**Bước 1 (Công thức gốc KHTN 6):** $P = 10\\cdot m$ ($m$ tính bằng $\\text{kg}$, $P$ tính bằng $\\text{N}$).',
          `**Bước 2 (Thay số):** $P = 10 \\times ${m} = \\mathbf{${P}\\text{ N}}$.`,
        ],
        quickTrick: 'Trọng lượng (N) bằng đúng $10$ lần khối lượng (kg)!',
      })
    } else if (mode === 1) {
      const l0 = 12 + p * 2 // 12..24 cm
      const dl1 = 1.5 + q * 0.5 // 1.5..3.5 cm per 100g
      const k = 2 + (p % 3)
      const mGram = k * 100
      const lNew = fmt(l0 + dl1 * k, 1)
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l6-khtn-ly', topicTitle: 'KHTN 6 · Độ dãn lò xo',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 6 · Lực đàn hồi lò xo',
        title: `Chiều dài lò xo (l₀ = ${l0} cm, dãn ${dl1} cm / 100g)`,
        prompt: `Một lò xo treo thẳng đứng có chiều dài tự nhiên $l_0 = ${l0}\\text{ cm}$. Khi treo quả nặng $100\\text{ g}$, lò xo dãn thêm $${dl1}\\text{ cm}$. Hỏi khi treo vật nặng $${mGram}\\text{ g}$, chiều dài tổng cộng của lò xo là bao nhiêu **cm**?`,
        answer: lNew, acceptedAnswers: acc(lNew), unit: 'cm',
        hint: 'Độ dãn tỉ lệ thuận với khối lượng vật treo; đừng quên cộng thêm chiều dài tự nhiên $l_0$!',
        solutionSteps: [
          `**Bước 1 (Tính độ dãn khi treo $${mGram}\\text{ g}$):** Vì $${mGram}\\text{ g}$ gấp $${k}$ lần $100\\text{ g}$ nên $\\Delta l = ${k}\\times ${dl1} = ${fmt(dl1 * k, 1)}\\text{ cm}$.`,
          `**Bước 2 (Cộng chiều dài ban đầu $l_0$):** $l = l_0 + \\Delta l = ${l0} + ${fmt(dl1 * k, 1)} = \\mathbf{${lNew}\\text{ cm}}$.`,
        ],
        quickTrick: 'Đề hỏi **chiều dài lò xo** nhớ cộng $l_0$; hỏi **độ dãn** thì chỉ lấy $\\Delta l$!',
      })
    } else if (mode === 2) {
      const V = 20 + q * 10 // 20..60 cm3
      const D = 2 + p * 0.5 // 2..5 g/cm3
      const m = fmt(D * V, 1)
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l6-khtn-ly', topicTitle: 'KHTN 6 · Đo khối lượng & Thể tích',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 6 · Cân & Bình chia độ',
        title: `Tính khối lượng riêng (m = ${m} g, V = ${V} cm³)`,
        prompt: `Dùng cân đo được khối lượng viên đá là $m = ${m}\\text{ g}$. Thả chìm viên đá vào bình chia độ thì mực nước dâng thêm $V = ${V}\\text{ cm}^3$. Tính khối lượng của $1\\text{ cm}^3$ đá đó theo đơn vị **g/cm³**.`,
        answer: fmt(D, 1), acceptedAnswers: acc(fmt(D, 1)), unit: 'g/cm³',
        hint: 'Lấy khối lượng $m$ (g) chia cho thể tích $V$ ($\\text{cm}^3$).',
        solutionSteps: [
          '**Bước 1 (Công thức tính khối lượng $1\\text{ cm}^3$ chất):** $D = \\dfrac{m}{V}$.',
          `**Bước 2 (Thay số):** $D = \\dfrac{${m}}{${V}} = \\mathbf{${fmt(D, 1)}\\text{ g/cm}^3}$.`,
        ],
        quickTrick: 'Thể tích vật rắn không thấm nước đúng bằng phần nước dâng thêm trong bình chia độ!',
      })
    } else if (mode === 3) {
      const f1 = 25 + p * 5
      const f2 = 10 + q * 4
      const sameDir = (p + q) % 2 === 0
      const fNet = sameDir ? f1 + f2 : f1 - f2
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l6-khtn-ly', topicTitle: 'KHTN 6 · Hợp lực & Ma sát',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 6 · Tổng hợp hai lực cùng phương',
        title: `Hai lực ${sameDir ? 'cùng chiều' : 'ngược chiều'} (${f1}N & ${f2}N)`,
        prompt: `Hai bạn cùng kéo một chiếc xe đồ chơi theo phương nằm ngang với hai lực **${sameDir ? 'cùng chiều' : 'ngược chiều'}** có độ lớn $F_1 = ${f1}\\text{ N}$ và $F_2 = ${f2}\\text{ N}$. Tính độ lớn hợp lực tác dụng lên xe (đơn vị: **N**).`,
        answer: String(fNet), unit: 'N',
        hint: sameDir ? 'Hai lực cùng chiều: cộng hai độ lớn $F = F_1 + F_2$.' : 'Hai lực ngược chiều: trừ hai độ lớn $F = |F_1 - F_2|$.',
        solutionSteps: [
          sameDir
            ? '**Bước 1 (Quy tắc hai lực cùng chiều):** $F = F_1 + F_2$.'
            : '**Bước 1 (Quy tắc hai lực ngược chiều):** $F = |F_1 - F_2|$.',
          `**Bước 2 (Thay số):** $F = ${f1} ${sameDir ? '+' : '-'} ${f2} = \\mathbf{${fNet}\\text{ N}}$.`,
        ],
        quickTrick: 'Cùng chiều → Cộng ($+$); Ngược chiều → Trừ ($-$)!',
      })
    } else {
      const mKg = 2 + p // 2..8 kg
      const mTare = 150 + q * 50 // 150..350 g
      const mNet = mKg * 1000 - mTare
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l6-khtn-ly', topicTitle: 'KHTN 6 · Đổi đơn vị đo lường',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 6 · Đo khối lượng & Đổi đơn vị',
        title: `Đổi đơn vị & trừ khối lượng vỏ hộp (${mKg} kg, vỏ ${mTare} g)`,
        prompt: `Đặt một hộp trái cây lên cân thấy tổng khối lượng là $${mKg}\\text{ kg}$. Biết vỏ hộp rỗng nặng $${mTare}\\text{ g}$. Tính khối lượng riêng phần trái cây bên trong theo đơn vị **gam (g)**.`,
        answer: String(mNet), unit: 'g',
        hint: 'Đổi $\\text{kg} \\to \\text{g}$ (nhân $1000$) trước rồi trừ khối lượng vỏ hộp.',
        solutionSteps: [
          `**Bước 1 (Đổi sang gam):** $${mKg}\\text{ kg} = ${mKg * 1000}\\text{ g}$.`,
          `**Bước 2 (Trừ khối lượng vỏ hộp):** $m_{\\text{trái cây}} = ${mKg * 1000} - ${mTare} = \\mathbf{${mNet}\\text{ g}}$.`,
        ],
        quickTrick: 'Luôn đổi $1\\text{ kg} = 1000\\text{ g}$ để cùng đơn vị trước khi cộng trừ!',
      })
    }
  }

  // 170 Hóa 6 (5 × 34, grid 7 × 5)
  for (let i = 0; i < 170; i++) {
    const mode = i % 5
    const t = Math.floor(i / 5)
    const p = t % 7
    const q = Math.floor(t / 7)
    const id = `l6-khtn-hoa-${pad3(i + 1)}`
    const code = `L6-KH-${pad3(i + 1)}`
    if (mode === 0) {
      const vAir = 20 + p * 10 + q * 100 // 20..480 L, all 34 unique
      const vO2 = fmt(vAir * 0.21, 2)
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l6-khtn-hoa', topicTitle: 'KHTN 6 · Không khí & Oxygen',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 6 · Thành phần 21% Oxygen',
        title: `Tính thể tích khí Oxygen trong ${vAir} lít không khí`,
        prompt: `Biết khí Oxygen chiếm $21\\%$ thể tích không khí. Trong một bình chứa $${vAir}\\text{ lít}$ không khí có bao nhiêu **lít** khí Oxygen (làm tròn 2 chữ số thập phân)?`,
        answer: vO2, acceptedAnswers: acc(vO2), unit: 'lít',
        hint: '$V_{\\text{O}_2} = 21\\% \\times V_{\\text{không khí}} = 0{,}21\\cdot V_{\\text{không khí}}$.',
        solutionSteps: [
          '**Bước 1 (Thành phần không khí KHTN 6):** Không khí gồm $78\\%$ Nitrogen, $21\\%$ Oxygen và $1\\%$ khí khác.',
          `**Bước 2 (Tính thể tích Oxygen):** $V_{\\text{O}_2} = ${vAir} \\times 21\\% = \\mathbf{${vO2}\\text{ lít}}$.`,
        ],
        quickTrick: 'Nhớ tỉ lệ chuẩn không khí: **78% Nitơ – 21% Oxi – 1% khí khác**!',
      })
    } else if (mode === 1) {
      const mSalt = 10 + p * 5 // 10..40 g
      const mWater = 100 + q * 50 // 100..300 g
      const mSol = mSalt + mWater
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l6-khtn-hoa', topicTitle: 'KHTN 6 · Dung dịch & Chất tan',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 6 · Pha chế dung dịch',
        title: `Pha ${mSalt} g muối vào ${mWater} g nước`,
        prompt: `Hòa tan hoàn toàn $${mSalt}\\text{ g}$ muối ăn (chất tan) vào $${mWater}\\text{ g}$ nước cất (dung môi). Tính tổng khối lượng dung dịch nước muối thu được theo đơn vị **gam (g)**.`,
        answer: String(mSol), unit: 'g',
        hint: 'Khối lượng dung dịch bằng khối lượng chất tan cộng khối lượng dung môi.',
        solutionSteps: [
          '**Bước 1 (Công thức pha dung dịch):** $m_{\\text{dung dịch}} = m_{\\text{chất tan}} + m_{\\text{dung môi}}$.',
          `**Bước 2 (Thay số):** $m_{\\text{dd}} = ${mSalt} + ${mWater} = \\mathbf{${mSol}\\text{ g}}$.`,
        ],
        quickTrick: 'Chất tan + Dung môi = Dung dịch!',
      })
    } else if (mode === 2) {
      const mMix = 60 + p * 20 // 60..180 g
      const pct = 15 + q * 10 // 15..55%
      const mSalt = fmt((mMix * pct) / 100, 1)
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l6-khtn-hoa', topicTitle: 'KHTN 6 · Tách chất khỏi hỗn hợp',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 6 · Tách muối và cát',
        title: `Tách muối khỏi ${mMix} g hỗn hợp (${pct}% muối)`,
        prompt: `Một hỗn hợp gồm cát và muối ăn nặng $${mMix}\\text{ g}$, trong đó muối ăn chiếm $${pct}\\%$ khối lượng. Dùng phương pháp hòa tan, lọc bỏ cát rồi cô cạn nước muối sẽ thu được bao nhiêu **gam** muối sạch?`,
        answer: mSalt, acceptedAnswers: acc(mSalt), unit: 'g',
        hint: 'Lấy khối lượng hỗn hợp nhân với phần trăm khối lượng muối ăn.',
        solutionSteps: [
          '**Bước 1 (Nguyên tắc tách cát và muối):** Hòa tan vào nước (muối tan, cát không tan) → lọc tách cát → cô cạn thu lại $100\\%$ muối.',
          `**Bước 2 (Tính khối lượng muối thu được):** $m_{\\text{muối}} = ${mMix} \\times ${pct}\\% = \\mathbf{${mSalt}\\text{ g}}$.`,
        ],
        quickTrick: 'Tách cát + muối luôn theo 3 bước: **Hòa tan → Lọc → Cô cạn**!',
      })
    } else if (mode === 3) {
      const tC = 10 + p * 5 + q * 40 // 10..200 C, all 34 unique
      const tF = fmt(1.8 * tC + 32, 1)
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l6-khtn-hoa', topicTitle: 'KHTN 6 · Thang đo nhiệt độ',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 6 · Đổi nhiệt độ °C sang °F',
        title: `Đổi nhiệt độ ${tC}°C sang thang Fahrenheit (°F)`,
        prompt: `Nhiệt kế đo được nhiệt độ của một cốc nước là $t = ${tC}^\\circ\\text{C}$. Đổi nhiệt độ này sang thang **Fahrenheit ($^\\circ\\text{F}$)** theo công thức $t(^\\circ\\text{F}) = 1{,}8\\cdot t(^\\circ\\text{C}) + 32$.`,
        answer: tF, acceptedAnswers: acc(tF), unit: '°F',
        hint: 'Nhân nhiệt độ °C với $1{,}8$ rồi cộng thêm $32$.',
        solutionSteps: [
          '**Bước 1 (Công thức đổi thang đo KHTN 6):** $t(^\\circ\\text{F}) = 1{,}8\\cdot t(^\\circ\\text{C}) + 32$.',
          `**Bước 2 (Thay số):** $t = 1{,}8 \\times ${tC} + 32 = \\mathbf{${tF}^\\circ\\text{F}}$.`,
        ],
        quickTrick: 'Nhớ nhanh mốc $0^\\circ\\text{C} = 32^\\circ\\text{F}$ và mỗi $1^\\circ\\text{C}$ ứng với $1{,}8^\\circ\\text{F}$!',
      })
    } else {
      const mSol = 150 + p * 25
      const mSalt = 12 + q * 6
      const mWater = mSol - mSalt
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l6-khtn-hoa', topicTitle: 'KHTN 6 · Cô cạn dung dịch',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 6 · Bay hơi & Cô cạn',
        title: `Cô cạn ${mSol} g nước đường thu ${mSalt} g đường`,
        prompt: `Đem cô cạn hoàn toàn $${mSol}\\text{ g}$ dung dịch nước đường thì thu được $${mSalt}\\text{ g}$ đường kết tinh ở đáy bát. Tính khối lượng nước đã bay hơi theo đơn vị **gam (g)**.`,
        answer: String(mWater), unit: 'g',
        hint: 'Khối lượng nước bay hơi $= m_{\\text{dung dịch}} - m_{\\text{chất tan}}$.',
        solutionSteps: [
          '**Bước 1 (Liên hệ khối lượng):** $m_{\\text{dung dịch}} = m_{\\text{đường}} + m_{\\text{nước}}$.',
          `**Bước 2 (Tính lượng nước bay hơi):** $m_{\\text{nước}} = ${mSol} - ${mSalt} = \\mathbf{${mWater}\\text{ g}}$.`,
        ],
        quickTrick: 'Cô cạn chỉ làm nước bay hơi, lượng chất tan rắn giữ nguyên!',
      })
    }
  }

  // 160 Sinh 6 (4 × 40, grid 8 × 5)
  for (let i = 0; i < 160; i++) {
    const mode = i % 4
    const t = Math.floor(i / 4) // 0..39
    const p = t % 8 // 0..7
    const q = Math.floor(t / 8) // 0..4
    const id = `l6-khtn-sinh-${pad3(i + 1)}`
    const code = `L6-KS-${pad3(i + 1)}`
    if (mode === 0) {
      const eye = [5, 8, 10, 12, 15, 16, 20, 25][p]
      const obj = [4, 10, 20, 40, 100][q]
      const mag = eye * obj
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l6-khtn-sinh', topicTitle: 'KHTN 6 · Kính hiển vi quang học',
        difficulty: diffForIndex(i, 160), format: 'SHORT_ANSWER', sourceTag: 'KHTN 6 · Sử dụng kính hiển vi',
        title: `Độ phóng đại kính hiển vi (${eye}× và ${obj}×)`,
        prompt: `Khi quan sát tế bào vảy hành bằng kính hiển vi quang học, học sinh dùng thị kính ghi $${eye}\\times$ và vật kính ghi $${obj}\\times$. Tính tổng độ phóng đại của kính hiển vi lúc này (chỉ ghi số lần).`,
        answer: String(mag), unit: 'lần',
        hint: 'Độ phóng đại tổng $=$ Độ phóng đại thị kính $\\times$ Độ phóng đại vật kính.',
        solutionSteps: [
          '**Bước 1 (Công thức kính hiển vi KHTN 6):** $M = M_{\\text{thị kính}} \\times M_{\\text{vật kính}}$.',
          `**Bước 2 (Thay số):** $M = ${eye} \\times ${obj} = \\mathbf{${mag}}$ lần.`,
        ],
        quickTrick: 'Chỉ cần lấy 2 con số ghi trên thị kính và vật kính nhân với nhau!',
      })
    } else if (mode === 1) {
      const a = 2 + p // 2..9
      const k = 2 + q // 2..6
      const cells = a * 2 ** k
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l6-khtn-sinh', topicTitle: 'KHTN 6 · Sinh sản của tế bào',
        difficulty: diffForIndex(i, 160), format: 'SHORT_ANSWER', sourceTag: 'KHTN 6 · Sự phân chia tế bào',
        title: `${a} tế bào phân chia liên tiếp ${k} lần`,
        prompt: `Từ $${a}$ tế bào thực vật ban đầu tiến hành phân chia liên tiếp $${k}$ lần (mỗi lần 1 tế bào tách thành 2 tế bào con). Hỏi sau $${k}$ lần phân chia tạo ra tất cả bao nhiêu **tế bào con**?`,
        answer: String(cells), unit: 'tế bào',
        hint: 'Sau mỗi lần phân chia số tế bào gấp đôi: $\\text{Số tế bào} = a \\cdot 2^k$.',
        solutionSteps: [
          '**Bước 1 (Quy luật phân chia tế bào):** $1$ tế bào phân chia $k$ lần tạo $2^k$ tế bào; vậy $a$ tế bào tạo $a\\cdot 2^k$ tế bào.',
          `**Bước 2 (Thay số):** $${a} \\times 2^{${k}} = ${a} \\times ${2 ** k} = \\mathbf{${cells}}$ tế bào.`,
        ],
        quickTrick: 'Nhớ bảng lũy thừa $2^2=4, 2^3=8, 2^4=16, 2^5=32, 2^6=64$!',
      })
    } else if (mode === 2) {
      const um = 15 + p * 10 + q * 100 // 15..485 um, all 40 unique
      const mm = fmt(um / 1000, 3)
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l6-khtn-sinh', topicTitle: 'KHTN 6 · Kích thước tế bào',
        difficulty: diffForIndex(i, 160), format: 'SHORT_ANSWER', sourceTag: 'KHTN 6 · Đổi đơn vị µm ↔ mm',
        title: `Đổi kích thước tế bào ${um} µm sang mm`,
        prompt: `Một tế bào động vật có đường kính đo được là $${um}\\,\\mu\\text{m}$ (micrômét). Biết $1\\text{ mm} = 1000\\,\\mu\\text{m}$, hãy đổi kích thước tế bào này sang đơn vị **mm**.`,
        answer: mm, acceptedAnswers: acc(mm), unit: 'mm',
        hint: 'Đổi từ $\\mu\\text{m}$ sang $\\text{mm}$ ta chia cho $1000$.',
        solutionSteps: [
          '**Bước 1 (Tỉ lệ đổi đơn vị hiển vi):** $1\\text{ mm} = 1000\\,\\mu\\text{m}$.',
          `**Bước 2 (Thực hiện phép chia):** $\\dfrac{${um}}{1000} = \\mathbf{${mm}\\text{ mm}}$.`,
        ],
        quickTrick: 'Đổi $\\mu\\text{m} \\to \\text{mm}$: dời dấu phẩy sang trái đúng $3$ chữ số!',
      })
    } else {
      const area = 15 + p * 5 // 15..50 cm2
      const rate = 2 + q // 2..6 mg/cm2/h
      const totalMg = area * rate * 2
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l6-khtn-sinh', topicTitle: 'KHTN 6 · Vai trò cây xanh',
        difficulty: diffForIndex(i, 160), format: 'SHORT_ANSWER', sourceTag: 'KHTN 6 · Đa dạng thực vật',
        title: `Lượng chất hữu cơ lá ${area} cm² tạo ra trong 2 giờ`,
        prompt: `Biết trung bình cứ $1\\text{ cm}^2$ diện tích lá xanh dưới ánh sáng mặt trời quang hợp tạo ra $${rate}\\text{ mg}$ tinh bột trong $1$ giờ. Hỏi một chiếc lá có diện tích $${area}\\text{ cm}^2$ quang hợp liên tục trong $2$ giờ tạo ra bao nhiêu **mg** tinh bột?`,
        answer: String(totalMg), unit: 'mg',
        hint: 'Nhân diện tích lá với năng suất $1\\text{ cm}^2$/giờ rồi nhân với số giờ.',
        solutionSteps: [
          `**Bước 1 (Trong $1$ giờ cả chiếc lá tạo được):** $${area} \\times ${rate} = ${area * rate}\\text{ mg}$.`,
          `**Bước 2 (Trong $2$ giờ tạo được):** $${area * rate} \\times 2 = \\mathbf{${totalMg}\\text{ mg}}$.`,
        ],
        quickTrick: 'Tổng sản phẩm $= \\text{Diện tích} \\times \\text{Năng suất} \\times \\text{Thời gian}$!',
      })
    }
  }
}

function buildKhtnGrade7(out: MasterProblem[]) {
  const grade = 7 as const
  // 170 Lý 7 (5 × 34, grid 7 × 5)
  for (let i = 0; i < 170; i++) {
    const mode = i % 5
    const t = Math.floor(i / 5)
    const p = t % 7
    const q = Math.floor(t / 7)
    const id = `l7-khtn-ly-${pad3(i + 1)}`
    const code = `L7-KL-${pad3(i + 1)}`
    if (mode === 0) {
      const sKm = 9 + p * 6 // 9..45 km
      const tMin = [15, 30, 45, 60, 90][q]
      const vKmh = fmt(sKm / (tMin / 60), 1)
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l7-khtn-ly', topicTitle: 'KHTN 7 · Tốc độ chuyển động',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 7 · Công thức v = s/t',
        title: `Tính tốc độ (${sKm} km trong ${tMin} phút)`,
        prompt: `Một người đi xe đạp quãng đường $s = ${sKm}\\text{ km}$ hết thời gian $t = ${tMin}$ phút. Tính tốc độ của xe theo đơn vị **km/h** (làm tròn 1 chữ số thập phân).`,
        answer: vKmh, acceptedAnswers: acc(vKmh), unit: 'km/h',
        hint: 'Đổi thời gian từ phút sang giờ (chia $60$) trước khi áp dụng $v = \\dfrac{s}{t}$.',
        solutionSteps: [
          `**Bước 1 (Đổi phút sang giờ):** $t = \\dfrac{${tMin}}{60} = ${fmt(tMin / 60, 2)}\\text{ giờ}$.`,
          `**Bước 2 (Tính tốc độ):** $v = \\dfrac{s}{t} = \\dfrac{${sKm}}{${fmt(tMin / 60, 2)}} = \\mathbf{${vKmh}\\text{ km/h}}$.`,
        ],
        quickTrick: 'Luôn đổi phút $\\to$ giờ trước khi chia để ra đúng $\\text{km/h}$!',
      })
    } else if (mode === 1) {
      const vKmh = 18 + p * 9 + q * 72 // 18..360 km/h, all 34 unique
      const vMs = fmt(vKmh / 3.6, 2)
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l7-khtn-ly', topicTitle: 'KHTN 7 · Đổi đơn vị tốc độ',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 7 · Đổi km/h ↔ m/s',
        title: `Đổi vận tốc ${vKmh} km/h sang m/s`,
        prompt: `Một phương tiện đang chuyển động với tốc độ $v = ${vKmh}\\text{ km/h}$. Đổi tốc độ này sang đơn vị **m/s** (làm tròn 2 chữ số thập phân).`,
        answer: vMs, acceptedAnswers: acc(vMs), unit: 'm/s',
        hint: 'Đổi $\\text{km/h} \\to \\text{m/s}$ chỉ cần chia cho $3{,}6$.',
        solutionSteps: [
          '**Bước 1 (Quy tắc đổi nhanh KHTN 7):** $1\\text{ m/s} = 3{,}6\\text{ km/h} \\implies v(\\text{m/s}) = \\dfrac{v(\\text{km/h})}{3{,}6}$.',
          `**Bước 2 (Thay số):** $v = \\dfrac{${vKmh}}{3{,}6} = \\mathbf{${vMs}\\text{ m/s}}$.`,
        ],
        quickTrick: 'Đổi $\\text{km/h} \\to \\text{m/s}$ chia $3{,}6$; ngược lại nhân $3{,}6$!',
      })
    } else if (mode === 2) {
      const N = 240 + p * 120 // 240..960
      const tSec = 2 + q * 2 // 2..10 s
      const freq = fmt(N / tSec, 1)
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l7-khtn-ly', topicTitle: 'KHTN 7 · Tần số âm thanh',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 7 · Độ cao & Tần số âm',
        title: `Tính tần số âm (${N} dao động trong ${tSec} giây)`,
        prompt: `Một dây đàn thực hiện được $${N}$ dao động toàn phần trong thời gian $${tSec}$ giây. Tính tần số dao động $f$ của dây đàn theo đơn vị **Hz** (làm tròn 1 chữ số).`,
        answer: freq, acceptedAnswers: acc(freq), unit: 'Hz',
        hint: 'Tần số là số dao động thực hiện trong $1$ giây: $f = \\dfrac{N}{t}$.',
        solutionSteps: [
          '**Bước 1 (Công thức tần số âm KHTN 7):** $f = \\dfrac{N}{t}$ ($N$ là số dao động, $t$ tính theo giây).',
          `**Bước 2 (Thay số):** $f = \\dfrac{${N}}{${tSec}} = \\mathbf{${freq}\\text{ Hz}}$.`,
        ],
        quickTrick: 'Tần số lớn $\\to$ âm bổng (cao); tần số nhỏ $\\to$ âm trầm (thấp)!',
      })
    } else if (mode === 3) {
      const vSound = 1480 + q * 10 // 1480..1520 m/s
      const tSec = fmt(0.8 + p * 0.4, 1) // 0.8..3.2 s
      const depth = fmt((vSound * Number(tSec)) / 2, 1)
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l7-khtn-ly', topicTitle: 'KHTN 7 · Phản xạ âm & Siêu âm',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 7 · Đo độ sâu bằng tiếng vang',
        title: `Đo độ sâu đáy biển (v = ${vSound} m/s, t = ${tSec} s)`,
        prompt: `Tàu khảo sát phát sóng siêu âm thẳng xuống đáy biển và thu được âm phản xạ sau $t = ${tSec}$ giây. Biết tốc độ truyền âm trong nước biển là $v = ${vSound}\\text{ m/s}$. Tính độ sâu $h$ của đáy biển theo đơn vị **mét (m)**.`,
        answer: depth, acceptedAnswers: acc(depth), unit: 'm',
        hint: 'Âm đi xuống đáy rồi dội ngược lên (2 lần độ sâu) nên phải chia $2$: $h = \\dfrac{v\\cdot t}{2}$.',
        solutionSteps: [
          '**Bước 1 (Công thức tiếng vang / siêu âm):** Tổng quãng đường âm đi là $2h = v\\cdot t \\implies h = \\dfrac{v\\cdot t}{2}$.',
          `**Bước 2 (Thay số):** $h = \\dfrac{${vSound} \\times ${tSec}}{2} = \\mathbf{${depth}\\text{ m}}$.`,
        ],
        quickTrick: 'Đo khoảng cách bằng tiếng vang/siêu âm BẮT BUỘC chia đôi ($h = vt/2$)!',
      })
    } else {
      const alpha = 12 + t * 2 // 12..78 degrees, 34 unique
      const iAngle = 90 - alpha
      const between = iAngle * 2
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l7-khtn-ly', topicTitle: 'KHTN 7 · Định luật phản xạ ánh sáng',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 7 · Gương phẳng & Góc phản xạ',
        title: `Tia sáng hợp mặt gương góc ${alpha}° — Tính góc tạo bởi tia tới & tia phản xạ`,
        prompt: `Chiếu một tia sáng tới gương phẳng sao cho tia tới hợp với **mặt gương** một góc $${alpha}^\\circ$. Tính góc hợp bởi tia tới và tia phản xạ (đơn vị: **độ**, chỉ ghi số).`,
        answer: String(between), unit: '°',
        hint: 'Bẫy kinh điển: góc tới $i$ là góc hợp với **pháp tuyến** ($i = 90^\\circ - \\alpha$), sau đó góc giữa hai tia là $i + i\' = 2i$!',
        solutionSteps: [
          `**Bước 1 (Tìm góc tới $i$):** Pháp tuyến vuông góc mặt gương nên $i = 90^\\circ - ${alpha}^\\circ = ${iAngle}^\\circ$.`,
          `**Bước 2 (Áp dụng định luật phản xạ $i' = i$):** Góc giữa tia tới và tia phản xạ là $i + i' = 2\\cdot ${iAngle}^\\circ = \\mathbf{${between}^\\circ}$.`,
        ],
        quickTrick: 'Đề cho góc với **mặt gương** thì lấy $90^\\circ$ trừ đi mới ra góc tới $i$!',
      })
    }
  }

  // 170 Hóa 7 (5 × 34, grid 7 × 5)
  const cations7 = [
    { sym: 'Na', m: 23, val: 1 },
    { sym: 'K', m: 39, val: 1 },
    { sym: 'Mg', m: 24, val: 2 },
    { sym: 'Ca', m: 40, val: 2 },
    { sym: 'Zn', m: 65, val: 2 },
    { sym: 'Fe', m: 56, val: 2 },
    { sym: 'Cu', m: 64, val: 2 },
  ]
  const anions7 = [
    { sym: 'Cl', m: 35.5, val: 1, poly: false },
    { sym: 'OH', m: 17, val: 1, poly: true },
    { sym: 'NO_3', m: 62, val: 1, poly: true },
    { sym: 'SO_4', m: 96, val: 2, poly: true },
    { sym: 'CO_3', m: 60, val: 2, poly: true },
  ]
  const molsCount7 = [
    { f: '\\text{H}_2\\text{O}', atoms: 3, name: 'nước' },
    { f: '\\text{CO}_2', atoms: 3, name: 'carbon dioxide' },
    { f: '\\text{NH}_3', atoms: 4, name: 'ammonia' },
    { f: '\\text{CH}_4', atoms: 5, name: 'methane' },
    { f: '\\text{CaCO}_3', atoms: 5, name: 'calcium carbonate' },
    { f: '\\text{H}_2\\text{SO}_4', atoms: 7, name: 'sulfuric acid' },
    { f: '\\text{C}_6\\text{H}_{12}\\text{O}_6', atoms: 24, name: 'glucose' },
  ]
  for (let i = 0; i < 170; i++) {
    const mode = i % 5
    const t = Math.floor(i / 5)
    const p = t % 7
    const q = Math.floor(t / 7)
    const id = `l7-khtn-hoa-${pad3(i + 1)}`
    const code = `L7-KH-${pad3(i + 1)}`
    if (mode === 0) {
      const Z = 6 + p * 3 // 6,9,12,15,18,21,24
      const N = Z + q // Z..Z+4
      const total = 2 * Z + N
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l7-khtn-hoa', topicTitle: 'KHTN 7 · Cấu tạo nguyên tử',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 7 · Hạt proton – neutron – electron',
        title: `Tổng số hạt nguyên tử (p = ${Z}, n = ${N})`,
        prompt: `Một nguyên tử trung hòa về điện có số proton là $p = ${Z}$ và số neutron là $n = ${N}$. Tính **tổng số hạt cơ bản** ($p, n, e$) có trong nguyên tử này.`,
        answer: String(total), unit: 'hạt',
        hint: 'Nguyên tử trung hòa điện nên số electron bằng số proton ($e = p$) $\\implies \\text{Tổng hạt} = 2p + n$.',
        solutionSteps: [
          `**Bước 1 (Tìm số electron):** Nguyên tử trung hòa điện nên $e = p = ${Z}$.`,
          `**Bước 2 (Cộng 3 loại hạt):** $\\text{Tổng hạt} = p + e + n = 2\\cdot ${Z} + ${N} = \\mathbf{${total}}$ hạt.`,
        ],
        quickTrick: 'Nguyên tử luôn có $e = p \\implies \\text{Tổng hạt} = 2p + n$!',
      })
    } else if (mode === 1) {
      const cat = cations7[p]
      const an = anions7[q]
      const formulaTex =
        cat.val === an.val
          ? `\\text{${cat.sym}}${an.sym.includes('_') ? `\\text{${an.sym.replace('_3', '')}}_3`.replace('SO_4', 'SO') : `\\text{${an.sym}}`}`
          : cat.val === 2 && an.val === 1
            ? an.poly
              ? `\\text{${cat.sym}}(\\text{${an.sym}})_2`
              : `\\text{${cat.sym}}\\text{${an.sym}}_2`
            : `\\text{${cat.sym}}_2\\text{${an.sym}}`
      // Clean formula rendering:
      const anTex = an.sym === 'NO_3' ? '\\text{NO}_3' : an.sym === 'SO_4' ? '\\text{SO}_4' : an.sym === 'CO_3' ? '\\text{CO}_3' : `\\text{${an.sym}}`
      const cleanFormula =
        cat.val === an.val
          ? `\\text{${cat.sym}}${anTex}`
          : cat.val === 2 && an.val === 1
            ? an.poly
              ? `\\text{${cat.sym}}(${anTex})_2`
              : `\\text{${cat.sym}}${anTex}_2`
            : `\\text{${cat.sym}}_2${anTex}`
      const cCount = cat.val === 1 && an.val === 2 ? 2 : 1
      const aCount = cat.val === 2 && an.val === 1 ? 2 : 1
      const mass = fmt(cCount * cat.m + aCount * an.m, 1)
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l7-khtn-hoa', topicTitle: 'KHTN 7 · Khối lượng phân tử (amu)',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 7 · Tính khối lượng phân tử',
        title: `Tính khối lượng phân tử hợp chất ${cat.sym}–${an.sym.replace('_', '')}`,
        prompt: `Tính khối lượng phân tử (đơn vị: **amu**) của hợp chất $${cleanFormula}$ (biết $\\text{${cat.sym}} = ${cat.m}$, nhóm $${anTex} = ${an.m}\\text{ amu}$).`,
        answer: mass, acceptedAnswers: acc(mass), unit: 'amu',
        hint: 'Cộng khối lượng tất cả các nguyên tử/nhóm nguyên tử có trong 1 phân tử.',
        solutionSteps: [
          `**Bước 1 (Đếm số phần tử):** Gồm $${cCount}$ nguyên tử $\\text{${cat.sym}}$ và $${aCount}$ nhóm $${anTex}$.`,
          `**Bước 2 (Cộng khối lượng phân tử):** $M = ${cCount}\\times ${cat.m} + ${aCount}\\times ${an.m} = \\mathbf{${mass}\\text{ amu}}$.`,
        ],
        quickTrick: 'Chú ý chỉ số nằm ngoài ngoặc $(...)_2$ nhân cho cả nhóm bên trong!',
      })
    } else if (mode === 2) {
      const mR = 14 + p * 8 // 14..62
      const val = 1 + q // 1..5
      const x = val % 2 === 0 ? 1 : 2
      const y = val % 2 === 0 ? val / 2 : val
      const molMass = x * mR + y * 16
      const pctO = fmt(((y * 16) / molMass) * 100, 1)
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l7-khtn-hoa', topicTitle: 'KHTN 7 · Phần trăm nguyên tố',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 7 · Phần trăm khối lượng nguyên tố',
        title: `Tính % khối lượng Oxygen trong oxide R${x > 1 ? x : ''}O${y > 1 ? y : ''} (R = ${mR})`,
        prompt: `Một oxide có công thức $\\text{R}_{${x}}\\text{O}_{${y}}$, biết nguyên tử khối của nguyên tố $\\text{R}$ là $${mR}\\text{ amu}$ và $\\text{O} = 16\\text{ amu}$. Tính **phần trăm khối lượng của nguyên tố Oxygen** trong oxide này (làm tròn 1 chữ số, chỉ ghi số).`,
        answer: pctO, acceptedAnswers: acc(pctO), unit: '%',
        hint: '$\\%m_{\\text{O}} = \\dfrac{\\text{Khối lượng O trong phân tử}}{\\text{Khối lượng phân tử}} \\times 100\\%$.',
        solutionSteps: [
          `**Bước 1 (Tính khối lượng phân tử):** $M = ${x}\\cdot ${mR} + ${y}\\cdot 16 = ${molMass}\\text{ amu}$.`,
          `**Bước 2 (Tính phần trăm Oxygen):** $\\%\\text{O} = \\dfrac{${y}\\times 16}{${molMass}}\\times 100\\% \\approx \\mathbf{${pctO}\\%}$.`,
        ],
        quickTrick: 'Phần trăm nguyên tố $= \\dfrac{\\text{Khối lượng riêng nó}}{\\text{Tổng phân tử}}\\times 100\\%$!',
      })
    } else if (mode === 3) {
      const x = 1 + (q % 2 === 0 ? 0 : 1) // 1 or 2
      const y = 1 + p // 1..7 -> check valence: x * a = y * 2 => a = (2*y)/x
      // Better clean integer valence pairs:
      const valList = [1, 2, 3, 4, 5, 6, 7]
      const valA = valList[p]
      const gName = ['Sulfur (S)', 'Nitrogen (N)', 'Phosphorus (P)', 'Iron (Fe)', 'Chromium (Cr)'][q]
      const subX = valA % 2 === 0 ? 1 : 2
      const subY = valA % 2 === 0 ? valA / 2 : valA
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l7-khtn-hoa', topicTitle: 'KHTN 7 · Quy tắc hóa trị',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 7 · Xác định hóa trị nguyên tố',
        title: `Xác định hóa trị của ${gName} trong oxide X${subX}O${subY}`,
        prompt: `Trong một mẫu oxide của **${gName}** có công thức dạng $\\text{X}_{${subX}}\\text{O}_{${subY}}$ (biết $\\text{O}$ luôn có hóa trị $\\text{II}$). Áp dụng quy tắc hóa trị, tìm hóa trị của nguyên tố $\\text{X}$ (ghi bằng số tự nhiên).`,
        answer: String(valA),
        hint: 'Quy tắc hóa trị: $a\\cdot x = b\\cdot y$ (với hóa trị của O là $b = 2$).',
        solutionSteps: [
          `**Bước 1 (Áp dụng quy tắc hóa trị):** $a \\times ${subX} = 2 \\times ${subY}$.`,
          `**Bước 2 (Rút hóa trị $a$):** $a = \\dfrac{2 \\times ${subY}}{${subX}} = \\mathbf{${valA}}$.`,
        ],
        quickTrick: 'Tích chỉ số và hóa trị của nguyên tố này bằng tích chỉ số và hóa trị của nguyên tố kia!',
      })
    } else {
      const mol = molsCount7[p]
      const k = 2 + q * 2 // 2, 4, 6, 8, 10
      const ans = k * mol.atoms
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l7-khtn-hoa', topicTitle: 'KHTN 7 · Đếm nguyên tử trong phân tử',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 7 · Phân tử & Công thức hóa học',
        title: `Tổng số nguyên tử trong ${k} phân tử ${mol.name}`,
        prompt: `Cho $${k}$ phân tử **${mol.name}** (công thức hóa học $${mol.f}$). Hỏi trong $${k}$ phân tử đó có tổng cộng bao nhiêu **nguyên tử**?`,
        answer: String(ans), unit: 'nguyên tử',
        hint: 'Đếm số nguyên tử trong $1$ phân tử rồi nhân với hệ số đứng trước.',
        solutionSteps: [
          `**Bước 1 (Đếm nguyên tử trong $1$ phân tử $${mol.f}$):** Có tổng cộng $${mol.atoms}$ nguyên tử.`,
          `**Bước 2 (Nhân cho $${k}$ phân tử):** $${k} \\times ${mol.atoms} = \\mathbf{${ans}}$ nguyên tử.`,
        ],
        quickTrick: 'Hệ số đứng trước công thức nhân cho TỔNG các chỉ số chân bên trong!',
      })
    }
  }

  // 160 Sinh 7 (4 × 40, grid 8 × 5)
  for (let i = 0; i < 160; i++) {
    const mode = i % 4
    const t = Math.floor(i / 4)
    const p = t % 8
    const q = Math.floor(t / 8)
    const id = `l7-khtn-sinh-${pad3(i + 1)}`
    const code = `L7-KS-${pad3(i + 1)}`
    if (mode === 0) {
      const bpm = 65 + p * 5 // 65..100
      const mins = 2 + q // 2..6 min
      const beats = bpm * mins
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l7-khtn-sinh', topicTitle: 'KHTN 7 · Vận chuyển máu & Nhịp tim',
        difficulty: diffForIndex(i, 160), format: 'SHORT_ANSWER', sourceTag: 'KHTN 7 · Hoạt động của tim',
        title: `Số nhịp tim trong ${mins} phút (${bpm} nhịp/phút)`,
        prompt: `Nhịp tim của một học sinh lúc nghỉ ngơi đo được là $${bpm}$ nhịp/phút. Hỏi trong $${mins}$ phút, tim bạn học sinh đó co bóp bao nhiêu nhịp?`,
        answer: String(beats), unit: 'nhịp',
        hint: 'Tổng số nhịp $=$ Nhịp/phút $\\times$ Số phút.',
        solutionSteps: [
          '**Bước 1 (Công thức tính tổng số nhịp tim):** $\\text{Số nhịp} = f\\cdot t$.',
          `**Bước 2 (Thay số):** $${bpm} \\times ${mins} = \\mathbf{${beats}}$ nhịp.`,
        ],
        quickTrick: 'Kiểm tra kỹ đơn vị thời gian (phút) đồng nhất với nhịp/phút!',
      })
    } else if (mode === 1) {
      const kg = 30 + p * 2 + q * 16 // 30..108 kg, all 40 unique
      const liters = fmt((kg * 40) / 1000, 2)
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l7-khtn-sinh', topicTitle: 'KHTN 7 · Nhu cầu nước của cơ thể',
        difficulty: diffForIndex(i, 160), format: 'SHORT_ANSWER', sourceTag: 'KHTN 7 · Trao đổi nước ở sinh vật',
        title: `Nhu cầu nước mỗi ngày của học sinh nặng ${kg} kg`,
        prompt: `Theo khuyến nghị dinh dưỡng trong SGK KHTN 7, mỗi $1\\text{ kg}$ cân nặng cần khoảng $40\\text{ mL}$ nước mỗi ngày. Một học sinh nặng $${kg}\\text{ kg}$ cần bổ sung khoảng bao nhiêu **lít** nước mỗi ngày?`,
        answer: liters, acceptedAnswers: acc(liters), unit: 'lít',
        hint: 'Tính theo $\\text{mL}$ ($40 \\times m$) rồi chia $1000$ đổi sang lít.',
        solutionSteps: [
          `**Bước 1 (Tính theo mL):** $V = ${kg} \\times 40 = ${kg * 40}\\text{ mL}$.`,
          `**Bước 2 (Đổi sang lít):** $V = \\dfrac{${kg * 40}}{1000} = \\mathbf{${liters}\\text{ lít}}$.`,
        ],
        quickTrick: 'Nhớ $1\\text{ lít} = 1000\\text{ mL}$ để khỏi ghi nhầm hàng nghìn!',
      })
    } else if (mode === 2) {
      const rate = 2 + q // 2..6 mL/h
      const hours = 3 + p // 3..10 h
      const total = rate * hours
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l7-khtn-sinh', topicTitle: 'KHTN 7 · Thoát hơi nước qua lá',
        difficulty: diffForIndex(i, 160), format: 'SHORT_ANSWER', sourceTag: 'KHTN 7 · Trao đổi nước ở thực vật',
        title: `Lượng nước thoát ra từ chậu cây trong ${hours} giờ`,
        prompt: `Một chậu cây xanh đặt ngoài nắng thoát hơi nước qua khí khổng với tốc độ trung bình $${rate}\\text{ mL}$ mỗi giờ. Hỏi sau $${hours}$ giờ, chậu cây đã thoát ra môi trường bao nhiêu **mL** hơi nước?`,
        answer: String(total), unit: 'mL',
        hint: 'Tổng lượng nước thoát $= \\text{Tốc độ thoát/giờ} \\times \\text{Số giờ}$.',
        solutionSteps: [
          '**Bước 1 (Công thức):** $V = \\text{Tốc độ} \\times t$.',
          `**Bước 2 (Thay số):** $V = ${rate} \\times ${hours} = \\mathbf{${total}\\text{ mL}}$.`,
        ],
        quickTrick: 'Thoát hơi nước là động lực kéo dòng nước và muối khoáng từ rễ lên lá!',
      })
    } else {
      const synth = 80 + p * 15 // 80..185 mg
      const resp = 15 + q * 5 // 15..35 mg
      const net = synth - resp
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l7-khtn-sinh', topicTitle: 'KHTN 7 · Quang hợp & Hô hấp tế bào',
        difficulty: diffForIndex(i, 160), format: 'SHORT_ANSWER', sourceTag: 'KHTN 7 · Cân bằng chất hữu cơ',
        title: `Chất hữu cơ tích lũy (quang hợp ${synth} mg, hô hấp ${resp} mg)`,
        prompt: `Trong một ngày nắng, một nhánh cây quang hợp tổng hợp được $${synth}\\text{ mg}$ chất hữu cơ, đồng thời quá trình hô hấp tế bào tiêu thụ hết $${resp}\\text{ mg}$. Tính khối lượng chất hữu cơ thực tế **tích lũy được** (đơn vị: **mg**).`,
        answer: String(net), unit: 'mg',
        hint: 'Lượng tích lũy $=$ Lượng quang hợp tổng hợp $-$ Lượng hô hấp tiêu thụ.',
        solutionSteps: [
          '**Bước 1 (Mối quan hệ Quang hợp – Hô hấp):** Quang hợp tạo chất hữu cơ, hô hấp phân giải một phần lấy năng lượng.',
          `**Bước 2 (Tính phần tích lũy):** $${synth} - ${resp} = \\mathbf{${net}\\text{ mg}}$.`,
        ],
        quickTrick: 'Cây lớn nhanh khi cường độ quang hợp lớn hơn nhiều cường độ hô hấp!',
      })
    }
  }
}

function buildKhtnGrade8(out: MasterProblem[]) {
  const grade = 8 as const
  // 170 Lý 8 (5 × 34, grid 7 × 5)
  for (let i = 0; i < 170; i++) {
    const mode = i % 5
    const t = Math.floor(i / 5)
    const p = t % 7
    const q = Math.floor(t / 7)
    const id = `l8-khtn-ly-${pad3(i + 1)}`
    const code = `L8-KL-${pad3(i + 1)}`
    if (mode === 0) {
      const vDm3 = 2 + q // 2..6 dm3
      const D = 1500 + p * 500 // 1500..4500 kg/m3
      const mKg = fmt((D * vDm3) / 1000, 1)
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l8-khtn-ly', topicTitle: 'KHTN 8 · Khối lượng riêng',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 8 · Công thức D = m/V',
        title: `Tính khối lượng riêng (m = ${mKg} kg, V = ${vDm3} dm³)`,
        prompt: `Một khối vật liệu đặc có khối lượng $m = ${mKg}\\text{ kg}$ và thể tích $V = ${vDm3}\\text{ dm}^3$. Tính khối lượng riêng $D$ của vật liệu theo đơn vị **kg/m³** (nhớ $1\\text{ m}^3 = 1000\\text{ dm}^3$).`,
        answer: String(D), unit: 'kg/m³',
        hint: 'Đổi $V$ từ $\\text{dm}^3$ sang $\\text{m}^3$ (chia $1000$) rồi dùng $D = \\dfrac{m}{V}$.',
        solutionSteps: [
          `**Bước 1 (Đổi thể tích sang $\\text{m}^3$):** $V = \\dfrac{${vDm3}}{1000} = ${fmt(vDm3 / 1000, 3)}\\text{ m}^3$.`,
          `**Bước 2 (Áp dụng công thức khối lượng riêng):** $D = \\dfrac{m}{V} = \\dfrac{${mKg}}{${fmt(vDm3 / 1000, 3)}} = \\mathbf{${D}\\text{ kg/m}^3}$.`,
        ],
        quickTrick: 'Bẫy đổi đơn vị: $1\\text{ dm}^3 = 10^{-3}\\text{ m}^3$, chia $10^{-3}$ chính là nhân $1000$!',
      })
    } else if (mode === 1) {
      const f = 300 + p * 60
      const s = [0.02, 0.025, 0.04, 0.05, 0.08][q]
      const pKpa = fmt(f / s / 1000, 1)
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l8-khtn-ly', topicTitle: 'KHTN 8 · Áp suất chất rắn',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 8 · Công thức p = F/S',
        title: `Tính áp suất lên sàn (F = ${f} N, S = ${s} m²)`,
        prompt: `Một khối hộp có trọng lượng $F = ${f}\\text{ N}$ đặt trên sàn nằm ngang với diện tích mặt tiếp xúc $S = ${s}\\text{ m}^2$. Tính áp suất khối hộp tác dụng lên sàn theo đơn vị **kPa** (làm tròn 1 chữ số).`,
        answer: pKpa, acceptedAnswers: acc(pKpa), unit: 'kPa',
        hint: '$p = \\dfrac{F}{S}$ (Pa), sau đó chia $1000$ để đổi sang kPa.',
        solutionSteps: [
          '**Bước 1 (Công thức áp suất chất rắn):** $p = \\dfrac{F}{S}$.',
          `**Bước 2 (Thay số & đổi kPa):** $p = \\dfrac{${f}}{${s}} = ${Math.round(f / s)}\\text{ Pa} = \\mathbf{${pKpa}\\text{ kPa}}$.`,
        ],
        quickTrick: 'Áp suất tỉ lệ thuận với áp lực $F$ và tỉ lệ nghịch với diện tích bị ép $S$!',
      })
    } else if (mode === 2) {
      const liqs: Array<[string, number]> = [
        ['dầu hỏa', 8000],
        ['nước tinh khiết', 10000],
        ['nước biển', 10300],
        ['dung dịch muối bão hòa', 12000],
        ['thủy ngân', 136000],
      ]
      const [liqName, dVal] = liqs[q]
      const h = fmt(0.4 + p * 0.3, 1) // 0.4..2.2 m
      const pKpa = fmt((dVal * Number(h)) / 1000, 2)
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l8-khtn-ly', topicTitle: 'KHTN 8 · Áp suất chất lỏng',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 8 · Công thức p = d·h',
        title: `Áp suất tại độ sâu ${h} m trong ${liqName}`,
        prompt: `Tính áp suất chất lỏng tại một điểm ở độ sâu $h = ${h}\\text{ m}$ tính từ mặt thoáng của **${liqName}** (trọng lượng riêng $d = ${dVal}\\text{ N/m}^3$), kết quả theo đơn vị **kPa** (làm tròn 2 chữ số).`,
        answer: pKpa, acceptedAnswers: acc(pKpa), unit: 'kPa',
        hint: '$p = d\\cdot h$ (Pa), sau đó chia $1000$ ra kPa.',
        solutionSteps: [
          '**Bước 1 (Công thức áp suất chất lỏng):** $p = d\\cdot h$.',
          `**Bước 2 (Thay số & đổi kPa):** $p = ${dVal} \\times ${h} = ${Math.round(dVal * Number(h))}\\text{ Pa} = \\mathbf{${pKpa}\\text{ kPa}}$.`,
        ],
        quickTrick: '$h$ luôn đo từ **mặt thoáng** chất lỏng trở xuống (không phải từ đáy lên)!',
      })
    } else if (mode === 3) {
      const dLiq = [8000, 10000, 10300, 11000, 12500][q]
      const vDm3 = 2 + p * 2 // 2..14 dm3
      const fa = fmt((dLiq * vDm3) / 1000, 1)
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l8-khtn-ly', topicTitle: 'KHTN 8 · Lực đẩy Archimedes',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 8 · Công thức F_A = d·V',
        title: `Tính lực đẩy Archimedes (d = ${dLiq} N/m³, V = ${vDm3} dm³)`,
        prompt: `Nhúng chìm hoàn toàn một khối đặc có thể tích $V = ${vDm3}\\text{ dm}^3$ vào chất lỏng có trọng lượng riêng $d = ${dLiq}\\text{ N/m}^3$. Tính độ lớn lực đẩy Archimedes $F_A$ tác dụng lên vật (đơn vị: **N**, làm tròn 1 chữ số).`,
        answer: fa, acceptedAnswers: acc(fa), unit: 'N',
        hint: 'Đổi $V$ từ $\\text{dm}^3$ sang $\\text{m}^3$ (chia $1000$) rồi dùng $F_A = d\\cdot V$.',
        solutionSteps: [
          `**Bước 1 (Đổi thể tích sang $\\text{m}^3$):** $V = ${fmt(vDm3 / 1000, 3)}\\text{ m}^3$.`,
          `**Bước 2 (Áp dụng công thức Archimedes):** $F_A = d\\cdot V = ${dLiq} \\times ${fmt(vDm3 / 1000, 3)} = \\mathbf{${fa}\\text{ N}}$.`,
        ],
        quickTrick: 'Lực đẩy $F_A$ chỉ phụ thuộc trọng lượng riêng **chất lỏng** và thể tích phần vật **bị chìm**!',
      })
    } else {
      const f1 = 40 + p * 20 // 40..160 N
      const d1 = 30 + q * 10 // 30..70 cm
      const d2 = 20 // cm
      const f2 = (f1 * d1) / d2
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l8-khtn-ly', topicTitle: 'KHTN 8 · Moment lực & Đòn bẩy',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 8 · Quy tắc cân bằng đòn bẩy',
        title: `Cân bằng đòn bẩy (F₁ = ${f1} N, d₁ = ${d1} cm, d₂ = ${d2} cm)`,
        prompt: `Dùng một đòn bẩy nhẹ có tay đòn lực tác dụng $d_1 = ${d1}\\text{ cm}$ và tay đòn của vật nặng $d_2 = ${d2}\\text{ cm}$. Khi tác dụng lực $F_1 = ${f1}\\text{ N}$ thì đòn bẩy cân bằng nằm ngang. Tính trọng lượng $F_2$ của vật nặng (đơn vị: **N**).`,
        answer: String(f2), unit: 'N',
        hint: 'Quy tắc cân bằng moment lực: $F_1\\cdot d_1 = F_2\\cdot d_2 \\implies F_2 = \\dfrac{F_1\\cdot d_1}{d_2}$.',
        solutionSteps: [
          '**Bước 1 (Điều kiện cân bằng đòn bẩy):** $F_1\\cdot d_1 = F_2\\cdot d_2$.',
          `**Bước 2 (Nhân chéo chia ngang):** $F_2 = \\dfrac{${f1}\\times ${d1}}{${d2}} = \\mathbf{${f2}\\text{ N}}$.`,
        ],
        quickTrick: 'Cánh tay đòn dài hơn bao nhiêu lần thì lợi về lực bấy nhiêu lần!',
      })
    }
  }

  // 170 Hóa 8 (5 × 34, grid 7 × 5)
  const subs8 = [
    { name: 'NaOH', M: 40 },
    { name: 'CaCO_3', M: 100 },
    { name: 'H_2SO_4', M: 98 },
    { name: 'CuO', M: 80 },
    { name: 'MgO', M: 40 },
    { name: 'Fe', M: 56 },
    { name: 'Zn', M: 65 },
  ]
  const gases8 = ['O_2', 'H_2', 'CO_2', 'N_2', 'Cl_2', 'SO_2', 'NH_3']
  const refGases8: Array<[string, number]> = [
    ['H_2', 2],
    ['He', 4],
    ['CH_4', 16],
    ['N_2', 28],
    ['O_2', 32],
  ]
  for (let i = 0; i < 170; i++) {
    const mode = i % 5
    const t = Math.floor(i / 5)
    const p = t % 7
    const q = Math.floor(t / 7)
    const id = `l8-khtn-hoa-${pad3(i + 1)}`
    const code = `L8-KH-${pad3(i + 1)}`
    if (mode === 0) {
      const sub = subs8[p]
      const nMol = fmt(0.2 + q * 0.2, 1) // 0.2..1.0 mol
      const mass = fmt(Number(nMol) * sub.M, 1)
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l8-khtn-hoa', topicTitle: 'KHTN 8 · Mol & Khối lượng mol',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 8 · Công thức n = m/M',
        title: `Tính số mol của ${mass} g ${sub.name.replaceAll('_', '')}`,
        prompt: `Tính số mol $n$ có trong $${mass}\\text{ g}$ chất $\\text{${sub.name}}$ (biết khối lượng mol $M = ${sub.M}\\text{ g/mol}$).`,
        answer: nMol, acceptedAnswers: acc(nMol), unit: 'mol',
        hint: 'Công thức chuyển đổi mol – khối lượng: $n = \\dfrac{m}{M}$.',
        solutionSteps: [
          '**Bước 1 (Công thức gốc Hóa học 8):** $n = \\dfrac{m}{M}$.',
          `**Bước 2 (Thay số):** $n = \\dfrac{${mass}}{${sub.M}} = \\mathbf{${nMol}\\text{ mol}}$.`,
        ],
        quickTrick: 'Tam giác Mol: $m = n\\cdot M \\implies n = m/M$!',
      })
    } else if (mode === 1) {
      const gas = gases8[p]
      const nMol = fmt(0.2 + q * 0.3, 1) // 0.2..1.4 mol
      const vDkc = fmt(Number(nMol) * 24.79, 2)
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l8-khtn-hoa', topicTitle: 'KHTN 8 · Thể tích mol chất khí đkc',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 8 · V = 24,79·n (đkc)',
        title: `Thể tích của ${nMol} mol khí ${gas.replaceAll('_', '')} ở đkc`,
        prompt: `Tính thể tích ở điều kiện chuẩn ($25^\\circ\\text{C},\\; 1\\text{ bar}$) của $${nMol}\\text{ mol}$ khí $\\text{${gas}}$ theo đơn vị **lít** (làm tròn 2 chữ số thập phân).`,
        answer: vDkc, acceptedAnswers: acc(vDkc), unit: 'lít',
        hint: 'Chương trình GDPT 2018 dùng chuẩn $V = 24{,}79\\cdot n$ (không dùng $22{,}4$ cũ!).',
        solutionSteps: [
          '**Bước 1 (Công thức thể tích khí đkc chuẩn mới):** $V = 24{,}79\\cdot n$.',
          `**Bước 2 (Thay số):** $V = 24{,}79 \\times ${nMol} = \\mathbf{${vDkc}\\text{ lít}}$.`,
        ],
        quickTrick: 'Nhớ con số vàng SGK mới: $1\\text{ mol}$ khí ở đkc luôn chiếm **$24{,}79\\text{ lít}$**!',
      })
    } else if (mode === 2) {
      const [gRef, mRef] = refGases8[q]
      const dRatio = fmt(1.25 + p * 0.25, 2) // 1.25..2.75
      const mX = fmt(Number(dRatio) * mRef, 1)
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l8-khtn-hoa', topicTitle: 'KHTN 8 · Tỉ khối chất khí',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 8 · Công thức d(X/Y) = Mx/My',
        title: `Tìm M khí X có tỉ khối so với ${gRef.replaceAll('_', '')} bằng ${dRatio}`,
        prompt: `Khí $X$ có tỉ khối so với khí $\\text{${gRef}}$ ($M = ${mRef}$) bằng $${dRatio}$. Tính khối lượng mol $M_X$ của khí $X$ (đơn vị: **g/mol**, làm tròn 1 chữ số).`,
        answer: mX, acceptedAnswers: acc(mX), unit: 'g/mol',
        hint: '$d_{X/Y} = \\dfrac{M_X}{M_Y} \\implies M_X = d_{X/Y}\\cdot M_Y$.',
        solutionSteps: [
          `**Bước 1 (Công thức tỉ khối chất khí):** $d_{X/\\text{${gRef}}} = \\dfrac{M_X}{M_{\\text{${gRef}}}}$.`,
          `**Bước 2 (Nhân chéo rút $M_X$):** $M_X = ${dRatio} \\times ${mRef} = \\mathbf{${mX}\\text{ g/mol}}$.`,
        ],
        quickTrick: 'So với không khí nhớ $M_{\\text{kk}} \\approx 29$; so với khí $Y$ nhân thẳng $M_Y$!',
      })
    } else if (mode === 3) {
      const mCt = 12 + p * 4 // 12..36 g
      const mDd = 100 + q * 50 // 100..300 g
      const cPct = fmt((mCt / mDd) * 100, 1)
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l8-khtn-hoa', topicTitle: 'KHTN 8 · Nồng độ phần trăm C%',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 8 · Công thức C%',
        title: `Tính nồng độ C% (${mCt} g chất tan trong ${mDd} g dd)`,
        prompt: `Trong $${mDd}\\text{ g}$ dung dịch muối ăn có hòa tan $${mCt}\\text{ g}$ chất tan $\\text{NaCl}$. Tính nồng độ phần trăm $C\\%$ của dung dịch này (làm tròn 1 chữ số, chỉ ghi số).`,
        answer: cPct, acceptedAnswers: acc(cPct), unit: '%',
        hint: '$C\\% = \\dfrac{m_{\\text{ct}}}{m_{\\text{dd}}}\\cdot 100\\%$.',
        solutionSteps: [
          '**Bước 1 (Công thức nồng độ phần trăm):** $C\\% = \\dfrac{m_{\\text{ct}}}{m_{\\text{dd}}}\\times 100\\%$.',
          `**Bước 2 (Thay số):** $C\\% = \\dfrac{${mCt}}{${mDd}}\\times 100\\% = \\mathbf{${cPct}\\%}$.`,
        ],
        quickTrick: 'Đọc kỹ đề cho **$m_{\\text{dung dịch}}$** hay **$m_{\\text{nước}}$** (nếu cho nước phải cộng thêm $m_{\\text{ct}}$)!',
      })
    } else {
      const nMol = fmt(0.3 + p * 0.15, 2) // 0.3..1.2 mol
      const vMl = 200 + q * 100 // 200..600 mL
      const cm = fmt(Number(nMol) / (vMl / 1000), 2)
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l8-khtn-hoa', topicTitle: 'KHTN 8 · Nồng độ mol C_M',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 8 · Công thức C_M = n/V',
        title: `Tính nồng độ mol (${nMol} mol trong ${vMl} mL)`,
        prompt: `Hòa tan $${nMol}\\text{ mol}$ $\\text{NaOH}$ vào nước thu được $${vMl}\\text{ mL}$ dung dịch. Tính nồng độ mol $C_M$ của dung dịch (đơn vị: **M**, làm tròn 2 chữ số thập phân).`,
        answer: cm, acceptedAnswers: acc(cm), unit: 'M',
        hint: 'Đổi thể tích từ $\\text{mL}$ sang **Lít** (chia $1000$) rồi dùng $C_M = \\dfrac{n}{V}$.',
        solutionSteps: [
          `**Bước 1 (Đổi mL sang Lít):** $V = \\dfrac{${vMl}}{1000} = ${fmt(vMl / 1000, 1)}\\text{ L}$.`,
          `**Bước 2 (Tính $C_M$):** $C_M = \\dfrac{n}{V} = \\dfrac{${nMol}}{${fmt(vMl / 1000, 1)}} = \\mathbf{${cm}\\text{ M}}$.`,
        ],
        quickTrick: 'Bẫy hay sai nhất Hóa 8: quên chia $1000$ đổi $\\text{mL} \\to \\text{Lít}$!',
      })
    }
  }

  // 160 Sinh 8 (4 × 40, grid 8 × 5)
  for (let i = 0; i < 160; i++) {
    const mode = i % 4
    const t = Math.floor(i / 4)
    const p = t % 8
    const q = Math.floor(t / 8)
    const id = `l8-khtn-sinh-${pad3(i + 1)}`
    const code = `L8-KS-${pad3(i + 1)}`
    if (mode === 0) {
      const tidal = 450 + p * 25 // 450..625 mL
      const irv = 1800 + q * 150 // 1800..2400 mL
      const erv = 1000
      const vcL = fmt((tidal + irv + erv) / 1000, 3)
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l8-khtn-sinh', topicTitle: 'KHTN 8 · Hệ hô hấp & Dung tích phổi',
        difficulty: diffForIndex(i, 160), format: 'SHORT_ANSWER', sourceTag: 'KHTN 8 · Dung tích sống của phổi',
        title: `Tính dung tích sống của phổi (${tidal} + ${irv} + ${erv} mL)`,
        prompt: `Một vận động viên có thể tích khí lưu thông là $${tidal}\\text{ mL}$, khí dự trữ hít vào là $${irv}\\text{ mL}$ và khí dự trữ thở ra là $${erv}\\text{ mL}$. Tính **dung tích sống** của phổi theo đơn vị **lít** (làm tròn 3 chữ số).`,
        answer: vcL, acceptedAnswers: acc(vcL), unit: 'lít',
        hint: 'Dung tích sống $= V_{\\text{lưu thông}} + V_{\\text{dự trữ hít vào}} + V_{\\text{dự trữ thở ra}}$ (đổi sang lít).',
        solutionSteps: [
          `**Bước 1 (Cộng 3 loại khí tạo dung tích sống):** $V_s = ${tidal} + ${irv} + ${erv} = ${tidal + irv + erv}\\text{ mL}$.`,
          `**Bước 2 (Đổi sang lít):** $V_s = \\dfrac{${tidal + irv + erv}}{1000} = \\mathbf{${vcL}\\text{ lít}}$.`,
        ],
        quickTrick: 'Dung tích sống KHÔNG cộng khí cặn ($1000\\text{ mL}$ luôn ở lại trong phổi)!',
      })
    } else if (mode === 1) {
      const T = [0.75, 0.8, 0.85, 0.9, 1.0][q]
      const mins = 2 + p * 2 // 2..16 min
      const beats = Math.round((mins * 60) / T)
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l8-khtn-sinh', topicTitle: 'KHTN 8 · Chu kì tim',
        difficulty: diffForIndex(i, 160), format: 'SHORT_ANSWER', sourceTag: 'KHTN 8 · Hệ tuần hoàn người',
        title: `Số nhịp tim trong ${mins} phút (chu kì T = ${T} s)`,
        prompt: `Một người có mỗi chu kì tim kéo dài $T = ${T}$ giây. Tính số lần tim co bóp trong khoảng thời gian $${mins}$ phút (làm tròn đến số nguyên gần nhất).`,
        answer: String(beats), unit: 'nhịp',
        hint: 'Đổi phút sang giây rồi chia cho thời gian $1$ chu kì tim $T$.',
        solutionSteps: [
          `**Bước 1 (Đổi thời gian sang giây):** $t = ${mins} \\times 60 = ${mins * 60}\\text{ giây}$.`,
          `**Bước 2 (Chia cho 1 chu kì $T$):** $\\text{Số nhịp} = \\dfrac{${mins * 60}}{${T}} \\approx \\mathbf{${beats}}$ nhịp.`,
        ],
        quickTrick: 'Chu kì tim người trưởng thành trung bình $0{,}8\\text{ s} \\implies 75$ nhịp/phút!',
      })
    } else if (mode === 2) {
      const carb = 40 + p * 10 // 40..110 g
      const pro = 20 + q * 5 // 20..40 g
      const lip = 10 + q * 2 // 10..18 g
      const kcal = carb * 4 + pro * 4 + lip * 9
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l8-khtn-sinh', topicTitle: 'KHTN 8 · Khẩu phần năng lượng',
        difficulty: diffForIndex(i, 160), format: 'SHORT_ANSWER', sourceTag: 'KHTN 8 · Hệ tiêu hóa & Dinh dưỡng',
        title: `Tính năng lượng bữa ăn (${carb}g tinh bột, ${pro}g đạm, ${lip}g béo)`,
        prompt: `Một bữa ăn trưa cung cấp $${carb}\\text{ g}$ chất bột đường (glucid), $${pro}\\text{ g}$ chất đạm (protein) và $${lip}\\text{ g}$ chất béo (lipid). Biết $1\\text{ g}$ glucid hoặc protein cho $4\\text{ kcal}$, $1\\text{ g}$ lipid cho $9\\text{ kcal}$. Tính tổng năng lượng bữa ăn (đơn vị: **kcal**).`,
        answer: String(kcal), unit: 'kcal',
        hint: 'Nhớ hệ số $4 - 4 - 9$: $E = 4\\cdot m_{\\text{glucid}} + 4\\cdot m_{\\text{protein}} + 9\\cdot m_{\\text{lipid}}$.',
        solutionSteps: [
          '**Bước 1 (Công thức năng lượng dinh dưỡng):** $E = 4m_G + 4m_P + 9m_L$.',
          `**Bước 2 (Thay số):** $E = 4\\cdot ${carb} + 4\\cdot ${pro} + 9\\cdot ${lip} = ${4 * carb} + ${4 * pro} + ${9 * lip} = \\mathbf{${kcal}\\text{ kcal}}$.`,
        ],
        quickTrick: 'Chất béo sinh năng lượng cao hơn gấp đôi tinh bột và đạm ($9$ so với $4$ kcal/g)!',
      })
    } else {
      const N = 600 + p * 150 // 600..1650
      const S = 4 + q * 2 // 4..12 ha
      const dens = fmt(N / S, 1)
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l8-khtn-sinh', topicTitle: 'KHTN 8 · Mật độ quần thể',
        difficulty: diffForIndex(i, 160), format: 'SHORT_ANSWER', sourceTag: 'KHTN 8 · Sinh thái học quần thể',
        title: `Mật độ quần thể (${N} cá thể trên ${S} ha)`,
        prompt: `Trong một khu rừng ngập mặn Cần Giờ diện tích $S = ${S}\\text{ ha}$, các nhà sinh thái học đếm được khoảng $N = ${N}$ cây đước trưởng thành. Tính **mật độ quần thể** cây đước (đơn vị: **cây/ha**, làm tròn 1 chữ số).`,
        answer: dens, acceptedAnswers: acc(dens), unit: 'cây/ha',
        hint: 'Mật độ quần thể $D = \\dfrac{\\text{Số cá thể } N}{\\text{Diện tích } S}$.',
        solutionSteps: [
          '**Bước 1 (Công thức mật độ quần thể):** $D = \\dfrac{N}{S}$.',
          `**Bước 2 (Thay số):** $D = \\dfrac{${N}}{${S}} = \\mathbf{${dens}\\text{ cây/ha}}$.`,
        ],
        quickTrick: 'Mật độ cho biết số lượng cá thể trên $1$ đơn vị diện tích hoặc thể tích!',
      })
    }
  }
}

function buildKhtnGrade9(out: MasterProblem[]) {
  const grade = 9 as const
  // 170 Lý 9 (5 × 34, grid 7 × 5)
  for (let i = 0; i < 170; i++) {
    const mode = i % 5
    const t = Math.floor(i / 5)
    const p = t % 7
    const q = Math.floor(t / 7)
    const id = `l9-khtn-ly-${pad3(i + 1)}`
    const code = `L9-KL-${pad3(i + 1)}`
    if (mode === 0) {
      const m = 2 + p // 2..8 kg
      const v = 4 + q * 2 // 4..12 m/s
      const ke = 0.5 * m * v * v
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l9-khtn-ly', topicTitle: 'KHTN 9 · Động năng & Cơ năng',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 9 · Công thức Wđ = ½mv²',
        title: `Tính động năng vật m = ${m} kg, v = ${v} m/s`,
        prompt: `Một vật có khối lượng $m = ${m}\\text{ kg}$ đang chuyển động với tốc độ $v = ${v}\\text{ m/s}$. Tính động năng $W_đ$ của vật (đơn vị: **J**).`,
        answer: String(ke), unit: 'J',
        hint: 'Công thức động năng KHTN 9: $W_đ = \\dfrac{1}{2} m v^2$.',
        solutionSteps: [
          '**Bước 1 (Công thức động năng):** $W_đ = \\dfrac{1}{2} m v^2$.',
          `**Bước 2 (Thay số):** $W_đ = \\dfrac{1}{2}\\cdot ${m}\\cdot ${v}^2 = \\mathbf{${ke}\\text{ J}}$.`,
        ],
        quickTrick: 'Nhớ bình phương vận tốc $v^2$ và chia đôi ($\\times 0{,}5$)!',
      })
    } else if (mode === 1) {
      const u = 6 + p * 3 // 6..24 V
      const r = 4 + q * 2 // 4..12 Ohm
      const amp = fmt(u / r, 2)
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l9-khtn-ly', topicTitle: 'KHTN 9 · Định luật Ohm',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 9 · Điện học chuẩn CV 7991',
        title: `Tính cường độ dòng điện I (U = ${u}V, R = ${r}Ω)`,
        prompt: `Đặt hiệu điện thế $U = ${u}\\text{ V}$ vào hai đầu một điện trở $R = ${r}\\,\\Omega$. Tính cường độ dòng điện $I$ chạy qua điện trở (đơn vị: **A**, làm tròn 2 chữ số thập phân).`,
        answer: amp, acceptedAnswers: acc(amp), unit: 'A',
        hint: 'Định luật Ohm: $I = \\dfrac{U}{R}$.',
        solutionSteps: [
          '**Bước 1 (Định luật Ohm):** $I = \\dfrac{U}{R}$.',
          `**Bước 2 (Thay số):** $I = \\dfrac{${u}}{${r}} = \\mathbf{${amp}\\text{ A}}$.`,
        ],
        quickTrick: 'Tam giác Ohm: $U = I\\cdot R \\implies I = U/R$!',
      })
    } else if (mode === 2) {
      const u = 12 + p * 6 // 12..48 V
      const r = 6 + q * 3 // 6..18 Ohm
      const pow = fmt((u * u) / r, 1)
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l9-khtn-ly', topicTitle: 'KHTN 9 · Công suất điện',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 9 · Công suất P = U²/R',
        title: `Tính công suất điện tiêu thụ (U = ${u}V, R = ${r}Ω)`,
        prompt: `Một điện trở $R = ${r}\\,\\Omega$ được mắc vào hiệu điện thế $U = ${u}\\text{ V}$. Tính công suất điện tiêu thụ $P$ của điện trở (đơn vị: **W**, làm tròn 1 chữ số thập phân).`,
        answer: pow, acceptedAnswers: acc(pow), unit: 'W',
        hint: 'Thế $I = U/R$ vào $P = U\\cdot I$ ta được $P = \\dfrac{U^2}{R}$.',
        solutionSteps: [
          '**Bước 1 (Thiết lập công thức):** $P = U\\cdot I = \\dfrac{U^2}{R}$.',
          `**Bước 2 (Thay số):** $P = \\dfrac{${u}^2}{${r}} = \\mathbf{${pow}\\text{ W}}$.`,
        ],
        quickTrick: 'Biết $U, R$ bấm thẳng $P = U^2/R$ cho nhanh!',
      })
    } else if (mode === 3) {
      const r = 20 + p * 10 // 20..80 Ohm
      const amp = 1 + q * 0.5 // 1..3 A
      const min = 5
      const qKj = fmt((amp * amp * r * min * 60) / 1000, 1)
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l9-khtn-ly', topicTitle: 'KHTN 9 · Định luật Joule–Lenz',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 9 · Nhiệt lượng tỏa ra Q = I²Rt',
        title: `Nhiệt lượng dây điện trở (R = ${r}Ω, I = ${amp}A, ${min} phút)`,
        prompt: `Một dây điện trở $R = ${r}\\,\\Omega$ có dòng điện $I = ${amp}\\text{ A}$ chạy qua trong $${min}$ phút. Tính nhiệt lượng tỏa ra trên dây theo đơn vị **kJ** (làm tròn 1 chữ số).`,
        answer: qKj, acceptedAnswers: acc(qKj), unit: 'kJ',
        hint: 'Đổi phút sang giây ($t = 5\\times 60 = 300\\text{ s}$), dùng $Q = I^2 R t$ (J) rồi chia $1000$ ra kJ.',
        solutionSteps: [
          `**Bước 1 (Đổi thời gian sang giây):** $t = ${min}\\times 60 = ${min * 60}\\text{ s}$.`,
          `**Bước 2 (Áp dụng Joule–Lenz & đổi kJ):** $Q = ${amp}^2\\cdot ${r}\\cdot ${min * 60} = ${Math.round(amp * amp * r * min * 60)}\\text{ J} = \\mathbf{${qKj}\\text{ kJ}}$.`,
        ],
        quickTrick: 'Luôn đổi phút $\\to$ giây và chia $1000$ khi đề hỏi **kJ**!',
      })
    } else {
      const fCm = fmt(2.5 + p * 0.5 + q * 4, 1) // 2.5..21.5 cm, all 34 unique
      const G = fmt(25 / Number(fCm), 2)
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l9-khtn-ly', topicTitle: 'KHTN 9 · Kính lúp & Quang học',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 9 · Số bội giác kính lúp',
        title: `Tính số bội giác kính lúp tiêu cự f = ${fCm} cm`,
        prompt: `Một chiếc kính lúp có tiêu cự $f = ${fCm}\\text{ cm}$. Tính số bội giác $G$ ghi trên vành kính lúp (áp dụng $G = \\dfrac{25}{f}$, làm tròn 2 chữ số thập phân).`,
        answer: G, acceptedAnswers: acc(G), unit: '×',
        hint: 'Số bội giác của kính lúp: $G = \\dfrac{25}{f}$ (với $f$ đo bằng **cm**).',
        solutionSteps: [
          '**Bước 1 (Công thức kính lúp KHTN 9):** $G = \\dfrac{25}{f}$ ($f$ tính theo $\\text{cm}$).',
          `**Bước 2 (Thay số):** $G = \\dfrac{25}{${fCm}} \\approx \\mathbf{${G}\\times}$.`,
        ],
        quickTrick: 'Kính lúp có tiêu cự $f$ càng nhỏ thì độ phóng đại $G$ càng lớn!',
      })
    }
  }

  // 170 Hóa 9 (5 × 34, grid 7 × 5)
  const metals9 = [
    { sym: 'Mg', M: 24, h2Ratio: 1 },
    { sym: 'Zn', M: 65, h2Ratio: 1 },
    { sym: 'Fe', M: 56, h2Ratio: 1 },
    { sym: 'Al', M: 27, h2Ratio: 1.5 },
    { sym: 'Ca', M: 40, h2Ratio: 1 },
  ]
  const hc9 = [
    { name: 'Methane', f: 'CH_4', cCount: 1 },
    { name: 'Ethane', f: 'C_2H_6', cCount: 2 },
    { name: 'Ethylene', f: 'C_2H_4', cCount: 2 },
    { name: 'Propane', f: 'C_3H_8', cCount: 3 },
    { name: 'Butane', f: 'C_4H_{10}', cCount: 4 },
  ]
  for (let i = 0; i < 170; i++) {
    const mode = i % 5
    const t = Math.floor(i / 5)
    const p = t % 7
    const q = Math.floor(t / 7)
    const id = `l9-khtn-hoa-${pad3(i + 1)}`
    const code = `L9-KH-${pad3(i + 1)}`
    if (mode === 0) {
      const met = metals9[q]
      const nM = fmt(0.1 + p * 0.1, 1) // 0.1..0.7 mol
      const mGram = fmt(Number(nM) * met.M, 1)
      const nH2 = Number(nM) * met.h2Ratio
      const vH2 = fmt(nH2 * 24.79, 2)
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l9-khtn-hoa', topicTitle: 'KHTN 9 · Kim loại tác dụng Acid',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 9 · Kim loại + HCl → H₂ (đkc)',
        title: `Hòa tan ${mGram} g ${met.sym} trong HCl dư — Tính V(H₂) đkc`,
        prompt: `Hòa tan hoàn toàn $${mGram}\\text{ g}$ kim loại $\\text{${met.sym}}$ ($M = ${met.M}$) vào dung dịch $\\text{HCl}$ dư. Tính thể tích khí $\\text{H}_2$ thu được ở điều kiện chuẩn ($24{,}79\\text{ L/mol}$, làm tròn 2 chữ số).`,
        answer: vH2, acceptedAnswers: acc(vH2), unit: 'lít',
        hint: 'Tính số mol kim loại $n = m/M$, suy ra $n_{\\text{H}_2}$ theo tỉ lệ hóa trị rồi nhân $24{,}79$.',
        solutionSteps: [
          `**Bước 1 (Tính số mol $\\text{${met.sym}}$):** $n = \\dfrac{${mGram}}{${met.M}} = ${nM}\\text{ mol}$.`,
          `**Bước 2 (Tính $n_{\\text{H}_2}$ và thể tích đkc):** $n_{\\text{H}_2} = ${met.h2Ratio}\\cdot ${nM} = ${fmt(nH2, 2)}\\text{ mol} \\implies V = ${fmt(nH2, 2)}\\times 24{,}79 = \\mathbf{${vH2}\\text{ lít}}$.`,
        ],
        quickTrick: 'Kim loại hóa trị II ($\\text{Mg, Zn, Fe, Ca}$) cho $n_{\\text{H}_2} = n_{\\text{KL}}$; riêng $\\text{Al}$ hóa trị III cho $n_{\\text{H}_2} = 1{,}5\\,n_{\\text{Al}}$!',
      })
    } else if (mode === 1) {
      const hc = hc9[q]
      const nHc = fmt(0.2 + p * 0.2, 1) // 0.2..1.4 mol
      const nCO2 = Number(nHc) * hc.cCount
      const vCO2 = fmt(nCO2 * 24.79, 2)
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l9-khtn-hoa', topicTitle: 'KHTN 9 · Đốt cháy Hydrocarbon',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 9 · Bảo toàn nguyên tố C',
        title: `Đốt cháy ${nHc} mol ${hc.name} — Tính V(CO₂) đkc`,
        prompt: `Đốt cháy hoàn toàn $${nHc}\\text{ mol}$ khí **${hc.name}** ($\\text{${hc.f}}$) trong oxygen dư. Tính thể tích khí $\\text{CO}_2$ tạo thành ở đkc ($24{,}79\\text{ L/mol}$, làm tròn 2 chữ số).`,
        answer: vCO2, acceptedAnswers: acc(vCO2), unit: 'lít',
        hint: 'Bảo toàn nguyên tố Carbon: $n_{\\text{CO}_2} = (\\text{số nguyên tử C}) \\times n_{\\text{chất đốt}}$.',
        solutionSteps: [
          `**Bước 1 (Bảo toàn nguyên tố C):** $n_{\\text{CO}_2} = ${hc.cCount}\\cdot n_{\\text{${hc.f}}} = ${hc.cCount}\\times ${nHc} = ${fmt(nCO2, 2)}\\text{ mol}$.`,
          `**Bước 2 (Tính thể tích khí đkc):** $V_{\\text{CO}_2} = ${fmt(nCO2, 2)}\\times 24{,}79 = \\mathbf{${vCO2}\\text{ lít}}$.`,
        ],
        quickTrick: 'Không cần cân bằng phương trình dài dòng — bảo toàn nguyên tố C là ra ngay $n_{\\text{CO}_2}$!',
      })
    } else if (mode === 2) {
      const vDd = 100 + p * 50 // 100..400 mL
      const deg = 20 + q * 15 // 20..80 degrees
      const vEth = fmt((vDd * deg) / 100, 1)
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l9-khtn-hoa', topicTitle: 'KHTN 9 · Độ cồn & Ethanol',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 9 · Ethylic alcohol (Ethanol)',
        title: `Thể tích Ethanol nguyên chất trong ${vDd} mL cồn ${deg}°`,
        prompt: `Tính thể tích **Ethanol** ($\\text{C}_2\\text{H}_5\\text{OH}$) nguyên chất có trong $${vDd}\\text{ mL}$ dung dịch cồn y tế $${deg}^\\circ$ (đơn vị: **mL**).`,
        answer: vEth, acceptedAnswers: acc(vEth), unit: 'mL',
        hint: 'Độ cồn $= \\dfrac{V_{\\text{rượu nguyên chất}}}{V_{\\text{dung dịch}}}\\times 100 \\implies V_{\\text{nguyên chất}} = \\dfrac{V_{\\text{dd}}\\cdot \\text{Độ}}{100}$.',
        solutionSteps: [
          '**Bước 1 (Công thức độ cồn KHTN 9):** $\\text{Độ cồn} = \\dfrac{V_{\\text{C}_2\\text{H}_5\\text{OH}}}{V_{\\text{dd}}}\\times 100$.',
          `**Bước 2 (Thay số):** $V_{\\text{C}_2\\text{H}_5\\text{OH}} = \\dfrac{${vDd}\\times ${deg}}{100} = \\mathbf{${vEth}\\text{ mL}}$.`,
        ],
        quickTrick: 'Cồn $x^\\circ$ nghĩa là cứ $100\\text{ mL}$ dung dịch có đúng $x\\text{ mL}$ ethanol nguyên chất!',
      })
    } else if (mode === 3) {
      const vMl = 100 + p * 50 // 100..400 mL
      const cM = fmt(0.5 + q * 0.5, 1) // 0.5..2.5 M
      const nAcid = (vMl / 1000) * Number(cM)
      const mSalt = fmt(nAcid * 82, 2)
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l9-khtn-hoa', topicTitle: 'KHTN 9 · Acetic acid (CH₃COOH)',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 9 · CH₃COOH + NaOH',
        title: `Trung hòa ${vMl} mL CH₃COOH ${cM}M bằng NaOH`,
        prompt: `Cho $${vMl}\\text{ mL}$ dung dịch **acetic acid** ($\\text{CH}_3\\text{COOH}$) nồng độ $${cM}\\text{ M}$ tác dụng vừa đủ với dung dịch $\\text{NaOH}$. Tính khối lượng muối $\\text{CH}_3\\text{COONa}$ ($M = 82$) thu được sau khi cô cạn (đơn vị: **gam**, làm tròn 2 chữ số).`,
        answer: mSalt, acceptedAnswers: acc(mSalt), unit: 'g',
        hint: 'Đổi $\\text{mL} \\to \\text{Lít}$, tính $n = C_M\\cdot V$, phản ứng tỉ lệ $1:1$ rồi nhân $M = 82$.',
        solutionSteps: [
          `**Bước 1 (Tính số mol acid):** $n_{\\text{CH}_3\\text{COOH}} = ${fmt(vMl / 1000, 2)}\\times ${cM} = ${fmt(nAcid, 3)}\\text{ mol}$.`,
          `**Bước 2 (Tỉ lệ 1:1 tính khối lượng muối):** $m_{\\text{CH}_3\\text{COONa}} = ${fmt(nAcid, 3)}\\times 82 = \\mathbf{${mSalt}\\text{ g}}$.`,
        ],
        quickTrick: 'Nhớ $M(\\text{CH}_3\\text{COOH}) = 60$ và $M(\\text{CH}_3\\text{COONa}) = 82$!',
      })
    } else {
      const nAcid = fmt(0.2 + p * 0.1, 1) // 0.2..0.8 mol
      const H = 50 + q * 10 // 50..90%
      const mEster = fmt(Number(nAcid) * (H / 100) * 88, 2)
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l9-khtn-hoa', topicTitle: 'KHTN 9 · Phản ứng Ester hóa',
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: 'KHTN 9 · Hiệu suất Ester hóa',
        title: `Điều chế Ethyl acetate từ ${nAcid} mol CH₃COOH (H = ${H}%)`,
        prompt: `Đun nóng $${nAcid}\\text{ mol}$ $\\text{CH}_3\\text{COOH}$ với lượng dư $\\text{C}_2\\text{H}_5\\text{OH}$ (xúc tác $\\text{H}_2\\text{SO}_4$ đặc), biết hiệu suất phản ứng đạt $H = ${H}\\%$. Tính khối lượng ester **ethyl acetate** ($\\text{CH}_3\\text{COOC}_2\\text{H}_5$, $M = 88$) thu được (đơn vị: **gam**, làm tròn 2 chữ số).`,
        answer: mEster, acceptedAnswers: acc(mEster), unit: 'g',
        hint: 'Tính sản phẩm thực tế nhớ **nhân hiệu suất $H\\%$**: $m_{\\text{thực}} = n\\cdot 88\\cdot H\\%$.',
        solutionSteps: [
          `**Bước 1 (Tính số mol ester thực tế):** $n_{\\text{ester}} = ${nAcid}\\times ${H}\\% = ${fmt(Number(nAcid) * (H / 100), 3)}\\text{ mol}$.`,
          `**Bước 2 (Nhân $M = 88$):** $m_{\\text{ester}} = ${fmt(Number(nAcid) * (H / 100), 3)}\\times 88 = \\mathbf{${mEster}\\text{ g}}$.`,
        ],
        quickTrick: 'Tính **sản phẩm** (vế phải) thì **nhân** hiệu suất $H\\%$; tính **chất đầu** (vế trái) thì **chia** $H\\%$!',
      })
    }
  }

  // 160 Sinh 9 (4 × 40, grid 8 × 5)
  for (let i = 0; i < 160; i++) {
    const mode = i % 4
    const t = Math.floor(i / 4)
    const p = t % 8
    const q = Math.floor(t / 8)
    const id = `l9-khtn-sinh-${pad3(i + 1)}`
    const code = `L9-KS-${pad3(i + 1)}`
    if (mode === 0) {
      const A = 200 + p * 50 // 200..550
      const G = 300 + q * 60 // 300..540
      const H = 2 * A + 3 * G
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l9-khtn-sinh', topicTitle: 'KHTN 9 · Liên kết Hydrogen ADN',
        difficulty: diffForIndex(i, 160), format: 'SHORT_ANSWER', sourceTag: 'KHTN 9 · Cấu trúc phân tử ADN',
        title: `Tính số liên kết H của gen (A = ${A}, G = ${G})`,
        prompt: `Một đoạn phân tử ADN mạch kép có số nucleotide loại $A = ${A}$ và loại $G = ${G}$. Tính tổng số **liên kết hydrogen ($H$)** của đoạn ADN đó.`,
        answer: String(H), unit: 'liên kết',
        hint: 'Mạch kép ADN có $A$ liên kết $T$ bằng $2$ liên kết H, $G$ liên kết $C$ bằng $3$ liên kết H $\\implies H = 2A + 3G$.',
        solutionSteps: [
          '**Bước 1 (Công thức gốc ADN):** $H = 2A + 3G$.',
          `**Bước 2 (Thay số):** $H = 2\\cdot ${A} + 3\\cdot ${G} = ${2 * A} + ${3 * G} = \\mathbf{${H}}$.`,
        ],
        quickTrick: 'Ghi nhớ: $A - T$ ($2$ gạch), $G - C$ ($3$ gạch) $\\implies H = 2A + 3G$!',
      })
    } else if (mode === 1) {
      const N = 1200 + p * 200 + q * 1800 // 1200..9800, all 40 unique
      const L = (N / 2) * 3.4
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l9-khtn-sinh', topicTitle: 'KHTN 9 · Chiều dài phân tử ADN',
        difficulty: diffForIndex(i, 160), format: 'SHORT_ANSWER', sourceTag: 'KHTN 9 · Công thức chiều dài ADN',
        title: `Tính chiều dài gen có N = ${N} nucleotide`,
        prompt: `Một gen có tổng số $N = ${N}$ nucleotide. Tính chiều dài $L$ của gen theo đơn vị **Angstrom ($\\text{\\AA}$)**.`,
        answer: String(Math.round(L)), unit: 'Å',
        hint: 'Mỗi cặp nucleotide (2 nu đối diện trên 2 mạch) dài $3{,}4\\,\\text{\\AA}$ $\\implies L = \\dfrac{N}{2}\\cdot 3{,}4$.',
        solutionSteps: [
          '**Bước 1 (Công thức chiều dài ADN):** $L = \\dfrac{N}{2}\\cdot 3{,}4\\,\\text{\\AA}$.',
          `**Bước 2 (Thay số):** $L = \\dfrac{${N}}{2}\\times 3{,}4 = ${N / 2}\\times 3{,}4 = \\mathbf{${Math.round(L)}\\,\\text{\\AA}}$.`,
        ],
        quickTrick: 'Cực hay quên chia $2$: tổng $N$ là cho CẢ 2 MẠCH, chiều dài chỉ tính $N/2$ cặp!',
      })
    } else if (mode === 2) {
      const N = 900 + p * 180 + q * 1800 // all divisible by 6, all 40 unique!
      const aa = N / 6 - 2
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l9-khtn-sinh', topicTitle: 'KHTN 9 · Phiên mã & Dịch mã',
        difficulty: diffForIndex(i, 160), format: 'SHORT_ANSWER', sourceTag: 'KHTN 9 · Tổng hợp chuỗi Polypeptide',
        title: `Số axit amin chuỗi polypeptide hoàn chỉnh (N = ${N})`,
        prompt: `Một gen có $N = ${N}$ nucleotide tiến hành phiên mã tạo mARN và dịch mã tổng hợp protein. Tính số **axit amin** trong một chuỗi polypeptide **hoàn chỉnh** (đã cắt bỏ mã mở đầu và không tính mã kết thúc).`,
        answer: String(aa), unit: 'axit amin',
        hint: 'Số bộ ba trên mARN là $\\dfrac{N}{6}$; trừ $1$ mã kết thúc và $1$ axit amin mở đầu $\\implies \\dfrac{N}{6} - 2$.',
        solutionSteps: [
          `**Bước 1 (Số bộ ba mã hóa trên mARN):** $rN = \\dfrac{N}{2} = ${N / 2} \\implies \\text{Số bộ ba} = \\dfrac{${N / 2}}{3} = ${N / 6}$.`,
          `**Bước 2 (Trừ bộ ba kết thúc và aa mở đầu):** $\\text{Số aa hoàn chỉnh} = ${N / 6} - 2 = \\mathbf{${aa}}$.`,
        ],
        quickTrick: 'Chuỗi **mới tổng hợp** trừ $1$ ($N/6 - 1$); chuỗi **hoàn chỉnh** trừ $2$ ($N/6 - 2$)!',
      })
    } else {
      const a = 2 + p // 2..9
      const k = 2 + q // 2..6
      const cells = a * 2 ** k
      out.push({
        id, code, grade, subject: 'khtn', topicId: 'ms-l9-khtn-sinh', topicTitle: 'KHTN 9 · Nguyên phân',
        difficulty: diffForIndex(i, 160), format: 'SHORT_ANSWER', sourceTag: 'KHTN 9 · Công thức nguyên phân a·2^k',
        title: `${a} tế bào sinh dưỡng nguyên phân ${k} lần`,
        prompt: `Có $${a}$ tế bào sinh dưỡng của một loài tiến hành nguyên phân liên tiếp $${k}$ lần với tốc độ bằng nhau. Tính tổng số **tế bào con** tạo thành sau $${k}$ lần nguyên phân.`,
        answer: String(cells), unit: 'tế bào',
        hint: 'Số tế bào con sau $k$ lần nguyên phân là $a\\cdot 2^k$.',
        solutionSteps: [
          '**Bước 1 (Công thức nguyên phân):** $\\text{Số tế bào con} = a\\cdot 2^k$.',
          `**Bước 2 (Thay số):** $${a}\\cdot 2^{${k}} = ${a}\\times ${2 ** k} = \\mathbf{${cells}}$ tế bào.`,
        ],
        quickTrick: 'Tế bào con $= a\\cdot 2^k$; NST môi trường cung cấp $= a\\cdot 2n\\cdot (2^k - 1)$!',
      })
    }
  }
}

function buildThcsMultiSubject(grade: 6 | 7 | 8 | 9): MasterProblem[] {
  const out: MasterProblem[] = []
  out.push(...buildSecondaryLiterature(grade, 500))
  out.push(...buildSecondaryEnglish(grade, 500))
  if (grade === 6) buildKhtnGrade6(out)
  else if (grade === 7) buildKhtnGrade7(out)
  else if (grade === 8) buildKhtnGrade8(out)
  else buildKhtnGrade9(out)
  return out
}

// =====================================================================
// THPT SCIENCE GENERATORS (400 + 400 PER SUBJECT PER GRADE, 0 DUPS)
// =====================================================================

function buildThptPhysics(grade: 10 | 11 | 12, out: MasterProblem[]) {
  // TOPIC 1 (400 = 5 × 80, grid 10 × 8)
  for (let i = 0; i < 400; i++) {
    const mode = i % 5
    const t = Math.floor(i / 5) // 0..79
    const p = t % 10 // 0..9
    const q = Math.floor(t / 10) // 0..7
    const id = `l${grade}-ly1-${pad3(i + 1)}`
    const code = `L${grade}-VL-${pad3(i + 1)}`
    const topicId = `ms-l${grade}-ly-1`

    if (grade === 10) {
      if (mode === 0) {
        const v0 = 2 + p * 2 // 2..20 m/s
        const a = 0.5 + q * 0.5 // 0.5..4 m/s2
        const time = 6
        const s = fmt(v0 * time + 0.5 * a * time * time, 1)
        out.push({
          id, code, grade, subject: 'vat_li', topicId, topicTitle: 'Vật lí 10 · Chuyển động biến đổi đều',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Vật lí 10 · Động học thẳng biến đổi đều',
          title: `Quãng đường xe đi trong ${time}s (v₀ = ${v0} m/s, a = ${a} m/s²)`,
          prompt: `Một ô tô đang chạy với vận tốc đầu $v_0 = ${v0}\\text{ m/s}$ thì tăng tốc đều với gia tốc $a = ${a}\\text{ m/s}^2$. Tính quãng đường $s$ xe đi được sau $t = ${time}$ giây (đơn vị: **m**).`,
          answer: s, acceptedAnswers: acc(s), unit: 'm',
          hint: 'Công thức quãng đường thẳng nhanh dần đều: $s = v_0 t + \\dfrac{1}{2} a t^2$.',
          solutionSteps: [
            '**Bước 1 (Công thức gốc Động học 10):** $s = v_0 t + \\dfrac{1}{2} a t^2$.',
            `**Bước 2 (Thay số):** $s = ${v0}\\cdot ${time} + \\dfrac{1}{2}\\cdot ${a}\\cdot ${time}^2 = ${v0 * time} + ${fmt(0.5 * a * time * time, 1)} = \\mathbf{${s}\\text{ m}}$.`,
          ],
          quickTrick: 'Chú ý dấu gia tốc: nhanh dần đều thì $a$ cùng dấu $v_0$; chậm dần đều thì $a$ trái dấu $v_0$!',
        })
      } else if (mode === 1) {
        const m = 2 + p * 2 // 2..20 kg
        const F = 10 + q * 10 // 10..80 N
        const a = fmt(F / m, 2)
        out.push({
          id, code, grade, subject: 'vat_li', topicId, topicTitle: 'Vật lí 10 · Định luật II Newton',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Vật lí 10 · Định luật II Newton',
          title: `Tính gia tốc (F = ${F} N, m = ${m} kg)`,
          prompt: `Một vật khối lượng $m = ${m}\\text{ kg}$ chịu tác dụng của hợp lực không đổi $F = ${F}\\text{ N}$ trên mặt phẳng ngang không ma sát. Tính gia tốc $a$ của vật (đơn vị: **m/s²**, làm tròn 2 chữ số).`,
          answer: a, acceptedAnswers: acc(a), unit: 'm/s²',
          hint: 'Định luật II Newton: $a = \\dfrac{F}{m}$.',
          solutionSteps: [
            '**Bước 1 (Định luật II Newton):** $\\vec{F} = m\\vec{a} \\implies a = \\dfrac{F}{m}$.',
            `**Bước 2 (Thay số):** $a = \\dfrac{${F}}{${m}} = \\mathbf{${a}\\text{ m/s}^2}$.`,
          ],
          quickTrick: 'Nếu có lực ma sát $F_{ms}$ cản trở thì nhớ trừ trước: $a = \\dfrac{F - F_{ms}}{m}$!',
        })
      } else if (mode === 2) {
        const g = [9.8, 9.81, 9.82, 9.85, 9.9, 9.95, 10, 10.0][q]
        // Make g distinct across q=0..7 using 8 planet/altitude g values
        const gList = [9.78, 9.8, 9.81, 9.83, 9.85, 9.9, 9.95, 10]
        const gVal = gList[q]
        const tFall = 1.5 + p * 0.5 // 1.5..6.0 s
        const h = fmt(0.5 * gVal * tFall * tFall, 2)
        out.push({
          id, code, grade, subject: 'vat_li', topicId, topicTitle: 'Vật lí 10 · Sự rơi tự do',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Vật lí 10 · Công thức rơi tự do',
          title: `Độ cao thả vật rơi tự do sau ${tFall} s (g = ${gVal} m/s²)`,
          prompt: `Thả một hòn bi rơi tự do không vận tốc đầu tại nơi có gia tốc trọng trường $g = ${gVal}\\text{ m/s}^2$. Biết sau $t = ${tFall}$ giây vật chạm đất. Tính độ cao $h$ lúc thả vật (đơn vị: **m**, làm tròn 2 chữ số).`,
          answer: h, acceptedAnswers: acc(h), unit: 'm',
          hint: 'Rơi tự do: $h = \\dfrac{1}{2} g t^2$ và vận tốc chạm đất $v = g\\cdot t$.',
          solutionSteps: [
            '**Bước 1 (Công thức rơi tự do):** $h = \\dfrac{1}{2} g t^2$.',
            `**Bước 2 (Thay số):** $h = \\dfrac{1}{2}\\cdot ${gVal}\\cdot ${tFall}^2 = \\mathbf{${h}\\text{ m}}$.`,
          ],
          quickTrick: 'Rơi tự do có $v_0 = 0$ nên $h = \\frac{1}{2}gt^2$ và $v = \\sqrt{2gh}$!',
        })
      } else if (mode === 3) {
        const F = 40 + p * 20 // 40..220 N
        const s = 5 + q * 5 // 5..40 m
        const A = F * s * 0.5 // cos 60 = 0.5
        out.push({
          id, code, grade, subject: 'vat_li', topicId, topicTitle: 'Vật lí 10 · Công cơ học',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Vật lí 10 · Công A = F·s·cosα',
          title: `Tính công của lực kéo F = ${F} N đi ${s} m hợp góc 60°`,
          prompt: `Một lực kéo không đổi $F = ${F}\\text{ N}$ hợp với phương chuyển động một góc $\\alpha = 60^\\circ$ làm vật trượt đi quãng đường $s = ${s}\\text{ m}$. Tính công cơ học $A$ của lực kéo (đơn vị: **J**).`,
          answer: String(A), unit: 'J',
          hint: 'Công cơ học $A = F\\cdot s\\cdot\\cos\\alpha$ với $\\cos 60^\\circ = 0{,}5$.',
          solutionSteps: [
            '**Bước 1 (Công thức công cơ học):** $A = F\\cdot s\\cdot\\cos\\alpha$.',
            `**Bước 2 (Thay số):** $A = ${F}\\times ${s}\\times \\cos 60^\\circ = ${F * s}\\times 0{,}5 = \\mathbf{${A}\\text{ J}}$.`,
          ],
          quickTrick: 'Lực vuông góc hướng chuyển động ($\\alpha = 90^\\circ$) thì công luôn bằng $0$!',
        })
      } else {
        const m = 2 + p // 2..11 kg
        const h = 5 + q * 5 // 5..40 m
        const vGround = fmt(Math.sqrt(2 * 10 * h), 2)
        const wt = m * 10 * h
        out.push({
          id, code, grade, subject: 'vat_li', topicId, topicTitle: 'Vật lí 10 · Bảo toàn Cơ năng',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Vật lí 10 · Thế năng & Cơ năng',
          title: `Cơ năng vật m = ${m} kg ở độ cao ${h} m`,
          prompt: `Một vật khối lượng $m = ${m}\\text{ kg}$ được thả rơi không vận tốc đầu từ độ cao $h = ${h}\\text{ m}$ so với mặt đất (lấy $g = 10\\text{ m/s}^2$, bỏ qua sức cản không khí). Tính **động năng cực đại** của vật ngay trước khi chạm đất (đơn vị: **J**).`,
          answer: String(wt), unit: 'J',
          hint: 'Bảo toàn cơ năng: $W_{đ\\,\\max} = W_{t\\,\\max} = mgh$ (vận tốc chạm đất $v = \\sqrt{2gh} \\approx ' + vGround + '\\text{ m/s}$).',
          solutionSteps: [
            '**Bước 1 (Định luật bảo toàn cơ năng):** Bỏ qua ma sát nên động năng cực đại khi chạm đất bằng đúng thế năng ban đầu $W_{đ\\,\\max} = mgh$.',
            `**Bước 2 (Thay số):** $W_{đ\\,\\max} = ${m}\\times 10\\times ${h} = \\mathbf{${wt}\\text{ J}}$.`,
          ],
          quickTrick: 'Không cần tính vận tốc rồi lại bình phương — cơ năng bảo toàn cho $W_{đ\\,\\max} = mgh$ ngay 1 dòng!',
        })
      }
    } else if (grade === 11) {
      if (mode === 0) {
        const A = 4 + p * 2 // 4..22 cm
        const omega = 2 + q * 2 // 2..16 rad/s
        const vmax = A * omega
        out.push({
          id, code, grade, subject: 'vat_li', topicId, topicTitle: 'Vật lí 11 · Dao động điều hòa',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Vật lí 11 · Vận tốc cực đại',
          title: `Vận tốc cực đại (A = ${A} cm, ω = ${omega} rad/s)`,
          prompt: `Một vật dao động điều hòa với phương trình $x = ${A}\\cos(${omega}t)\\;(\\text{cm})$. Tính **tốc độ cực đại** $v_{\\max}$ của vật khi qua vị trí cân bằng (đơn vị: **cm/s**).`,
          answer: String(vmax), unit: 'cm/s',
          hint: 'Tại vị trí cân bằng, tốc độ cực đại là $v_{\\max} = \\omega\\cdot A$.',
          solutionSteps: [
            `**Bước 1 (Đọc thông số từ phương trình):** $A = ${A}\\text{ cm},\\; \\omega = ${omega}\\text{ rad/s}$.`,
            `**Bước 2 (Tính tốc độ cực đại):** $v_{\\max} = \\omega A = ${omega}\\times ${A} = \\mathbf{${vmax}\\text{ cm/s}}$.`,
          ],
          quickTrick: 'Nhớ cặp đôi vàng: $v_{\\max} = \\omega A$ (tại VTCB) và $a_{\\max} = \\omega^2 A$ (tại biên)!',
        })
      } else if (mode === 1) {
        const k = 25 + p * 25 // 25..250 N/m
        const mGram = 100 + q * 100 // 100..800 g
        const omega = fmt(Math.sqrt(k / (mGram / 1000)), 2)
        out.push({
          id, code, grade, subject: 'vat_li', topicId, topicTitle: 'Vật lí 11 · Con lắc lò xo',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Vật lí 11 · Tần số góc con lắc lò xo',
          title: `Tần số góc con lắc lò xo (k = ${k} N/m, m = ${mGram} g)`,
          prompt: `Một con lắc lò xo gồm lò xo có độ cứng $k = ${k}\\text{ N/m}$ gắn vật nhỏ khối lượng $m = ${mGram}\\text{ g}$. Tính tần số góc $\\omega$ của con lắc (đơn vị: **rad/s**, làm tròn 2 chữ số).`,
          answer: omega, acceptedAnswers: acc(omega), unit: 'rad/s',
          hint: 'Đổi $m$ từ gam sang $\\text{kg}$ (chia $1000$) trước khi tính $\\omega = \\sqrt{\\dfrac{k}{m}}$.',
          solutionSteps: [
            `**Bước 1 (Đổi $m$ sang kg):** $m = \\dfrac{${mGram}}{1000} = ${fmt(mGram / 1000, 1)}\\text{ kg}$.`,
            `**Bước 2 (Tính tần số góc):** $\\omega = \\sqrt{\\dfrac{k}{m}} = \\sqrt{\\dfrac{${k}}{${fmt(mGram / 1000, 1)}}} = \\mathbf{${omega}\\text{ rad/s}}$.`,
          ],
          quickTrick: 'Mẹo nhớ không bao giờ ngược: **Tình Không Mua** ($T = 2\\pi\\sqrt{m/k}$) → $\\omega = \\sqrt{k/m}$!',
        })
      } else if (mode === 2) {
        const v = 20 + p * 10 // 20..110 cm/s
        const f = 5 + q * 5 // 5..40 Hz
        const lam = fmt(v / f, 2)
        out.push({
          id, code, grade, subject: 'vat_li', topicId, topicTitle: 'Vật lí 11 · Sóng cơ & Bước sóng',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Vật lí 11 · Công thức λ = v/f',
          title: `Tính bước sóng (v = ${v} cm/s, f = ${f} Hz)`,
          prompt: `Một sóng cơ truyền trên mặt nước với tốc độ $v = ${v}\\text{ cm/s}$ và tần số $f = ${f}\\text{ Hz}$. Tính bước sóng $\\lambda$ theo đơn vị **cm** (làm tròn 2 chữ số).`,
          answer: lam, acceptedAnswers: acc(lam), unit: 'cm',
          hint: 'Công thức bước sóng: $\\lambda = v\\cdot T = \\dfrac{v}{f}$.',
          solutionSteps: [
            '**Bước 1 (Công thức sóng cơ):** $\\lambda = \\dfrac{v}{f}$.',
            `**Bước 2 (Thay số):** $\\lambda = \\dfrac{${v}}{${f}} = \\mathbf{${lam}\\text{ cm}}$.`,
          ],
          quickTrick: 'Bước sóng $\\lambda$ là quãng đường sóng truyền được trong đúng $1$ chu kì $T$!',
        })
      } else if (mode === 3) {
        const lamUm = fmt(0.4 + q * 0.05, 2) // 0.40..0.75 um
        const D = fmt(1.2 + p * 0.2, 1) // 1.2..3.0 m
        const aMm = 1
        const iMm = fmt((Number(lamUm) * Number(D)) / aMm, 2)
        out.push({
          id, code, grade, subject: 'vat_li', topicId, topicTitle: 'Vật lí 11 · Giao thoa ánh sáng Young',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Vật lí 11 · Khoảng vân i = λD/a',
          title: `Tính khoảng vân Young (λ = ${lamUm} µm, D = ${D} m, a = ${aMm} mm)`,
          prompt: `Trong thí nghiệm Young về giao thoa ánh sáng đơn sắc có bước sóng $\\lambda = ${lamUm}\\,\\mu\\text{m}$, khoảng cách hai khe $a = ${aMm}\\text{ mm}$ và khoảng cách từ hai khe đến màn $D = ${D}\\text{ m}$. Tính khoảng vân $i$ theo đơn vị **mm** (làm tròn 2 chữ số).`,
          answer: iMm, acceptedAnswers: acc(iMm), unit: 'mm',
          hint: 'Bộ đơn vị siêu tiện: $\\lambda(\\mu\\text{m}),\\; D(\\text{m}),\\; a(\\text{mm})$ thay thẳng vào $i = \\dfrac{\\lambda D}{a}$ ra ngay **mm**!',
          solutionSteps: [
            '**Bước 1 (Công thức khoảng vân Young):** $i = \\dfrac{\\lambda D}{a}$ (khi $\\lambda$ theo $\\mu\\text{m}$, $D$ theo $\\text{m}$, $a$ theo $\\text{mm}$ thì $i$ ra thẳng $\\text{mm}$!).',
            `**Bước 2 (Thay số):** $i = \\dfrac{${lamUm}\\times ${D}}{${aMm}} = \\mathbf{${iMm}\\text{ mm}}$.`,
          ],
          quickTrick: 'Bộ đơn vị đồng bộ Young: $\\mu\\text{m} \\cdot \\text{m} / \\text{mm} \\to \\text{mm}$ — không cần đổi $10^{-6}$!',
        })
      } else {
        const q1 = 2 + p // uC
        const q2 = 3 + q // uC
        const rCm = 30 // 0.3 m => r^2 = 0.09 => k/r^2 = 1e11 => F = 1e11 * q1*q2*1e-12 = 0.1 * q1 * q2 (super clean!)
        const F = fmt(0.1 * q1 * q2, 1)
        out.push({
          id, code, grade, subject: 'vat_li', topicId, topicTitle: 'Vật lí 11 · Định luật Coulomb',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Vật lí 11 · Lực tương tác tĩnh điện',
          title: `Lực Coulomb giữa q₁ = ${q1} µC và q₂ = ${q2} µC cách ${rCm} cm`,
          prompt: `Hai điện tích điểm $q_1 = ${q1}\\,\\mu\\text{C}$ và $q_2 = ${q2}\\,\\mu\\text{C}$ đặt cách nhau $r = ${rCm}\\text{ cm}$ trong chân không ($k = 9\\cdot 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$). Tính độ lớn lực đẩy Coulomb giữa chúng (đơn vị: **N**, làm tròn 1 chữ số).`,
          answer: F, acceptedAnswers: acc(F), unit: 'N',
          hint: 'Đổi $\\mu\\text{C} = 10^{-6}\\text{ C}$ và $r = 0{,}3\\text{ m}$ rồi thay vào $F = k\\dfrac{|q_1 q_2|}{r^2}$.',
          solutionSteps: [
            `**Bước 1 (Đổi chuẩn SI):** $q_1 = ${q1}\\cdot 10^{-6}\\text{ C},\\; q_2 = ${q2}\\cdot 10^{-6}\\text{ C},\\; r = 0{,}3\\text{ m}$.`,
            `**Bước 2 (Áp dụng định luật Coulomb):** $F = 9\\cdot 10^9\\cdot\\dfrac{${q1}\\cdot ${q2}\\cdot 10^{-12}}{0{,}3^2} = \\mathbf{${F}\\text{ N}}$.`,
          ],
          quickTrick: 'Chú ý $r^2$ ở mẫu phải đổi từ $\\text{cm} \\to \\text{m}$ trước khi bình phương!',
        })
      }
    } else {
      // GRADE 12 · TOPIC 1: VẬT LÍ NHIỆT & KHÍ LÍ TƯỞNG
      if (mode === 0) {
        const mKg = fmt(0.5 + q * 0.5, 1) // 0.5..4.0 kg
        const dt = 15 + p * 5 // 15..60 C
        const qKj = fmt((Number(mKg) * 4200 * dt) / 1000, 1)
        out.push({
          id, code, grade, subject: 'vat_li', topicId, topicTitle: 'Vật lí 12 · Nhiệt lượng & Nhiệt dung riêng',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', isRealExam: i < 20,
          sourceTag: 'Vật lí 12 · Chương 1 Vật lí nhiệt',
          title: `Đun nóng ${mKg} kg nước tăng thêm ${dt}°C`,
          prompt: `Cần cung cấp bao nhiêu nhiệt lượng (đơn vị: **kJ**) để đun nóng $m = ${mKg}\\text{ kg}$ nước (nhiệt dung riêng $c = 4200\\text{ J/(kg}\\cdot\\text{K)}$) tăng thêm $\\Delta t = ${dt}^\\circ\\text{C}$?`,
          answer: qKj, acceptedAnswers: acc(qKj), unit: 'kJ',
          hint: 'Dùng $Q = m\\cdot c\\cdot\\Delta t$ (J) rồi chia $1000$ sang kJ.',
          solutionSteps: [
            '**Bước 1 (Công thức nhiệt lượng):** $Q = m\\cdot c\\cdot\\Delta t$.',
            `**Bước 2 (Thay số & đổi kJ):** $Q = ${mKg}\\times 4200\\times ${dt} = ${Math.round(Number(mKg) * 4200 * dt)}\\text{ J} = \\mathbf{${qKj}\\text{ kJ}}$.`,
          ],
          quickTrick: 'Độ chênh nhiệt độ $\\Delta T(\\text{K}) = \\Delta t(^\\circ\\text{C})$ nên không cần cộng $273$ khi lấy hiệu!',
        })
      } else if (mode === 1) {
        const mGram = 150 + p * 50 // 150..600 g
        const lamKj = [334, 330, 210, 270, 390, 250, 120, 400][q]
        const subst = ['nước đá ở 0°C', 'nước đá tinh khiết', 'nhôm nóng chảy', 'sắt ở điểm nóng chảy', 'đồng thau', 'thiếc trắng', 'chì nóng chảy', 'hợp kim nhẹ'][q]
        const qKj = fmt((mGram / 1000) * lamKj, 2)
        out.push({
          id, code, grade, subject: 'vat_li', topicId, topicTitle: 'Vật lí 12 · Nhiệt nóng chảy riêng',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Vật lí 12 · Công thức Q = λ·m',
          title: `Làm nóng chảy ${mGram} g ${subst} (λ = ${lamKj} kJ/kg)`,
          prompt: `Tính nhiệt lượng (đơn vị: **kJ**, làm tròn 2 chữ số) cần thiết để làm nóng chảy hoàn toàn $m = ${mGram}\\text{ g}$ **${subst}** có nhiệt nóng chảy riêng $\\lambda = ${lamKj}\\text{ kJ/kg}$.`,
          answer: qKj, acceptedAnswers: acc(qKj), unit: 'kJ',
          hint: 'Đổi $m$ từ gam sang $\\text{kg}$ rồi áp dụng $Q = \\lambda\\cdot m$.',
          solutionSteps: [
            `**Bước 1 (Đổi $m$ sang kg):** $m = \\dfrac{${mGram}}{1000} = ${fmt(mGram / 1000, 2)}\\text{ kg}$.`,
            `**Bước 2 (Tính nhiệt nóng chảy):** $Q = \\lambda m = ${lamKj}\\times ${fmt(mGram / 1000, 2)} = \\mathbf{${qKj}\\text{ kJ}}$.`,
          ],
          quickTrick: 'Trong suốt quá trình nóng chảy, nhiệt độ của chất rắn kết tinh giữ nguyên không đổi!',
        })
      } else if (mode === 2) {
        const p1 = 1 + q * 0.5 // 1..4.5 atm
        const v1 = 6 + p * 2 // 6..24 L
        const v2 = 3 + (q % 2) // 3 or 4 L
        const p2 = fmt((p1 * v1) / v2, 2)
        out.push({
          id, code, grade, subject: 'vat_li', topicId, topicTitle: 'Vật lí 12 · Định luật Boyle (Đẳng nhiệt)',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', isRealExam: i < 20,
          sourceTag: 'Vật lí 12 · Chương 2 Khí lí tưởng',
          title: `Nén đẳng nhiệt từ ${v1} L (${p1} atm) xuống ${v2} L`,
          prompt: `Một khối khí lí tưởng ở nhiệt độ không đổi có áp suất $p_1 = ${p1}\\text{ atm}$ và thể tích $V_1 = ${v1}\\text{ lít}$. Nén đẳng nhiệt khối khí đến thể tích $V_2 = ${v2}\\text{ lít}$. Tính áp suất mới $p_2$ (đơn vị: **atm**, làm tròn 2 chữ số).`,
          answer: p2, acceptedAnswers: acc(p2), unit: 'atm',
          hint: 'Quá trình đẳng nhiệt (Boyle): $p_1 V_1 = p_2 V_2 \\implies p_2 = \\dfrac{p_1 V_1}{V_2}$.',
          solutionSteps: [
            '**Bước 1 (Định luật Boyle):** $p_1 V_1 = p_2 V_2$.',
            `**Bước 2 (Thay số):** $p_2 = \\dfrac{${p1}\\times ${v1}}{${v2}} = \\mathbf{${p2}\\text{ atm}}$.`,
          ],
          quickTrick: 'Nén thể tích nhỏ đi bao nhiêu lần thì áp suất tăng lên bấy nhiêu lần!',
        })
      } else if (mode === 3) {
        const v1 = 4 + p * 2 // 4..22 L
        const t1C = 27 // T1 = 300 K
        const t2C = 77 + q * 25 // T2 = 350..525 K
        const T1 = t1C + 273
        const T2 = t2C + 273
        const v2 = fmt((v1 * T2) / T1, 2)
        out.push({
          id, code, grade, subject: 'vat_li', topicId, topicTitle: 'Vật lí 12 · Định luật Charles (Đẳng áp)',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', isRealExam: i < 20,
          sourceTag: 'Vật lí 12 · Bẫy đổi độ C sang Kelvin',
          title: `Đun đẳng áp ${v1} L khí từ ${t1C}°C lên ${t2C}°C`,
          prompt: `Một lượng khí lí tưởng trong xilanh có thể tích $V_1 = ${v1}\\text{ lít}$ ở nhiệt độ $t_1 = ${t1C}^\\circ\\text{C}$. Đun nóng đẳng áp lượng khí lên $t_2 = ${t2C}^\\circ\\text{C}$. Tính thể tích $V_2$ của khí lúc sau (đơn vị: **lít**, làm tròn 2 chữ số).`,
          answer: v2, acceptedAnswers: acc(v2), unit: 'lít',
          hint: 'BẮT BUỘC đổi độ C sang Kelvin $T(\\text{K}) = t(^\\circ\\text{C}) + 273$ trước khi dùng $\\dfrac{V_1}{T_1} = \\dfrac{V_2}{T_2}$!',
          solutionSteps: [
            `**Bước 1 (Đổi nhiệt độ sang Kelvin):** $T_1 = ${t1C} + 273 = ${T1}\\text{ K};\\; T_2 = ${t2C} + 273 = ${T2}\\text{ K}$.`,
            `**Bước 2 (Định luật Charles):** $V_2 = V_1\\cdot\\dfrac{T_2}{T_1} = ${v1}\\cdot\\dfrac{${T2}}{${T1}} = \\mathbf{${v2}\\text{ lít}}$.`,
          ],
          quickTrick: 'Bẫy mất điểm kinh điển Vật lí 12: tuyệt đối KHÔNG chia trực tiếp độ $t_2/t_1$ theo $^\\circ\\text{C}$!',
        })
      } else {
        const Q = 150 + p * 30 // 150..420 J (nhận nhiệt > 0)
        const A = 40 + q * 15 // 40..145 J (thực hiện công => A = -A)
        const dU = Q - A
        out.push({
          id, code, grade, subject: 'vat_li', topicId, topicTitle: 'Vật lí 12 · Nguyên lí I Nhiệt động lực học',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Vật lí 12 · Độ biến thiên nội năng ΔU = A + Q',
          title: `Khí nhận nhiệt ${Q} J và sinh công ${A} J — Tính ΔU`,
          prompt: `Truyền cho khối khí trong xilanh một nhiệt lượng $${Q}\\text{ J}$. Khí nở ra đẩy piston và **thực hiện một công** bằng $${A}\\text{ J}$. Tính độ biến thiên nội năng $\\Delta U$ của khối khí (đơn vị: **J**).`,
          answer: String(dU), unit: 'J',
          hint: 'Quy ước dấu SGK 12: nhận nhiệt $Q > 0$, thực hiện công $A < 0 \\implies \\Delta U = Q + A$.',
          solutionSteps: [
            `**Bước 1 (Chốt dấu $Q$ và $A$):** Khí nhận nhiệt $\\Rightarrow Q = +${Q}\\text{ J}$; khí thực hiện công $\\Rightarrow A = -${A}\\text{ J}$.`,
            `**Bước 2 (Nguyên lí I NĐLH):** $\\Delta U = A + Q = -${A} + ${Q} = \\mathbf{${dU}\\text{ J}}$.`,
          ],
          quickTrick: 'Mẹo dấu siêu dễ nhớ: **Nhận vào (+), Cho đi / Thực hiện (−)**!',
        })
      }
    }
  }

  // TOPIC 2 (400 = 5 × 80, grid 10 × 8)
  for (let i = 0; i < 400; i++) {
    const mode = i % 5
    const t = Math.floor(i / 5)
    const p = t % 10
    const q = Math.floor(t / 10)
    const id = `l${grade}-ly2-${pad3(i + 1)}`
    const code = `L${grade}-VL-${pad3(401 + i)}`
    const topicId = `ms-l${grade}-ly-2`

    if (grade === 10) {
      if (mode === 0) {
        const m1 = 2 + p // 2..11 kg
        const v1 = 6 + q * 2 // 6..20 m/s
        const m2 = 4 // kg đứng yên
        const vAfter = fmt((m1 * v1) / (m1 + m2), 2)
        out.push({
          id, code, grade, subject: 'vat_li', topicId, topicTitle: 'Vật lí 10 · Bảo toàn Động lượng',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Vật lí 10 · Va chạm mềm',
          title: `Va chạm mềm (m₁ = ${m1} kg, v₁ = ${v1} m/s, m₂ = ${m2} kg)`,
          prompt: `Xe lăn thứ nhất khối lượng $m_1 = ${m1}\\text{ kg}$ chạy với vận tốc $v_1 = ${v1}\\text{ m/s}$ đến va chạm mềm (dính chặt) vào xe thứ hai khối lượng $m_2 = ${m2}\\text{ kg}$ đang đứng yên. Tính vận tốc chung của hai xe ngay sau va chạm (đơn vị: **m/s**, làm tròn 2 chữ số).`,
          answer: vAfter, acceptedAnswers: acc(vAfter), unit: 'm/s',
          hint: 'Bảo toàn động lượng va chạm mềm: $m_1 v_1 = (m_1 + m_2) v$.',
          solutionSteps: [
            '**Bước 1 (Định luật bảo toàn động lượng):** $m_1 v_1 + 0 = (m_1 + m_2)v$.',
            `**Bước 2 (Thay số):** $v = \\dfrac{${m1}\\times ${v1}}{${m1} + ${m2}} = \\mathbf{${vAfter}\\text{ m/s}}$.`,
          ],
          quickTrick: 'Va chạm mềm hai vật nhập làm một nên mẫu số là tổng khối lượng $(m_1 + m_2)$!',
        })
      } else if (mode === 1) {
        const m = 40 + p * 20 // 40..220 kg
        const h = 4 + q * 2 // 4..18 m
        const time = 10 // s
        const P = (m * 10 * h) / time
        out.push({
          id, code, grade, subject: 'vat_li', topicId, topicTitle: 'Vật lí 10 · Công suất cơ học',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Vật lí 10 · Công suất P = A/t',
          title: `Công suất cần cẩu nâng ${m} kg lên cao ${h} m trong ${time} s`,
          prompt: `Một cần cẩu nâng đều một kiện hàng khối lượng $m = ${m}\\text{ kg}$ lên độ cao $h = ${h}\\text{ m}$ trong thời gian $t = ${time}$ giây (lấy $g = 10\\text{ m/s}^2$). Tính công suất có ích của cần cẩu (đơn vị: **W**).`,
          answer: String(P), unit: 'W',
          hint: 'Công nâng vật $A = mgh$, sau đó tính công suất $P = \\dfrac{A}{t}$.',
          solutionSteps: [
            `**Bước 1 (Tính công nâng đều):** $A = mgh = ${m}\\times 10\\times ${h} = ${m * 10 * h}\\text{ J}$.`,
            `**Bước 2 (Tính công suất):** $P = \\dfrac{A}{t} = \\dfrac{${m * 10 * h}}{${time}} = \\mathbf{${P}\\text{ W}}$.`,
          ],
          quickTrick: 'Công suất đo tốc độ thực hiện công: $P = A/t = F\\cdot v$!',
        })
      } else if (mode === 2) {
        const aUseful = 300 + p * 100 // 300..1200 J
        const aLoss = 100 + q * 50 // 100..450 J
        const H = fmt((aUseful / (aUseful + aLoss)) * 100, 1)
        out.push({
          id, code, grade, subject: 'vat_li', topicId, topicTitle: 'Vật lí 10 · Hiệu suất máy cơ',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Vật lí 10 · Công thức H = Ai/Atp',
          title: `Hiệu suất động cơ (công ích ${aUseful} J, hao phí ${aLoss} J)`,
          prompt: `Một động cơ điện thực hiện công có ích $A_{\\text{ích}} = ${aUseful}\\text{ J}$ và có năng lượng hao phí tỏa nhiệt là $A_{\\text{hp}} = ${aLoss}\\text{ J}$. Tính **hiệu suất $H$** của động cơ theo đơn vị **%** (làm tròn 1 chữ số, chỉ ghi số).`,
          answer: H, acceptedAnswers: acc(H), unit: '%',
          hint: 'Tổng năng lượng toàn phần $A_{\\text{tp}} = A_{\\text{ích}} + A_{\\text{hp}}$, rồi tính $H = \\dfrac{A_{\\text{ích}}}{A_{\\text{tp}}}\\cdot 100\\%$.',
          solutionSteps: [
            `**Bước 1 (Tính công toàn phần):** $A_{\\text{tp}} = ${aUseful} + ${aLoss} = ${aUseful + aLoss}\\text{ J}$.`,
            `**Bước 2 (Tính hiệu suất):** $H = \\dfrac{${aUseful}}{${aUseful + aLoss}}\\times 100\\% = \\mathbf{${H}\\%}$.`,
          ],
          quickTrick: 'Hiệu suất máy thực tế luôn nhỏ hơn $100\\%$!',
        })
      } else if (mode === 3) {
        const F = 15 + p * 5 // 15..60 N
        const dCm = 20 + q * 5 // 20..55 cm
        const M = fmt(F * (dCm / 100), 2)
        out.push({
          id, code, grade, subject: 'vat_li', topicId, topicTitle: 'Vật lí 10 · Moment lực & Ngẫu lực',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Vật lí 10 · Công thức M = F·d',
          title: `Tính moment lực (F = ${F} N, d = ${dCm} cm)`,
          prompt: `Tác dụng một lực $F = ${F}\\text{ N}$ vuông góc vào cờ-lê có cánh tay đòn đến trục quay là $d = ${dCm}\\text{ cm}$. Tính **moment lực $M$** đối với trục quay theo đơn vị **N·m** (làm tròn 2 chữ số).`,
          answer: M, acceptedAnswers: acc(M), unit: 'N·m',
          hint: 'Đổi cánh tay đòn $d$ từ $\\text{cm}$ sang $\\text{m}$ (chia $100$) rồi tính $M = F\\cdot d$.',
          solutionSteps: [
            `**Bước 1 (Đổi đơn vị sang mét):** $d = ${fmt(dCm / 100, 2)}\\text{ m}$.`,
            `**Bước 2 (Tính moment lực):** $M = F\\cdot d = ${F}\\times ${fmt(dCm / 100, 2)} = \\mathbf{${M}\\text{ N}\\cdot\\text{m}}$.`,
          ],
          quickTrick: 'Nhớ đổi $\\text{cm} \\to \\text{m}$ để ra đúng đơn vị $\\text{N}\\cdot\\text{m}$!',
        })
      } else {
        const omega = 2 + p // 2..11 rad/s
        const rCm = 20 + q * 10 // 20..90 cm
        const v = fmt(omega * (rCm / 100), 2)
        out.push({
          id, code, grade, subject: 'vat_li', topicId, topicTitle: 'Vật lí 10 · Chuyển động tròn đều',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Vật lí 10 · Tốc độ dài v = ω·R',
          title: `Tốc độ dài điểm trên đĩa quay (ω = ${omega} rad/s, R = ${rCm} cm)`,
          prompt: `Một điểm nằm ở vành đĩa tròn bán kính $R = ${rCm}\\text{ cm}$ quay đều với tốc độ góc $\\omega = ${omega}\\text{ rad/s}$. Tính tốc độ dài $v$ của điểm đó theo đơn vị **m/s** (làm tròn 2 chữ số).`,
          answer: v, acceptedAnswers: acc(v), unit: 'm/s',
          hint: 'Đổi bán kính $R$ sang $\\text{m}$ rồi áp dụng $v = \\omega\\cdot R$.',
          solutionSteps: [
            `**Bước 1 (Đổi bán kính sang mét):** $R = ${fmt(rCm / 100, 2)}\\text{ m}$.`,
            `**Bước 2 (Tính tốc độ dài):** $v = \\omega R = ${omega}\\times ${fmt(rCm / 100, 2)} = \\mathbf{${v}\\text{ m/s}}$.`,
          ],
          quickTrick: 'Gia tốc hướng tâm $a_{ht} = \\omega^2 R = \\dfrac{v^2}{R}$!',
        })
      }
    } else if (grade === 11) {
      if (mode === 0) {
        const U = 100 + p * 50 // 100..550 V
        const dCm = 2 + q // 2..9 cm
        const E = Math.round(U / (dCm / 100))
        out.push({
          id, code, grade, subject: 'vat_li', topicId, topicTitle: 'Vật lí 11 · Điện trường đều',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Vật lí 11 · Công thức E = U/d',
          title: `Cường độ điện trường (U = ${U} V, d = ${dCm} cm)`,
          prompt: `Giữa hai bản kim loại phẳng song song cách nhau $d = ${dCm}\\text{ cm}$ có hiệu điện thế $U = ${U}\\text{ V}$. Tính cường độ điện trường đều $E$ giữa hai bản (đơn vị: **V/m**, làm tròn số nguyên).`,
          answer: String(E), unit: 'V/m',
          hint: 'Đổi $d$ từ $\\text{cm} \\to \\text{m}$ rồi áp dụng $E = \\dfrac{U}{d}$.',
          solutionSteps: [
            `**Bước 1 (Đổi khoảng cách sang mét):** $d = ${fmt(dCm / 100, 2)}\\text{ m}$.`,
            `**Bước 2 (Tính cường độ điện trường):** $E = \\dfrac{U}{d} = \\dfrac{${U}}{${fmt(dCm / 100, 2)}} \\approx \\mathbf{${E}\\text{ V/m}}$.`,
          ],
          quickTrick: 'Nhớ $U = E\\cdot d$ (giống thần chú "U Em Đi")!',
        })
      } else if (mode === 1) {
        const C = 10 + p * 10 // 10..100 uF
        const U = 20 + q * 10 // 20..90 V
        const Q = C * U // uC
        out.push({
          id, code, grade, subject: 'vat_li', topicId, topicTitle: 'Vật lí 11 · Tụ điện & Điện tích',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Vật lí 11 · Công thức Q = C·U',
          title: `Điện tích tụ điện (C = ${C} µF, U = ${U} V)`,
          prompt: `Tích điện cho một tụ điện có điện dung $C = ${C}\\,\\mu\\text{F}$ dưới hiệu điện thế $U = ${U}\\text{ V}$. Tính điện tích $Q$ của tụ điện theo đơn vị **µC** (microcoulomb).`,
          answer: String(Q), unit: 'µC',
          hint: 'Công thức tụ điện: $Q = C\\cdot U$ (với $C$ tính theo $\\mu\\text{F}$ thì $Q$ ra thẳng $\\mu\\text{C}$!).',
          solutionSteps: [
            '**Bước 1 (Công thức điện tích tụ điện):** $Q = C\\cdot U$.',
            `**Bước 2 (Thay số):** $Q = ${C}\\times ${U} = \\mathbf{${Q}\\,\\mu\\text{C}}$.`,
          ],
          quickTrick: 'Năng lượng tụ điện: $W = \\dfrac{1}{2}CU^2 = \\dfrac{1}{2}QU$!',
        })
      } else if (mode === 2) {
        const E = 6 + p * 3 // 6..33 V
        const R = 3 + q // 3..10 Ohm
        const r = 1 // Ohm
        const I = fmt(E / (R + r), 2)
        out.push({
          id, code, grade, subject: 'vat_li', topicId, topicTitle: 'Vật lí 11 · Định luật Ohm toàn mạch',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Vật lí 11 · Mạch điện kín',
          title: `Dòng điện toàn mạch (E = ${E} V, R = ${R} Ω, r = ${r} Ω)`,
          prompt: `Mắc điện trở mạch ngoài $R = ${R}\\,\\Omega$ vào nguồn điện có suất điện động $\\mathcal{E} = ${E}\\text{ V}$ và điện trở trong $r = ${r}\\,\\Omega$. Tính cường độ dòng điện $I$ chạy trong mạch kín (đơn vị: **A**, làm tròn 2 chữ số).`,
          answer: I, acceptedAnswers: acc(I), unit: 'A',
          hint: 'Định luật Ohm cho toàn mạch: $I = \\dfrac{\\mathcal{E}}{R + r}$.',
          solutionSteps: [
            '**Bước 1 (Định luật Ohm toàn mạch):** $I = \\dfrac{\\mathcal{E}}{R + r}$.',
            `**Bước 2 (Thay số):** $I = \\dfrac{${E}}{${R} + ${r}} = \\mathbf{${I}\\text{ A}}$.`,
          ],
          quickTrick: 'Đừng quên cộng điện trở trong $r$ của nguồn ở mẫu số!',
        })
      } else if (mode === 3) {
        const E = 6 + p * 2 // 6..24 V
        const I = fmt(0.5 + q * 0.5, 1) // 0.5..4.0 A
        const tMin = 2 // 120 s
        const A = Math.round(E * Number(I) * tMin * 60)
        out.push({
          id, code, grade, subject: 'vat_li', topicId, topicTitle: 'Vật lí 11 · Công của nguồn điện',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Vật lí 11 · A_nguồn = E·I·t',
          title: `Công nguồn điện (E = ${E} V, I = ${I} A trong ${tMin} phút)`,
          prompt: `Một nguồn điện có suất điện động $\\mathcal{E} = ${E}\\text{ V}$ phát ra dòng điện $I = ${I}\\text{ A}$ ổn định trong thời gian $${tMin}$ phút. Tính **công của nguồn điện** thực hiện được (đơn vị: **J**).`,
          answer: String(A), unit: 'J',
          hint: 'Đổi phút sang giây rồi áp dụng $A_{\\text{ng}} = \\mathcal{E}\\cdot I\\cdot t$.',
          solutionSteps: [
            `**Bước 1 (Đổi thời gian sang giây):** $t = ${tMin}\\times 60 = ${tMin * 60}\\text{ s}$.`,
            `**Bước 2 (Tính công của nguồn):** $A_{\\text{ng}} = ${E}\\times ${I}\\times ${tMin * 60} = \\mathbf{${A}\\text{ J}}$.`,
          ],
          quickTrick: 'Công suất nguồn $P_{\\text{ng}} = \\mathcal{E}\\cdot I$; nhân thêm thời gian $t$ (giây) ra công $A$!',
        })
      } else {
        const lamCm = 12 + p * 4 // 12..48 cm
        const k = 2 + q // 2..9 bó sóng
        const len = (k * lamCm) / 2
        out.push({
          id, code, grade, subject: 'vat_li', topicId, topicTitle: 'Vật lí 11 · Sóng dừng trên dây',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Vật lí 11 · Điều kiện sóng dừng 2 đầu cố định',
          title: `Chiều dài dây sóng dừng (${k} bó sóng, λ = ${lamCm} cm)`,
          prompt: `Trên một sợi dây đàn hồi hai đầu cố định có sóng dừng với bước sóng $\\lambda = ${lamCm}\\text{ cm}$. Quan sát thấy trên dây có đúng $${k}$ bụng sóng ($k = ${k}$ bó sóng). Tính chiều dài $l$ của sợi dây (đơn vị: **cm**).`,
          answer: String(len), unit: 'cm',
          hint: 'Mỗi bó sóng dài $\\dfrac{\\lambda}{2} \\implies l = k\\cdot\\dfrac{\\lambda}{2}$.',
          solutionSteps: [
            '**Bước 1 (Điều kiện sóng dừng 2 đầu cố định):** $l = k\\cdot\\dfrac{\\lambda}{2}$.',
            `**Bước 2 (Thay số):** $l = ${k}\\cdot\\dfrac{${lamCm}}{2} = \\mathbf{${len}\\text{ cm}}$.`,
          ],
          quickTrick: 'Số bụng sóng $= k$, số nút sóng $= k + 1$ (tính cả 2 đầu dây)!',
        })
      }
    } else {
      // GRADE 12 · TOPIC 2: TỪ TRƯỜNG, CẢM ỨNG ĐIỆN TỪ & VẬT LÍ HẠT NHÂN
      if (mode === 0) {
        const B = fmt(0.2 + q * 0.2, 1) // 0.2..1.6 T
        const I = 2 + p // 2..11 A
        const lCm = 50 // 0.5 m
        const F = fmt(Number(B) * I * 0.5, 2)
        out.push({
          id, code, grade, subject: 'vat_li', topicId, topicTitle: 'Vật lí 12 · Lực từ tác dụng lên dây dẫn',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', isRealExam: i < 20,
          sourceTag: 'Vật lí 12 · Chương 3 Từ trường (F = BIl sinα)',
          title: `Lực từ (B = ${B} T, I = ${I} A, l = ${lCm} cm)`,
          prompt: `Một đoạn dây dẫn thẳng dài $l = ${lCm}\\text{ cm}$ mang dòng điện $I = ${I}\\text{ A}$ đặt **vuông góc** với các đường sức từ của từ trường đều có cảm ứng từ $B = ${B}\\text{ T}$. Tính độ lớn lực từ $F$ tác dụng lên đoạn dây (đơn vị: **N**, làm tròn 2 chữ số).`,
          answer: F, acceptedAnswers: acc(F), unit: 'N',
          hint: 'Đổi $l = 0{,}5\\text{ m}$ và $\\sin 90^\\circ = 1 \\implies F = B\\cdot I\\cdot l$.',
          solutionSteps: [
            `**Bước 1 (Đổi chiều dài sang mét):** $l = 0{,}5\\text{ m}$, dây vuông góc từ trường nên $\\sin 90^\\circ = 1$.`,
            `**Bước 2 (Tính lực từ):** $F = BIl = ${B}\\times ${I}\\times 0{,}5 = \\mathbf{${F}\\text{ N}}$.`,
          ],
          quickTrick: 'Thần chú dễ nhớ: **F = BIl sinα** (nhớ đổi cm $\\to$ m)!',
        })
      } else if (mode === 1) {
        const N = 100 + p * 50 // 100..550 vòng
        const B = fmt(0.1 + q * 0.1, 1) // 0.1..0.8 T
        const sCm2 = 40 // 0.004 m2
        const phiMwb = fmt(N * Number(B) * 0.004 * 1000, 1)
        out.push({
          id, code, grade, subject: 'vat_li', topicId, topicTitle: 'Vật lí 12 · Từ thông qua khung dây',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Vật lí 12 · Công thức Φ = NBS cosα',
          title: `Từ thông qua ${N} vòng dây (B = ${B} T, S = ${sCm2} cm²)`,
          prompt: `Một khung dây gồm $N = ${N}$ vòng, diện tích mỗi vòng $S = ${sCm2}\\text{ cm}^2$, đặt trong từ trường đều $B = ${B}\\text{ T}$ sao cho vectơ pháp tuyến khung dây song song với $\\vec{B}$ ($\\alpha = 0^\\circ$). Tính từ thông $\\Phi$ qua khung dây theo đơn vị **mWb** (miliweber).`,
          answer: phiMwb, acceptedAnswers: acc(phiMwb), unit: 'mWb',
          hint: 'Đổi $S$ từ $\\text{cm}^2 \\to \\text{m}^2$ (chia $10^4$), tính $\\Phi = NBS$ (Wb) rồi nhân $1000$ đổi sang mWb.',
          solutionSteps: [
            `**Bước 1 (Đổi diện tích sang $\\text{m}^2$):** $S = ${sCm2}\\cdot 10^{-4}\\text{ m}^2 = 0{,}004\\text{ m}^2$.`,
            `**Bước 2 (Tính từ thông & đổi mWb):** $\\Phi = ${N}\\cdot ${B}\\cdot 0{,}004 = ${fmt(N * Number(B) * 0.004, 4)}\\text{ Wb} = \\mathbf{${phiMwb}\\text{ mWb}}$.`,
          ],
          quickTrick: 'Bẫy góc $\\alpha$: $\\alpha$ là góc giữa $\\vec{B}$ và **pháp tuyến** (nếu đề cho góc với mặt phẳng khung thì lấy $90^\\circ$ trừ đi)!',
        })
      } else if (mode === 2) {
        const dPhi = fmt(0.2 + p * 0.2, 1) // 0.2..2.0 Wb
        const dt = fmt(0.05 + q * 0.05, 2) // 0.05..0.40 s
        const ec = fmt(Number(dPhi) / Number(dt), 1)
        out.push({
          id, code, grade, subject: 'vat_li', topicId, topicTitle: 'Vật lí 12 · Định luật Faraday Cảm ứng điện từ',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', isRealExam: i < 20,
          sourceTag: 'Vật lí 12 · Suất điện động cảm ứng',
          title: `Suất điện động cảm ứng (|ΔΦ| = ${dPhi} Wb trong ${dt} s)`,
          prompt: `Trong khoảng thời gian $\\Delta t = ${dt}$ giây, từ thông qua một khung dây kín giảm đều một lượng $|\\Delta\\Phi| = ${dPhi}\\text{ Wb}$. Tính độ lớn suất điện động cảm ứng $|e_c|$ xuất hiện trong khung (đơn vị: **V**, làm tròn 1 chữ số).`,
          answer: ec, acceptedAnswers: acc(ec), unit: 'V',
          hint: 'Định luật Faraday: $|e_c| = \\left|\\dfrac{\\Delta\\Phi}{\\Delta t}\\right|$.',
          solutionSteps: [
            '**Bước 1 (Định luật Faraday):** $|e_c| = \\left|\\dfrac{\\Delta\\Phi}{\\Delta t}\\right|$.',
            `**Bước 2 (Thay số):** $|e_c| = \\dfrac{${dPhi}}{${dt}} = \\mathbf{${ec}\\text{ V}}$.`,
          ],
          quickTrick: 'Từ thông biến thiên càng nhanh ($\\Delta t$ càng nhỏ) thì suất điện động cảm ứng càng lớn!',
        })
      } else if (mode === 3) {
        const u1 = 100 + p * 20 // 100..280 V
        const n1 = 400
        const n2 = 200 + q * 200 // 200..1600 vòng
        const u2 = (u1 * n2) / n1
        out.push({
          id, code, grade, subject: 'vat_li', topicId, topicTitle: 'Vật lí 12 · Máy biến áp lí tưởng',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Vật lí 12 · Công thức máy biến áp',
          title: `Máy biến áp (U₁ = ${u1} V, N₁ = ${n1}, N₂ = ${n2})`,
          prompt: `Một máy biến áp lí tưởng có cuộn sơ cấp $N_1 = ${n1}$ vòng và cuộn thứ cấp $N_2 = ${n2}$ vòng. Đặt điện áp xoay chiều hiệu dụng $U_1 = ${u1}\\text{ V}$ vào hai đầu cuộn sơ cấp. Tính điện áp hiệu dụng $U_2$ ở hai đầu cuộn thứ cấp để hở (đơn vị: **V**).`,
          answer: String(u2), unit: 'V',
          hint: 'Công thức máy biến áp lí tưởng: $\\dfrac{U_1}{U_2} = \\dfrac{N_1}{N_2} \\implies U_2 = U_1\\cdot\\dfrac{N_2}{N_1}$.',
          solutionSteps: [
            '**Bước 1 (Tỉ số máy biến áp):** $\\dfrac{U_1}{U_2} = \\dfrac{N_1}{N_2}$.',
            `**Bước 2 (Nhân chéo rút $U_2$):** $U_2 = ${u1}\\cdot\\dfrac{${n2}}{${n1}} = \\mathbf{${u2}\\text{ V}}$.`,
          ],
          quickTrick: '$N_2 > N_1$ là máy **tăng áp**; $N_2 < N_1$ là máy **hạ áp**!',
        })
      } else {
        const m0 = 16 * (p + 1) // 16..160 g
        const k = 1 + (q % 4) // 1..4 chu kì
        const T = 4 + Math.floor(q / 4) * 4 // 4 or 8 ngày -> wait: (p, q) 0..9 x 0..7 => k = 1..4 and T = 4 or 8 gives 8 distinct (k, T) pairs!
        const tTime = k * T
        const mRem = fmt(m0 / 2 ** k, 2)
        out.push({
          id, code, grade, subject: 'vat_li', topicId, topicTitle: 'Vật lí 12 · Phóng xạ hạt nhân',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', isRealExam: i < 20,
          sourceTag: 'Vật lí 12 · Chương 4 Vật lí hạt nhân',
          title: `Khối lượng chất phóng xạ còn lại (m₀ = ${m0} g, T = ${T} ngày, t = ${tTime} ngày)`,
          prompt: `Một mẫu chất phóng xạ ban đầu có khối lượng $m_0 = ${m0}\\text{ g}$ và chu kì bán rã $T = ${T}$ ngày. Tính khối lượng chất phóng xạ **còn lại** sau thời gian $t = ${tTime}$ ngày (đơn vị: **gam**).`,
          answer: mRem, acceptedAnswers: acc(mRem), unit: 'g',
          hint: 'Định luật phóng xạ: $m = m_0\\cdot 2^{-t/T} = \\dfrac{m_0}{2^k}$ với $k = \\dfrac{t}{T}$.',
          solutionSteps: [
            `**Bước 1 (Tính số chu kì bán rã $k$):** $k = \\dfrac{t}{T} = \\dfrac{${tTime}}{${T}} = ${k}$.`,
            `**Bước 2 (Tính khối lượng còn lại):** $m = \\dfrac{${m0}}{2^{${k}}} = \\mathbf{${mRem}\\text{ g}}$.`,
          ],
          quickTrick: 'Đọc kỹ đề hỏi **còn lại** ($m_0/2^k$) hay **đã phân rã** ($m_0 - m$)!',
        })
      }
    }
  }
}

function buildThptChemistry(grade: 10 | 11 | 12, out: MasterProblem[]) {
  // TOPIC 1 (400 = 5 × 80, grid 10 × 8)
  for (let i = 0; i < 400; i++) {
    const mode = i % 5
    const t = Math.floor(i / 5)
    const p = t % 10
    const q = Math.floor(t / 10)
    const id = `l${grade}-hoa1-${pad3(i + 1)}`
    const code = `L${grade}-HH-${pad3(i + 1)}`
    const topicId = `ms-l${grade}-hoa-1`

    if (grade === 10) {
      if (mode === 0) {
        const Z = 11 + p * 2 // 11..29
        const N = Z + 1 + q // Z+1..Z+8
        const A = Z + N
        out.push({
          id, code, grade, subject: 'hoa_hoc', topicId, topicTitle: 'Hóa học 10 · Cấu tạo nguyên tử & Số khối',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Hóa học 10 · Chương 1 Cấu tạo nguyên tử',
          title: `Tìm số khối A (Z = ${Z}, N = ${N})`,
          prompt: `Một nguyên tử nguyên tố $X$ có số hiệu nguyên tử $Z = ${Z}$ và số neutron $N = ${N}$. Tính **số khối $A$** của nguyên tử $X$.`,
          answer: String(A),
          hint: 'Số khối $A = Z + N$ (tổng số hạt trong hạt nhân).',
          solutionSteps: [
            '**Bước 1 (Công thức số khối Hóa 10):** $A = Z + N$.',
            `**Bước 2 (Thay số):** $A = ${Z} + ${N} = \\mathbf{${A}}$.`,
          ],
          quickTrick: 'Nhớ phân biệt: Số khối $A = p + n$; Tổng số hạt nguyên tử $= 2p + n$!',
        })
      } else if (mode === 1) {
        const A1 = 35 + q * 4 // 35, 39, 43, 47, 51, 55, 59, 63
        const A2 = A1 + 2
        const pct1 = 20 + p * 7 // 20..83%
        const pct2 = 100 - pct1
        const avg = fmt((A1 * pct1 + A2 * pct2) / 100, 2)
        out.push({
          id, code, grade, subject: 'hoa_hoc', topicId, topicTitle: 'Hóa học 10 · Nguyên tử khối trung bình đồng vị',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Hóa học 10 · Đồng vị nguyên tố',
          title: `Nguyên tử khối trung bình (${A1}: ${pct1}%, ${A2}: ${pct2}%)`,
          prompt: `Trong tự nhiên, nguyên tố $X$ có hai đồng vị bền là $^{${A1}}\\text{X}$ chiếm $${pct1}\\%$ và $^{${A2}}\\text{X}$ chiếm $${pct2}\\%$ số nguyên tử. Tính **nguyên tử khối trung bình $\\overline{A}$** của $X$ (làm tròn 2 chữ số).`,
          answer: avg, acceptedAnswers: acc(avg), unit: 'amu',
          hint: '$\\overline{A} = \\dfrac{A_1\\cdot x_1 + A_2\\cdot x_2}{100}$.',
          solutionSteps: [
            '**Bước 1 (Công thức đồng vị):** $\\overline{A} = \\dfrac{A_1 x_1 + A_2 x_2}{100}$.',
            `**Bước 2 (Thay số):** $\\overline{A} = \\dfrac{${A1}\\cdot ${pct1} + ${A2}\\cdot ${pct2}}{100} = \\mathbf{${avg}}$.`,
          ],
          quickTrick: 'Mẹo soát nhanh: $\\overline{A}$ luôn nằm kẹp giữa $A_1$ và $A_2$, lệch về phía đồng vị chiếm % lớn hơn!',
        })
      } else if (mode === 2) {
        const hReact = -100 - q * 30 // -100..-310 kJ
        const hProd = -350 - p * 40 // -350..-710 kJ
        const dH = hProd - hReact
        out.push({
          id, code, grade, subject: 'hoa_hoc', topicId, topicTitle: 'Hóa học 10 · Biến thiên Enthalpy ΔrH°',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Hóa học 10 · Năng lượng hóa học',
          title: `Tính ΔrH° từ nhiệt tạo thành (SP: ${hProd}, CĐ: ${hReact} kJ)`,
          prompt: `Một phản ứng hóa học có tổng nhiệt tạo thành chuẩn của các **sản phẩm** là $${hProd}\\text{ kJ}$ và của các **chất đầu** là $${hReact}\\text{ kJ}$. Tính biến thiên enthalpy chuẩn $\\Delta_r H^\\circ_{298}$ của phản ứng (đơn vị: **kJ**).`,
          answer: String(dH), unit: 'kJ',
          hint: 'Tính theo nhiệt tạo thành $\\Delta_f H^\\circ$: lấy **Sản phẩm trừ Chất đầu**!',
          solutionSteps: [
            '**Bước 1 (Công thức Enthalpy chuẩn):** $\\Delta_r H^\\circ = \\sum \\Delta_f H^\\circ(\\text{sản phẩm}) - \\sum \\Delta_f H^\\circ(\\text{chất đầu})$.',
            `**Bước 2 (Thay số cẩn thận dấu trừ):** $\\Delta_r H^\\circ = (${hProd}) - (${hReact}) = \\mathbf{${dH}\\text{ kJ}}$.`,
          ],
          quickTrick: 'Thần chú Hóa 10: **Tạo thành lấy SAU trừ TRƯỚC** ($\\text{SP} - \\text{CĐ}$); **Năng lượng liên kết lấy TRƯỚC trừ SAU**!',
        })
      } else if (mode === 3) {
        const c1 = fmt(0.8 + p * 0.2, 1) // 0.8..2.6 M
        const c2 = fmt(0.2 + (p % 2) * 0.1, 1) // 0.2 or 0.3 M
        const dt = 20 + q * 10 // 20..90 s
        const rate = fmt((Number(c1) - Number(c2)) / dt, 4)
        out.push({
          id, code, grade, subject: 'hoa_hoc', topicId, topicTitle: 'Hóa học 10 · Tốc độ phản ứng hóa học',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Hóa học 10 · Tốc độ trung bình phản ứng',
          title: `Tốc độ phản ứng (C giảm từ ${c1}M xuống ${c2}M trong ${dt}s)`,
          prompt: `Trong phản ứng $A \\to B$, nồng độ chất đầu $A$ giảm từ $${c1}\\text{ M}$ xuống còn $${c2}\\text{ M}$ sau thời gian $\\Delta t = ${dt}$ giây. Tính **tốc độ trung bình** của phản ứng (đơn vị: **M/s**, làm tròn 4 chữ số thập phân).`,
          answer: rate, acceptedAnswers: acc(rate), unit: 'M/s',
          hint: 'Với chất tham gia có hệ số $1$: $\\bar{v} = -\\dfrac{C_2 - C_1}{\\Delta t} = \\dfrac{C_1 - C_2}{\\Delta t}$.',
          solutionSteps: [
            '**Bước 1 (Công thức tốc độ trung bình):** $\\bar{v} = \\dfrac{C_1 - C_2}{\\Delta t}$.',
            `**Bước 2 (Thay số):** $\\bar{v} = \\dfrac{${c1} - ${c2}}{${dt}} = \\mathbf{${rate}\\text{ M/s}}$.`,
          ],
          quickTrick: 'Tốc độ phản ứng luôn mang giá trị DƯƠNG ($> 0$)!',
        })
      } else {
        const met = [
          { sym: 'Mg', M: 24, nE: 2 },
          { sym: 'Zn', M: 65, nE: 2 },
          { sym: 'Fe', M: 56, nE: 3 },
          { sym: 'Al', M: 27, nE: 3 },
          { sym: 'Cu', M: 64, nE: 2 },
          { sym: 'Na', M: 23, nE: 1 },
          { sym: 'Ca', M: 40, nE: 2 },
          { sym: 'K', M: 39, nE: 1 },
        ][q]
        const nM = fmt(0.1 + p * 0.1, 1) // 0.1..1.0 mol
        const mM = fmt(Number(nM) * met.M, 1)
        const nCl2 = (Number(nM) * met.nE) / 2
        const vCl2 = fmt(nCl2 * 24.79, 2)
        out.push({
          id, code, grade, subject: 'hoa_hoc', topicId, topicTitle: 'Hóa học 10 · Bảo toàn Electron',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Hóa học 10 · Phản ứng Oxi hóa – Khử',
          title: `Đốt ${mM} g ${met.sym} trong Cl₂ — Tính V(Cl₂) đkc`,
          prompt: `Đốt cháy hoàn toàn $${mM}\\text{ g}$ kim loại $\\text{${met.sym}}$ ($M = ${met.M}$) trong khí $\\text{Cl}_2$ dư (biết $\\text{${met.sym}}$ nhường $${met.nE}\\text{e}$). Áp dụng bảo toàn electron, tính thể tích khí $\\text{Cl}_2$ đã phản ứng ở đkc ($24{,}79\\text{ L/mol}$, làm tròn 2 chữ số).`,
          answer: vCl2, acceptedAnswers: acc(vCl2), unit: 'lít',
          hint: 'Bảo toàn electron: $${met.nE}\\cdot n_{\\text{${met.sym}}} = 2\\cdot n_{\\text{Cl}_2}$ (vì $\\text{Cl}_2 + 2\\text{e} \\to 2\\text{Cl}^-$).',
          solutionSteps: [
            `**Bước 1 (Tính mol kim loại & mol e nhường):** $n = \\dfrac{${mM}}{${met.M}} = ${nM}\\text{ mol} \\implies n_e = ${met.nE}\\cdot ${nM} = ${fmt(Number(nM) * met.nE, 2)}\\text{ mol}$.`,
            `**Bước 2 (Bảo toàn electron):** $n_{\\text{Cl}_2} = \\dfrac{n_e}{2} = ${fmt(nCl2, 2)}\\text{ mol} \\implies V = ${fmt(nCl2, 2)}\\times 24{,}79 = \\mathbf{${vCl2}\\text{ lít}}$.`,
          ],
          quickTrick: 'Bảo toàn electron: $\\sum n_{\\text{e nhường}} = \\sum n_{\\text{e nhận}}$ giải 1 dòng không cần cân bằng!',
        })
      }
    } else if (grade === 11) {
      if (mode === 0) {
        const exp = 1 + (p % 4) // 1..4
        const coeff = [1, 2, 4, 5, 8, 2.5, 3.2, 6.4][q]
        // Make sure (p, q) are all 80 unique by varying p from 0..9 using [0.001..0.1] directly!
        const cAcid = fmt((1 + p * 0.5) * 10 ** -(1 + (q % 4)), 5)
        const isH2SO4 = q >= 4
        const hPlus = Number(cAcid) * (isH2SO4 ? 2 : 1)
        const pH = fmt(-Math.log10(hPlus), 2)
        out.push({
          id, code, grade, subject: 'hoa_hoc', topicId, topicTitle: 'Hóa học 11 · Tính pH dung dịch Acid mạnh',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Hóa học 11 · Cân bằng trong dung dịch nước',
          title: `Tính pH dung dịch ${isH2SO4 ? 'H₂SO₄' : 'HCl'} ${cAcid} M`,
          prompt: `Tính giá trị **pH** của dung dịch **${isH2SO4 ? '$\\text{H}_2\\text{SO}_4$' : '$\\text{HCl}$'}** có nồng độ $C_M = ${cAcid}\\text{ M}$ (làm tròn 2 chữ số thập phân).`,
          answer: pH, acceptedAnswers: acc(pH),
          hint: isH2SO4 ? 'Nhớ $\\text{H}_2\\text{SO}_4$ có $2\\text{ H}^+$ nên $[\\text{H}^+] = 2\\cdot C_M$, rồi tính $\\text{pH} = -\\log[\\text{H}^+]$!' : 'Acid mạnh 1 nấc: $[\\text{H}^+] = C_M \\implies \\text{pH} = -\\log[\\text{H}^+]$.',
          solutionSteps: [
            `**Bước 1 (Tính nồng độ $[\\text{H}^+]$):** $[\\text{H}^+] = ${isH2SO4 ? '2\\cdot ' : ''}${cAcid} = ${fmt(hPlus, 5)}\\text{ M}$.`,
            `**Bước 2 (Tính pH):** $\\text{pH} = -\\log(${fmt(hPlus, 5)}) \\approx \\mathbf{${pH}}$.`,
          ],
          quickTrick: `Thấy $\\text{H}_2\\text{SO}_4$ nhớ nhân đôi $2\\cdot C_M$ (bẫy kinh điển hay mất điểm nhất Hóa 11)!`,
        })
        void exp; void coeff
      } else if (mode === 1) {
        const cBase = fmt((1 + p * 0.5) * 10 ** -(1 + (q % 4)), 5)
        const isBaOH2 = q >= 4
        const ohMinus = Number(cBase) * (isBaOH2 ? 2 : 1)
        const pH = fmt(14 + Math.log10(ohMinus), 2)
        out.push({
          id, code, grade, subject: 'hoa_hoc', topicId, topicTitle: 'Hóa học 11 · Tính pH dung dịch Base mạnh',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Hóa học 11 · pH & pOH',
          title: `Tính pH dung dịch ${isBaOH2 ? 'Ba(OH)₂' : 'NaOH'} ${cBase} M`,
          prompt: `Tính giá trị **pH** của dung dịch base mạnh **${isBaOH2 ? '$\\text{Ba(OH)}_2$' : '$\\text{NaOH}$'}** nồng độ $C_M = ${cBase}\\text{ M}$ ở $25^\\circ\\text{C}$ (làm tròn 2 chữ số thập phân).`,
          answer: pH, acceptedAnswers: acc(pH),
          hint: 'Tính $\\text{pOH} = -\\log[\\text{OH}^-]$, sau đó lấy $\\text{pH} = 14 - \\text{pOH}$!',
          solutionSteps: [
            `**Bước 1 (Tính $[\\text{OH}^-]$ và pOH):** $[\\text{OH}^-] = ${isBaOH2 ? '2\\cdot ' : ''}${cBase} = ${fmt(ohMinus, 5)}\\text{ M} \\implies \\text{pOH} = ${fmt(-Math.log10(ohMinus), 2)}$.`,
            `**Bước 2 (Lấy $14 - \\text{pOH}$):** $\\text{pH} = 14 - ${fmt(-Math.log10(ohMinus), 2)} = \\mathbf{${pH}}$.`,
          ],
          quickTrick: 'Môi trường base luôn có $\\text{pH} > 7$ — nếu bấm ra số nhỏ hơn $7$ là quên bước $14 - \\text{pOH}$!',
        })
      } else if (mode === 2) {
        const cA = fmt(0.2 + (p % 5) * 0.1, 1) // 0.2..0.6
        const cB = fmt(0.4 + Math.floor(p / 5) * 0.2 + q * 0.1, 1) // wait: p=0..4 & p=5..9 with q=0..7 might overlap cB!
        // Make cA strictly function of p, cC strictly function of q!
        const cA2 = fmt(0.2 + p * 0.1, 1) // 0.2..1.1 M
        const cC2 = fmt(0.6 + q * 0.2, 1) // 0.6..2.0 M
        const Kc = fmt((Number(cC2) * Number(cC2)) / (Number(cA2) * 0.5), 2)
        out.push({
          id, code, grade, subject: 'hoa_hoc', topicId, topicTitle: 'Hóa học 11 · Hằng số cân bằng Kc',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Hóa học 11 · Chương 1 Cân bằng hóa học',
          title: `Tính hằng số cân bằng Kc ([A] = ${cA2}, [B] = 0,5, [C] = ${cC2})`,
          prompt: `Xét phản ứng thuận nghịch ở trạng thái cân bằng: $\\text{A}(g) + \\text{B}(g) \\rightleftharpoons 2\\text{C}(g)$. Biết nồng độ tại cân bằng là $[\\text{A}] = ${cA2}\\text{ M}$, $[\\text{B}] = 0{,}5\\text{ M}$, $[\\text{C}] = ${cC2}\\text{ M}$. Tính **hằng số cân bằng $K_c$** (làm tròn 2 chữ số).`,
          answer: Kc, acceptedAnswers: acc(Kc),
          hint: '$K_c = \\dfrac{[\\text{C}]^2}{[\\text{A}]\\cdot[\\text{B}]}$ (nhớ nâng lũy thừa đúng bằng hệ số cân bằng!).',
          solutionSteps: [
            '**Bước 1 (Biểu thức $K_c$):** $K_c = \\dfrac{[\\text{C}]^2}{[\\text{A}]\\cdot[\\text{B}]}$.',
            `**Bước 2 (Thay số):** $K_c = \\dfrac{${cC2}^2}{${cA2}\\times 0{,}5} = \\mathbf{${Kc}}$.`,
          ],
          quickTrick: 'Tử số luôn là **Sản phẩm**, mẫu số là **Chất đầu**, bỏ qua chất rắn tinh khiết!',
        })
        void cA; void cB
      } else if (mode === 3) {
        const vBase = 10 + p * 2 // 10..28 mL
        const cBase = fmt(0.05 + q * 0.05, 2) // 0.05..0.40 M
        const vAcid = 20 // mL HCl
        const cAcid = fmt((vBase * Number(cBase)) / vAcid, 3)
        out.push({
          id, code, grade, subject: 'hoa_hoc', topicId, topicTitle: 'Hóa học 11 · Chuẩn độ Acid – Base',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Hóa học 11 · Thực hành chuẩn độ',
          title: `Chuẩn độ ${vAcid} mL HCl bằng ${vBase} mL NaOH ${cBase}M`,
          prompt: `Chuẩn độ $${vAcid}\\text{ mL}$ dung dịch $\\text{HCl}$ chưa biết nồng độ bằng dung dịch chuẩn $\\text{NaOH}$ $${cBase}\\text{ M}$ (chỉ thị phenolphthalein). Tại điểm tương đương thấy tốn hết $${vBase}\\text{ mL}$ dung dịch $\\text{NaOH}$. Tính nồng độ mol của dung dịch $\\text{HCl}$ (đơn vị: **M**, làm tròn 3 chữ số).`,
          answer: cAcid, acceptedAnswers: acc(cAcid), unit: 'M',
          hint: 'Tại điểm tương đương $n_{\\text{HCl}} = n_{\\text{NaOH}} \\implies C_{\\text{HCl}}\\cdot V_{\\text{HCl}} = C_{\\text{NaOH}}\\cdot V_{\\text{NaOH}}$.',
          solutionSteps: [
            '**Bước 1 (Công thức chuẩn độ 1:1):** $C_{\\text{HCl}}\\cdot V_{\\text{HCl}} = C_{\\text{NaOH}}\\cdot V_{\\text{NaOH}}$.',
            `**Bước 2 (Rút $C_{\\text{HCl}}$):** $C_{\\text{HCl}} = \\dfrac{${cBase}\\times ${vBase}}{${vAcid}} = \\mathbf{${cAcid}\\text{ M}}$.`,
          ],
          quickTrick: 'Cùng đơn vị mL ở cả 2 vế nên rút gọn thẳng không cần chia $1000$!',
        })
      } else {
        const nN2 = fmt(0.2 + p * 0.2, 1) // 0.2..2.0 mol
        const H = 15 + q * 5 // 15..50%
        const vNH3 = fmt(Number(nN2) * 2 * (H / 100) * 24.79, 2)
        out.push({
          id, code, grade, subject: 'hoa_hoc', topicId, topicTitle: 'Hóa học 11 · Tổng hợp Ammonia (Haber)',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Hóa học 11 · Nitrogen & Ammonia',
          title: `Tổng hợp NH₃ từ ${nN2} mol N₂ (H = ${H}%)`,
          prompt: `Thực hiện phản ứng tổng hợp ammonia ($\\text{N}_2 + 3\\text{H}_2 \\rightleftharpoons 2\\text{NH}_3$) từ $${nN2}\\text{ mol}$ $\\text{N}_2$ và lượng dư $\\text{H}_2$ với hiệu suất $H = ${H}\\%$. Tính thể tích khí $\\text{NH}_3$ thu được ở đkc ($24{,}79\\text{ L/mol}$, làm tròn 2 chữ số).`,
          answer: vNH3, acceptedAnswers: acc(vNH3), unit: 'lít',
          hint: '$n_{\\text{NH}_3} = 2\\cdot n_{\\text{N}_2}\\cdot H\\%$, sau đó nhân $24{,}79$.',
          solutionSteps: [
            `**Bước 1 (Tính số mol $\\text{NH}_3$ thực tế):** $n_{\\text{NH}_3} = 2\\times ${nN2}\\times ${H}\\% = ${fmt(Number(nN2) * 2 * (H / 100), 3)}\\text{ mol}$.`,
            `**Bước 2 (Tính thể tích đkc):** $V = ${fmt(Number(nN2) * 2 * (H / 100), 3)}\\times 24{,}79 = \\mathbf{${vNH3}\\text{ lít}}$.`,
          ],
          quickTrick: 'Nhớ hệ số $2$ trước $\\text{NH}_3$ và nhân hiệu suất $H\\%$!',
        })
      }
    } else {
      // GRADE 12 · TOPIC 1: PIN ĐIỆN HÓA, ĐIỆN PHÂN & ĐẠI CƯƠNG KIM LOẠI
      if (mode === 0) {
        const anodes = [
          { pair: 'Mg^{2+}/Mg', e: -2.356 },
          { pair: 'Al^{3+}/Al', e: -1.676 },
          { pair: 'Zn^{2+}/Zn', e: -0.763 },
          { pair: 'Fe^{2+}/Fe', e: -0.44 },
          { pair: 'Ni^{2+}/Ni', e: -0.257 },
          { pair: 'Sn^{2+}/Sn', e: -0.137 },
          { pair: 'Pb^{2+}/Pb', e: -0.126 },
          { pair: 'Mn^{2+}/Mn', e: -1.185 },
          { pair: 'Cr^{3+}/Cr', e: -0.744 },
          { pair: 'Co^{2+}/Co', e: -0.28 },
        ]
        const cathodes = [
          { pair: 'Cu^{2+}/Cu', e: 0.34 },
          { pair: 'Ag^{+}/Ag', e: 0.799 },
          { pair: 'Fe^{3+}/Fe^{2+}', e: 0.771 },
          { pair: 'Hg^{2+}/Hg', e: 0.854 },
          { pair: 'Pt^{2+}/Pt', e: 1.188 },
          { pair: 'Au^{3+}/Au', e: 1.52 },
          { pair: 'I_2/2I^{-}', e: 0.535 },
          { pair: 'Br_2/2Br^{-}', e: 1.087 },
        ]
        const an = anodes[p]
        const ca = cathodes[q]
        const ePin = fmt(ca.e - an.e, 3)
        out.push({
          id, code, grade, subject: 'hoa_hoc', topicId, topicTitle: 'Hóa học 12 · Suất điện động Pin Galvani',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', isRealExam: i < 20,
          sourceTag: 'Hóa học 12 · Chương 5 Pin điện & Điện phân',
          title: `Tính E°pin cặp ${an.pair.split('/')[1]} – ${ca.pair.split('/')[1]}`,
          prompt: `Cho thế điện cực chuẩn $E^\\circ(${an.pair}) = ${an.e}\\text{ V}$ và $E^\\circ(${ca.pair}) = +${ca.e}\\text{ V}$. Tính **suất điện động chuẩn $E^\\circ_{\\text{pin}}$** của pin Galvani ghép từ hai cặp oxi hóa – khử trên (đơn vị: **V**, làm tròn 3 chữ số).`,
          answer: ePin, acceptedAnswers: acc(ePin), unit: 'V',
          hint: 'Luôn lấy thế điện cực LỚN hơn (Cathode) trừ thế điện cực NHỎ hơn (Anode): $E^\\circ_{\\text{pin}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}$.',
          solutionSteps: [
            '**Bước 1 (Công thức Pin Galvani Hóa 12):** $E^\\circ_{\\text{pin}} = E^\\circ_{\\text{lớn (cathode)}} - E^\\circ_{\\text{nhỏ (anode)}}$.',
            `**Bước 2 (Thay số cẩn thận dấu âm):** $E^\\circ_{\\text{pin}} = ${ca.e} - (${an.e}) = \\mathbf{${ePin}\\text{ V}}$.`,
          ],
          quickTrick: 'Trừ đi một số âm thành CỘNG — $E^\\circ_{\\text{pin}}$ luôn dương!',
        })
      } else if (mode === 1) {
        const amp = fmt(1 + p * 0.5, 1) // 1.0..5.5 A
        const tSec = 965 * (2 + q) // 1930..8685 s (bội số siêu đẹp của 965!)
        const nE = (Number(amp) * tSec) / 96500
        const mCu = fmt((nE / 2) * 64, 2)
        out.push({
          id, code, grade, subject: 'hoa_hoc', topicId, topicTitle: 'Hóa học 12 · Điện phân Faraday',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', isRealExam: i < 20,
          sourceTag: 'Hóa học 12 · Định luật Faraday',
          title: `Điện phân CuSO₄ (I = ${amp} A, t = ${tSec} s)`,
          prompt: `Điện phân dung dịch $\\text{CuSO}_4$ dư (điện cực trơ) với cường độ dòng điện $I = ${amp}\\text{ A}$ trong thời gian $t = ${tSec}$ giây (hằng số Faraday $F = 96500\\text{ C/mol}$, $\\text{Cu} = 64$). Tính khối lượng kim loại $\\text{Cu}$ bám vào cathode (đơn vị: **gam**, làm tròn 2 chữ số).`,
          answer: mCu, acceptedAnswers: acc(mCu), unit: 'g',
          hint: 'Tính số mol electron $n_e = \\dfrac{I\\cdot t}{96500}$, rồi $n_{\\text{Cu}} = \\dfrac{n_e}{2}$ (vì $\\text{Cu}^{2+} + 2\\text{e} \\to \\text{Cu}$).',
          solutionSteps: [
            `**Bước 1 (Tính số mol electron trao đổi):** $n_e = \\dfrac{I\\cdot t}{96500} = \\dfrac{${amp}\\times ${tSec}}{96500} = ${fmt(nE, 3)}\\text{ mol}$.`,
            `**Bước 2 (Tính khối lượng $\\text{Cu}$ ở cathode):** $n_{\\text{Cu}} = \\dfrac{n_e}{2} = ${fmt(nE / 2, 4)}\\text{ mol} \\implies m_{\\text{Cu}} = ${fmt(nE / 2, 4)}\\times 64 = \\mathbf{${mCu}\\text{ g}}$.`,
          ],
          quickTrick: 'Dùng $n_e = \\dfrac{It}{96500}$ một dòng là giải sạch mọi bài điện phân không bao giờ nhầm hóa trị!',
        })
      } else if (mode === 2) {
        const tonsOre = 100 + p * 20 // 100..280 tấn
        const pctFe2O3 = 50 + q * 5 // 50..85%
        const mFe2O3 = tonsOre * (pctFe2O3 / 100)
        const mFe = fmt(mFe2O3 * (112 / 160), 2)
        out.push({
          id, code, grade, subject: 'hoa_hoc', topicId, topicTitle: 'Hóa học 12 · Luyện gang từ Quặng Hematite',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', isRealExam: i < 20,
          sourceTag: 'Hóa học 12 · Đại cương Kim loại',
          title: `Luyện sắt từ ${tonsOre} tấn quặng Hematite (${pctFe2O3}% Fe₂O₃)`,
          prompt: `Từ $${tonsOre}$ tấn quặng **hematite** chứa $${pctFe2O3}\\%$ $\\text{Fe}_2\\text{O}_3$ ($M = 160$), giả sử hiệu suất luyện sắt đạt $100\\%$ ($\\text{Fe} = 56$). Tính khối lượng sắt nguyên chất thu được theo đơn vị **tấn** (làm tròn 2 chữ số).`,
          answer: mFe, acceptedAnswers: acc(mFe), unit: 'tấn',
          hint: 'Cứ $1\\text{ mol }\\text{Fe}_2\\text{O}_3$ ($160\\text{ g}$) tạo ra $2\\text{ mol Fe}$ ($112\\text{ g}$): nhân tỉ lệ $\\dfrac{112}{160} = 0{,}7$!',
          solutionSteps: [
            `**Bước 1 (Tính khối lượng $\\text{Fe}_2\\text{O}_3$ nguyên chất):** $m_{\\text{Fe}_2\\text{O}_3} = ${tonsOre}\\times ${pctFe2O3}\\% = ${fmt(mFe2O3, 2)}$ tấn.`,
            `**Bước 2 (Bảo toàn nguyên tố Fe):** $m_{\\text{Fe}} = ${fmt(mFe2O3, 2)}\\times \\dfrac{2\\times 56}{160} = \\mathbf{${mFe}}$ tấn.`,
          ],
          quickTrick: 'Tỉ lệ vàng quặng Hematite: $m_{\\text{Fe}} = 0{,}7\\cdot m_{\\text{Fe}_2\\text{O}_3}$!',
        })
      } else if (mode === 3) {
        const vKMnO4 = 10 + p * 2 // 10..28 mL
        const cKMnO4 = fmt(0.02 + q * 0.01, 2) // 0.02..0.09 M
        const vFe = 20 // mL FeSO4
        const cFe = fmt((5 * vKMnO4 * Number(cKMnO4)) / vFe, 3)
        out.push({
          id, code, grade, subject: 'hoa_hoc', topicId, topicTitle: 'Hóa học 12 · Chuẩn độ Fe²⁺ bằng KMnO₄',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', isRealExam: i < 20,
          sourceTag: 'Hóa học 12 · Chuẩn độ thuốc tím KMnO₄',
          title: `Chuẩn độ ${vFe} mL FeSO₄ bằng ${vKMnO4} mL KMnO₄ ${cKMnO4}M`,
          prompt: `Chuẩn độ $${vFe}\\text{ mL}$ dung dịch $\\text{FeSO}_4$ (trong môi trường $\\text{H}_2\\text{SO}_4$ loãng dư) bằng dung dịch chuẩn $\\text{KMnO}_4$ nồng độ $${cKMnO4}\\text{ M}$ cho tới khi xuất hiện màu hồng nhạt bền thì tốn hết $${vKMnO4}\\text{ mL}$. Tính nồng độ mol của dung dịch $\\text{FeSO}_4$ (đơn vị: **M**, làm tròn 3 chữ số).`,
          answer: cFe, acceptedAnswers: acc(cFe), unit: 'M',
          hint: 'Bảo toàn electron: $1\\cdot n_{\\text{Fe}^{2+}} = 5\\cdot n_{\\text{KMnO}_4}$ (vì $\\text{Mn}^{+7} + 5\\text{e} \\to \\text{Mn}^{+2}$)!',
          solutionSteps: [
            '**Bước 1 (Tỉ lệ bảo toàn e chuẩn độ thuốc tím):** $n_{\\text{FeSO}_4} = 5\\cdot n_{\\text{KMnO}_4} \\implies C_{\\text{Fe}}\\cdot V_{\\text{Fe}} = 5\\cdot C_{\\text{KMnO}_4}\\cdot V_{\\text{KMnO}_4}$.',
            `**Bước 2 (Thay số):** $C_{\\text{FeSO}_4} = \\dfrac{5\\times ${cKMnO4}\\times ${vKMnO4}}{${vFe}} = \\mathbf{${cFe}\\text{ M}}$.`,
          ],
          quickTrick: 'Thấy chuẩn độ $\\text{Fe}^{2+}$ bằng $\\text{KMnO}_4$: nhớ ngay hệ số **5** ($C_{\\text{Fe}}V_{\\text{Fe}} = 5\\,C_{\\text{Mn}}V_{\\text{Mn}}$)!',
        })
      } else {
        const mBag = 25 + p * 5 // 25..70 kg
        const nPct = 10 + q * 2 // 10..24% N
        const mN = fmt((mBag * nPct) / 100, 2)
        out.push({
          id, code, grade, subject: 'hoa_hoc', topicId, topicTitle: 'Hóa học 12 · Dinh dưỡng Phân bón NPK',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Hóa học 12 · Hóa học thực tiễn NPK',
          title: `Tính khối lượng nguyên tố N trong bao ${mBag} kg NPK (${nPct}-16-8)`,
          prompt: `Trên bao bì một loại phân bón hỗn hợp nặng $${mBag}\\text{ kg}$ ghi chỉ số **NPK ${nPct}–16–8** (chứa $${nPct}\\%$ nguyên tố Nitrogen theo khối lượng). Tính khối lượng nguyên tố **Nitrogen (N)** có trong bao phân bón đó (đơn vị: **kg**, làm tròn 2 chữ số).`,
          answer: mN, acceptedAnswers: acc(mN), unit: 'kg',
          hint: 'Số đầu tiên trên bao NPK là phần trăm khối lượng nguyên tố $\\text{N}$: $m_{\\text{N}} = m_{\\text{bao}}\\times \\%\\text{N}$.',
          solutionSteps: [
            '**Bước 1 (Đọc chỉ số NPK):** Con số đầu tiên chỉ đúng phần trăm khối lượng của nguyên tố Nitrogen ($\\text{N}$).',
            `**Bước 2 (Tính $m_{\\text{N}}$):** $m_{\\text{N}} = ${mBag}\\times ${nPct}\\% = \\mathbf{${mN}\\text{ kg}}$.`,
          ],
          quickTrick: 'Lưu ý: chỉ số thứ 2 là $\\%\\text{P}_2\\text{O}_5$ và thứ 3 là $\\%\\text{K}_2\\text{O}$, riêng số đầu là $\\%\\text{N}$ trực tiếp!',
        })
      }
    }
  }

  // TOPIC 2 (400 = 5 × 80, grid 10 × 8)
  for (let i = 0; i < 400; i++) {
    const mode = i % 5
    const t = Math.floor(i / 5)
    const p = t % 10
    const q = Math.floor(t / 10)
    const id = `l${grade}-hoa2-${pad3(i + 1)}`
    const code = `L${grade}-HH-${pad3(401 + i)}`
    const topicId = `ms-l${grade}-hoa-2`

    if (grade === 10) {
      if (mode === 0) {
        const nCl2 = fmt(0.1 + p * 0.1, 1) // 0.1..1.0 mol
        const salt = ['NaBr (M = 103)', 'KBr (M = 119)', 'NaI (M = 150)', 'KI (M = 166)', 'CaBr₂ (M = 200)', 'MgBr₂ (M = 184)', 'LiBr (M = 87)', 'BaBr₂ (M = 297)'][q]
        const isI2 = q === 2 || q === 3
        const mHal = fmt(Number(nCl2) * (isI2 ? 254 : 160), 1)
        out.push({
          id, code, grade, subject: 'hoa_hoc', topicId, topicTitle: 'Hóa học 10 · Nhóm Halogen đẩy nhau',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Hóa học 10 · Chương 7 Nhóm Halogen',
          title: `Sục ${nCl2} mol Cl₂ vào dd ${salt.split(' ')[0]} dư`,
          prompt: `Sục $${nCl2}\\text{ mol}$ khí $\\text{Cl}_2$ vào dung dịch **${salt}** dư cho phản ứng hoàn toàn. Tính khối lượng đơn chất **${isI2 ? '$\\text{I}_2$ ($M = 254$)' : '$\\text{Br}_2$ ($M = 160$)'}** tạo thành (đơn vị: **gam**, làm tròn 1 chữ số).`,
          answer: mHal, acceptedAnswers: acc(mHal), unit: 'g',
          hint: 'Halogen mạnh đẩy halogen yếu theo tỉ lệ mol $1:1$: $n_{\\text{X}_2} = n_{\\text{Cl}_2}$.',
          solutionSteps: [
            `**Bước 1 (Tỉ lệ phản ứng Halogen):** $\\text{Cl}_2 + 2\\text{X}^- \\to 2\\text{Cl}^- + \\text{X}_2 \\implies n_{\\text{X}_2} = n_{\\text{Cl}_2} = ${nCl2}\\text{ mol}$.`,
            `**Bước 2 (Tính khối lượng đơn chất):** $m = ${nCl2}\\times ${isI2 ? 254 : 160} = \\mathbf{${mHal}\\text{ g}}$.`,
          ],
          quickTrick: 'Tính oxi hóa giảm dần từ trên xuống: $\\text{F}_2 > \\text{Cl}_2 > \\text{Br}_2 > \\text{I}_2$!',
        })
      } else if (mode === 1) {
        const vMl = 100 + p * 25 // 100..325 mL
        const cM = fmt(0.2 + q * 0.2, 1) // 0.2..1.6 M
        const nCl = (vMl / 1000) * Number(cM)
        const mAgCl = fmt(nCl * 143.5, 2)
        out.push({
          id, code, grade, subject: 'hoa_hoc', topicId, topicTitle: 'Hóa học 10 · Nhận biết ion Halide (AgCl↓)',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Hóa học 10 · Muối halide + AgNO₃',
          title: `Kết tủa AgCl từ ${vMl} mL NaCl ${cM}M + AgNO₃ dư`,
          prompt: `Cho $${vMl}\\text{ mL}$ dung dịch $\\text{NaCl}$ nồng độ $${cM}\\text{ M}$ tác dụng với dung dịch $\\text{AgNO}_3$ dư. Tính khối lượng kết tủa trắng $\\text{AgCl}$ ($M = 143{,}5$) thu được (đơn vị: **gam**, làm tròn 2 chữ số).`,
          answer: mAgCl, acceptedAnswers: acc(mAgCl), unit: 'g',
          hint: 'Tính $n_{\\text{NaCl}} = C_M\\cdot V(\\text{L})$, bảo toàn $\\text{Cl}^-$ được $n_{\\text{AgCl}} = n_{\\text{NaCl}}$.',
          solutionSteps: [
            `**Bước 1 (Tính số mol $\\text{Cl}^-$):** $n = ${fmt(vMl / 1000, 3)}\\times ${cM} = ${fmt(nCl, 4)}\\text{ mol}$.`,
            `**Bước 2 (Tính khối lượng kết tủa $\\text{AgCl}$):** $m_{\\text{AgCl}} = ${fmt(nCl, 4)}\\times 143{,}5 = \\mathbf{${mAgCl}\\text{ g}}$.`,
          ],
          quickTrick: 'Nhớ màu kết tủa bạc halide: $\\text{AgCl}$ **trắng**, $\\text{AgBr}$ **vàng nhạt**, $\\text{AgI}$ **vàng đậm**!',
        })
      } else if (mode === 2) {
        const mCaCO3 = 5 + p * 5 // 5..50 g
        const H = 60 + q * 5 // 60..95% (tạp chất / độ tinh khiết)
        const nPure = (mCaCO3 * (H / 100)) / 100
        const vCO2 = fmt(nPure * 24.79, 2)
        out.push({
          id, code, grade, subject: 'hoa_hoc', topicId, topicTitle: 'Hóa học 10 · Hydrochloric acid + Đá vôi',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Hóa học 10 · HCl + CaCO₃',
          title: `Hòa tan ${mCaCO3} g đá vôi (${H}% CaCO₃) trong HCl dư`,
          prompt: `Cho $${mCaCO3}\\text{ g}$ mẫu đá vôi chứa $${H}\\%$ $\\text{CaCO}_3$ ($M = 100$, tạp chất không phản ứng) vào dung dịch $\\text{HCl}$ dư. Tính thể tích khí $\\text{CO}_2$ thoát ra ở đkc ($24{,}79\\text{ L/mol}$, làm tròn 2 chữ số).`,
          answer: vCO2, acceptedAnswers: acc(vCO2), unit: 'lít',
          hint: 'Tính $m_{\\text{CaCO}_3\\text{ nguyên chất}} = m_{\\text{mẫu}}\\cdot ${H}\\%$, chia $100$ ra mol rồi nhân $24{,}79$.',
          solutionSteps: [
            `**Bước 1 (Tính số mol $\\text{CaCO}_3$ nguyên chất):** $n_{\\text{CaCO}_3} = \\dfrac{${mCaCO3}\\times ${H}\\%}{100} = ${fmt(nPure, 4)}\\text{ mol}$.`,
            `**Bước 2 (Bảo toàn C tính $V_{\\text{CO}_2}$):** $V = ${fmt(nPure, 4)}\\times 24{,}79 = \\mathbf{${vCO2}\\text{ lít}}$.`,
          ],
          quickTrick: '$M(\\text{CaCO}_3) = 100$ cực tròn đẹp — nhớ nhân độ tinh khiết trước khi chia $100$!',
        })
      } else if (mode === 3) {
        const nKMnO4 = fmt(0.2 + p * 0.2, 1) // 0.2..2.0 mol
        const H = 65 + q * 5 // 65..100%
        const nO2 = Number(nKMnO4) * 0.5 * (H / 100)
        const vO2 = fmt(nO2 * 24.79, 2)
        out.push({
          id, code, grade, subject: 'hoa_hoc', topicId, topicTitle: 'Hóa học 10 · Nhiệt phân KMnO₄ điều chế O₂',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Hóa học 10 · Thực hành điều chế khí',
          title: `Nhiệt phân ${nKMnO4} mol KMnO₄ (H = ${H}%)`,
          prompt: `Nhiệt phân $${nKMnO4}\\text{ mol}$ $\\text{KMnO}_4$ theo phương trình $2\\text{KMnO}_4 \\xrightarrow{t^\\circ} \\text{K}_2\\text{MnO}_4 + \\text{MnO}_2 + \\text{O}_2\\uparrow$ với hiệu suất đạt $H = ${H}\\%$. Tính thể tích khí $\\text{O}_2$ thu được ở đkc ($24{,}79\\text{ L/mol}$, làm tròn 2 chữ số).`,
          answer: vO2, acceptedAnswers: acc(vO2), unit: 'lít',
          hint: 'Tỉ lệ $2\\text{ KMnO}_4 \\to 1\\text{ O}_2 \\implies n_{\\text{O}_2} = \\dfrac{1}{2}n_{\\text{KMnO}_4}\\cdot H\\%$.',
          solutionSteps: [
            `**Bước 1 (Tính số mol $\\text{O}_2$ thực tế):** $n_{\\text{O}_2} = \\dfrac{${nKMnO4}}{2}\\times ${H}\\% = ${fmt(nO2, 4)}\\text{ mol}$.`,
            `**Bước 2 (Tính thể tích khí đkc):** $V_{\\text{O}_2} = ${fmt(nO2, 4)}\\times 24{,}79 = \\mathbf{${vO2}\\text{ lít}}$.`,
          ],
          quickTrick: 'Chú ý hệ số $2:1$ giữa $\\text{KMnO}_4$ và $\\text{O}_2$!',
        })
      } else {
        const met = [
          { sym: 'Mg', M: 24, cl: 2 },
          { sym: 'Zn', M: 65, cl: 2 },
          { sym: 'Fe', M: 56, cl: 2 },
          { sym: 'Al', M: 27, cl: 3 },
          { sym: 'Ca', M: 40, cl: 2 },
          { sym: 'Ba', M: 137, cl: 2 },
          { sym: 'Na', M: 23, cl: 1 },
          { sym: 'K', M: 39, cl: 1 },
        ][q]
        const nM = fmt(0.1 + p * 0.1, 1) // 0.1..1.0 mol
        const mSalt = fmt(Number(nM) * (met.M + met.cl * 35.5), 2)
        out.push({
          id, code, grade, subject: 'hoa_hoc', topicId, topicTitle: 'Hóa học 10 · Kim loại + HCl tạo muối Chloride',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Hóa học 10 · Bảo toàn khối lượng muối',
          title: `Hòa tan ${nM} mol ${met.sym} trong HCl dư — Tính khối lượng muối khan`,
          prompt: `Hòa tan hoàn toàn $${nM}\\text{ mol}$ kim loại $\\text{${met.sym}}$ ($M = ${met.M}$, hóa trị $${met.cl}$ trong muối chloride) bằng dung dịch $\\text{HCl}$ dư rồi cô cạn dung dịch. Tính khối lượng muối chloride khan thu được (biết $\\text{Cl} = 35{,}5$, đơn vị: **gam**, làm tròn 2 chữ số).`,
          answer: mSalt, acceptedAnswers: acc(mSalt), unit: 'g',
          hint: 'Khối lượng muối $= m_{\\text{kim loại}} + 35{,}5\\cdot n_{\\text{Cl}^-}$ với $n_{\\text{Cl}^-} = ${met.cl}\\cdot n_{\\text{KL}}$.',
          solutionSteps: [
            `**Bước 1 (Tính khối lượng mol muối):** $M_{\\text{muối}} = ${met.M} + ${met.cl}\\times 35{,}5 = ${met.M + met.cl * 35.5}\\text{ g/mol}$.`,
            `**Bước 2 (Tính khối lượng muối khan):** $m_{\\text{muối}} = ${nM}\\times ${met.M + met.cl * 35.5} = \\mathbf{${mSalt}\\text{ g}}$.`,
          ],
          quickTrick: 'Nhớ nhanh công thức 1 dòng: $m_{\\text{muối chloride}} = m_{\\text{KL}} + 71\\cdot n_{\\text{H}_2}$!',
        })
      }
    } else if (grade === 11) {
      if (mode === 0) {
        const nC = 1 + q // 1..8 (CH4..C8H18)
        const names = ['Methane', 'Ethane', 'Propane', 'Butane', 'Pentane', 'Hexane', 'Heptane', 'Octane']
        const nAlk = fmt(0.1 + p * 0.1, 1) // 0.1..1.0 mol
        const mH2O = fmt(Number(nAlk) * (nC + 1) * 18, 1)
        out.push({
          id, code, grade, subject: 'hoa_hoc', topicId, topicTitle: 'Hóa học 11 · Đốt cháy Alkane',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Hóa học 11 · Hydrocarbon no (Alkane)',
          title: `Đốt cháy ${nAlk} mol ${names[q]} (C${nC}H${2 * nC + 2})`,
          prompt: `Đốt cháy hoàn toàn $${nAlk}\\text{ mol}$ alkane **${names[q]}** ($\\text{C}_{${nC}}\\text{H}_{${2 * nC + 2}}$) trong oxygen dư. Tính khối lượng nước $\\text{H}_2\\text{O}$ ($M = 18$) tạo thành (đơn vị: **gam**, làm tròn 1 chữ số).`,
          answer: mH2O, acceptedAnswers: acc(mH2O), unit: 'g',
          hint: 'Bảo toàn Hydrogen: $n_{\\text{H}_2\\text{O}} = (n + 1)\\cdot n_{\\text{alkane}}$ rồi nhân $18$.',
          solutionSteps: [
            `**Bước 1 (Bảo toàn nguyên tố H):** $n_{\\text{H}_2\\text{O}} = ${nC + 1}\\times ${nAlk} = ${fmt(Number(nAlk) * (nC + 1), 2)}\\text{ mol}$.`,
            `**Bước 2 (Tính khối lượng nước):** $m_{\\text{H}_2\\text{O}} = ${fmt(Number(nAlk) * (nC + 1), 2)}\\times 18 = \\mathbf{${mH2O}\\text{ g}}$.`,
          ],
          quickTrick: 'Dấu hiệu nhận biết Alkane khi đốt: $n_{\\text{H}_2\\text{O}} > n_{\\text{CO}_2}$ và $n_{\\text{alkane}} = n_{\\text{H}_2\\text{O}} - n_{\\text{CO}_2}$!',
        })
      } else if (mode === 1) {
        const nC = 2 + (q % 4) // 2..5 (Ethene..Pentene)
        const names = ['Ethene (C₂H₄)', 'Propene (C₃H₆)', 'But-1-ene (C₄H₈)', 'Pent-1-ene (C₅H₁₀)']
        const mult = q >= 4 ? 1.5 : 1
        const nAl = fmt((0.1 + p * 0.1) * mult, 2) // distinct across (p, q)!
        // Wait: (0.1..1.0)*1 vs (0.1..1.0)*1.5 overlaps at 0.3, 0.6, 0.9! Fix cleanly: use 8 distinct alkenes (C2..C9)!
        const alkenes8 = [
          { name: 'Ethene', f: 'C_2H_4', M: 28 },
          { name: 'Propene', f: 'C_3H_6', M: 42 },
          { name: 'But-1-ene', f: 'C_4H_8', M: 56 },
          { name: 'Pent-1-ene', f: 'C_5H_{10}', M: 70 },
          { name: 'Hex-1-ene', f: 'C_6H_{12}', M: 84 },
          { name: 'Hept-1-ene', f: 'C_7H_{14}', M: 98 },
          { name: 'Oct-1-ene', f: 'C_8H_{16}', M: 112 },
          { name: 'Non-1-ene', f: 'C_9H_{18}', M: 126 },
        ]
        const alk = alkenes8[q]
        const nAlkene = fmt(0.1 + p * 0.1, 1) // 0.1..1.0 mol
        const mBr2 = fmt(Number(nAlkene) * 160, 1)
        out.push({
          id, code, grade, subject: 'hoa_hoc', topicId, topicTitle: 'Hóa học 11 · Alkene cộng dung dịch Bromine',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Hóa học 11 · Hydrocarbon không no',
          title: `Cho ${nAlkene} mol ${alk.name} làm mất màu dung dịch Br₂`,
          prompt: `Dẫn $${nAlkene}\\text{ mol}$ alkene **${alk.name}** ($\\text{${alk.f}}$, có $1$ liên kết đôi $\\text{C}=\\text{C}$) vào dung dịch $\\text{Br}_2$ dư. Tính khối lượng $\\text{Br}_2$ ($M = 160$) đã tham gia phản ứng cộng (đơn vị: **gam**).`,
          answer: mBr2, acceptedAnswers: acc(mBr2), unit: 'g',
          hint: 'Mỗi nối đôi $\\text{C}=\\text{C}$ cộng đúng $1$ phân tử $\\text{Br}_2$ ($n_{\\text{Br}_2} = n_{\\text{alkene}}$).',
          solutionSteps: [
            `**Bước 1 (Tỉ lệ phản ứng cộng 1:1):** $n_{\\text{Br}_2} = n_{\\text{${alk.f}}} = ${nAlkene}\\text{ mol}$.`,
            `**Bước 2 (Tính khối lượng $\\text{Br}_2$):** $m_{\\text{Br}_2} = ${nAlkene}\\times 160 = \\mathbf{${mBr2}\\text{ g}}$.`,
          ],
          quickTrick: 'Số mol $\\text{Br}_2$ phản ứng đúng bằng số mol liên kết $\\pi$ trong phân tử!',
        })
        void nC; void names; void mult; void nAl
      } else if (mode === 2) {
        const alc = [
          { name: 'Methanol', f: 'CH_3OH', M: 32 },
          { name: 'Ethanol', f: 'C_2H_5OH', M: 46 },
          { name: 'Propan-1-ol', f: 'C_3H_7OH', M: 60 },
          { name: 'Butan-1-ol', f: 'C_4H_9OH', M: 74 },
          { name: 'Pentan-1-ol', f: 'C_5H_{11}OH', M: 88 },
          { name: 'Hexan-1-ol', f: 'C_6H_{13}OH', M: 102 },
          { name: 'Benzyl alcohol', f: 'C_6H_5CH_2OH', M: 108 },
          { name: 'Allyl alcohol', f: 'CH_2=CH-CH_2OH', M: 58 },
        ][q]
        const nAlc = fmt(0.2 + p * 0.2, 1) // 0.2..2.0 mol
        const nH2 = Number(nAlc) * 0.5
        const vH2 = fmt(nH2 * 24.79, 2)
        out.push({
          id, code, grade, subject: 'hoa_hoc', topicId, topicTitle: 'Hóa học 11 · Alcohol tác dụng với Na',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Hóa học 11 · Alcohol đơn chức + Na',
          title: `Cho ${nAlc} mol ${alc.name} tác dụng Na dư`,
          prompt: `Cho $${nAlc}\\text{ mol}$ alcohol đơn chức **${alc.name}** ($\\text{${alc.f}}$) tác dụng hoàn toàn với kim loại $\\text{Na}$ dư. Tính thể tích khí $\\text{H}_2$ thu được ở đkc ($24{,}79\\text{ L/mol}$, làm tròn 2 chữ số).`,
          answer: vH2, acceptedAnswers: acc(vH2), unit: 'lít',
          hint: 'Mỗi nhóm $-\\text{OH}$ giải phóng $\\dfrac{1}{2}\\,\\text{H}_2 \\implies n_{\\text{H}_2} = \\dfrac{1}{2}\\,n_{\\text{alcohol}}$.',
          solutionSteps: [
            `**Bước 1 (Tỉ lệ nhóm $-\\text{OH}$):** $n_{\\text{H}_2} = \\dfrac{1}{2}\\cdot ${nAlc} = ${fmt(nH2, 2)}\\text{ mol}$.`,
            `**Bước 2 (Tính thể tích khí đkc):** $V_{\\text{H}_2} = ${fmt(nH2, 2)}\\times 24{,}79 = \\mathbf{${vH2}\\text{ lít}}$.`,
          ],
          quickTrick: 'Alcohol đơn chức luôn cho $n_{\\text{H}_2} = 0{,}5\\,n_{\\text{alcohol}}$!',
        })
      } else if (mode === 3) {
        const ald = [
          { name: 'Ethanal', f: 'CH_3CHO', ag: 2 },
          { name: 'Propanal', f: 'C_2H_5CHO', ag: 2 },
          { name: 'Butanal', f: 'C_3H_7CHO', ag: 2 },
          { name: 'Pentanal', f: 'C_4H_9CHO', ag: 2 },
          { name: 'Benzaldehyde', f: 'C_6H_5CHO', ag: 2 },
          { name: 'Methanal (HCHO)', f: 'HCHO', ag: 4 },
          { name: 'Acrolein', f: 'CH_2=CH-CHO', ag: 2 },
          { name: '2-methylpropanal', f: '(CH_3)_2CHCHO', ag: 2 },
        ][q]
        const nAld = fmt(0.05 + p * 0.05, 2) // 0.05..0.50 mol
        const mAg = fmt(Number(nAld) * ald.ag * 108, 1)
        out.push({
          id, code, grade, subject: 'hoa_hoc', topicId, topicTitle: 'Hóa học 11 · Phản ứng Tráng bạc Aldehyde',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Hóa học 11 · Aldehyde + thuốc thử Tollens',
          title: `Tráng bạc ${nAld} mol ${ald.name}`,
          prompt: `Cho $${nAld}\\text{ mol}$ aldehyde **${ald.name}** ($\\text{${ald.f}}$) tác dụng hoàn toàn với lượng dư thuốc thử Tollens ($\\text{AgNO}_3/\\text{NH}_3$). Tính khối lượng kết tủa bạc $\\text{Ag}$ ($M = 108$) bám trên thành ống nghiệm (đơn vị: **gam**, làm tròn 1 chữ số).`,
          answer: mAg, acceptedAnswers: acc(mAg), unit: 'g',
          hint: ald.ag === 4 ? 'BẪY KINH ĐIỂN: $\\text{HCHO}$ (Methanal) tạo tới **$4\\text{ Ag}$** (không phải $2\\text{ Ag}$)!' : 'Aldehyde đơn chức $\\text{R–CHO}$ ($\\text{R} \\ne \\text{H}$) tạo đúng **$2\\text{ Ag}$**!',
          solutionSteps: [
            `**Bước 1 (Tỉ lệ tráng bạc):** $1\\text{ mol }\\text{${ald.f}} \\to ${ald.ag}\\text{ mol Ag} \\implies n_{\\text{Ag}} = ${ald.ag}\\times ${nAld} = ${fmt(Number(nAld) * ald.ag, 2)}\\text{ mol}$.`,
            `**Bước 2 (Tính khối lượng bạc):** $m_{\\text{Ag}} = ${fmt(Number(nAld) * ald.ag, 2)}\\times 108 = \\mathbf{${mAg}\\text{ g}}$.`,
          ],
          quickTrick: 'Thần chú tráng bạc Hóa 11: Mọi $\\text{RCHO} \\to 2\\text{Ag}$, duy nhất **HCHO** đặc biệt $\\to \\mathbf{4\\text{Ag}}$!',
        })
      } else {
        const acids = [
          { name: 'Methanoic acid (Formic)', f: 'HCOOH', mSalt: 68 },
          { name: 'Ethanoic acid (Acetic)', f: 'CH_3COOH', mSalt: 82 },
          { name: 'Propanoic acid', f: 'C_2H_5COOH', mSalt: 96 },
          { name: 'Butanoic acid', f: 'C_3H_7COOH', mSalt: 110 },
          { name: 'Acrylic acid', f: 'CH_2=CHCOOH', mSalt: 94 },
          { name: 'Methacrylic acid', f: 'CH_2=C(CH_3)COOH', mSalt: 108 },
          { name: 'Benzoic acid', f: 'C_6H_5COOH', mSalt: 144 },
          { name: 'Pentanoic acid', f: 'C_4H_9COOH', mSalt: 124 },
        ][q]
        const nAcid = fmt(0.1 + p * 0.1, 1) // 0.1..1.0 mol
        const mSalt = fmt(Number(nAcid) * acids.mSalt, 1)
        out.push({
          id, code, grade, subject: 'hoa_hoc', topicId, topicTitle: 'Hóa học 11 · Carboxylic Acid + NaOH',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Hóa học 11 · Carboxylic acid',
          title: `Trung hòa ${nAcid} mol ${acids.name} bằng NaOH`,
          prompt: `Trung hòa hoàn toàn $${nAcid}\\text{ mol}$ carboxylic acid đơn chức **${acids.name}** ($\\text{${acids.f}}$) bằng dung dịch $\\text{NaOH}$ vừa đủ. Cô cạn dung dịch sau phản ứng thu được bao nhiêu **gam** muối khan (biết $M_{\\text{muối}} = ${acids.mSalt}$)?`,
          answer: mSalt, acceptedAnswers: acc(mSalt), unit: 'g',
          hint: 'Acid đơn chức phản ứng $\\text{NaOH}$ theo tỉ lệ $1:1 \\implies m_{\\text{muối}} = n\\cdot M_{\\text{muối}}$ (tăng $22\\text{ g/mol}$ so với acid).',
          solutionSteps: [
            `**Bước 1 (Tỉ lệ phản ứng 1:1):** $n_{\\text{muối}} = n_{\\text{acid}} = ${nAcid}\\text{ mol}$.`,
            `**Bước 2 (Tính khối lượng muối):** $m_{\\text{muối}} = ${nAcid}\\times ${acids.mSalt} = \\mathbf{${mSalt}\\text{ g}}$.`,
          ],
          quickTrick: 'Mẹo tăng giảm khối lượng: thay $1\\text{ H}$ bằng $1\\text{ Na}$ luôn tăng $23 - 1 = 22\\text{ g/mol}$!',
        })
      }
    } else {
      // GRADE 12 · TOPIC 2: ESTER, CARBOHYDRATE, AMINE & AMINO ACID/PEPTIDE
      if (mode === 0) {
        const esters = [
          { name: 'Methyl formate', f: 'HCOOCH_3', M: 60, mSalt: 68 },
          { name: 'Ethyl formate', f: 'HCOOC_2H_5', M: 74, mSalt: 68 },
          { name: 'Methyl acetate', f: 'CH_3COOCH_3', M: 74, mSalt: 82 },
          { name: 'Ethyl acetate', f: 'CH_3COOC_2H_5', M: 88, mSalt: 82 },
          { name: 'Propyl acetate', f: 'CH_3COOC_3H_7', M: 102, mSalt: 82 },
          { name: 'Methyl propionate', f: 'C_2H_5COOCH_3', M: 88, mSalt: 96 },
          { name: 'Ethyl propionate', f: 'C_2H_5COOC_2H_5', M: 102, mSalt: 96 },
          { name: 'Methyl acrylate', f: 'CH_2=CHCOOCH_3', M: 86, mSalt: 94 },
        ][q]
        const nE = fmt(0.1 + p * 0.1, 1) // 0.1..1.0 mol
        const mE = fmt(Number(nE) * esters.M, 1)
        const mSalt = fmt(Number(nE) * esters.mSalt, 1)
        out.push({
          id, code, grade, subject: 'hoa_hoc', topicId, topicTitle: 'Hóa học 12 · Xà phòng hóa Ester',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', isRealExam: i < 25,
          sourceTag: 'Hóa học 12 · Chương 1 Ester – Lipid',
          title: `Thủy phân ${mE} g ${esters.name} trong NaOH dư`,
          prompt: `Đun nóng $${mE}\\text{ g}$ ester **${esters.name}** ($\\text{${esters.f}}$, $M = ${esters.M}$) với dung dịch $\\text{NaOH}$ vừa đủ. Tính khối lượng muối khan ($M = ${esters.mSalt}$) thu được sau phản ứng (đơn vị: **gam**, làm tròn 1 chữ số).`,
          answer: mSalt, acceptedAnswers: acc(mSalt), unit: 'g',
          hint: 'Tính $n_{\\text{ester}} = m / M$, rồi $m_{\\text{muối}} = n_{\\text{ester}}\\cdot M_{\\text{muối}}$ (tỉ lệ $1:1$).',
          solutionSteps: [
            `**Bước 1 (Tính số mol ester):** $n = \\dfrac{${mE}}{${esters.M}} = ${nE}\\text{ mol}$.`,
            `**Bước 2 (Tính khối lượng muối $\\text{RCOONa}$):** $m_{\\text{muối}} = ${nE}\\times ${esters.mSalt} = \\mathbf{${mSalt}\\text{ g}}$.`,
          ],
          quickTrick: 'Đọc tên Ester luôn đọc đuôi $R\'$ trước rồi mới tới gốc acid $R\\text{COO}$!',
        })
      } else if (mode === 1) {
        const carb = [
          { name: 'Glucose', f: 'C_6H_{12}O_6', M: 180, ag: 2 },
          { name: 'Fructose', f: 'C_6H_{12}O_6', M: 180, ag: 2 },
          { name: 'Saccharose (sau thủy phân hoàn toàn)', f: 'C_{12}H_{22}O_{11}', M: 342, ag: 4 },
          { name: 'Maltose (sau thủy phân hoàn toàn)', f: 'C_{12}H_{22}O_{11}', M: 342, ag: 4 },
          { name: 'Glucose (H = 80%)', f: 'C_6H_{12}O_6', M: 180, ag: 1.6 },
          { name: 'Fructose (H = 90%)', f: 'C_6H_{12}O_6', M: 180, ag: 1.8 },
          { name: 'Saccharose (thủy phân H = 75%)', f: 'C_{12}H_{22}O_{11}', M: 342, ag: 3 },
          { name: 'Glucose (H = 75%)', f: 'C_6H_{12}O_6', M: 180, ag: 1.5 },
        ][q]
        const nC = fmt(0.05 + p * 0.05, 2) // 0.05..0.50 mol
        const mC = fmt(Number(nC) * carb.M, 1)
        const mAg = fmt(Number(nC) * carb.ag * 108, 2)
        out.push({
          id, code, grade, subject: 'hoa_hoc', topicId, topicTitle: 'Hóa học 12 · Tráng bạc Carbohydrate',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', isRealExam: i < 20,
          sourceTag: 'Hóa học 12 · Chương 2 Carbohydrate',
          title: `Tráng bạc ${mC} g ${carb.name}`,
          prompt: `Thực hiện phản ứng tráng bạc hoàn toàn với $${mC}\\text{ g}$ **${carb.name}** ($\\text{${carb.f}}$, $M = ${carb.M}$) bằng lượng dư $\\text{AgNO}_3/\\text{NH}_3$. Tính khối lượng bạc kim loại $\\text{Ag}$ ($M = 108$) thu được (đơn vị: **gam**, làm tròn 2 chữ số).`,
          answer: mAg, acceptedAnswers: acc(mAg), unit: 'g',
          hint: 'Glucose/Fructose tạo $2\\text{Ag}$; Saccharose/Maltose thủy phân thành 2 monosaccharide nên tạo tới $4\\text{Ag}$ (nhớ nhân hiệu suất nếu có)!',
          solutionSteps: [
            `**Bước 1 (Tính số mol carbohydrate):** $n = \\dfrac{${mC}}{${carb.M}} = ${nC}\\text{ mol}$.`,
            `**Bước 2 (Tính số mol & khối lượng $\\text{Ag}$):** $n_{\\text{Ag}} = ${carb.ag}\\times ${nC} = ${fmt(Number(nC) * carb.ag, 3)}\\text{ mol} \\implies m_{\\text{Ag}} = \\mathbf{${mAg}\\text{ g}}$.`,
          ],
          quickTrick: 'Bẫy hay thi: **Saccharose** KHÔNG tráng bạc trực tiếp, chỉ tráng bạc SAU KHI thủy phân ($\\to 4\\text{Ag}$)!',
        })
      } else if (mode === 2) {
        const mGluc = 18 * (p + 1) // 18..180 g => 0.1..1.0 mol
        const H = 55 + q * 5 // 55..90%
        const nEth = (mGluc / 180) * 2 * (H / 100)
        const mEth = fmt(nEth * 46, 2)
        out.push({
          id, code, grade, subject: 'hoa_hoc', topicId, topicTitle: 'Hóa học 12 · Lên men Glucose tạo Ethanol',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', isRealExam: i < 20,
          sourceTag: 'Hóa học 12 · Lên men rượu có hiệu suất',
          title: `Lên men ${mGluc} g Glucose (H = ${H}%)`,
          prompt: `Lên men $${mGluc}\\text{ g}$ **glucose** ($\\text{C}_6\\text{H}_{12}\\text{O}_6$, $M = 180$) thành **ethanol** ($\\text{C}_2\\text{H}_5\\text{OH}$, $M = 46$) với hiệu suất $H = ${H}\\%$. Tính khối lượng ethanol thu được (đơn vị: **gam**, làm tròn 2 chữ số).`,
          answer: mEth, acceptedAnswers: acc(mEth), unit: 'g',
          hint: '$1\\text{ Glucose} \\to 2\\text{ Ethanol} + 2\\text{ CO}_2 \\implies n_{\\text{ethanol}} = 2\\cdot n_{\\text{glucose}}\\cdot H\\%$.',
          solutionSteps: [
            `**Bước 1 (Tính số mol glucose & ethanol):** $n_{\\text{gluc}} = \\dfrac{${mGluc}}{180} = ${fmt(mGluc / 180, 1)}\\text{ mol} \\implies n_{\\text{ethanol}} = 2\\cdot ${fmt(mGluc / 180, 1)}\\cdot ${H}\\% = ${fmt(nEth, 3)}\\text{ mol}$.`,
            `**Bước 2 (Nhân $M = 46$):** $m_{\\text{ethanol}} = ${fmt(nEth, 3)}\\times 46 = \\mathbf{${mEth}\\text{ g}}$.`,
          ],
          quickTrick: 'Luôn nhớ hệ số **2** trước $\\text{C}_2\\text{H}_5\\text{OH}$ và **2** trước $\\text{CO}_2$!',
        })
      } else if (mode === 3) {
        const amines = [
          { name: 'Methylamine', f: 'CH_3NH_2', M: 31 },
          { name: 'Ethylamine', f: 'C_2H_5NH_2', M: 45 },
          { name: 'Dimethylamine', f: '(CH_3)_2NH', M: 45 },
          { name: 'Propylamine', f: 'C_3H_7NH_2', M: 59 },
          { name: 'Trimethylamine', f: '(CH_3)_3N', M: 59 },
          { name: 'Butylamine', f: 'C_4H_9NH_2', M: 73 },
          { name: 'Aniline', f: 'C_6H_5NH_2', M: 93 },
          { name: 'Benzylamine', f: 'C_6H_5CH_2NH_2', M: 107 },
        ][q]
        const nAm = fmt(0.1 + p * 0.1, 1) // 0.1..1.0 mol
        const mAm = fmt(Number(nAm) * amines.M, 1)
        const mSalt = fmt(Number(nAm) * (amines.M + 36.5), 2)
        out.push({
          id, code, grade, subject: 'hoa_hoc', topicId, topicTitle: 'Hóa học 12 · Amine tác dụng HCl',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Hóa học 12 · Chương 3 Hợp chất chứa Nitrogen',
          title: `Cho ${mAm} g ${amines.name} tác dụng HCl dư`,
          prompt: `Cho $${mAm}\\text{ g}$ amine đơn chức **${amines.name}** ($\\text{${amines.f}}$, $M = ${amines.M}$) tác dụng hoàn toàn với dung dịch $\\text{HCl}$ dư. Tính khối lượng muối ammonium chloride thu được sau khi cô cạn (đơn vị: **gam**, làm tròn 2 chữ số).`,
          answer: mSalt, acceptedAnswers: acc(mSalt), unit: 'g',
          hint: 'Bảo toàn khối lượng cực nhanh: $m_{\\text{muối}} = m_{\\text{amine}} + 36{,}5\\cdot n_{\\text{amine}}$!',
          solutionSteps: [
            `**Bước 1 (Tính số mol amine):** $n = \\dfrac{${mAm}}{${amines.M}} = ${nAm}\\text{ mol}$.`,
            `**Bước 2 (Bảo toàn khối lượng):** $m_{\\text{muối}} = ${mAm} + 36{,}5\\times ${nAm} = \\mathbf{${mSalt}\\text{ g}}$.`,
          ],
          quickTrick: 'Amine đơn chức + HCl cộng thẳng vào không tách nước nên $m_{\\text{muối}} = m_{\\text{amine}} + m_{\\text{HCl}}$!',
        })
      } else {
        const aas = [
          { name: 'Glycine (Gly)', M: 75 },
          { name: 'Alanine (Ala)', M: 89 },
          { name: 'Valine (Val)', M: 117 },
          { name: 'Leucine (Leu)', M: 131 },
          { name: 'Phenylalanine (Phe)', M: 165 },
          { name: 'Serine (Ser)', M: 105 },
          { name: 'Gly–Ala (dipeptide)', M: 146 },
          { name: 'Gly–Gly (dipeptide)', M: 132 },
        ][q]
        const isDipep = q >= 6
        const nSub = fmt(0.1 + p * 0.1, 1) // 0.1..1.0 mol
        const mSub = fmt(Number(nSub) * aas.M, 1)
        const nNaOH = isDipep ? Number(nSub) * 2 : Number(nSub)
        const mSalt = fmt(Number(mSub) + nNaOH * 40 - Number(nSub) * 18, 2)
        out.push({
          id, code, grade, subject: 'hoa_hoc', topicId, topicTitle: 'Hóa học 12 · Amino Acid & Peptide + NaOH',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', isRealExam: i < 20,
          sourceTag: 'Hóa học 12 · Amino acid – Peptide',
          title: `Cho ${mSub} g ${aas.name} tác dụng NaOH vừa đủ`,
          prompt: `Cho $${mSub}\\text{ g}$ **${aas.name}** ($M = ${aas.M}$) tác dụng hoàn toàn với dung dịch $\\text{NaOH}$ vừa đủ. Tính tổng khối lượng muối khan thu được sau khi cô cạn (đơn vị: **gam**, làm tròn 2 chữ số).`,
          answer: mSalt, acceptedAnswers: acc(mSalt), unit: 'g',
          hint: isDipep
            ? 'Dipeptide tác dụng với **$2\\text{ NaOH}$** và chỉ tách ra **$1\\text{ H}_2\\text{O}$**! Bảo toàn KL: $m_{\\text{muối}} = m_{\\text{pep}} + 40\\cdot 2n - 18\\cdot n$.'
            : 'Amino acid 1 nhóm $-\\text{COOH}$ tác dụng $1\\text{ NaOH}$ tách $1\\text{ H}_2\\text{O}$: $m_{\\text{muối}} = m_{\\text{aa}} + 22\\cdot n$.',
          solutionSteps: [
            `**Bước 1 (Tính số mol chất đầu):** $n = \\dfrac{${mSub}}{${aas.M}} = ${nSub}\\text{ mol} \\implies n_{\\text{NaOH}} = ${fmt(nNaOH, 1)}\\text{ mol},\\; n_{\\text{H}_2\\text{O}} = ${nSub}\\text{ mol}$.`,
            `**Bước 2 (Bảo toàn khối lượng):** $m_{\\text{muối}} = ${mSub} + 40\\cdot ${fmt(nNaOH, 1)} - 18\\cdot ${nSub} = \\mathbf{${mSalt}\\text{ g}}$.`,
          ],
          quickTrick: 'BẪY PEPTIDE ĐỀ TN THPT: Thủy phân peptide mạch hở trong $\\text{NaOH}$ luôn chỉ sinh đúng **$1\\text{ H}_2\\text{O}$** cho mỗi mol peptide!',
        })
      }
    }
  }
}

function buildThptBiology(grade: 10 | 11 | 12, out: MasterProblem[]) {
  // TOPIC 1 (400 = 5 × 80, grid 10 × 8)
  for (let i = 0; i < 400; i++) {
    const mode = i % 5
    const t = Math.floor(i / 5)
    const p = t % 10
    const q = Math.floor(t / 10)
    const id = `l${grade}-sinh1-${pad3(i + 1)}`
    const code = `L${grade}-SH-${pad3(i + 1)}`
    const topicId = `ms-l${grade}-sinh-1`

    if (grade === 10) {
      if (mode === 0) {
        const nGluc = 2 + p * 2 // 2..20 phân tử
        const atpPer = [30, 32, 31, 33, 34, 35, 36, 38][q]
        const total = nGluc * atpPer
        out.push({
          id, code, grade, subject: 'sinh_hoc', topicId, topicTitle: 'Sinh học 10 · Hô hấp tế bào & ATP',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Sinh học 10 · Chuyển hóa năng lượng tế bào',
          title: `Tổng số ATP từ ${nGluc} phân tử Glucose (${atpPer} ATP/phân tử)`,
          prompt: `Trong một mô tế bào nhân thực, quá trình hô hấp hiếu khí hoàn toàn $1$ phân tử glucose tạo ra khoảng $${atpPer}$ phân tử ATP. Hỏi khi oxi hóa hoàn toàn $${nGluc}$ phân tử glucose sẽ tạo ra bao nhiêu phân tử **ATP**?`,
          answer: String(total), unit: 'ATP',
          hint: 'Nhân số phân tử glucose với hiệu suất ATP mỗi phân tử.',
          solutionSteps: [
            '**Bước 1 (Công thức hô hấp tế bào):** $\\text{Tổng ATP} = n_{\\text{glucose}} \\times (\\text{ATP/glucose})$.',
            `**Bước 2 (Thay số):** $${nGluc} \\times ${atpPer} = \\mathbf{${total}}$ phân tử ATP.`,
          ],
          quickTrick: 'SGK Sinh 10 mới tính trung bình $30 - 32$ ATP cho $1$ phân tử glucose hô hấp hiếu khí!',
        })
      } else if (mode === 1) {
        const a = 2 + p // 2..11 tế bào
        const k = 2 + q // 2..9 lần nguyên phân
        const cells = a * 2 ** k
        out.push({
          id, code, grade, subject: 'sinh_hoc', topicId, topicTitle: 'Sinh học 10 · Nguyên phân tạo tế bào con',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Sinh học 10 · Chu kì tế bào & Nguyên phân',
          title: `${a} tế bào nguyên phân ${k} lần`,
          prompt: `Có $${a}$ tế bào sinh dưỡng cùng nguyên phân liên tiếp $${k}$ lần. Tính tổng số **tế bào con** thu được sau $${k}$ lần nguyên phân.`,
          answer: String(cells), unit: 'tế bào',
          hint: 'Số tế bào con $= a\\cdot 2^k$.',
          solutionSteps: [
            '**Bước 1 (Công thức nguyên phân):** $\\text{Số tế bào con} = a\\cdot 2^k$.',
            `**Bước 2 (Thay số):** $${a}\\times 2^{${k}} = \\mathbf{${cells}}$ tế bào.`,
          ],
          quickTrick: 'Tế bào con $= a\\cdot 2^k$; số thoi phân bào $= a\\cdot(2^k - 1)$!',
        })
      } else if (mode === 2) {
        const twoN = [8, 14, 16, 20, 24, 32, 40, 46][q]
        const k = 1 + (p % 5) // wait: p = 0..9 => use a = 1 + Math.floor(p/5) and k = 2 + (p%5) so all 80 (twoN, a, k) unique!
        const a = 1 + Math.floor(p / 5) // 1 or 2
        const kTimes = 2 + (p % 5) // 2..6
        const nstEnv = a * twoN * (2 ** kTimes - 1)
        out.push({
          id, code, grade, subject: 'sinh_hoc', topicId, topicTitle: 'Sinh học 10 · NST môi trường cung cấp',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Sinh học 10 · Bài tập Nguyên phân',
          title: `NST môi trường cấp (${a} TB, 2n = ${twoN}, nguyên phân ${kTimes} lần)`,
          prompt: `Một loài có bộ nhiễm sắc thể lưỡng bội $2n = ${twoN}$. Có $${a}$ tế bào sinh dưỡng của loài tiến hành nguyên phân liên tiếp $${kTimes}$ lần. Tính tổng số **NST đơn** môi trường nội bào đã cung cấp.`,
          answer: String(nstEnv), unit: 'NST',
          hint: 'Công thức chuẩn: $N_{\\text{mt}} = a\\cdot 2n\\cdot (2^k - 1)$ (phải trừ $1$ tế bào ban đầu!).',
          solutionSteps: [
            '**Bước 1 (Công thức NST môi trường cung cấp):** $N_{\\text{mt}} = a\\cdot 2n\\cdot(2^k - 1)$.',
            `**Bước 2 (Thay số):** $${a}\\times ${twoN}\\times (2^{${kTimes}} - 1) = ${a * twoN}\\times ${2 ** kTimes - 1} = \\mathbf{${nstEnv}}$ NST.`,
          ],
          quickTrick: 'Cực hay quên trừ $1$: nhớ $(2^k - 1)$ vì tế bào mẹ đã có sẵn $2n$ NST!',
        })
        void k
      } else if (mode === 3) {
        const n0 = (p + 1) * 100 // 100..1000 vi khuẩn
        const gMin = 20 // thời gian thế hệ 20 phút
        const tMin = (2 + q) * 20 // 40..180 phút => k = 2..9 lần phân chia
        const kDiv = tMin / gMin
        const nt = n0 * 2 ** kDiv
        out.push({
          id, code, grade, subject: 'sinh_hoc', topicId, topicTitle: 'Sinh học 10 · Sinh trưởng Vi sinh vật',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Sinh học 10 · Thời gian thế hệ g',
          title: `Nuôi cấy ${n0} vi khuẩn E. coli trong ${tMin} phút (g = ${gMin} phút)`,
          prompt: `Nuôi cấy ban đầu $N_0 = ${n0}$ tế bào vi khuẩn *E. coli* có thời gian thế hệ $g = ${gMin}$ phút trong điều kiện tối ưu. Tính số lượng tế bào vi khuẩn có được sau $t = ${tMin}$ phút.`,
          answer: String(nt), unit: 'tế bào',
          hint: 'Tính số lần phân chia $n = \\dfrac{t}{g}$, sau đó dùng $N_t = N_0\\cdot 2^n$.',
          solutionSteps: [
            `**Bước 1 (Số lần phân chia):** $n = \\dfrac{t}{g} = \\dfrac{${tMin}}{${gMin}} = ${kDiv}$ lần.`,
            `**Bước 2 (Số vi khuẩn sau $t$ phút):** $N_t = ${n0}\\cdot 2^{${kDiv}} = \\mathbf{${nt}}$ tế bào.`,
          ],
          quickTrick: 'Luôn kiểm tra đơn vị thời gian $t$ và $g$ (phút hoặc giờ) giống hệt nhau trước khi chia!',
        })
      } else {
        const co2Mol = 6 * (p + 1) // 6..60 mol CO2
        const H = 50 + q * 5 // 50..85%
        const mGluc = fmt((co2Mol / 6) * 180 * (H / 100), 1)
        out.push({
          id, code, grade, subject: 'sinh_hoc', topicId, topicTitle: 'Sinh học 10 · Quang hợp tổng hợp Glucose',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Sinh học 10 · Phương trình Quang hợp',
          title: `Quang hợp từ ${co2Mol} mol CO₂ (H = ${H}%)`,
          prompt: `Theo phương trình tổng quát của quang hợp ($6\\text{CO}_2 + 6\\text{H}_2\\text{O} \\to \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2$), nếu cây hấp thụ $${co2Mol}\\text{ mol}$ $\\text{CO}_2$ với hiệu suất chuyển hóa thành glucose đạt $${H}\\%$, hãy tính khối lượng **glucose** ($M = 180$) tạo thành (đơn vị: **gam**).`,
          answer: mGluc, acceptedAnswers: acc(mGluc), unit: 'g',
          hint: 'Cứ $6\\text{ mol CO}_2$ tạo $1\\text{ mol Glucose}$ ($180\\text{ g}$), nhớ nhân hiệu suất $H\\%$.',
          solutionSteps: [
            `**Bước 1 (Số mol glucose thực tế):** $n_{\\text{gluc}} = \\dfrac{${co2Mol}}{6}\\times ${H}\\% = ${fmt((co2Mol / 6) * (H / 100), 2)}\\text{ mol}$.`,
            `**Bước 2 (Tính khối lượng glucose):** $m = ${fmt((co2Mol / 6) * (H / 100), 2)}\\times 180 = \\mathbf{${mGluc}\\text{ g}}$.`,
          ],
          quickTrick: 'Tỉ lệ vàng quang hợp: $6\\text{ CO}_2 \\to 1\\text{ Glucose} + 6\\text{ O}_2$!',
        })
      }
    } else if (grade === 11) {
      if (mode === 0) {
        const vStroke = 60 + p * 5 // 60..105 mL/nhịp
        const bpm = 60 + q * 5 // 60..95 nhịp/phút
        const qL = fmt((vStroke * bpm) / 1000, 2)
        out.push({
          id, code, grade, subject: 'sinh_hoc', topicId, topicTitle: 'Sinh học 11 · Lưu lượng tim (Hệ tuần hoàn)',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Sinh học 11 · Tuần hoàn ở động vật',
          title: `Lưu lượng tim (V = ${vStroke} mL/nhịp, f = ${bpm} nhịp/phút)`,
          prompt: `Mỗi lần tâm thất trái co bóp đẩy vào động mạch chủ một lượng máu $V = ${vStroke}\\text{ mL}$. Biết nhịp tim của người này là $f = ${bpm}$ nhịp/phút. Tính **lưu lượng tim** (lượng máu tim bơm trong $1$ phút) theo đơn vị **lít/phút** (làm tròn 2 chữ số).`,
          answer: qL, acceptedAnswers: acc(qL), unit: 'lít/phút',
          hint: '$Q = V_{\\text{tâm thu}}\\cdot f$ (mL/phút), sau đó chia $1000$ sang lít/phút.',
          solutionSteps: [
            `**Bước 1 (Tính theo mL/phút):** $Q = ${vStroke}\\times ${bpm} = ${vStroke * bpm}\\text{ mL/phút}$.`,
            `**Bước 2 (Đổi sang lít/phút):** $Q = \\dfrac{${vStroke * bpm}}{1000} = \\mathbf{${qL}\\text{ lít/phút}}$.`,
          ],
          quickTrick: 'Người trưởng thành lúc nghỉ có lưu lượng tim trung bình khoảng $5\\text{ lít/phút}$!',
        })
      } else if (mode === 1) {
        const sCm = 40 + p * 10 // 40..130 cm
        const vMs = [20, 25, 40, 50, 80, 100, 120, 125][q] // m/s (sợi có bao myelin)
        const tMs = fmt(((sCm / 100) / vMs) * 1000, 2)
        out.push({
          id, code, grade, subject: 'sinh_hoc', topicId, topicTitle: 'Sinh học 11 · Tốc độ lan truyền xung thần kinh',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Sinh học 11 · Cảm ứng ở động vật',
          title: `Thời gian xung thần kinh đi ${sCm} cm (v = ${vMs} m/s)`,
          prompt: `Trên một sợi trục thần kinh có bao myelin, xung thần kinh lan truyền nhảy cóc với vận tốc $v = ${vMs}\\text{ m/s}$. Tính thời gian để xung thần kinh truyền qua đoạn sợi trục dài $s = ${sCm}\\text{ cm}$ theo đơn vị **mili-giây (ms)** (làm tròn 2 chữ số).`,
          answer: tMs, acceptedAnswers: acc(tMs), unit: 'ms',
          hint: 'Đổi $s$ sang mét ($\\text{cm}/100$), tính $t = s/v$ (giây) rồi nhân $1000$ đổi sang ms.',
          solutionSteps: [
            `**Bước 1 (Đổi chiều dài sang mét):** $s = ${fmt(sCm / 100, 2)}\\text{ m}$.`,
            `**Bước 2 (Tính thời gian & đổi ms):** $t = \\dfrac{${fmt(sCm / 100, 2)}}{${vMs}}\\times 1000 = \\mathbf{${tMs}\\text{ ms}}$.`,
          ],
          quickTrick: 'Sợi thần kinh **có bao myelin** truyền kiểu nhảy cóc cực nhanh (lên tới $100\\text{ m/s}$)!',
        })
      } else if (mode === 2) {
        const trans = 250 + p * 25 // 250..475 g nước / 1g chất khô
        const dryG = 40 + q * 10 // 40..110 g chất khô
        const waterKg = fmt((trans * dryG) / 1000, 2)
        out.push({
          id, code, grade, subject: 'sinh_hoc', topicId, topicTitle: 'Sinh học 11 · Hệ số thoát hơi nước thực vật',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Sinh học 11 · Trao đổi nước thực vật',
          title: `Lượng nước cần tạo ${dryG} g chất khô (hệ số ${trans})`,
          prompt: `Một giống cây trồng có hệ số thoát hơi nước là $${trans}$ (tức để tổng hợp $1\\text{ g}$ chất khô cần thoát $${trans}\\text{ g}$ nước). Để tạo ra $${dryG}\\text{ g}$ chất khô, cây cần hút và thoát bao nhiêu **kg** nước (làm tròn 2 chữ số)?`,
          answer: waterKg, acceptedAnswers: acc(waterKg), unit: 'kg',
          hint: 'Lấy hệ số thoát hơi nước nhân khối lượng chất khô (ra gam) rồi chia $1000$ đổi sang kg.',
          solutionSteps: [
            `**Bước 1 (Tính khối lượng nước theo gam):** $m_{\\text{nước}} = ${trans}\\times ${dryG} = ${trans * dryG}\\text{ g}$.`,
            `**Bước 2 (Đổi sang kg):** $m_{\\text{nước}} = \\dfrac{${trans * dryG}}{1000} = \\mathbf{${waterKg}\\text{ kg}}$.`,
          ],
          quickTrick: 'Thực vật C4 có hệ số thoát hơi nước thấp hơn nhiều so với thực vật C3 nên chịu hạn tốt hơn!',
        })
      } else if (mode === 3) {
        const areaM2 = 10 + p * 5 // 10..55 m2 diện tích lá
        const rate = 2 + q * 0.5 // 2.0..5.5 g/m2/ngày
        const days = 10
        const yieldG = fmt(areaM2 * rate * days, 1)
        out.push({
          id, code, grade, subject: 'sinh_hoc', topicId, topicTitle: 'Sinh học 11 · Năng suất sinh học Quang hợp',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Sinh học 11 · Quang hợp ở thực vật',
          title: `Chất khô tích lũy từ ${areaM2} m² lá trong ${days} ngày`,
          prompt: `Một luống cây rau có tổng diện tích lá $S = ${areaM2}\\text{ m}^2$ với năng suất quang hợp thuần đạt $${rate}\\text{ g/m}^2\\text{/ngày}$. Tính tổng khối lượng chất khô tích lũy được sau $${days}$ ngày (đơn vị: **gam**).`,
          answer: yieldG, acceptedAnswers: acc(yieldG), unit: 'g',
          hint: 'Năng suất sinh học $= S \\times \\text{Năng suất thuần} \\times \\text{Số ngày}$.',
          solutionSteps: [
            '**Bước 1 (Công thức năng suất sinh học):** $m = S \\cdot N_{\\text{thuần}} \\cdot t$.',
            `**Bước 2 (Thay số):** $m = ${areaM2}\\times ${rate}\\times ${days} = \\mathbf{${yieldG}\\text{ g}}$.`,
          ],
          quickTrick: 'Tăng diện tích lá hợp lí (mật độ gieo trồng vừa đủ ánh sáng) là chìa khóa tăng năng suất!',
        })
      } else {
        const respRate = 12 + p // 12..21 nhịp thở/phút
        const tidalMl = 400 + q * 50 // 400..750 mL
        const ventL = fmt((respRate * tidalMl) / 1000, 2)
        out.push({
          id, code, grade, subject: 'sinh_hoc', topicId, topicTitle: 'Sinh học 11 · Thông khí phổi (Hô hấp động vật)',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Sinh học 11 · Hô hấp ở động vật',
          title: `Thông khí phổi/phút (${respRate} nhịp/phút, ${tidalMl} mL/nhịp)`,
          prompt: `Một người hít thở đều với nhịp thở $${respRate}$ lần/phút, mỗi lần hít vào lượng khí lưu thông $V = ${tidalMl}\\text{ mL}$. Tính **tổng lượng khí thông qua phổi trong $1$ phút** theo đơn vị **lít/phút** (làm tròn 2 chữ số).`,
          answer: ventL, acceptedAnswers: acc(ventL), unit: 'lít/phút',
          hint: 'Thông khí phổi/phút $=$ Nhịp thở $\\times V_{\\text{lưu thông}}$ (nhớ chia $1000$ đổi sang lít).',
          solutionSteps: [
            `**Bước 1 (Tính theo mL/phút):** $${respRate}\\times ${tidalMl} = ${respRate * tidalMl}\\text{ mL/phút}$.`,
            `**Bước 2 (Đổi sang lít/phút):** $\\dfrac{${respRate * tidalMl}}{1000} = \\mathbf{${ventL}\\text{ lít/phút}}$.`,
          ],
          quickTrick: 'Thở sâu và chậm giúp trao đổi khí hiệu quả hơn thở nông và gấp vì giảm tỉ lệ khoảng chết!',
        })
      }
    } else {
      // GRADE 12 · TOPIC 1: DI TRUYỀN PHÂN TỬ (ADN, PHIÊN MÃ, DỊCH MÃ, ĐỘT BIẾN)
      if (mode === 0) {
        const N = 1200 + p * 200 + q * 2400 // 1200..19800, all 80 unique!
        const L = Math.round((N / 2) * 3.4)
        out.push({
          id, code, grade, subject: 'sinh_hoc', topicId, topicTitle: 'Sinh học 12 · Chiều dài phân tử ADN',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', isRealExam: i < 20,
          sourceTag: 'Sinh học 12 · Chương 1 Di truyền phân tử',
          title: `Tính chiều dài gen có N = ${N} nucleotide`,
          prompt: `Một gen cấu trúc ở sinh vật nhân sơ có tổng số $N = ${N}$ nucleotide. Tính chiều dài $L$ của gen theo đơn vị **Angstrom ($\\text{\\AA}$)**.`,
          answer: String(L), unit: 'Å',
          hint: 'Công thức chiều dài gen: $L = \\dfrac{N}{2}\\cdot 3{,}4\\,\\text{\\AA}$.',
          solutionSteps: [
            '**Bước 1 (Công thức chiều dài ADN):** $L = \\dfrac{N}{2}\\cdot 3{,}4\\,\\text{\\AA}$.',
            `**Bước 2 (Thay số):** $L = \\dfrac{${N}}{2}\\times 3{,}4 = \\mathbf{${L}\\,\\text{\\AA}}$.`,
          ],
          quickTrick: 'Nhớ $1\\,\\mu\\text{m} = 10^4\\,\\text{\\AA}$ nếu đề yêu cầu đổi sang micromét!',
        })
      } else if (mode === 1) {
        const A = 300 + p * 50 // 300..750
        const G = 400 + q * 60 // 400..820
        const N = 2 * A + 2 * G
        const H = 2 * A + 3 * G
        out.push({
          id, code, grade, subject: 'sinh_hoc', topicId, topicTitle: 'Sinh học 12 · Giải nhanh G = H − N',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', isRealExam: i < 20,
          sourceTag: 'Sinh học 12 · Hệ phương trình ADN',
          title: `Tìm số nucleotide loại G (N = ${N}, H = ${H})`,
          prompt: `Một gen có tổng số $N = ${N}$ nucleotide và tổng số liên kết hydrogen là $H = ${H}$. Tính số nucleotide loại **Guanine ($G$)** của gen này.`,
          answer: String(G), unit: 'nucleotide',
          hint: 'Từ $N = 2A + 2G$ và $H = 2A + 3G$, trừ vế theo vế ra ngay 1 dòng: **$G = H - N$**!',
          solutionSteps: [
            '**Bước 1 (Mẹo trừ hệ 3 giây Thầy Hịp):** Lấy $(2A + 3G) - (2A + 2G)$ ta rút ngay $G = H - N$.',
            `**Bước 2 (Thay số):** $G = ${H} - ${N} = \\mathbf{${G}}$ nucleotide.`,
          ],
          quickTrick: 'Công thức vàng đề thi TN THPT: **$G = C = H - N$**!',
        })
      } else if (mode === 2) {
        const a = 1 + q // 1..8 phân tử ADN ban đầu
        const k = 2 + (p % 5) // wait: p=0..9 => make k = 2..6 for p=0..4 and ask total vs new? Better: a = 1..8 (q) and k = 2..11? 2^11 = 2048 super clean!
        const kRep = 2 + p // 2..11 lần nhân đôi
        const newDna = a * (2 ** kRep - 2)
        out.push({
          id, code, grade, subject: 'sinh_hoc', topicId, topicTitle: 'Sinh học 12 · Tái bản ADN bán bảo toàn',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', isRealExam: i < 20,
          sourceTag: 'Sinh học 12 · Thí nghiệm Meselson–Stahl (¹⁵N / ¹⁴N)',
          title: `${a} ADN (¹⁵N) nhân đôi ${kRep} lần trong môi trường ¹⁴N`,
          prompt: `Có $${a}$ phân tử ADN mạch kép (đều chứa toàn bộ $^{15}\\text{N}$) tiến hành nhân đôi liên tiếp $${kRep}$ lần trong môi trường chỉ chứa $^{14}\\text{N}$. Hỏi sau $${kRep}$ lần nhân đôi tạo ra bao nhiêu phân tử ADN con **chỉ chứa hoàn toàn $^{14}\\text{N}$**?`,
          answer: String(newDna), unit: 'phân tử',
          hint: 'Mỗi phân tử ADN ban đầu có $2$ mạch cũ đi vào $2$ ADN con lai $\\implies$ số ADN hoàn toàn mới $= a\\cdot(2^k - 2)$.',
          solutionSteps: [
            `**Bước 1 (Tổng số ADN con):** $${a}\\cdot 2^{${kRep}} = ${a * 2 ** kRep}$ phân tử.`,
            `**Bước 2 (Trừ $2a$ phân tử mang mạch cũ $^{15}\\text{N}$):** $${a}\\cdot(2^{${kRep}} - 2) = \\mathbf{${newDna}}$ phân tử.`,
          ],
          quickTrick: 'Nguyên tắc bán bảo toàn: dù nhân đôi bao nhiêu lần, mỗi ADN gốc luôn chỉ giữ lại đúng **2** phân tử lai!',
        })
        void k
      } else if (mode === 3) {
        const N = 900 + p * 180 + q * 2100 // all divisible by 6 (180*9=1620 < 2100 -> 80 strictly unique!)
        const aa = N / 6 - 2
        out.push({
          id, code, grade, subject: 'sinh_hoc', topicId, topicTitle: 'Sinh học 12 · Dịch mã & Chuỗi Polypeptide',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Sinh học 12 · Phiên mã – Dịch mã',
          title: `Số axit amin chuỗi polypeptide hoàn chỉnh (N = ${N})`,
          prompt: `Một gen không phân mảnh có $N = ${N}$ nucleotide tiến hành phiên mã và dịch mã. Tính số **axit amin** có trong một chuỗi polypeptide **hoàn chỉnh** (không tính aa mở đầu và bộ ba kết thúc).`,
          answer: String(aa), unit: 'axit amin',
          hint: 'Công thức chuẩn: $\\text{aa hoàn chỉnh} = \\dfrac{N}{6} - 2$.',
          solutionSteps: [
            `**Bước 1 (Tính tổng số bộ ba trên mARN):** $\\dfrac{N}{6} = \\dfrac{${N}}{6} = ${N / 6}$ bộ ba.`,
            `**Bước 2 (Trừ mã kết thúc và aa mở đầu):** $${N / 6} - 2 = \\mathbf{${aa}}$ axit amin.`,
          ],
          quickTrick: 'Phân biệt kỹ: **môi trường cung cấp** $= N/6 - 1$; **chuỗi hoàn chỉnh** $= N/6 - 2$!',
        })
      } else {
        const twoN = [8, 12, 14, 16, 20, 24, 38, 46][q]
        const muts: Array<{ label: string; expr: string; fn: (n2: number) => number }> = [
          { label: 'thể ba nhiễm ($2n + 1$)', expr: '2n + 1', fn: (x) => x + 1 },
          { label: 'thể một nhiễm ($2n - 1$)', expr: '2n - 1', fn: (x) => x - 1 },
          { label: 'thể không nhiễm ($2n - 2$)', expr: '2n - 2', fn: (x) => x - 2 },
          { label: 'thể bốn nhiễm ($2n + 2$)', expr: '2n + 2', fn: (x) => x + 2 },
          { label: 'thể ba nhiễm kép ($2n + 1 + 1$)', expr: '2n + 2', fn: (x) => x + 2 },
          { label: 'thể tam bội ($3n$)', expr: '3n', fn: (x) => (x / 2) * 3 },
          { label: 'thể tứ bội ($4n$)', expr: '4n', fn: (x) => x * 2 },
          { label: 'thể ngũ bội ($5n$)', expr: '5n', fn: (x) => (x / 2) * 5 },
          { label: 'thể lục bội ($6n$)', expr: '6n', fn: (x) => x * 3 },
          { label: 'thể đơn bội ($n$)', expr: 'n', fn: (x) => x / 2 },
        ]
        const mut = muts[p]
        const ans = mut.fn(twoN)
        out.push({
          id, code, grade, subject: 'sinh_hoc', topicId, topicTitle: 'Sinh học 12 · Đột biến số lượng NST',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Sinh học 12 · Lệch bội & Đa bội',
          title: `Số NST trong tế bào sinh dưỡng ${mut.expr} (2n = ${twoN})`,
          prompt: `Một loài thực vật có bộ nhiễm sắc thể lưỡng bội $2n = ${twoN}$. Xác định số lượng NST trong một tế bào sinh dưỡng của **${mut.label}**.`,
          answer: String(ans), unit: 'NST',
          hint: `Từ $2n = ${twoN}$ suy ra $n = ${twoN / 2}$, rồi thay trực tiếp vào công thức $${mut.expr}$.`,
          solutionSteps: [
            `**Bước 1 (Tính bộ đơn bội $n$):** $n = \\dfrac{2n}{2} = ${twoN / 2}$.`,
            `**Bước 2 (Tính số NST của ${mut.label}):** $${mut.expr} = \\mathbf{${ans}}$ NST.`,
          ],
          quickTrick: 'Phân biệt **Thể ba** ($2n + 1$, lệch bội) với **Thể tam bội** ($3n$, đa bội)!',
        })
      }
    }
  }

  // TOPIC 2 (400 = 5 × 80, grid 10 × 8)
  for (let i = 0; i < 400; i++) {
    const mode = i % 5
    const t = Math.floor(i / 5)
    const p = t % 10
    const q = Math.floor(t / 10)
    const id = `l${grade}-sinh2-${pad3(i + 1)}`
    const code = `L${grade}-SH-${pad3(401 + i)}`
    const topicId = `ms-l${grade}-sinh-2`

    if (grade === 10) {
      if (mode === 0) {
        const a = 5 + p * 5 // 5..50 tế bào
        const isMale = q % 2 === 0
        const species = ['ruồi giấm', 'đậu Hà Lan', 'ngô', 'lúa nước', 'chuột', 'thỏ', 'gà', 'cá chép'][q]
        const gametes = isMale ? a * 4 : a
        out.push({
          id, code, grade, subject: 'sinh_hoc', topicId, topicTitle: 'Sinh học 10 · Giảm phân tạo giao tử',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Sinh học 10 · Giảm phân',
          title: `${a} tế bào sinh ${isMale ? 'tinh' : 'trứng'} ở ${species} giảm phân`,
          prompt: `Ở loài **${species}**, có $${a}$ tế bào **sinh ${isMale ? 'tinh' : 'trứng'}** tiến hành giảm phân bình thường tạo giao tử. Hỏi tạo ra tất cả bao nhiêu **${isMale ? 'tinh trùng' : 'tế bào trứng'}**?`,
          answer: String(gametes), unit: isMale ? 'tinh trùng' : 'trứng',
          hint: 'Nhớ quy tắc vàng: $1$ TB sinh tinh $\\to 4$ tinh trùng; $1$ TB sinh trứng $\\to 1$ trứng ($+ 3$ thể cực bị tiêu biến)!',
          solutionSteps: [
            isMale
              ? '**Bước 1 (Quy tắc tạo tinh trùng):** $1$ tế bào sinh tinh giảm phân tạo $4$ tinh trùng.'
              : '**Bước 1 (Quy tắc tạo trứng):** $1$ tế bào sinh trứng giảm phân chỉ tạo $1$ trứng (và $3$ thể cực).',
            `**Bước 2 (Tính tổng giao tử):** $${a}\\times ${isMale ? 4 : 1} = \\mathbf{${gametes}}$ ${isMale ? 'tinh trùng' : 'trứng'}.`,
          ],
          quickTrick: 'Bẫy hay sai: $1$ tế bào sinh trứng chỉ tạo **1** trứng (không phải 4)!',
        })
      } else if (mode === 1) {
        const g1 = 6 + p // 6..15 giờ
        const sP = 4 + q // 4..11 giờ
        const g2 = 3
        const mP = 1
        const total = g1 + sP + g2 + mP
        out.push({
          id, code, grade, subject: 'sinh_hoc', topicId, topicTitle: 'Sinh học 10 · Thời gian Chu kì tế bào',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Sinh học 10 · Kì trung gian & Pha M',
          title: `Tổng thời gian chu kì tế bào (G₁=${g1}h, S=${sP}h, G₂=${g2}h, M=${mP}h)`,
          prompt: `Một dòng tế bào động vật có thời gian các pha trong chu kì tế bào lần lượt là: $G_1 = ${g1}$ giờ, $S = ${sP}$ giờ, $G_2 = ${g2}$ giờ và pha phân bào $M = ${mP}$ giờ. Tính **tổng thời gian $1$ chu kì tế bào** (đơn vị: **giờ**).`,
          answer: String(total), unit: 'giờ',
          hint: 'Chu kì tế bào gồm kì trung gian ($G_1 + S + G_2$) cộng pha phân bào $M$.',
          solutionSteps: [
            '**Bước 1 (Cấu trúc chu kì tế bào):** $T = t_{G_1} + t_S + t_{G_2} + t_M$.',
            `**Bước 2 (Cộng thời gian):** $T = ${g1} + ${sP} + ${g2} + ${mP} = \\mathbf{${total}}$ giờ.`,
          ],
          quickTrick: 'Kì trung gian ($G_1 + S + G_2$) luôn chiếm phần lớn thời gian chu kì; ADN nhân đôi ở pha **S**!',
        })
      } else if (mode === 2) {
        const a = 2 + p // 2..11
        const k = 2 + q // 2..9
        const spindles = a * (2 ** k - 1)
        out.push({
          id, code, grade, subject: 'sinh_hoc', topicId, topicTitle: 'Sinh học 10 · Số thoi phân bào hình thành',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Sinh học 10 · Bài tập Nguyên phân',
          title: `Số thoi phân bào (${a} tế bào nguyên phân ${k} lần)`,
          prompt: `Có $${a}$ tế bào sinh dưỡng tiến hành nguyên phân liên tiếp $${k}$ lần. Tính tổng số **thoi phân bào** đã được hình thành (và phá hủy) trong suốt quá trình đó.`,
          answer: String(spindles), unit: 'thoi',
          hint: 'Tổng số lượt phân bào (số thoi phân bào) $= a\\cdot(2^k - 1)$.',
          solutionSteps: [
            '**Bước 1 (Công thức số thoi phân bào):** $\\text{Số thoi} = a\\cdot(2^k - 1)$.',
            `**Bước 2 (Thay số):** $${a}\\cdot(2^{${k}} - 1) = \\mathbf{${spindles}}$ thoi phân bào.`,
          ],
          quickTrick: 'Mỗi lần $1$ tế bào tách làm $2$ cần đúng $1$ thoi phân bào → số thoi bằng số tế bào tăng thêm $a(2^k - 1)$!',
        })
      } else if (mode === 3) {
        const twoN = [8, 12, 14, 16, 20, 24, 38, 46][q]
        const nCells = 2 + p // 2..11 tế bào ở kì giữa
        const chromatids = nCells * twoN * 2
        out.push({
          id, code, grade, subject: 'sinh_hoc', topicId, topicTitle: 'Sinh học 10 · Chromatid ở kì giữa nguyên phân',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Sinh học 10 · Diễn biến NST qua các kì',
          title: `Đếm số chromatid ở kì giữa (${nCells} tế bào, 2n = ${twoN})`,
          prompt: `Quan sát tiêu bản có $${nCells}$ tế bào sinh dưỡng (bộ NST $2n = ${twoN}$) đều đang ở **kì giữa của nguyên phân**. Hỏi trong $${nCells}$ tế bào này có tổng cộng bao nhiêu **chromatid**?`,
          answer: String(chromatids), unit: 'chromatid',
          hint: 'Ở kì giữa nguyên phân, mỗi tế bào có $2n$ NST kép $\\implies 4n$ chromatid!',
          solutionSteps: [
            `**Bước 1 (Trong 1 tế bào kì giữa):** Có $2n = ${twoN}$ NST kép, mỗi NST kép gồm $2$ chromatid $\\implies ${twoN * 2}$ chromatid.`,
            `**Bước 2 (Nhân cho $${nCells}$ tế bào):** $${nCells}\\times ${twoN * 2} = \\mathbf{${chromatids}}$ chromatid.`,
          ],
          quickTrick: 'Kì giữa: $4n$ chromatid; Kì sau: $0$ chromatid (vì đã tách thành $4n$ NST đơn)!',
        })
      } else {
        const nGluc = 5 + p * 5 // 5..50 mol glucose
        const H = 60 + q * 5 // 60..95%
        const mLactic = fmt(nGluc * 2 * 90 * (H / 100), 1)
        out.push({
          id, code, grade, subject: 'sinh_hoc', topicId, topicTitle: 'Sinh học 10 · Lên men Lactic vi sinh vật',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Sinh học 10 · Công nghệ vi sinh vật',
          title: `Lên men lactic ${nGluc} mol Glucose (H = ${H}%)`,
          prompt: `Vi khuẩn lactic lên men $${nGluc}\\text{ mol}$ glucose thành lactic acid ($\\text{C}_6\\text{H}_{12}\\text{O}_6 \\to 2\\text{C}_3\\text{H}_6\\text{O}_3$, $M = 90$) với hiệu suất $H = ${H}\\%$. Tính khối lượng **lactic acid** thu được (đơn vị: **gam**).`,
          answer: mLactic, acceptedAnswers: acc(mLactic), unit: 'g',
          hint: '$1\\text{ mol Glucose} \\to 2\\text{ mol Lactic acid}$ ($M = 90$), nhớ nhân hiệu suất $H\\%$.',
          solutionSteps: [
            `**Bước 1 (Số mol lactic acid):** $n = 2\\times ${nGluc}\\times ${H}\\% = ${fmt(nGluc * 2 * (H / 100), 2)}\\text{ mol}$.`,
            `**Bước 2 (Tính khối lượng):** $m = ${fmt(nGluc * 2 * (H / 100), 2)}\\times 90 = \\mathbf{${mLactic}\\text{ g}}$.`,
          ],
          quickTrick: 'Lên men lactic đồng hình không sinh khí $\\text{CO}_2$ và chỉ tạo $2\\text{ ATP/glucose}$!',
        })
      }
    } else if (grade === 11) {
      if (mode === 0) {
        const twoN = [12, 14, 16, 18, 20, 24, 28, 36][q]
        const askEndosperm = p % 2 === 1
        const plants = ['lúa', 'ngô', 'đậu tương', 'cà chua', 'dưa hấu', 'xoài', 'bưởi', 'nhãn', 'điều', 'cà phê'][p]
        const ans = askEndosperm ? (twoN / 2) * 3 : twoN
        out.push({
          id, code, grade, subject: 'sinh_hoc', topicId, topicTitle: 'Sinh học 11 · Thụ tinh kép ở Thực vật có hoa',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Sinh học 11 · Sinh sản hữu tính ở thực vật',
          title: `Bộ NST tế bào ${askEndosperm ? 'nội nhũ (3n)' : 'phôi (2n)'} cây ${plants} (2n = ${twoN})`,
          prompt: `Ở loài thực vật hạt kín **${plants}** có bộ nhiễm sắc thể lưỡng bội $2n = ${twoN}$. Sau quá trình thụ tinh kép bình thường, xác định số NST trong một tế bào **${askEndosperm ? 'nội nhũ (3n)' : 'hợp tử / phôi (2n)'}** của hạt.`,
          answer: String(ans), unit: 'NST',
          hint: 'Thụ tinh kép: Tinh tử 1 ($n$) + Trứng ($n$) $\\to$ Hợp tử/Phôi ($2n$); Tinh tử 2 ($n$) + Nhân cực ($2n$) $\\to$ Nội nhũ ($3n$)!',
          solutionSteps: [
            `**Bước 1 (Tìm bộ đơn bội $n$):** $n = \\dfrac{${twoN}}{2} = ${twoN / 2}$.`,
            askEndosperm
              ? `**Bước 2 (Tính bộ NST nội nhũ $3n$):** $3n = 3\\times ${twoN / 2} = \\mathbf{${ans}}$ NST.`
              : `**Bước 2 (Bộ NST phôi $2n$):** $2n = \\mathbf{${ans}}$ NST.`,
          ],
          quickTrick: 'Thụ tinh kép chỉ có ở thực vật hạt kín (có hoa): Phôi $= 2n$, Nội nhũ $= 3n$!',
        })
      } else if (mode === 1) {
        const totalSeeds = 100 + p * 50 // 100..550 hạt
        const germPct = 60 + q * 5 // 60..95%
        const germCount = Math.round((totalSeeds * germPct) / 100)
        out.push({
          id, code, grade, subject: 'sinh_hoc', topicId, topicTitle: 'Sinh học 11 · Tỉ lệ nảy mầm hạt giống',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Sinh học 11 · Sinh trưởng & Phát triển thực vật',
          title: `Ươm ${totalSeeds} hạt giống (tỉ lệ nảy mầm ${germPct}%)`,
          prompt: `Một nông trại gieo thử nghiệm $${totalSeeds}$ hạt giống rau sạch có tỉ lệ nảy mầm đạt $${germPct}\\%$. Hỏi có bao nhiêu hạt **nảy mầm thành công**?`,
          answer: String(germCount), unit: 'hạt',
          hint: 'Số hạt nảy mầm $= \\text{Tổng số hạt} \\times \\text{Tỉ lệ nảy mầm}$.',
          solutionSteps: [
            '**Bước 1 (Công thức tỉ lệ nảy mầm):** $N_{\\text{nảy mầm}} = N_{\\text{gieo}}\\times \\%$.',
            `**Bước 2 (Thay số):** $${totalSeeds}\\times ${germPct}\\% = \\mathbf{${germCount}}$ hạt.`,
          ],
          quickTrick: 'Hormone Gibberellin (GA) kích thích phá ngủ và tăng tỉ lệ nảy mầm của hạt!',
        })
      } else if (mode === 2) {
        const sAorta = 3 + (q % 4) // cm2
        const vAorta = 30 + p * 4 // 30..66 cm/s
        const multArea = 400 + Math.floor(q / 4) * 200 // 400 or 600 lần -> total capillary area
        const vCap = fmt(vAorta / multArea, 4)
        out.push({
          id, code, grade, subject: 'sinh_hoc', topicId, topicTitle: 'Sinh học 11 · Vận tốc máu trong hệ mạch',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Sinh học 11 · Huyết áp & Vận tốc máu',
          title: `Vận tốc máu ở mao mạch (v_ĐM = ${vAorta} cm/s, S gấp ${multArea} lần)`,
          prompt: `Máu chảy trong động mạch chủ (tiết diện $${sAorta}\\text{ cm}^2$) với vận tốc $v_1 = ${vAorta}\\text{ cm/s}$. Biết tổng tiết diện hệ thống mao mạch lớn gấp $${multArea}$ lần tiết diện động mạch chủ. Tính **vận tốc máu chảy trong mao mạch** (đơn vị: **cm/s**, làm tròn 4 chữ số).`,
          answer: vCap, acceptedAnswers: acc(vCap), unit: 'cm/s',
          hint: 'Vận tốc máu tỉ lệ nghịch với tổng tiết diện mạch: $v_1 S_1 = v_2 S_2 \\implies v_2 = \\dfrac{v_1}{\\text{Hệ số gấp tiết diện}}$.',
          solutionSteps: [
            '**Bước 1 (Quy luật dòng chảy hệ mạch):** $v_1 S_1 = v_2 S_2$.',
            `**Bước 2 (Tính vận tốc ở mao mạch):** $v_2 = \\dfrac{${vAorta}}{${multArea}} = \\mathbf{${vCap}\\text{ cm/s}}$.`,
          ],
          quickTrick: 'Máu chảy **chậm nhất ở mao mạch** giúp có đủ thời gian trao đổi chất với tế bào!',
        })
      } else if (mode === 3) {
        const h0 = 10 + p * 2 // 10..28 cm
        const rate = fmt(1.2 + q * 0.4, 1) // 1.2..4.0 cm/tuần
        const weeks = 5
        const hNew = fmt(h0 + Number(rate) * weeks, 1)
        out.push({
          id, code, grade, subject: 'sinh_hoc', topicId, topicTitle: 'Sinh học 11 · Sinh trưởng sơ cấp ở Thực vật',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Sinh học 11 · Mô phân sinh đỉnh',
          title: `Chiều cao cây sau ${weeks} tuần (h₀ = ${h0} cm, tăng ${rate} cm/tuần)`,
          prompt: `Một cây non ban đầu cao $h_0 = ${h0}\\text{ cm}$. Nhờ hoạt động của mô phân sinh đỉnh, mỗi tuần cây cao thêm trung bình $${rate}\\text{ cm}$. Tính chiều cao của cây sau $${weeks}$ tuần (đơn vị: **cm**).`,
          answer: hNew, acceptedAnswers: acc(hNew), unit: 'cm',
          hint: 'Chiều cao sau $t$ tuần $= h_0 + \\text{Tốc độ tăng}\\times t$.',
          solutionSteps: [
            `**Bước 1 (Phần cao thêm sau $${weeks}$ tuần):** $${rate}\\times ${weeks} = ${fmt(Number(rate) * weeks, 1)}\\text{ cm}$.`,
            `**Bước 2 (Cộng chiều cao ban đầu):** $h = ${h0} + ${fmt(Number(rate) * weeks, 1)} = \\mathbf{${hNew}\\text{ cm}}$.`,
          ],
          quickTrick: 'Mô phân sinh đỉnh làm cây dài/cao ra (sinh trưởng sơ cấp); mô phân sinh bên làm thân to ra (thứ cấp)!',
        })
      } else {
        const gluc = 100 + p * 10 // mg/dL
        const target = 90 - q * 2 // 90..76 mg/dL
        const diff = gluc - target
        out.push({
          id, code, grade, subject: 'sinh_hoc', topicId, topicTitle: 'Sinh học 11 · Cân bằng nội môi & Đường huyết',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Sinh học 11 · Điều hòa nồng độ Glucose máu',
          title: `Điều hòa đường huyết từ ${gluc} mg/dL về ${target} mg/dL`,
          prompt: `Sau bữa ăn, nồng độ glucose trong máu một người tăng lên mức $${gluc}\\text{ mg/dL}$. Tuyến tụy tiết hormone insulin giúp chuyển hóa bớt glucose thành glycogen dự trữ ở gan để đưa đường huyết trở về mức ổn định $${target}\\text{ mg/dL}$. Hỏi nồng độ glucose máu đã giảm đi bao nhiêu **mg/dL**?`,
          answer: String(diff), unit: 'mg/dL',
          hint: 'Tính độ giảm nồng độ glucose $= C_{\\text{sau ăn}} - C_{\\text{ổn định}}$.',
          solutionSteps: [
            '**Bước 1 (Cơ chế điều hòa nội môi):** Insulin làm hạ đường huyết; Glucagon làm tăng đường huyết.',
            `**Bước 2 (Tính độ giảm):** $${gluc} - ${target} = \\mathbf{${diff}\\text{ mg/dL}}$.`,
          ],
          quickTrick: 'Nhớ cặp hormone đối kháng ở tuyến tụy: **Insulin (giảm đường)** >< **Glucagon (tăng đường)**!',
        })
      }
    } else {
      // GRADE 12 · TOPIC 2: HOÁN VỊ GEN, HARDY–WEINBERG, MENDEL, ĐA ALEN & SINH THÁI
      if (mode === 0) {
        const f = 8 + p * 4 // 8, 12, 16, ..., 44%
        const genotypes = [
          { kg: '\\dfrac{AB}{ab}', ask: '\\underline{Ab}', isHv: true },
          { kg: '\\dfrac{AB}{ab}', ask: '\\underline{AB}', isHv: false },
          { kg: '\\dfrac{Ab}{aB}', ask: '\\underline{AB}', isHv: true },
          { kg: '\\dfrac{Ab}{aB}', ask: '\\underline{Ab}', isHv: false },
          { kg: '\\dfrac{BD}{bd}', ask: '\\underline{Bd}', isHv: true },
          { kg: '\\dfrac{BD}{bd}', ask: '\\underline{bd}', isHv: false },
          { kg: '\\dfrac{De}{dE}', ask: '\\underline{de}', isHv: true },
          { kg: '\\dfrac{De}{dE}', ask: '\\underline{De}', isHv: false },
        ][q]
        const ans = genotypes.isHv ? f / 2 : (100 - f) / 2
        out.push({
          id, code, grade, subject: 'sinh_hoc', topicId, topicTitle: 'Sinh học 12 · Hoán vị gen (Công thức f/2)',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', isRealExam: i < 25,
          sourceTag: 'Sinh học 12 · Chương 2 Di truyền NST',
          title: `Tính tỉ lệ giao tử ${genotypes.isHv ? 'hoán vị' : 'liên kết'} (f = ${f}%)`,
          prompt: `Cơ thể có kiểu gen $${genotypes.kg}$ giảm phân có hoán vị gen với tần số $f = ${f}\\%$. Tính tỉ lệ phần trăm (%) của loại giao tử **$${genotypes.ask}$** (${genotypes.isHv ? 'giao tử hoán vị' : 'giao tử liên kết'}, chỉ ghi số).`,
          answer: String(ans), unit: '%',
          hint: genotypes.isHv ? 'Giao tử hoán vị $= \\dfrac{f}{2}$.' : 'Giao tử liên kết $= \\dfrac{100\\% - f}{2} = 50\\% - \\dfrac{f}{2}$.',
          solutionSteps: [
            genotypes.isHv
              ? `**Bước 1 (Nhận diện giao tử hoán vị):** $${genotypes.ask}$ là giao tử hoán vị $\\implies \\dfrac{f}{2}$.`
              : `**Bước 1 (Nhận diện giao tử liên kết):** $${genotypes.ask}$ là giao tử liên kết $\\implies \\dfrac{100\\% - f}{2}$.`,
            `**Bước 2 (Thay $f = ${f}\\%$):** Kết quả là **${ans}%**.`,
          ],
          quickTrick: 'Luôn chia đôi $f$ (hoán vị $= f/2$, liên kết $= 50\\% - f/2$)!',
        })
      } else if (mode === 1) {
        const qVal = fmt(0.1 + q * 0.1, 1) // 0.1..0.8
        const pVal = fmt(1 - Number(qVal), 1)
        const Npop = 500 + p * 500 // 500..5000 cá thể -> (qVal, Npop) gives 80 unique problems!
        const aaPct = Math.round(Number(qVal) * Number(qVal) * 100)
        const hetCount = Math.round(Npop * 2 * Number(pVal) * Number(qVal))
        out.push({
          id, code, grade, subject: 'sinh_hoc', topicId, topicTitle: 'Sinh học 12 · Quần thể Hardy–Weinberg',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', isRealExam: i < 25,
          sourceTag: 'Sinh học 12 · Di truyền Quần thể',
          title: `Quần thể ${Npop} cá thể có ${aaPct}% kiểu hình lặn — Tính số cá thể Aa`,
          prompt: `Một quần thể gồm $N = ${Npop}$ cá thể đang ở trạng thái cân bằng di truyền Hardy–Weinberg, trong đó kiểu hình lặn ($aa$) chiếm $${aaPct}\\%$. Tính **số cá thể mang kiểu gen dị hợp $Aa$** trong quần thể này.`,
          answer: String(hetCount), unit: 'cá thể',
          hint: 'Tính $q = \\sqrt{\\text{tỉ lệ } aa}$, $p = 1 - q$, tỉ lệ $Aa = 2pq$, rồi nhân với tổng $N$.',
          solutionSteps: [
            `**Bước 1 (Tìm $q$ và $p$):** $q = \\sqrt{${fmt(aaPct / 100, 2)}} = ${qVal} \\implies p = 1 - ${qVal} = ${pVal}$.`,
            `**Bước 2 (Tính số cá thể dị hợp $Aa$):** $Aa = 2pq\\cdot N = 2\\cdot ${pVal}\\cdot ${qVal}\\cdot ${Npop} = \\mathbf{${hetCount}}$ cá thể.`,
          ],
          quickTrick: 'Trong quần thể cân bằng Hardy–Weinberg, luôn lấy căn bậc 2 của tỉ lệ đồng hợp lặn $aa$ đầu tiên!',
        })
      } else if (mode === 2) {
        // 80 unique Mendel multi-gene crosses! 10 parents P1 x 8 parents P2? Even cleaner: 8 cross types × 10 offspring counts (N)!
        const crosses = [
          { p: 'AaBb \\times AaBb', ratio: 9 / 16, label: 'trội cả 2 tính trạng ($A\\_B\\_$)', frac: '\\frac{9}{16}' },
          { p: 'AaBb \\times AaBb', ratio: 1 / 16, label: 'lặn cả 2 tính trạng ($aabb$)', frac: '\\frac{1}{16}' },
          { p: 'AaBb \\times AaBb', ratio: 3 / 16, label: 'trội A, lặn B ($A\\_bb$)', frac: '\\frac{3}{16}' },
          { p: 'AaBb \\times aabb', ratio: 1 / 4, label: 'trội cả 2 tính trạng ($AaBb$)', frac: '\\frac{1}{4}' },
          { p: 'AaBb \\times Aabb', ratio: 3 / 8, label: 'trội cả 2 tính trạng ($A\\_Bb$)', frac: '\\frac{3}{8}' },
          { p: 'AaBb \\times Aabb', ratio: 1 / 8, label: 'lặn cả 2 tính trạng ($aabb$)', frac: '\\frac{1}{8}' },
          { p: 'AaBbDd \\times aabbdd', ratio: 1 / 8, label: 'trội cả 3 tính trạng ($AaBbDd$)', frac: '\\frac{1}{8}' },
          { p: 'AaBbDd \\times AaBbDd', ratio: 1 / 64, label: 'lặn cả 3 tính trạng ($aabbdd$)', frac: '\\frac{1}{64}' },
        ][q]
        const nF1 = 640 * (p + 1) // 640..6400 cây con (chia hết sạch cho 16, 8, 4, 64!)
        const count = Math.round(nF1 * crosses.ratio)
        out.push({
          id, code, grade, subject: 'sinh_hoc', topicId, topicTitle: 'Sinh học 12 · Quy luật phân li độc lập Mendel',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', isRealExam: i < 20,
          sourceTag: 'Sinh học 12 · Tách cặp tính trạng Mendel',
          title: `Phép lai ${crosses.p.replaceAll('\\times', '×')} thu ${nF1} cây F₁`,
          prompt: `Cho phép lai các gen phân li độc lập, trội hoàn toàn: $P: ${crosses.p}$. Thu được đời con $F_1$ gồm $${nF1}$ cá thể. Theo lí thuyết, có bao nhiêu cá thể mang kiểu hình **${crosses.label}**?`,
          answer: String(count), unit: 'cá thể',
          hint: `Tách riêng từng cặp tính trạng rồi nhân xác suất được tỉ lệ $${crosses.frac}$, sau đó nhân với $${nF1}$.`,
          solutionSteps: [
            `**Bước 1 (Tách cặp gen & nhân xác suất):** Tỉ lệ kiểu hình ${crosses.label} là $${crosses.frac}$.`,
            `**Bước 2 (Tính số cá thể ở $F_1$):** $${nF1}\\times ${crosses.frac} = \\mathbf{${count}}$ cá thể.`,
          ],
          quickTrick: 'Không bao giờ vẽ khung Punnett 16 hay 64 ô — cứ tách riêng từng cặp gen rồi nhân xác suất!',
        })
      } else if (mode === 3) {
        // Đa alen trên NST thường: 2 gen phân li độc lập (gen 1 có a alen, gen 2 có b alen) => 10 × 8 = 80 unique pairs!
        const n1 = 2 + p // 2..11 alen
        const n2 = 2 + q // 2..9 alen
        const kg1 = (n1 * (n1 + 1)) / 2
        const kg2 = (n2 * (n2 + 1)) / 2
        const totalKg = kg1 * kg2
        out.push({
          id, code, grade, subject: 'sinh_hoc', topicId, topicTitle: 'Sinh học 12 · Số kiểu gen tối đa (Đa alen)',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: 'Sinh học 12 · Đếm kiểu gen quần thể',
          title: `2 gen phân li độc lập (${n1} alen và ${n2} alen trên NST thường)`,
          prompt: `Xét hai gen nằm trên hai cặp NST thường khác nhau: gen thứ nhất có $${n1}$ alen và gen thứ hai có $${n2}$ alen. Hỏi trong quần thể có tối đa bao nhiêu loại **kiểu gen** đồng thời về cả hai gen này?`,
          answer: String(totalKg), unit: 'kiểu gen',
          hint: 'Mỗi gen có $\\dfrac{n(n+1)}{2}$ kiểu gen; hai gen trên 2 cặp NST khác nhau thì **nhân** hai kết quả lại!',
          solutionSteps: [
            `**Bước 1 (Tính số kiểu gen từng gen):** Gen 1 có $\\dfrac{${n1}\\cdot ${n1 + 1}}{2} = ${kg1}$; Gen 2 có $\\dfrac{${n2}\\cdot ${n2 + 1}}{2} = ${kg2}$.`,
            `**Bước 2 (Nhân hai gen độc lập):** $${kg1}\\times ${kg2} = \\mathbf{${totalKg}}$ kiểu gen.`,
          ],
          quickTrick: 'Trên 2 cặp NST khác nhau $\\to$ **Nhân** $\\dfrac{n_1(n_1+1)}{2}\\cdot\\dfrac{n_2(n_2+1)}{2}$; cùng 1 NST $\\to \\dfrac{n_1 n_2(n_1 n_2 + 1)}{2}$!',
        })
      } else {
        const e1 = 100000 * (p + 1) // 100k..1000k kcal bậc 1
        const eff = 6 + q * 2 // 6..20% hiệu suất sinh thái
        const e2 = Math.round(e1 * (eff / 100))
        out.push({
          id, code, grade, subject: 'sinh_hoc', topicId, topicTitle: 'Sinh học 12 · Hiệu suất Sinh thái',
          difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', isRealExam: i < 20,
          sourceTag: 'Sinh học 12 · Sinh thái học & Dòng năng lượng',
          title: `Năng lượng bậc dinh dưỡng cấp 2 (E₁ = ${e1} kcal, H = ${eff}%)`,
          prompt: `Trong một hệ sinh thái đồng cỏ, sinh vật sản xuất (bậc dinh dưỡng cấp 1) tích lũy được năng lượng $E_1 = ${e1}\\text{ kcal}$. Biết hiệu suất sinh thái giữa bậc dinh dưỡng cấp 2 so với bậc cấp 1 là $H = ${eff}\\%$. Tính năng lượng tích lũy ở **bậc dinh dưỡng cấp 2** (đơn vị: **kcal**).`,
          answer: String(e2), unit: 'kcal',
          hint: 'Hiệu suất sinh thái $H = \\dfrac{E_{n+1}}{E_n}\\cdot 100\\% \\implies E_2 = E_1\\cdot H\\%$.',
          solutionSteps: [
            '**Bước 1 (Công thức hiệu suất sinh thái):** $E_2 = E_1\\cdot H\\%$.',
            `**Bước 2 (Thay số):** $E_2 = ${e1}\\times ${eff}\\% = \\mathbf{${e2}\\text{ kcal}}$.`,
          ],
          quickTrick: 'Qua mỗi bậc dinh dưỡng, khoảng $90\\%$ năng lượng bị thất thoát (hô hấp, tỏa nhiệt), chỉ còn khoảng $10\\%$ truyền lên bậc trên!',
        })
      }
    }
  }
}

function buildThptMultiSubject(grade: 10 | 11 | 12): MasterProblem[] {
  const out: MasterProblem[] = []
  out.push(...buildSecondaryLiterature(grade, 800))
  out.push(...buildSecondaryEnglish(grade, 800))
  buildThptPhysics(grade, out)
  buildThptChemistry(grade, out)
  buildThptBiology(grade, out)
  return out
}

const CACHE: Partial<Record<MasterGrade, MasterProblem[]>> = {}

export function getMultiSubjectBank(grade: MasterGrade): MasterProblem[] {
  if (CACHE[grade]) return CACHE[grade]!
  let res: MasterProblem[]
  if (grade <= 5) res = buildPrimaryHumanities(grade as 1 | 2 | 3 | 4 | 5)
  else if (grade <= 9) res = buildThcsMultiSubject(grade as 6 | 7 | 8 | 9)
  else res = buildThptMultiSubject(grade as 10 | 11 | 12)
  CACHE[grade] = res
  return res
}
