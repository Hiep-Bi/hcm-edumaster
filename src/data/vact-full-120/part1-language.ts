import type { CognitiveLevel } from '@/types/domain'
import type { ExamQuestion, McqOptionKey } from '@/types/exam'
import {
  buildSecondaryEnglish,
  buildSecondaryLiterature,
} from '@/data/master-bank/multi-subject-humanities'

export type VactExamIndex = 0 | 1 | 2 | 3 | 4

function makeVactMcq(params: {
  examId: string
  order: number
  sectionIndex: number
  sectionLabel: string
  topicTag: string
  cognitiveLevel: CognitiveLevel
  promptMd: string
  options: [string, string, string, string]
  answerKey: McqOptionKey
  solutionMd: string
  quickTipMd?: string
  irtDifficulty: number
  stimulusMd?: string
}): ExamQuestion {
  return {
    id: `${params.examId}-q${params.order}`,
    examId: params.examId,
    sectionIndex: params.sectionIndex,
    sectionLabel: params.sectionLabel,
    questionOrder: params.order,
    questionType: 'MCQ',
    cognitiveLevel: params.cognitiveLevel,
    topicTag: params.topicTag,
    stimulusMd: params.stimulusMd,
    promptMd: params.promptMd,
    options: [
      { key: 'A', textMd: params.options[0] },
      { key: 'B', textMd: params.options[1] },
      { key: 'C', textMd: params.options[2] },
      { key: 'D', textMd: params.options[3] },
    ],
    correctAnswer: { key: params.answerKey },
    maxScore: 10,
    irtDifficulty: params.irtDifficulty,
    scoringRule: {
      mode: 'VACT_IRT',
      baseWeight: 1,
      irtDifficulty: params.irtDifficulty,
      irtDiscrimination: 1.25,
    },
    solutionMd: params.solutionMd,
    quickTipMd: params.quickTipMd,
  }
}

function rotateOptions(
  correct: string,
  wrongs: [string, string, string],
  seed: number,
): { options: [string, string, string, string]; key: McqOptionKey } {
  const keys: McqOptionKey[] = ['A', 'B', 'C', 'D']
  const base = [correct, wrongs[0], wrongs[1], wrongs[2]]
  const pos = ((seed % 4) + 4) % 4
  const rotated = [0, 1, 2, 3].map((i) => base[(i - pos + 4) % 4]) as [
    string,
    string,
    string,
    string,
  ]
  return { options: rotated, key: keys[pos] }
}

// =========================================================================
// 25 CÂU CHUYÊN BIỆT LỊCH SỬ VĂN HỌC & LỖI CÂU TIẾNG VIỆT CHUẨN ĐGNL V-ACT
// (5 đề × 5 câu = 25 câu độc lập 100%)
// =========================================================================
interface StandaloneSeed {
  topic: string
  cog: CognitiveLevel
  q: string
  ok: string
  bad: [string, string, string]
  sol: string
  tip: string
  b: number
}

const VACT_VI_SPECIAL_25: StandaloneSeed[] = [
  // Đề 1 (0..4)
  {
    topic: 'Văn học dân gian Việt Nam',
    cog: 'BIET',
    q: 'Thể loại nào trong văn học dân gian Việt Nam thường kể về các vị thần sáng tạo thiên nhiên, vũ trụ và phản ánh nhận thức sơ khai của người cổ đại?',
    ok: 'Thần thoại',
    bad: ['Truyền thuyết', 'Truyện cổ tích', 'Truyện ngụ ngôn'],
    sol: '**Thần thoại** (*Thần Trụ Trời, Thần Sét, Nữ thần Mặt Trời và Mặt Trăng*) giải thích nguồn gốc vũ trụ và hiện tượng tự nhiên bằng trí tưởng tượng kỳ ảo sơ khai.',
    tip: 'Phân biệt nhanh: **Thần thoại** = sáng tạo vũ trụ; **Truyền thuyết** = nhân vật/sự kiện lịch sử; **Cổ tích** = số phận con người đời thường.',
    b: -0.7,
  },
  {
    topic: 'Văn học trung đại Việt Nam',
    cog: 'HIEU',
    q: 'Tư tưởng nhân nghĩa của Nguyễn Trãi trong *Bình Ngô đại cáo* («Việc nhân nghĩa cốt ở yên dân / Quân điếu phạt trước lo trừ bạo») có điểm mới mẻ cốt lõi nào so với Nho giáo truyền thống?',
    ok: 'Gắn chặt nhân nghĩa với lợi ích của nhân dân ("yên dân") và sự nghiệp chống ngoại xâm bảo vệ độc lập dân tộc.',
    bad: [
      'Chỉ giới hạn nhân nghĩa trong quan hệ trung quân giữa bề tôi với nhà vua.',
      'Phủ nhận hoàn toàn vai trò của lễ giáo và trật tự xã hội đương thời.',
      'Xem nhân nghĩa là phép tu tâm thoát tục, xa lánh việc đời.',
    ],
    sol: 'Nguyễn Trãi tiếp thu nhân nghĩa Nho giáo nhưng nâng lên tầm cao dân tộc: lấy **yên dân** làm gốc và **trừ bạo** (đuổi giặc Minh xâm lược) làm phương thức thực hiện.',
    tip: 'Từ khóa vàng khi hỏi về Nguyễn Trãi trong ĐGNL: **Nhân nghĩa = Yên dân + Trừ bạo (chống ngoại xâm)**.',
    b: -0.2,
  },
  {
    topic: 'Chính tả & Dùng từ Tiếng Việt',
    cog: 'BIET',
    q: 'Dòng nào dưới đây gồm toàn các từ viết **ĐÚNG** chính tả Tiếng Việt?',
    ok: 'trau chuốt, sáp nhập, chỉn chu, bàng hoàng',
    bad: [
      'chau chuốt, sát nhập, chỉnh chu, bàng hoàng',
      'trau chuốt, sát nhập, chỉn chu, bàn hoàng',
      'trau truốt, sáp nhập, chỉnh chu, bàng hoàng',
    ],
    sol: 'Các dạng đúng chuẩn từ điển Tiếng Việt: **trau chuốt** (tr/ch), **sáp nhập** (không phải sát nhập), **chỉn chu** (không phải chỉnh chu), **bàng hoàng**.',
    tip: '3 từ bẫy kinh điển nhất trong đề V-ACT ĐHQG-HCM: **sáp nhập**, **chỉn chu**, **xoay xở**!',
    b: -0.4,
  },
  {
    topic: 'Phát hiện lỗi câu Tiếng Việt',
    cog: 'HIEU',
    q: 'Câu *«Bằng sự nỗ lực không ngừng nghỉ trong suốt ba năm học phổ thông đã giúp Minh đạt điểm tuyệt đối phần Tư duy khoa học.»* mắc lỗi ngữ pháp nào?',
    ok: 'Thiếu chủ ngữ do mở đầu bằng giới từ "Bằng" biến cụm danh từ thành trạng ngữ.',
    bad: [
      'Thiếu vị ngữ chỉ hành động chính của câu.',
      'Dùng sai quan hệ từ chỉ nguyên nhân – kết quả.',
      'Lỗi quy chiếu sai đối tượng của định ngữ.',
    ],
    sol: 'Cụm *«Bằng sự nỗ lực... phổ thông»* là **trạng ngữ chỉ phương tiện**, theo sau là vị ngữ *«đã giúp Minh...»* → câu khuyết hoàn toàn chủ ngữ. Cách sửa: bỏ từ *«Bằng»* hoặc thay *«đã giúp»* bằng *«Minh đã đạt...»*.',
    tip: 'Mẹo 3 giây: Đầu câu có **Qua / Bằng / Với / Từ / Thông qua...** + sau đó gặp ngay **đã / làm cho / giúp...** → chắc chắn **THIẾU CHỦ NGỮ**!',
    b: 0.1,
  },
  {
    topic: 'Logic ngữ nghĩa trong câu',
    cog: 'VAN_DUNG',
    q: 'Câu nào sau đây mắc lỗi **sai logic ngữ nghĩa** (đồng đẳng hóa các khái niệm không cùng cấp độ)?',
    ok: 'Trong thư viện trường em có rất nhiều sách báo, tạp chí và các tác phẩm của nhà văn Nam Cao.',
    bad: [
      'Thư viện trường vừa bổ sung hàng trăm đầu sách tham khảo Toán, Vật lí và Hóa học.',
      'Nam Cao là nhà văn hiện thực xuất sắc với lối miêu tả tâm lí nhân vật sắc sảo.',
      'Học sinh có thể mượn sách in tại quầy hoặc tra cứu tài liệu số trên hệ thống trực tuyến.',
    ],
    sol: '*«Tác phẩm của nhà văn Nam Cao»* vốn đã nằm trong phạm trù *«sách»*, nên liệt kê ngang hàng bằng từ *«và»* tạo ra lỗi đồng đẳng hóa khái niệm bao hàm – bị bao hàm.',
    tip: 'Khi thấy phép liệt kê `A, B và C`: kiểm tra ngay xem `C` có phải là tập con của `A` không!',
    b: 0.5,
  },

  // Đề 2 (5..9)
  {
    topic: 'Thơ Mới & Văn học hiện đại',
    cog: 'BIET',
    q: 'Phong trào Thơ mới (1932–1945) đánh dấu bước chuyển biến lịch sử nào của thi ca Việt Nam?',
    ok: 'Giải phóng cái "tôi" cá nhân khỏi khuôn khổ ước lệ, quy phạm chặt chẽ của thơ ca trung đại.',
    bad: [
      'Chuyển toàn bộ sáng tác văn học sang chữ Hán và chữ Nôm cổ điển.',
      'Chỉ tập trung khai thác đề tài sử thi chiến trận và anh hùng cộng đồng.',
      'Loại bỏ hoàn toàn yếu tố vần điệu và nhạc tính trong ngôn ngữ thơ.',
    ],
    sol: 'Như Hoài Thanh đúc kết trong *Thi nhân Việt Nam*, cốt lõi của Thơ mới là sự thức tỉnh và khẳng định **ý thức cá nhân (chữ "tôi")** cùng hình thức thơ tự do, linh hoạt cảm xúc.',
    tip: 'Nhớ từ khóa phân biệt: Thơ trung đại = **cái "ta" phi ngã, quy phạm**; Thơ mới 1932–1945 = **cái "tôi" cá nhân, cảm xúc trực tiếp**.',
    b: -0.6,
  },
  {
    topic: 'Thể thơ & Thi luật trung đại',
    cog: 'BIET',
    q: 'Thể thơ **thất ngôn bát cú Đường luật** có quy định bố cục chuẩn gồm bốn phần theo thứ tự nào?',
    ok: 'Đề – Thực – Luận – Kết (mỗi phần 2 câu, đối nhau ở hai câu Thực và hai câu Luận).',
    bad: [
      'Khai – Thừa – Chuyển – Hợp (mỗi phần 1 câu, tổng cộng 4 câu).',
      'Mở bài – Thân bài – Cao trào – Kết thúc (không quy định phép đối).',
      'Đề – Luận – Thực – Kết (đối nhau ở hai câu Đề và hai câu Kết).',
    ],
    sol: 'Bài thất ngôn bát cú gồm 8 câu × 7 chữ = 56 chữ, chia làm **Đề (1–2) – Thực (3–4) – Luận (5–6) – Kết (7–8)**, bắt buộc đối chỉnh ở cặp câu Thực (3–4) và Luận (5–6). (*Khai – Thừa – Chuyển – Hợp* là bố cục tứ tuyệt 4 câu).',
    tip: '8 câu = **Đề – Thực – Luận – Kết** (đối ở 3–4 & 5–6); 4 câu tứ tuyệt = **Khai – Thừa – Chuyển – Hợp**.',
    b: -0.3,
  },
  {
    topic: 'Chính tả & Dùng từ Tiếng Việt',
    cog: 'HIEU',
    q: 'Từ nào bị dùng **SAI nghĩa** trong câu: *«Trước những biến động nhanh của thị trường lao động số, sinh viên cần trang bị những yếu điểm vượt trội về ngoại ngữ và tư duy dữ liệu.»*?',
    ok: 'yếu điểm (nghĩa đúng là điểm quan trọng thiết yếu, nhưng người viết đang dùng nhầm để chỉ "ưu điểm / điểm mạnh").',
    bad: [
      'biến động (dùng sai sắc thái trang trọng của văn bản).',
      'trang bị (chỉ dùng cho vũ khí quân sự, không dùng cho kỹ năng).',
      'vượt trội (viết sai chính tả âm đầu v/d).',
    ],
    sol: 'Trong từ Hán Việt, **yếu** (要) = quan trọng (*trọng yếu, thiết yếu*) nên **yếu điểm** = điểm cốt yếu, hoàn toàn không phải "điểm yếu" càng không đồng nghĩa với "điểm mạnh vượt trội" (**ưu điểm / thế mạnh**).',
    tip: 'Cặp từ Hán Việt bẫy #1 ĐGNL: **Yếu điểm = Điểm quan trọng** (KHÔNG phải điểm yếu, cũng không đi với "vượt trội" thay cho thế mạnh!).',
    b: 0.2,
  },
  {
    topic: 'Phát hiện lỗi câu Tiếng Việt',
    cog: 'HIEU',
    q: 'Câu *«Bước vào phòng thí nghiệm Hóa học với bộ kính bảo hộ mới tinh, phản ứng chuẩn độ được Nam thực hiện rất chuẩn xác.»* mắc lỗi gì?',
    ok: 'Lỗi trạng ngữ mở đầu không cùng chủ thể với chủ ngữ chính (phản ứng chuẩn độ không thể "bước vào phòng với kính bảo hộ").',
    bad: [
      'Lỗi thiếu vị ngữ trong mệnh đề chính.',
      'Lỗi dùng thừa dấu phẩy ngăn cách trạng ngữ.',
      'Lỗi viết sai thuật ngữ chuyên ngành Hóa học.',
    ],
    sol: 'Trạng ngữ chỉ hành động đầu câu (*«Bước vào phòng thí nghiệm...»*) phải có cùng chủ thể thực hiện với **chủ ngữ ngay sau dấu phẩy**. Ở đây chủ ngữ lại là *«phản ứng chuẩn độ»* → lỗi sai quy chiếu chủ thể.',
    tip: 'Sau cụm `V-ing / Động từ mở đầu câu, S + V...`: hỏi ngay **"Ai làm hành động đầu câu?"** — nếu không phải `S` thì câu sai quy chiếu!',
    b: 0.4,
  },
  {
    topic: 'Phong cách ngôn ngữ chức năng',
    cog: 'BIET',
    q: 'Văn bản pháp quy như *Luật Giáo dục*, *Nghị định*, *Thông tư*, *Công văn hành chính* thuộc phong cách ngôn ngữ nào?',
    ok: 'Phong cách ngôn ngữ hành chính',
    bad: [
      'Phong cách ngôn ngữ chính luận',
      'Phong cách ngôn ngữ báo chí',
      'Phong cách ngôn ngữ sinh hoạt',
    ],
    sol: 'Luật, Nghị định, Thông tư, Công văn, Đơn từ có tính khuôn mẫu, minh xác và hiệu lực quản lí nhà nước → thuộc **phong cách ngôn ngữ hành chính**.',
    tip: 'Luật/Nghị định/Đơn từ = **Hành chính**; Xã luận/Bình luận quan điểm chính trị-xã hội = **Chính luận**.',
    b: -0.5,
  },

  // Đề 3 (10..14)
  {
    topic: 'Sử thi & Văn học dân gian',
    cog: 'BIET',
    q: 'Tác phẩm *Đăm Săn* là bộ sử thi anh hùng tiêu biểu của dân tộc nào ở vùng Tây Nguyên Việt Nam?',
    ok: 'Dân tộc Ê-đê',
    bad: ['Dân tộc Mường', 'Dân tộc Thái', 'Dân tộc Ba-na'],
    sol: '*Đăm Săn* là sử thi anh hùng nổi tiếng của đồng bào **Ê-đê** (*Đẻ đất đẻ nước* là sử thi thần thoại Mường; *Tiễn dặn người yêu* là truyện thơ Thái).',
    tip: 'Ghi nhớ bộ 3 dân tộc hay hỏi: **Đăm Săn (Ê-đê)** · **Đẻ đất đẻ nước (Mường)** · **Xống chụ xon xao (Thái)**.',
    b: -0.6,
  },
  {
    topic: 'Kịch & Xung đột kịch',
    cog: 'HIEU',
    q: 'Trong trích đoạn *Hồn Trương Ba, da hàng thịt* của Lưu Quang Vũ, bi kịch sâu xa nhất khiến Hồn Trương Ba kiên quyết từ chối tiếp tục trú ngụ trong thân xác anh hàng thịt là gì?',
    ok: 'Nỗi đau bị tha hóa khi tâm hồn thanh cao dần bị thói quen dung tục của thể xác chi phối, đánh mất sự toàn vẹn nhân cách.',
    bad: [
      'Sự sợ hãi trước hình phạt của Nam Tào, Bắc Đẩu trên thiên đình.',
      'Mong muốn được chuyển sang sống trong thân xác một vị quan giàu sang.',
      'Sự xa lánh hoàn toàn của Đế Thích trong những ván cờ tiên.',
    ],
    sol: 'Lưu Quang Vũ đặt ra triết lí nhân sinh sâu sắc: con người chỉ thực sự hạnh phúc khi được sống **là chính mình**, thống nhất hài hòa giữa tâm hồn trong sạch và thể xác của riêng mình.',
    tip: 'Thông điệp cốt lõi *Hồn Trương Ba, da hàng thịt*: **Không thể bên trong một đằng, bên ngoài một nẻo — sống phải là chính mình**.',
    b: 0.1,
  },
  {
    topic: 'Chính tả & Dùng từ Tiếng Việt',
    cog: 'BIET',
    q: 'Chọn cặp từ điền đúng chính tả vào câu sau: *«Dù lịch trình công tác dày đặc, cô ấy vẫn khéo léo ______ thời gian để hoàn thành bản báo cáo một cách ______.»*',
    ok: 'xoay xở / suôn sẻ',
    bad: [
      'xoay sở / suôn sẻ',
      'xoay xở / xuôn xẻ',
      'soay sở / suôn sẽ',
    ],
    sol: 'Viết đúng chính tả: **xoay xở** (cả hai tiếng đều viết âm `x`, thanh hỏi) và **suôn sẻ** (cả hai tiếng đều viết âm `s`, thanh hỏi).',
    tip: 'Mẹo nhớ cực nhanh: **Xoay Xở** (2 chữ X, dấu hỏi) — **Suôn Sẻ** (2 chữ S, dấu hỏi)!',
    b: -0.3,
  },
  {
    topic: 'Phát hiện lỗi câu Tiếng Việt',
    cog: 'HIEU',
    q: 'Câu *«Những bệnh nhân không cần phải mổ mắt được khoa Dược tích cực pha chế, điều trị bằng những thứ thuốc tra mắt đặc biệt.»* mắc lỗi gì?',
    ok: 'Ghép chung hai vị ngữ không cùng tương hợp với chủ ngữ ("bệnh nhân" được "điều trị" chứ không thể bị "pha chế").',
    bad: [
      'Thiếu chủ ngữ của câu đơn.',
      'Viết sai chính tả từ "đặc biệt".',
      'Dùng thừa trạng ngữ chỉ thời gian.',
    ],
    sol: 'Động từ **pha chế** đi với đối tượng *thuốc*, không thể đi với đối tượng *bệnh nhân*. Ghép *«pha chế, điều trị»* chung cho *«những bệnh nhân»* gây lỗi kết hợp ngữ nghĩa – ngữ pháp.',
    tip: 'Khi có 2 động từ đi liền nhau `V1, V2`: thử ghép từng động từ với chủ ngữ/bổ ngữ xem có vô lí không ("pha chế bệnh nhân" → sai!).',
    b: 0.4,
  },
  {
    topic: 'Thao tác lập luận văn nghị luận',
    cog: 'HIEU',
    q: 'Khi người viết đặt hai hiện tượng, hai nhân vật hoặc hai giai đoạn đối chiếu cạnh nhau nhằm làm nổi bật điểm tương đồng và khác biệt, người viết đang sử dụng thao tác lập luận chính nào?',
    ok: 'Thao tác lập luận so sánh',
    bad: [
      'Thao tác lập luận giải thích',
      'Thao tác lập luận bác bỏ',
      'Thao tác lập luận bình luận',
    ],
    sol: '**Giải thích** trả lời "là gì?"; **Phân tích** chia nhỏ đối tượng; **Chứng minh** đưa dẫn chứng xác thực; **So sánh** đối chiếu hai hay nhiều đối tượng để làm sáng tỏ bản chất; **Bác bỏ** phủ nhận ý kiến sai.',
    tip: 'Đối chiếu A với B tìm nét giống/khác = **Thao tác lập luận so sánh** (khác với *biện pháp tu từ so sánh* trong câu văn hình ảnh!).',
    b: -0.2,
  },

  // Đề 4 (15..19)
  {
    topic: 'Thơ chữ Hán Nguyễn Du & Trung đại',
    cog: 'HIEU',
    q: 'Điểm chung nổi bật của chủ nghĩa nhân đạo trong văn học Việt Nam giai đoạn thế kỉ XVIII – nửa đầu thế kỉ XIX (*Truyện Kiều*, *Chinh phụ ngâm*, thơ Hồ Xuân Hương) là gì?',
    ok: 'Trân trọng vẻ đẹp, khát vọng hạnh phúc trần thế và xót thương sâu sắc cho số phận người phụ nữ trong xã hội phong kiến.',
    bad: [
      'Tuyệt đối hóa đạo lí tam tòng tứ đức và khuyên con người cam chịu định mệnh.',
      'Tập trung ca ngợi sự hưng thịnh vĩnh cửu của triều đình phong kiến trung ương.',
      'Kêu gọi thoát li hoàn toàn đời sống thực tại để tìm về cõi tiên giới.',
    ],
    sol: 'Trào lưu nhân đạo chủ nghĩa cuối TK XVIII – đầu TK XIX đặt **con người cá nhân — đặc biệt là người phụ nữ tài sắc mà bạc mệnh** vào trung tâm với tiếng nói đòi quyền sống, quyền hạnh phúc.',
    tip: 'Văn học TK XVIII – nửa đầu XIX = **Đỉnh cao trào lưu Nhân đạo chủ nghĩa (quyền sống & số phận người phụ nữ)**.',
    b: -0.1,
  },
  {
    topic: 'Truyện ngắn hiện thực 1930–1945',
    cog: 'HIEU',
    q: 'Nghệ thuật trần thuật đặc sắc nhất của Nam Cao trong truyện ngắn *Chí Phèo* khi tái hiện tâm trạng nhân vật sau cuộc gặp Thị Nở là gì?',
    ok: 'Sử dụng linh hoạt lời nửa trực tiếp để hóa thân vào dòng độc thoại nội tâm vừa tỉnh táo vừa đau đớn của nhân vật.',
    bad: [
      'Miêu tả hoàn toàn khách quan từ bên ngoài, tuyệt đối không đi vào suy nghĩ nhân vật.',
      'Sử dụng cốt truyện chương hồi theo trình tự thời gian tuyến tính từ lúc sinh ra đến lúc mất.',
      'Dùng ngôn ngữ cung đình trang trọng, giàu điển tích Hán học cổ điển.',
    ],
    sol: '**Lời nửa trực tiếp** (người kể chuyện dẫn lời nhưng mang giọng điệu, suy nghĩ của chính nhân vật: *«Trời ơi, buồn đến thế này ư?...»*) kết hợp kết cấu vòng tròn là dấu ấn bậc thầy của Nam Cao.',
    tip: 'Nhắc đến nghệ thuật tự sự Nam Cao (*Chí Phèo, Đời thừa*): nhớ ngay **Kết cấu tâm lí + Ngôn ngữ nửa trực tiếp**.',
    b: 0.3,
  },
  {
    topic: 'Chính tả & Nghĩa từ Tiếng Việt',
    cog: 'HIEU',
    q: 'Trong các câu sau, câu nào dùng từ **"bàng quan"** ĐÚNG nghĩa?',
    ok: 'Chúng ta không thể giữ thái độ bàng quan, thờ ơ trước nạn bạo lực học đường.',
    bad: [
      'Hệ bài tiết của cơ thể người bao gồm thận, niệu quản và bàng quan.',
      'Khán giả vô cùng bàng quan, sững sờ khi nghe tin đội nhà lội ngược dòng phút cuối.',
      'Buổi triển lãm trưng bày bức tranh phong cảnh bàng quan rộng lớn của vùng Tây Bắc.',
    ],
    sol: '**Bàng quan** (旁觀: đứng ngoài nhìn) nghĩa là thờ ơ, coi mình là người ngoài cuộc. Cơ quan chứa nước tiểu phải viết là **bàng quang** (có `g`); sửng sốt sững sờ là **bàng hoàng**.',
    tip: 'Phân biệt bộ ba siêu dễ nhầm: **Bàng quan** (thờ ơ đứng ngoài) · **Bàng quang** (bóng đái) · **Bàng hoàng** (sững sờ).',
    b: 0.2,
  },
  {
    topic: 'Phát hiện lỗi câu Tiếng Việt',
    cog: 'HIEU',
    q: 'Câu *«Mặc dù cơn bão số 3 gây mưa lớn diện rộng, nhưng tuy nhiên hệ thống trạm bơm chống ngập vẫn vận hành ổn định.»* mắc lỗi diễn đạt nào?',
    ok: 'Lỗi thừa từ nối đồng chức năng ("nhưng" và "tuy nhiên" dùng chồng chéo cùng lúc).',
    bad: [
      'Lỗi thiếu vị ngữ ở vế câu thứ hai.',
      'Lỗi sai chính tả ở từ "vận hành".',
      'Lỗi dùng sai dấu chấm kết thúc câu trần thuật.',
    ],
    sol: 'Trong cặp quan hệ tương phản *«Mặc dù ... nhưng ...»*, việc chêm thêm *«tuy nhiên»* ngay sau *«nhưng»* gây lỗi lặp/thừa quan hệ từ cùng nghĩa.',
    tip: 'Không bao giờ đi chung: **"nhưng tuy nhiên"**, **"vì do"**, **"nên vì vậy / nên do đó"** (chỉ giữ 1 từ nối!).',
    b: -0.2,
  },
  {
    topic: 'Điển cố & Thành ngữ Tiếng Việt',
    cog: 'VAN_DUNG',
    q: 'Thành ngữ nào dưới đây đồng nghĩa sát nhất với ý **"chỉ mới đạt được kết quả bước đầu rất nhỏ bé, phía trước còn vô vàn thử thách lớn hơn"**?',
    ok: 'Vạn sự khởi đầu nan (hoặc Mới chỉ là muối bỏ bể tùy ngữ cảnh — ở đây sát nghĩa tỉ lệ nhỏ bé so với tổng thể là: Muối bỏ bể).',
    bad: [
      'Đầu xuôi đuôi lọt',
      'Mẹ tròn con vuông',
      'Cầu được ước thấy',
    ],
    sol: '**Muối bỏ bể** chỉ một phần đóng góp/kết quả còn quá nhỏ bé so với quy mô khổng lồ cần giải quyết; trong khi *Đầu xuôi đuôi lọt*, *Mẹ tròn con vuông*, *Cầu được ước thấy* đều chỉ sự viên mãn, trôi chảy trọn vẹn.',
    tip: 'Đọc kỹ sắc thái: 3 phương án kia đều mang nghĩa **trọn vẹn / suôn sẻ**, riêng đáp án chỉ sự **nhỏ bé trước quy mô lớn**.',
    b: 0.3,
  },

  // Đề 5 (20..24)
  {
    topic: 'Thơ kháng chiến & Tùy bút hiện đại',
    cog: 'HIEU',
    q: 'Nét đặc sắc nổi bật nhất trong phong cách nghệ thuật tùy bút *Người lái đò Sông Đà* của nhà văn Nguyễn Tuân là gì?',
    ok: 'Vận dụng tri thức uyên bác của nhiều ngành văn hóa – nghệ thuật (điện ảnh, quân sự, võ thuật, hội họa) để khắc họa thiên nhiên hung bạo mà trữ tình và người lao động tài hoa.',
    bad: [
      'Lối kể chuyện mộc mạc, giản dị như lời ăn tiếng nói hằng ngày ở làng quê đồng bằng Bắc Bộ.',
      'Tập trung xây dựng xung đột kịch căng thẳng giữa các phe phái xã hội đô thị.',
      'Chỉ sử dụng thể văn biền ngẫu đối xứng cổ điển suốt toàn bộ tác phẩm.',
    ],
    sol: 'Nguyễn Tuân là bậc thầy tùy bút với phong cách **tài hoa – uyên bác**, nhìn con Sông Đà như một công trình mĩ thuật tuyệt vời và người lái đò như một nghệ sĩ trên chiến trường sóng thác.',
    tip: 'Từ khóa nhận diện Nguyễn Tuân: **Tài hoa · Uyên bác · Săn tìm "chất vàng mười" của thiên nhiên và người lao động**.',
    b: -0.1,
  },
  {
    topic: 'Ngôi kể & Điểm nhìn trần thuật',
    cog: 'BIET',
    q: 'Trong tác phẩm tự sự, khi người kể chuyện xưng **"tôi"** và trực tiếp tham gia vào chuỗi sự kiện của câu chuyện, văn bản được trần thuật theo ngôi kể nào?',
    ok: 'Ngôi thứ nhất',
    bad: [
      'Ngôi thứ ba toàn tri',
      'Ngôi thứ ba hạn tri',
      'Ngôi thứ hai ẩn danh',
    ],
    sol: 'Người kể chuyện xưng **"tôi"** (nhân vật trong truyện) là **ngôi thứ nhất**, giúp tăng tính chân thực, giàu trải nghiệm chủ quan; người kể giấu mình gọi tên nhân vật là **ngôi thứ ba**.',
    tip: 'Xưng "tôi" = **Ngôi thứ nhất**; Giấu mình gọi tên nhân vật = **Ngôi thứ ba**.',
    b: -0.8,
  },
  {
    topic: 'Chính tả & Dùng từ Hán Việt',
    cog: 'HIEU',
    q: 'Câu nào sau đây sử dụng từ **"cứu cánh"** ĐÚNG với nghĩa gốc chuẩn xác trong Tiếng Việt học thuật?',
    ok: 'Giáo dục khai phóng xem sự trưởng thành toàn diện của người học là cứu cánh cao nhất, còn công nghệ là phương tiện hỗ trợ.',
    bad: [
      'Khi xe bị hỏng giữa đèo vắng, anh tài xế may mắn gặp đội tuần tra đến cứu cánh kịp thời.',
      'Khoản vay ngắn hạn này là chiếc phao cứu cánh duy nhất giúp cửa hàng thoát nợ.',
      'Bác sĩ trực cấp cứu đã nỗ lực cứu cánh bệnh nhân qua cơn nguy kịch.',
    ],
    sol: 'Từ Hán Việt **cứu cánh** (究竟) có nghĩa chuẩn là **mục đích cuối cùng, đích đến tối hậu** (thường đi đối lập với *phương tiện*), KHÔNG có nghĩa là "cứu giúp / cứu vớt" (**cứu trợ / cứu nguy**).',
    tip: 'Bẫy từ Hán Việt kinh điển ĐGNL: **Cứu cánh = Mục đích cuối cùng** (KHÔNG phải cứu giúp!).',
    b: 0.5,
  },
  {
    topic: 'Phát hiện lỗi câu mơ hồ',
    cog: 'VAN_DUNG',
    q: 'Câu *«Việc phê bình của anh Nam khiến cuộc họp chiều qua trở nên rất thẳng thắn và sôi nổi.»* mắc hiện tượng ngôn ngữ nào cần chỉnh sửa trong văn bản khoa học – hành chính?',
    ok: 'Câu mơ hồ về nghĩa (không rõ "anh Nam phê bình người khác" hay "người khác phê bình anh Nam").',
    bad: [
      'Câu thiếu hoàn toàn thành phần vị ngữ chính.',
      'Câu dùng sai dấu chấm cuối câu trần thuật.',
      'Câu viết sai chính tả từ "thẳng thắn".',
    ],
    sol: 'Cụm danh từ *«Việc phê bình của anh Nam»* gây **lưỡng nghĩa (mơ hồ cấu trúc)**: *anh Nam* có thể là chủ thể phê bình hoặc đối tượng bị phê bình. Cần viết rõ: *«Những ý kiến phê bình do anh Nam nêu ra...»*.',
    tip: 'Cụm `Sự ủng hộ / Việc phê bình / Tình cảm của A`: luôn kiểm tra xem `A` là người làm hay người nhận → bẫy **Câu mơ hồ nghĩa**!',
    b: 0.6,
  },
  {
    topic: 'Phép liên kết hình thức văn bản',
    cog: 'BIET',
    q: 'Hai câu sau liên kết với nhau chủ yếu bằng phép liên kết hình thức nào? — *«Rừng ngập mặn Cần Giờ được mệnh danh là "lá phổi xanh" ven biển của Thành phố Hồ Chí Minh. Khu dự trữ sinh quyển ấy đang hấp thụ hàng triệu tấn carbon mỗi năm.»*',
    ok: 'Phép thế (dùng cụm "Khu dự trữ sinh quyển ấy" thay cho "Rừng ngập mặn Cần Giờ").',
    bad: [
      'Phép lặp từ ngữ nguyên vẹn.',
      'Phép nối bằng quan hệ từ tương phản.',
      'Phép tỉnh lược vị ngữ.',
    ],
    sol: 'Câu sau dùng cụm danh từ chỉ định *«Khu dự trữ sinh quyển ấy»* để thay thế cho danh từ riêng *«Rừng ngập mặn Cần Giờ»* ở câu trước nhằm tránh lặp từ → **Phép thế**.',
    tip: 'Gặp đại từ / cụm chỉ định (`đó, ấy, này, người nghệ sĩ ấy, khu dự trữ ấy...`) thay cho danh từ câu trước → **Phép thế**!',
    b: -0.4,
  },
]

// Clean wording on item 19 so option text has zero meta-note:
VACT_VI_SPECIAL_25[19] = {
  topic: 'Thành ngữ Tiếng Việt',
  cog: 'HIEU',
  q: 'Thành ngữ nào dưới đây diễn tả ý **"một phần đóng góp hay kết quả còn quá nhỏ bé, thấm tháp chẳng đáng là bao so với nhu cầu hoặc quy mô rộng lớn"**?',
  ok: 'Muối bỏ bể',
  bad: ['Đầu xuôi đuôi lọt', 'Cầu được ước thấy', 'Thuận buồm xuôi gió'],
  sol: '**Muối bỏ bể** (muối bỏ biển) ví một lượng rất nhỏ hòa vào không gian mênh mông không tạo ra thay đổi đáng kể; 3 thành ngữ còn lại đều chỉ sự suôn sẻ, toại nguyện.',
  tip: 'So sánh quy mô cực nhỏ vs tổng thể mênh mông = **Muối bỏ bể / Gió vào nhà trống**.',
  b: -0.1,
}

// =========================================================================
// 10 BÀI ĐỌC HIỂU TIẾNG VIỆT DÀI (5 ĐỀ × 2 VĂN BẢN × 5 CÂU = 50 CÂU ĐỘC LẬP)
// =========================================================================
interface ReadingClusterSeed {
  passageMd: string
  questions: Array<{
    topic: string
    cog: CognitiveLevel
    q: string
    ok: string
    bad: [string, string, string]
    sol: string
    b: number
  }>
}

const VACT_VI_PASSAGES_10: ReadingClusterSeed[] = [
  // ĐỀ 1 · VB1 (Văn hóa & Ký ức tiếng Việt)
  {
    passageMd:
      '**Đọc ngữ liệu sau và trả lời các câu hỏi từ 21 đến 25:**\n\n' +
      'Ngôn ngữ không đơn thuần là một hệ thống ký hiệu dùng để trao đổi thông tin hằng ngày, mà còn là «bảo tàng sống» lưu giữ ký ức tập thể và căn tính văn hóa của một dân tộc. Trong từng tiếng ru ầu ơ bên cánh võng, trong cách người Việt gọi nhau bằng những đại từ thấm đẫm quan hệ gia đình như *cô, chú, bác, anh, em* ngay cả với người chưa từng quen biết, ẩn chứa một triết lí nhân sinh trọng tình, xem cộng đồng như một mái nhà mở rộng.\n\n' +
      'Tuy nhiên, giữa dòng chảy gấp gáp của kỷ nguyên số, tiếng Việt của người trẻ đang đứng trước hai xu hướng trái ngược. Một mặt, sự giao thoa quốc tế giúp tiếng Việt tiếp nhận thêm nhiều thuật ngữ khoa học – công nghệ mới, trở nên linh hoạt và giàu sức biểu đạt hiện đại. Mặt khác, thói quen giao tiếp cắt vụn bằng ký tự viết tắt, sự chêm xen ngoại ngữ tùy tiện ngay cả khi tiếng mẹ đẻ đã có từ biểu đạt tinh tế hơn lại làm nghèo đi chiều sâu cảm xúc của lời nói. Giữ gìn sự trong sáng của tiếng Việt vì thế không có nghĩa là khép kín hay khước từ cái mới, mà là tiếp thu có chọn lọc trên nền tảng thấu hiểu vẻ đẹp gốc rễ của tiếng mẹ đẻ.\n\n' +
      '*(Theo Nguyễn Minh Hòa, Ngôn ngữ và bản sắc trong thời đại số, NXB Văn hóa, 2025)*',
    questions: [
      {
        topic: 'Đọc hiểu Tiếng Việt · Luận điểm chính',
        cog: 'BIET',
        q: 'Nội dung trọng tâm của đoạn trích trên là gì?',
        ok: 'Vai trò văn hóa của tiếng Việt và thái độ tiếp thu có chọn lọc để giữ gìn sự trong sáng của tiếng mẹ đẻ trong kỷ nguyên số.',
        bad: [
          'Lịch sử hình thành chữ Quốc ngữ từ thế kỷ XVII đến thế kỷ XX.',
          'Kêu gọi loại bỏ hoàn toàn mọi thuật ngữ khoa học vay mượn từ tiếng nước ngoài.',
          'Phân tích hệ thống thanh điệu và ngữ âm tiếng Việt theo vùng miền.',
        ],
        sol: 'Đoạn 1 khẳng định tiếng Việt lưu giữ căn tính văn hóa; đoạn 2 phân tích hai xu hướng thời số hóa và chốt luận điểm: giữ gìn sự trong sáng bằng cách tiếp thu chọn lọc trên nền tảng gốc rễ.',
        b: -0.5,
      },
      {
        topic: 'Đọc hiểu Tiếng Việt · Biện pháp tu từ',
        cog: 'HIEU',
        q: 'Việc tác giả gọi ngôn ngữ là **«bảo tàng sống»** ở đoạn đầu sử dụng biện pháp tu từ nào và nhằm nhấn mạnh điều gì?',
        ok: 'Ẩn dụ — nhấn mạnh ngôn ngữ vừa lưu giữ giá trị lịch sử lâu đời vừa không ngừng vận động, nảy nở trong đời sống hiện tại.',
        bad: [
          'Hoán dụ — chỉ các tòa nhà trưng bày cổ vật bằng đá và gỗ của quốc gia.',
          'Nói giảm nói tránh — làm nhẹ bớt nguy cơ mai một của các phương ngữ cổ.',
          'Điệp cấu trúc — tạo nhịp điệu dồn dập cho câu văn mở đầu.',
        ],
        sol: '*«Bảo tàng sống»* là hình ảnh **ẩn dụ**: *bảo tàng* gợi nơi lưu giữ di sản ký ức dân tộc, còn *sống* khẳng định ngôn ngữ luôn hiện diện, biến đổi cùng con người mỗi ngày.',
        b: -0.1,
      },
      {
        topic: 'Đọc hiểu Tiếng Việt · Chi tiết văn bản',
        cog: 'BIET',
        q: 'Theo tác giả, đặc điểm nào trong cách xưng hô của người Việt phản ánh triết lí xem cộng đồng như một mái nhà mở rộng?',
        ok: 'Dùng các từ chỉ quan hệ thân tộc gia đình (cô, chú, bác, anh, em) ngay cả khi giao tiếp với người lạ.',
        bad: [
          'Chỉ dùng một cặp đại từ trung tính duy nhất cho mọi lứa tuổi và hoàn cảnh.',
          'Luôn gọi đầy đủ chức danh học vị thay cho tên riêng trong giao tiếp gia đình.',
          'Ưu tiên sử dụng từ viết tắt ngắn gọn trong mọi cuộc trò chuyện thường ngày.',
        ],
        sol: 'Đoạn 1 nêu rõ: *«trong cách người Việt gọi nhau bằng những đại từ thấm đẫm quan hệ gia đình như cô, chú, bác, anh, em ngay cả với người chưa từng quen biết...»*.',
        b: -0.6,
      },
      {
        topic: 'Đọc hiểu Tiếng Việt · Hàm ý lập luận',
        cog: 'HIEU',
        q: 'Theo đoạn thứ hai, hành vi nào bị tác giả xem là làm nghèo đi chiều sâu cảm xúc của lời nói tiếng Việt?',
        ok: 'Giao tiếp cắt vụn bằng ký tự viết tắt và chêm xen ngoại ngữ tùy tiện khi tiếng Việt đã có từ diễn đạt tinh tế.',
        bad: [
          'Tiếp nhận các thuật ngữ khoa học – công nghệ mới chưa có từ tương đương.',
          'Học tập ngoại ngữ bài bản để đọc tài liệu nghiên cứu quốc tế.',
          'Sưu tầm các câu hát ru và ca dao truyền thống của từng vùng quê.',
        ],
        sol: 'Tác giả phân biệt rất rõ: tiếp nhận thuật ngữ KH-CN mới là tích cực, còn **viết tắt cắt vụn và chêm xen ngoại ngữ tùy tiện khi tiếng Việt đã có từ tinh tế** mới là mặt tiêu cực.',
        b: 0.1,
      },
      {
        topic: 'Đọc hiểu Tiếng Việt · Suy luận thông điệp',
        cog: 'VAN_DUNG',
        q: 'Quan điểm của tác giả về "giữ gìn sự trong sáng của tiếng Việt" gần gũi nhất với phương châm hành động nào sau đây?',
        ok: 'Hòa nhập ngôn ngữ linh hoạt nhưng có bản lĩnh văn hóa: đón nhận khái niệm mới cần thiết và trân trọng chuẩn mực tiếng mẹ đẻ.',
        bad: [
          'Đóng cửa tuyệt đối với mọi từ ngữ quốc tế để bảo toàn vốn từ cổ.',
          'Để ngôn ngữ tự biến đổi tự phát trên mạng xã hội mà không cần chuẩn mực học đường.',
          'Thay thế hoàn toàn văn phong viết bằng ngôn ngữ nói ngắn gọn trên thiết bị số.',
        ],
        sol: 'Câu kết đoạn 2 khẳng định: *«không có nghĩa là khép kín hay khước từ cái mới, mà là tiếp thu có chọn lọc trên nền tảng thấu hiểu vẻ đẹp gốc rễ của tiếng mẹ đẻ»*.',
        b: 0.4,
      },
    ],
  },

  // ĐỀ 1 · VB2 (Khoa học đô thị: Đảo nhiệt & Hạ tầng xanh TP.HCM)
  {
    passageMd:
      '**Đọc ngữ liệu sau và trả lời các câu hỏi từ 26 đến 30:**\n\n' +
      'Hiện tượng **đảo nhiệt đô thị** (*Urban Heat Island – UHI*) xảy ra khi khu vực nội thành có nhiệt độ không khí trung bình cao hơn vùng ngoại ô lân cận từ $2^\\circ\\text{C}$ đến $4{,}5^\\circ\\text{C}$, đặc biệt rõ rệt vào ban đêm sau những ngày nắng gắt. Nguyên nhân chủ yếu đến từ việc bề mặt bê tông, nhựa đường và kính phản quang hấp thụ bức xạ mặt trời mạnh nhưng tỏa nhiệt chậm, cộng hưởng với nhiệt thải từ phương tiện giao thông và hàng triệu máy điều hòa không khí.\n\n' +
      'Tại các siêu đô thị nhiệt đới như Thành phố Hồ Chí Minh, giải pháp «hạ tầng xanh – lam» đang được các nhà quy hoạch đánh giá cao hơn việc chỉ mở rộng cống thoát nước bê tông truyền thống. Việc kết hợp hành lang cây xanh tán rộng, mái nhà phủ thực vật (*green roofs*) với mạng lưới kênh rạch hở và hồ điều tiết sinh thái vừa giúp giảm nhiệt độ bề mặt đường nhựa tới $8^\\circ\\text{C} - 12^\\circ\\text{C}$ nhờ quá trình thoát hơi nước tự nhiên, vừa tăng khả năng thẩm thấu nước mưa, giảm áp lực ngập úng khi triều cường trùng với mưa cực đoan.\n\n' +
      '*(Theo Viện Nghiên cứu Phát triển Đô thị Bền vững, Báo cáo Khí hậu Đô thị Nam Bộ, 2026)*',
    questions: [
      {
        topic: 'Đọc hiểu Khoa học · Khái niệm',
        cog: 'BIET',
        q: 'Theo văn bản, hiện tượng **đảo nhiệt đô thị (UHI)** biểu hiện rõ rệt nhất ở thời điểm nào và với mức chênh lệch nhiệt độ bao nhiêu so với ngoại ô?',
        ok: 'Rõ rệt vào ban đêm sau những ngày nắng gắt, nội thành nóng hơn ngoại ô trung bình từ 2°C đến 4,5°C.',
        bad: [
          'Rõ rệt vào sáng sớm mùa mưa, ngoại ô nóng hơn nội thành từ 8°C đến 12°C.',
          'Chỉ xuất hiện vào buổi trưa ở vùng nông thôn có nhiều hồ điều tiết.',
          'Giữ mức chênh lệch cố định 12°C suốt 24 giờ ở mọi khu vực ven biển.',
        ],
        sol: 'Câu đầu tiên nêu chính xác: nhiệt độ không khí trung bình nội thành cao hơn ngoại ô từ $2^\\circ\\text{C}$ đến $4{,}5^\\circ\\text{C}$, đặc biệt rõ rệt vào ban đêm sau ngày nắng gắt. (Con số $8^\\circ\\text{C} - 12^\\circ\\text{C}$ là mức giảm nhiệt độ *bề mặt đường nhựa* nhờ cây xanh).',
        b: -0.4,
      },
      {
        topic: 'Đọc hiểu Khoa học · Nguyên nhân',
        cog: 'BIET',
        q: 'Yếu tố nào dưới đây **KHÔNG** được văn bản nêu là nguyên nhân gây ra hiện tượng đảo nhiệt đô thị?',
        ok: 'Quá trình thoát hơi nước tự nhiên từ mạng lưới kênh rạch hở và hồ điều tiết.',
        bad: [
          'Bề mặt bê tông và nhựa đường hấp thụ bức xạ mặt trời mạnh nhưng tỏa nhiệt chậm.',
          'Nhiệt lượng thải ra từ mật độ phương tiện giao thông dày đặc.',
          'Nhiệt thải cộng hưởng từ hàng triệu máy điều hòa không khí.',
        ],
        sol: 'Quá trình thoát hơi nước từ kênh rạch hở và cây xanh là **giải pháp làm mát**, không phải nguyên nhân gây đảo nhiệt.',
        b: -0.3,
      },
      {
        topic: 'Đọc hiểu Khoa học · Giải thích thuật ngữ',
        cog: 'HIEU',
        q: 'Cụm từ **«hạ tầng xanh – lam»** trong đoạn thứ hai dùng để chỉ sự kết hợp giữa hai thành tố nào?',
        ok: 'Hệ thống thực vật/cây xanh đô thị ("xanh") kết hợp với mạng lưới mặt nước kênh rạch, hồ điều tiết ("lam").',
        bad: [
          'Hệ thống đèn giao thông màu xanh lá và biển chỉ dẫn đường cao tốc màu xanh lam.',
          'Các khu công nghiệp năng lượng mặt trời và nhà máy lọc nước biển ven đảo.',
          'Hệ thống cống ngầm bê tông cốt thép và tường chắn triều bằng kim loại.',
        ],
        sol: 'Câu tiếp theo giải nghĩa trực tiếp: *«kết hợp hành lang cây xanh tán rộng, mái nhà phủ thực vật ("xanh") với mạng lưới kênh rạch hở và hồ điều tiết sinh thái ("lam")»*.',
        b: 0.0,
      },
      {
        topic: 'Đọc hiểu Khoa học · Phân tích lợi ích kép',
        cog: 'HIEU',
        q: 'Vì sao giải pháp «hạ tầng xanh – lam» được đánh giá mang lại lợi ích kép vượt trội so với việc chỉ mở rộng cống thoát nước bê tông truyền thống?',
        ok: 'Vì vừa làm mát vi khí hậu đô thị nhờ thoát hơi nước, vừa tăng thấm nước mưa tự nhiên giúp giảm ngập khi mưa lớn trùng triều cường.',
        bad: [
          'Vì không tốn bất kỳ diện tích đất đô thị hay chi phí bảo dưỡng nào.',
          'Vì thay thế hoàn toàn nhu cầu sử dụng điện sinh hoạt của toàn thành phố.',
          'Vì ngăn chặn tuyệt đối mọi cơn mưa lớn hình thành trên khu vực Nam Bộ.',
        ],
        sol: 'Đoạn 2 chỉ rõ hai tác dụng song hành: (1) giảm nhiệt độ bề mặt nhờ thoát hơi nước tự nhiên và (2) tăng thẩm thấu nước mưa, giảm áp lực ngập úng.',
        b: 0.2,
      },
      {
        topic: 'Đọc hiểu Khoa học · Suy luận ứng dụng',
        cog: 'VAN_DUNG',
        q: 'Từ thông tin trong văn bản, có thể suy ra vòng lặp bất lợi nào dễ xảy ra ở các đô thị thiếu «hạ tầng xanh – lam»?',
        ok: 'Đô thị càng bê tông hóa → nhiệt độ ban đêm càng tăng → người dân càng bật nhiều máy điều hòa → nhiệt thải ra ngoài trời càng làm đảo nhiệt trầm trọng hơn.',
        bad: [
          'Đô thị càng nhiều bê tông → nước mưa thấm xuống đất càng nhanh → mực nước ngầm tăng đột biến.',
          'Nhiệt độ bề mặt đường tăng → máy điều hòa tự động hấp thụ nhiệt ngoài trời làm mát đường phố.',
          'Mở rộng kênh rạch hở → làm tăng bức xạ phản quang khiến nội thành nóng hơn ngoại ô 12°C.',
        ],
        sol: 'Từ đoạn 1 (bê tông giữ nhiệt + nhiệt thải từ điều hòa làm tăng UHI), suy luận nhân quả tất yếu là vòng phản hồi dương: nóng hơn → chạy điều hòa nhiều hơn → thải nhiệt ra phố nhiều hơn.',
        b: 0.6,
      },
    ],
  },

  // ĐỀ 2 · VB1 (Nghị luận nhân sinh: Năng lực chú ý sâu trong thời đại phân mảnh)
  {
    passageMd:
      '**Đọc ngữ liệu sau và trả lời các câu hỏi từ 21 đến 25:**\n\n' +
      'Trong nền kinh tế chú ý (*attention economy*), tài nguyên khan hiếm nhất của con người hiện đại không còn là thông tin mà chính là **năng lực tập trung sâu**. Chỉ với một cú chạm màn hình, chúng ta tiếp cận hàng nghìn mảnh tin tức, video ngắn vài chục giây được thuật toán tối ưu để kích thích dopamine tức thời. Hệ quả âm thầm của thói quen «lướt nhanh» ấy là bộ não dần mất kiên nhẫn trước những văn bản dài, những lập luận phức tạp đòi hỏi sự suy ngẫm liên tục.\n\n' +
      'Sáng tạo thực chất chưa bao giờ nảy sinh từ trạng thái tâm trí bị xé lẻ bởi hàng trăm tiếng chuông thông báo. Một nhà khoa học giải một bài toán hóc búa, một nghệ sĩ gọt giũa từng câu chữ hay một học sinh thấu hiểu bản chất định lí đều cần những «khoảng lặng đơn nhiệm» — nơi tâm trí neo đậu trọn vẹn vào một đối tượng đủ lâu để các kết nối tư duy mới kịp hình thành. Biết chủ động tắt đi những ồn ào ngoại cảnh để bảo vệ khoảng lặng tập trung chính là kỹ năng tự vệ trí tuệ quan trọng bậc nhất của người trẻ hôm nay.\n\n' +
      '*(Theo Trần Hữu Quang, Kỷ luật tâm trí giữa thế giới số, NXB Tri thức, 2025)*',
    questions: [
      {
        topic: 'Đọc hiểu Tiếng Việt · Luận điểm cốt lõi',
        cog: 'BIET',
        q: 'Theo tác giả, đâu là tài nguyên khan hiếm nhất của con người hiện đại trong «nền kinh tế chú ý»?',
        ok: 'Năng lực tập trung sâu của tâm trí.',
        bad: [
          'Nguồn thông tin và tin tức cập nhật mỗi ngày.',
          'Tốc độ đường truyền kết nối Internet di động.',
          'Số lượng ứng dụng giải trí video ngắn trên điện thoại.',
        ],
        sol: 'Câu mở đầu nêu trực tiếp: *«tài nguyên khan hiếm nhất của con người hiện đại không còn là thông tin mà chính là năng lực tập trung sâu»*.',
        b: -0.6,
      },
      {
        topic: 'Đọc hiểu Tiếng Việt · Quan hệ nhân quả',
        cog: 'HIEU',
        q: 'Theo đoạn thứ nhất, việc tiêu thụ liên tục các nội dung ngắn kích thích dopamine tức thời dẫn đến hệ quả nhận thức nào?',
        ok: 'Bộ não giảm dần sự kiên nhẫn khi đối diện với các văn bản dài và lập luận phức tạp cần suy ngẫm sâu.',
        bad: [
          'Giúp người đọc ghi nhớ vĩnh viễn mọi kiến thức học thuật chỉ sau vài giây.',
          'Làm tăng khả năng giải quyết đồng thời nhiều bài toán chứng minh phức tạp.',
          'Loại bỏ hoàn toàn nhu cầu giao tiếp xã hội trực tiếp của con người.',
        ],
        sol: 'Câu cuối đoạn 1 chỉ rõ: *«bộ não dần mất kiên nhẫn trước những văn bản dài, những lập luận phức tạp đòi hỏi sự suy ngẫm liên tục»*.',
        b: -0.2,
      },
      {
        topic: 'Đọc hiểu Tiếng Việt · Giải nghĩa khái niệm',
        cog: 'HIEU',
        q: 'Khái niệm **«khoảng lặng đơn nhiệm»** ở đoạn thứ hai được tác giả hiểu là gì?',
        ok: 'Khoảng thời gian tâm trí không bị xao nhãng bởi thông báo, tập trung trọn vẹn vào một nhiệm vụ duy nhất đủ lâu để hình thành kết nối tư duy sâu.',
        bad: [
          'Trạng thái nghỉ ngủ hoàn toàn không suy nghĩ về bất kỳ vấn đề học tập nào.',
          'Kỹ năng vừa nghe nhạc, vừa nhắn tin vừa làm bài tập cùng một lúc.',
          'Việc cách li vĩnh viễn khỏi mọi thiết bị máy tính và sách vở.',
        ],
        sol: 'Văn bản giải thích ngay sau dấu gạch ngang: *«nơi tâm trí neo đậu trọn vẹn vào một đối tượng đủ lâu để các kết nối tư duy mới kịp hình thành»*.',
        b: 0.1,
      },
      {
        topic: 'Đọc hiểu Tiếng Việt · Thao tác lập luận',
        cog: 'HIEU',
        q: 'Việc tác giả nhắc đến *nhà khoa học giải bài toán*, *nghệ sĩ gọt giũa câu chữ* và *học sinh thấu hiểu định lí* ở đoạn 2 nhằm mục đích lập luận gì?',
        ok: 'Đưa dẫn chứng đa diện để chứng minh mọi lao động trí óc và sáng tạo thực chất đều cần sự tập trung sâu không gián đoạn.',
        bad: [
          'So sánh sự cao thấp về địa vị xã hội giữa ba nhóm nghề nghiệp.',
          'Bác bỏ vai trò của nghệ thuật so với nghiên cứu khoa học tự nhiên.',
          'Giải thích cơ chế sinh hóa của hormone dopamine trong tế bào thần kinh.',
        ],
        sol: 'Ba hình ảnh đại diện cho khoa học, nghệ thuật và học tập cùng quy về một luận điểm: sáng tạo và thấu hiểu bản chất luôn đòi hỏi «khoảng lặng đơn nhiệm».',
        b: 0.2,
      },
      {
        topic: 'Đọc hiểu Tiếng Việt · Vận dụng thông điệp',
        cog: 'VAN_DUNG',
        q: 'Vì sao tác giả gọi việc chủ động bảo vệ khoảng lặng tập trung là một **«kỹ năng tự vệ trí tuệ»**?',
        ok: 'Vì các thuật toán số được thiết kế để chiếm đoạt sự chú ý liên tục; nếu không chủ động thiết lập ranh giới, năng lực tư duy độc lập sẽ bị bào mòn.',
        bad: [
          'Vì đọc thông tin trên màn hình điện thoại luôn gây tổn thương thị lực ngay lập tức.',
          'Vì người trẻ chỉ có thể thành công khi từ bỏ hoàn toàn Internet.',
          'Vì tri thức nhân loại hiện nay không còn được lưu trữ trên môi trường số.',
        ],
        sol: 'Từ «tự vệ» nhấn mạnh thế chủ động bảo vệ tâm trí trước sự tấn công liên tục của thuật toán kích thích tức thời và tiếng chuông thông báo phân mảnh tư duy.',
        b: 0.5,
      },
    ],
  },

  // ĐỀ 2 · VB2 (Khoa học sinh thái: Rừng ngập mặn Cần Giờ & Carbon xanh)
  {
    passageMd:
      '**Đọc ngữ liệu sau và trả lời các câu hỏi từ 26 đến 30:**\n\n' +
      'Khác với các khu rừng nhiệt đới trên cạn lưu giữ phần lớn carbon trong thân gỗ, hệ sinh thái **rừng ngập mặn ven biển** (như Khu dự trữ sinh quyển Cần Giờ, TP.HCM) tích lũy tới $70\\% - 80\\%$ lượng «carbon xanh» (*blue carbon*) ngay trong tầng trầm tích bùn ngập nước định kỳ. Do môi trường bùn yếm khí (nghèo oxy) làm chậm đáng kể tốc độ phân hủy vi sinh vật, xác lá rụng và hệ rễ chằng chịt của cây đước, cây mắm không bị oxy hóa nhanh thành khí $\\text{CO}_2$ trả lại khí quyển mà được khóa chặt dưới lòng đất hàng trăm năm.\n\n' +
      'Các phép đo thực địa cho thấy trên cùng một đơn vị diện tích, rừng ngập mặn có khả năng cô lập carbon cao gấp $3$ đến $5$ lần rừng lá rộng trên cạn. Bên cạnh giá trị giảm phát thải khí nhà kính, bộ rễ chân nôm đan dày của rừng đước còn tiêu tán tới $60\\% - 75\\%$ năng lượng sóng bão ven bờ, bảo vệ đê biển và tạo bãi ươm tự nhiên cho hàng trăm loài thủy sản cửa sông. Tuy nhiên, nếu rừng ngập mặn bị san lấp hoặc suy thoái, lớp bùn yếm khí phơi ra không khí sẽ bị oxy hóa ngược, giải phóng lượng lớn carbon tích tụ trở lại bầu khí quyển.\n\n' +
      '*(Theo Tạp chí Khoa học Tài nguyên & Biển Việt Nam, Số chuyên đề Carbon xanh, 2026)*',
    questions: [
      {
        topic: 'Đọc hiểu Khoa học · Chi tiết định lượng',
        cog: 'BIET',
        q: 'Theo văn bản, phần lớn ($70\\% - 80\\%$) lượng «carbon xanh» trong hệ sinh thái rừng ngập mặn được lưu giữ ở đâu?',
        ok: 'Trong tầng trầm tích bùn ngập nước định kỳ dưới chân rừng.',
        bad: [
          'Trong tán lá xanh phía trên cùng của cây đước và cây mắm.',
          'Trong lớp không khí ẩm ngay phía trên mặt nước cửa sông.',
          'Trong cơ thể các loài thủy sản bơi lội quanh đê biển.',
        ],
        sol: 'Đoạn 1 nêu rõ: rừng ngập mặn tích lũy tới $70\\% - 80\\%$ lượng «carbon xanh» *«ngay trong tầng trầm tích bùn ngập nước định kỳ»*.',
        b: -0.5,
      },
      {
        topic: 'Đọc hiểu Khoa học · Cơ chế hóa sinh',
        cog: 'HIEU',
        q: 'Nguyên nhân cốt lõi nào giúp carbon hữu cơ trong bùn rừng ngập mặn được khóa chặt hàng trăm năm thay vì phân hủy nhanh thành khí $\\text{CO}_2$?',
        ok: 'Môi trường bùn ngập nước nghèo oxy (yếm khí) làm chậm mạnh quá trình phân hủy của vi sinh vật.',
        bad: [
          'Nhiệt độ nước biển ở vùng cửa sông luôn thấp dưới 0°C quanh năm.',
          'Lá cây đước không chứa bất kỳ hợp chất hữu cơ nào của nguyên tố carbon.',
          'Sóng biển cuốn toàn bộ xác lá rụng ra khơi xa ngay trong ngày.',
        ],
        sol: 'Câu 2 đoạn 1 giải thích cơ chế: *«Do môi trường bùn yếm khí (nghèo oxy) làm chậm đáng kể tốc độ phân hủy vi sinh vật...»*.',
        b: -0.1,
      },
      {
        topic: 'Đọc hiểu Khoa học · Đối chiếu số liệu',
        cog: 'BIET',
        q: 'Theo kết quả đo thực địa nêu trong bài, khả năng cô lập carbon trên cùng một đơn vị diện tích của rừng ngập mặn cao gấp bao nhiêu lần rừng lá rộng trên cạn?',
        ok: 'Cao gấp 3 đến 5 lần.',
        bad: [
          'Cao gấp 10 đến 15 lần.',
          'Bằng đúng 70% rừng lá rộng trên cạn.',
          'Cao gấp 60 đến 75 lần.',
        ],
        sol: 'Câu đầu đoạn 2: *«trên cùng một đơn vị diện tích, rừng ngập mặn có khả năng cô lập carbon cao gấp 3 đến 5 lần rừng lá rộng trên cạn»*.',
        b: -0.4,
      },
      {
        topic: 'Đọc hiểu Khoa học · Hệ quả suy thoái',
        cog: 'HIEU',
        q: 'Điều gì sẽ xảy ra với lượng carbon tích lũy dưới bùn nếu rừng ngập mặn bị chặt phá hoặc san lấp làm khô nền đất?',
        ok: 'Lớp bùn yếm khí tiếp xúc với oxy không khí sẽ bị oxy hóa ngược, chuyển rừng ngập mặn từ bể hấp thụ thành nguồn phát thải lớn khí CO₂.',
        bad: [
          'Lượng carbon dưới bùn tự động hóa đá thành kim cương bền vững vĩnh viễn.',
          'Khả năng hấp thụ carbon của nền đất san lấp tăng thêm 3 đến 5 lần.',
          'Năng lượng sóng bão ven bờ tự động giảm đi 75% nhờ bãi cát phẳng.',
        ],
        sol: 'Câu cuối đoạn 2 cảnh báo: *«lớp bùn yếm khí phơi ra không khí sẽ bị oxy hóa ngược, giải phóng lượng lớn carbon tích tụ trở lại bầu khí quyển»*.',
        b: 0.2,
      },
      {
        topic: 'Đọc hiểu Khoa học · Tổng hợp đa giá trị',
        cog: 'VAN_DUNG',
        q: 'Nhận định nào sau đây phản ánh đầy đủ nhất giá trị chiến lược của Khu dự trữ sinh quyển Cần Giờ đối với TP.HCM dựa trên đoạn trích?',
        ok: 'Vừa là bể lưu trữ tín chỉ carbon xanh hiệu suất cao, vừa là lá chắn phòng hộ giảm sóng bão ven biển và nuôi dưỡng nguồn lợi thủy sản cửa sông.',
        bad: [
          'Chỉ có giá trị cung cấp gỗ củi đốt sinh hoạt cho các khu dân cư ngoại thành.',
          'Chủ yếu đóng vai trò điều hòa lượng băng tuyết tan ở vùng ôn đới.',
          'Là khu vực duy nhất có thể san lấp để mở rộng bê tông mà không phát thải carbon.',
        ],
        sol: 'Đoạn 2 tổng hợp đủ 3 trụ cột giá trị: (1) cô lập carbon xanh gấp 3–5 lần, (2) tiêu tán 60–75% năng lượng sóng bão bảo vệ bờ biển, (3) bãi ươm thủy sản cửa sông.',
        b: 0.4,
      },
    ],
  },

  // ĐỀ 3 · VB1 (Văn học & Thẩm mỹ: Vẻ đẹp của khoảng trống trong nghệ thuật Á Đông)
  {
    passageMd:
      '**Đọc ngữ liệu sau và trả lời các câu hỏi từ 21 đến 25:**\n\n' +
      'Trong hội họa thủy mặc và thi ca cổ điển phương Đông, giá trị của một tác phẩm nhiều khi không chỉ nằm ở những nét mực đã vẽ hay những con chữ đã viết ra, mà còn kết tinh ở **«khoảng trắng»** (*lưu bạch*). Trên mặt giấy tuyên thành, vài nét cọ phác cành mai gầy hay bóng thuyền độc mộc giữa mảng giấy để trống mênh mang lại gợi được cả sương khói sông hồ vô tận. Khoảng trắng ấy không phải là sự thiếu hụt vì bất lực, mà là không gian nghệ thuật có chủ đích nhằm mời gọi trí tưởng tượng của người thưởng thức cùng tham dự vào quá trình đồng sáng tạo.\n\n' +
      'Thi pháp «ý tại ngôn ngoại» trong thơ ca Việt Nam cũng vận hành theo nguyên lí tương tự. Khi Nguyễn Khuyến viết *«Ao thu lạnh lẽo nước trong veo / Một chiếc thuyền câu bé tẻo teo»*, cái tĩnh lặng của không gian và nỗi cô đơn thầm kín của nhà thơ không cần một tính từ bi lụy nào gọi tên trực tiếp, mà tự ngân vang từ khoảng lặng giữa các hình ảnh tinh khôi. Trong đời sống hiện đại vốn ngập tràn âm thanh và hình ảnh giải thích quá tường tận, nghệ thuật của khoảng trống nhắc con người biết dừng lại để lắng nghe những điều chưa nói hết.\n\n' +
      '*(Theo Lê Ngọc Trà, Mỹ học của sự hàm súc, NXB Văn học, 2025)*',
    questions: [
      {
        topic: 'Đọc hiểu Tiếng Việt · Khái niệm mỹ học',
        cog: 'BIET',
        q: 'Theo đoạn thứ nhất, thủ pháp **«lưu bạch» (khoảng trắng)** trong hội họa thủy mặc phương Đông có bản chất là gì?',
        ok: 'Không gian nghệ thuật được để trống có chủ đích nhằm khơi gợi trí tưởng tượng và sự đồng sáng tạo của người xem.',
        bad: [
          'Phần giấy bị bỏ dở do họa sĩ thiếu mực hoặc chưa kịp hoàn thành bức tranh.',
          'Kỹ thuật tô kín toàn bộ mặt giấy bằng sơn trắng dày để che khuyết điểm.',
          'Quy định bắt buộc chỉ được vẽ đúng một nét cọ duy nhất trong mọi bức tranh.',
        ],
        sol: 'Câu cuối đoạn 1 khẳng định rõ: *«Khoảng trắng ấy không phải là sự thiếu hụt vì bất lực, mà là không gian nghệ thuật có chủ đích nhằm mời gọi trí tưởng tượng của người thưởng thức cùng tham dự vào quá trình đồng sáng tạo»*.',
        b: -0.5,
      },
      {
        topic: 'Đọc hiểu Tiếng Việt · Liên hệ thi pháp',
        cog: 'HIEU',
        q: 'Nguyên lí nghệ thuật nào trong thi ca cổ điển được tác giả đặt tương ứng với thủ pháp «khoảng trắng» của hội họa thủy mặc?',
        ok: 'Thi pháp «ý tại ngôn ngoại» (ý nghĩa, cảm xúc ngân vang vượt ra ngoài mặt chữ trực tiếp).',
        bad: [
          'Thi pháp tả thực chi tiết từng con số thống kê khách quan.',
          'Lối diễn đạt khẩu ngữ trực diện, giải thích tường tận mọi tâm trạng.',
          'Phép liệt kê dày đặc các tính từ bi lụy để gọi tên nỗi buồn.',
        ],
        sol: 'Câu mở đầu đoạn 2 kết nối trực tiếp: *«Thi pháp "ý tại ngôn ngoại" trong thơ ca Việt Nam cũng vận hành theo nguyên lí tương tự»*.',
        b: -0.2,
      },
      {
        topic: 'Đọc hiểu Tiếng Việt · Phân tích dẫn chứng thơ',
        cog: 'HIEU',
        q: 'Tác giả trích hai câu thơ trong bài *Thu điếu* của Nguyễn Khuyến nhằm làm sáng tỏ điều gì?',
        ok: 'Nỗi cô đơn và sự tĩnh lặng không cần gọi tên bằng tính từ bi lụy mà tự tỏa ra từ tương quan hình ảnh hàm súc.',
        bad: [
          'Kỹ thuật đóng thuyền câu truyền thống của cư dân vùng đồng bằng Bắc Bộ.',
          'Sự thay đổi nhiệt độ nước ao mùa thu theo từng khung giờ trong ngày.',
          'Sự vượt trội của thơ chữ Nôm so với hội họa thủy mặc phương Đông.',
        ],
        sol: 'Đoạn 2 phân tích ngay sau câu thơ: *«cái tĩnh lặng của không gian và nỗi cô đơn thầm kín của nhà thơ không cần một tính từ bi lụy nào gọi tên trực tiếp, mà tự ngân vang từ khoảng lặng giữa các hình ảnh tinh khôi»*.',
        b: 0.1,
      },
      {
        topic: 'Đọc hiểu Tiếng Việt · Vai trò người tiếp nhận',
        cog: 'HIEU',
        q: 'Theo tinh thần văn bản, «khoảng trắng» trong tác phẩm nghệ thuật trao cho người đọc / người xem vị thế nào?',
        ok: 'Người đồng sáng tạo chủ động dùng trải nghiệm và tưởng tượng của mình để lấp đầy dư âm tác phẩm.',
        bad: [
          'Người tiếp nhận thụ động chỉ ghi chép lại nguyên xi lời giải thích của tác giả.',
          'Người phê bình bắt lỗi những chi tiết chưa được vẽ kín trên mặt giấy.',
          'Người biên tập có quyền viết thêm câu thơ mới đè lên bản gốc.',
        ],
        sol: 'Tác phẩm hàm súc biến người thưởng thức từ người nhận thụ động thành chủ thể **tham dự vào quá trình đồng sáng tạo**.',
        b: 0.2,
      },
      {
        topic: 'Đọc hiểu Tiếng Việt · Thông điệp hiện đại',
        cog: 'VAN_DUNG',
        q: 'Câu kết của văn bản gợi ra bài học giao tiếp và cảm thụ nào cho con người trong đời sống hiện đại?',
        ok: 'Trân trọng sự tinh tế, chừng mực và biết lắng nghe cả những tâm tư sâu kín nằm sau lời chưa nói hết.',
        bad: [
          'Trong mọi văn bản khoa học và pháp luật cũng nên viết mơ hồ, bỏ trống thông tin.',
          'Nên ngừng hoàn toàn việc nghe nhạc và xem phim ảnh trong đời sống đô thị.',
          'Giao tiếp hiệu quả nhất là im lặng tuyệt đối không sử dụng ngôn từ.',
        ],
        sol: 'Giữa đời sống ồn ào giải thích quá tường tận, mỹ học của khoảng trống nhắc con người biết dừng lại, tinh tế lắng nghe chiều sâu cảm xúc sau ngôn từ.',
        b: 0.4,
      },
    ],
  },

  // ĐỀ 3 · VB2 (Khoa học công nghệ: AI tạo sinh & Ảo giác thông tin)
  {
    passageMd:
      '**Đọc ngữ liệu sau và trả lời các câu hỏi từ 26 đến 30:**\n\n' +
      'Các **mô hình ngôn ngữ lớn** (*Large Language Models – LLMs*) vận hành dựa trên cơ chế dự đoán xác suất của đơn vị từ (*token*) tiếp theo dựa trên ngữ cảnh đứng trước, được huấn luyện từ hàng nghìn tỉ từ ngữ của nhân loại. Nhờ kiến trúc mạng nơ-ron biến đổi (*Transformer*) và cơ chế tự chú ý (*self-attention*), hệ thống có thể tóm tắt tài liệu, dịch thuật và viết lập luận trôi chảy đến mức người dùng dễ lầm tưởng máy tính «hiểu» sự thật khách quan giống con người.\n\n' +
      'Thực tế, vì tối ưu hóa tính hợp lí thống kê về mặt ngôn từ thay vì kiểm chứng thực địa, các mô hình này có thể mắc hiện tượng **«ảo giác AI»** (*AI hallucination*): tự tin tạo ra một trích dẫn sách, một án lệ pháp lí hoặc một số liệu khoa học nghe vô cùng thuyết phục nhưng hoàn toàn không tồn tại. Để khắc phục, các kỹ sư hiện nay tích hợp kiến trúc **Tạo sinh tăng cường truy xuất** (*Retrieval-Augmented Generation – RAG*), buộc mô hình phải tra cứu kho tài liệu gốc đã xác thực trước khi sinh câu trả lời, đồng thời đặt con người vào khâu thẩm định cuối cùng (*human-in-the-loop*).\n\n' +
      '*(Theo Viện Công nghệ Thông tin ĐHQG-HCM, Kỷ yếu Trí tuệ nhân tạo tin cậy, 2026)*',
    questions: [
      {
        topic: 'Đọc hiểu Khoa học · Cơ chế vận hành',
        cog: 'BIET',
        q: 'Theo văn bản, nguyên lí cốt lõi giúp các mô hình ngôn ngữ lớn (LLMs) sinh ra văn bản là gì?',
        ok: 'Dự đoán xác suất thống kê của đơn vị từ (token) tiếp theo dựa trên ngữ cảnh đứng trước.',
        bad: [
          'Trực tiếp tiến hành thí nghiệm vật lí ngoài thực địa trước mỗi câu trả lời.',
          'Sao chép nguyên văn một trang web cố định duy nhất mà không qua mạng nơ-ron.',
          'Chỉ hoạt động được khi kỹ sư gõ thủ công từng câu trả lời theo thời gian thực.',
        ],
        sol: 'Câu mở đầu nêu rõ: *«vận hành dựa trên cơ chế dự đoán xác suất của đơn vị từ (token) tiếp theo dựa trên ngữ cảnh đứng trước»*.',
        b: -0.5,
      },
      {
        topic: 'Đọc hiểu Khoa học · Hiện tượng ảo giác AI',
        cog: 'HIEU',
        q: 'Hiện tượng **«ảo giác AI» (AI hallucination)** được mô tả trong văn bản là hiện tượng nào?',
        ok: 'Mô hình sinh ra thông tin, trích dẫn hoặc số liệu có văn phong rất thuyết phục nhưng sai lệch hoặc không hề tồn tại trong thực tế.',
        bad: [
          'Màn hình máy tính bị nhấp nháy quang học khi xử lí đồ họa ba chiều.',
          'Mô hình từ chối trả lời mọi câu hỏi liên quan đến dịch thuật ngoại ngữ.',
          'Người dùng bị mỏi mắt khi đọc văn bản điện tử liên tục nhiều giờ.',
        ],
        sol: 'Đoạn 2 định nghĩa trực tiếp: *«tự tin tạo ra một trích dẫn sách, một án lệ pháp lí hoặc một số liệu khoa học nghe vô cùng thuyết phục nhưng hoàn toàn không tồn tại»*.',
        b: -0.2,
      },
      {
        topic: 'Đọc hiểu Khoa học · Nguyên nhân gốc',
        cog: 'HIEU',
        q: 'Vì sao người dùng rất dễ bị đánh lừa bởi các câu trả lời mắc «ảo giác» của LLMs?',
        ok: 'Vì mô hình tối ưu hóa độ trôi chảy, hợp lí về mặt ngôn từ khiến thông tin sai vẫn có giọng điệu học thuật rất tự tin.',
        bad: [
          'Vì mô hình luôn ẩn toàn bộ chữ viết và chỉ phát ra âm thanh tần số thấp.',
          'Vì kho tài liệu gốc RAG cố tình chèn dữ liệu giả vào mọi câu hỏi.',
          'Vì kiến trúc Transformer không có khả năng viết câu đúng ngữ pháp.',
        ],
        sol: 'Văn bản chỉ ra độ trôi chảy ngôn ngữ (*tối ưu tính hợp lí thống kê về mặt ngôn từ*) tạo cảm giác uy tín giả tạo khiến người đọc dễ lầm tưởng máy tính «hiểu» sự thật.',
        b: 0.1,
      },
      {
        topic: 'Đọc hiểu Khoa học · Giải pháp kỹ thuật RAG',
        cog: 'HIEU',
        q: 'Kiến trúc **RAG (Retrieval-Augmented Generation)** giúp giảm thiểu ảo giác AI bằng cơ chế nào?',
        ok: 'Kết nối mô hình với bước truy xuất kho tài liệu gốc đã được xác thực trước khi tổng hợp câu trả lời.',
        bad: [
          'Cắt giảm kích thước tập dữ liệu huấn luyện xuống còn vài trăm từ.',
          'Thay thế hoàn toàn vai trò kiểm tra của chuyên gia con người.',
          'Cấm mô hình sử dụng cơ chế tự chú ý (self-attention) khi dịch thuật.',
        ],
        sol: 'Câu cuối đoạn 2 nêu rõ: *«buộc mô hình phải tra cứu kho tài liệu gốc đã xác thực trước khi sinh câu trả lời»*.',
        b: 0.2,
      },
      {
        topic: 'Đọc hiểu Khoa học · Tư duy phản biện học thuật',
        cog: 'VAN_DUNG',
        q: 'Từ văn bản trên, nguyên tắc sử dụng AI nào sau đây là chuẩn xác nhất đối với học sinh – sinh viên khi làm báo cáo khoa học?',
        ok: 'Dùng AI hỗ trợ gợi ý cấu trúc, diễn đạt và tóm tắt, nhưng bắt buộc đối chiếu mọi số liệu – trích dẫn với nguồn tài liệu học thuật gốc.',
        bad: [
          'Sao chép nguyên văn danh mục tài liệu tham khảo do AI tự sinh vì máy tính có bộ nhớ lớn hơn con người.',
          'Tuyệt đối không bao giờ dùng AI cho công việc dịch thuật hay tóm tắt văn bản.',
          'Chỉ tin tưởng câu trả lời của AI khi câu văn được viết dài và dùng nhiều thuật ngữ chuyên ngành.',
        ],
        sol: 'Đây chính là nguyên tắc *human-in-the-loop* (con người ở khâu thẩm định cuối cùng) và đối chiếu nguồn xác thực để không sập bẫy *AI hallucination*.',
        b: 0.4,
      },
    ],
  },

  // ĐỀ 4 · VB1 (Văn hóa đọc & Tư duy đối thoại)
  {
    passageMd:
      '**Đọc ngữ liệu sau và trả lời các câu hỏi từ 21 đến 25:**\n\n' +
      'Đọc một cuốn sách hay không phải là quá trình rót đầy một chiếc bình rỗng, mà là cuộc **đối thoại bình đẳng** giữa hai tâm trí cách xa nhau cả không gian lẫn thế kỷ. Khi ta mở trang sách của một triết gia cổ đại hay một nhà văn hiện đại, tác giả cung cấp văn bản, nhưng chính vốn sống, nỗi trăn trở và khả năng chất vấn của người đọc mới làm cho những dòng chữ in đen trắng kia thức dậy. Cùng một trang *Truyện Kiều*, tuổi mười lăm đọc thấy cốt truyện truân chuyên, tuổi ba mươi đọc thấy sự giằng xé giữa bổn phận và khát vọng, còn tuổi sáu mươi lại thấm thía chữ «tâm» bao dung trước dâu bể cuộc đời.\n\n' +
      'Bởi vậy, nguy cơ lớn nhất của việc đọc không phải là đọc ít trang, mà là «đọc quỳ gối» — tức tiếp nhận mọi nhận định trên trang giấy như chân lí bất biến mà không dám đặt câu hỏi *«Vì sao? Liệu trong bối cảnh khác điều này còn đúng không?»*. Một người đọc trưởng thành biết tri ân trí tuệ của người đi trước, nhưng đồng thời giữ cho mình đôi mắt phản biện tỉnh táo để biến tri thức trong sách thành năng lực phán đoán độc lập ngoài đời thực.\n\n' +
      '*(Theo Phạm Xuân Nguyên, Đọc như một cuộc đối thoại, NXB Hội Nhà văn, 2025)*',
    questions: [
      {
        topic: 'Đọc hiểu Tiếng Việt · Hình ảnh ẩn dụ',
        cog: 'HIEU',
        q: 'Hình ảnh **«rót đầy một chiếc bình rỗng»** ở câu mở đầu được tác giả nêu ra để phủ nhận lối đọc sách nào?',
        ok: 'Lối đọc thụ động, chỉ tiếp nạp một chiều kiến thức có sẵn mà không có sự suy ngẫm, tương tác từ phía người đọc.',
        bad: [
          'Lối đọc sách có ghi chép tóm tắt luận điểm ra sổ tay cá nhân.',
          'Thói quen đọc lại một tác phẩm kinh điển ở nhiều độ tuổi khác nhau.',
          'Phương pháp đọc đối chiếu nhiều nguồn tư liệu lịch sử độc lập.',
        ],
        sol: 'Tác giả đặt đối lập *«không phải là rót đầy chiếc bình rỗng»* (tiếp nhận thụ động một chiều) với *«cuộc đối thoại bình đẳng giữa hai tâm trí»* (tương tác chủ động).',
        b: -0.3,
      },
      {
        topic: 'Đọc hiểu Tiếng Việt · Phân tích dẫn chứng',
        cog: 'HIEU',
        q: 'Dẫn chứng về việc đọc *Truyện Kiều* ở tuổi 15, tuổi 30 và tuổi 60 nhằm chứng minh luận điểm nào?',
        ok: 'Trải nghiệm sống và độ chín tâm hồn của người đọc làm thay đổi, mở rộng tầng nghĩa tiếp nhận của cùng một văn bản.',
        bad: [
          'Văn bản chữ Nôm của Nguyễn Du liên tục bị in khác đi theo từng thập kỷ.',
          'Chỉ những người trên sáu mươi tuổi mới nên đọc các tác phẩm thơ cổ điển.',
          'Cốt truyện chỉ có giá trị đối với lứa tuổi học sinh trung học.',
        ],
        sol: 'Văn bản vẫn giữ nguyên, nhưng khi vốn sống của người đọc lớn lên (15 → 30 → 60 tuổi), chiều sâu cảm thụ mở ra từ cốt truyện → bi kịch cá nhân → chữ tâm nhân sinh.',
        b: -0.1,
      },
      {
        topic: 'Đọc hiểu Tiếng Việt · Giải thích khái niệm',
        cog: 'HIEU',
        q: 'Thuật ngữ ẩn dụ **«đọc quỳ gối»** trong đoạn thứ hai chỉ thái độ tiếp nhận như thế nào?',
        ok: 'Tuyệt đối hóa mọi điều in trong sách, phục tùng thiếu tư duy chất vấn và không kiểm chứng theo bối cảnh.',
        bad: [
          'Tư thế ngồi đọc sách sai quy cách gây ảnh hưởng cột sống.',
          'Sự kính trọng lễ phép đối với các bậc thầy cô và tác giả lớn tuổi.',
          'Thói quen đọc thật chậm từng chương để ghi nhớ chi tiết.',
        ],
        sol: 'Tác giả giải thích ngay sau gạch ngang: *«tức tiếp nhận mọi nhận định trên trang giấy như chân lí bất biến mà không dám đặt câu hỏi "Vì sao?..."»*.',
        b: 0.0,
      },
      {
        topic: 'Đọc hiểu Tiếng Việt · Phép lập luận',
        cog: 'BIET',
        q: 'Thao tác lập luận nổi bật được tác giả sử dụng xuyên suốt hai đoạn văn để làm rõ bản chất việc đọc chân chính là gì?',
        ok: 'Kết hợp bình luận, phân tích với đối lập tương phản (rót bình rỗng / đọc quỳ gối >< đối thoại bình đẳng / phản biện tỉnh táo).',
        bad: [
          'Thống kê số liệu khảo sát định lượng theo biểu đồ từng năm.',
          'Tự sự biên niên sử theo mốc thời gian xuất bản sách trên thế giới.',
          'Miêu tả ngoại hình và tiểu sử các nhân vật trong Truyện Kiều.',
        ],
        sol: 'Toàn văn bản triển khai lập luận sắc bén bằng cấu trúc tương phản *«không phải là A, mà là B»* kết hợp bình luận và dẫn chứng tiêu biểu.',
        b: 0.2,
      },
      {
        topic: 'Đọc hiểu Tiếng Việt · Suy luận nâng cao',
        cog: 'VAN_DUNG',
        q: 'Theo tác giả, sự cân bằng nào tạo nên chân dung của «một người đọc trưởng thành»?',
        ok: 'Kết hợp hài hòa giữa lòng khiêm tốn tri ân trí tuệ tiền nhân với năng lực phản biện độc lập để vận dụng vào thực tiễn.',
        bad: [
          'Bác bỏ mọi quan điểm của sách cũ để tự viết lại hoàn toàn tri thức từ con số không.',
          'Đọc càng nhiều đầu sách trong thời gian ngắn nhất mà không cần dừng lại chất vấn.',
          'Chỉ đọc những cuốn sách củng cố sẵn định kiến cá nhân của bản thân.',
        ],
        sol: 'Câu kết đúc kết hai vế hài hòa: *«biết tri ân trí tuệ của người đi trước, nhưng đồng thời giữ cho mình đôi mắt phản biện tỉnh táo...»*.',
        b: 0.4,
      },
    ],
  },

  // ĐỀ 4 · VB2 (Khoa học năng lượng & Kinh tế tuần hoàn Pin xe điện)
  {
    passageMd:
      '**Đọc ngữ liệu sau và trả lời các câu hỏi từ 26 đến 30:**\n\n' +
      'Sự bùng nổ của phương tiện giao thông điện hóa giúp cắt giảm trực tiếp khí thải $\\text{CO}_2$, $\\text{NO}_x$ và bụi mịn $\\text{PM}_{2.5}$ trên đường phố đô thị, nhưng đồng thời đặt ra bài toán quản lí vòng đời cho hàng triệu khối **pin Lithium-ion** sau $8 - 10$ năm vận hành. Khi dung lượng lưu trữ của pin xe điện suy giảm xuống còn khoảng $70\\% - 80\\%$ so với ban đầu, chúng không còn đáp ứng yêu cầu tăng tốc và quãng đường di chuyển dài của ô tô, song vẫn còn quá giá trị để đem đi tiêu hủy ngay.\n\n' +
      'Mô hình **kinh tế tuần hoàn pin hai tầng** đang mở ra lời giải bền vững cho thách thức này. Ở tầng thứ nhất (*tái sử dụng bậc hai – second-life*), các mô-đun pin đạt chuẩn an toàn được kiểm định và ghép thành trạm lưu trữ điện tĩnh cho hệ thống điện mặt trời áp mái hoặc trạm sạc dự phòng thêm $5 - 7$ năm nữa. Chỉ khi pin hết hẳn tuổi thọ lưu trữ, chúng mới chuyển sang tầng thứ hai (*tái chế thủy luyện – hydrometallurgy*): dùng dung dịch hóa học chọn lọc ở nhiệt độ thấp để thu hồi trên $95\\%$ kim loại chiến lược như Lithium, Cobalt, Nickel và Đồng, giảm mạnh nhu cầu khai thác quặng nguyên sinh.\n\n' +
      '*(Theo Tạp chí Năng lượng Sạch & Vật liệu Tiên tiến, Tập 14, 2026)*',
    questions: [
      {
        topic: 'Đọc hiểu Khoa học · Số liệu ngưỡng kỹ thuật',
        cog: 'BIET',
        q: 'Theo văn bản, pin Lithium-ion trên ô tô điện thường cần thay thế hoặc chuyển mục đích sau $8 - 10$ năm khi dung lượng lưu trữ còn khoảng bao nhiêu phần trăm?',
        ok: 'Còn khoảng 70% – 80% dung lượng ban đầu.',
        bad: [
          'Còn đúng 0% dung lượng ban đầu.',
          'Còn trên 95% dung lượng ban đầu.',
          'Còn dưới 5% – 7% dung lượng ban đầu.',
        ],
        sol: 'Đoạn 1 nêu rõ: *«Khi dung lượng lưu trữ của pin xe điện suy giảm xuống còn khoảng 70% – 80% so với ban đầu, chúng không còn đáp ứng yêu cầu tăng tốc và quãng đường di chuyển dài của ô tô...»*.',
        b: -0.5,
      },
      {
        topic: 'Đọc hiểu Khoa học · Quy trình tuần hoàn',
        cog: 'BIET',
        q: 'Ở tầng thứ nhất (*second-life*) của mô hình kinh tế tuần hoàn pin hai tầng, các khối pin cũ từ ô tô điện được ứng dụng vào mục đích gì?',
        ok: 'Lắp ghép thành trạm lưu trữ điện tĩnh cho điện mặt trời áp mái hoặc trạm sạc dự phòng thêm 5 – 7 năm.',
        bad: [
          'Nung chảy ngay lập tức ở lò cao trên 1.500°C để đúc vỏ xe thép.',
          'Chôn lấp trực tiếp tại các bãi rác sinh hoạt ngoại thành.',
          'Lắp sang máy bay thương mại đường dài đòi hỏi công suất tức thời cao hơn ô tô.',
        ],
        sol: 'Đoạn 2 mô tả tầng 1: *«các mô-đun pin đạt chuẩn an toàn được kiểm định và ghép thành trạm lưu trữ điện tĩnh cho hệ thống điện mặt trời áp mái hoặc trạm sạc dự phòng thêm 5 – 7 năm nữa»*.',
        b: -0.3,
      },
      {
        topic: 'Đọc hiểu Khoa học · Công nghệ thủy luyện',
        cog: 'HIEU',
        q: 'Ưu điểm nổi bật của phương pháp **tái chế thủy luyện (hydrometallurgy)** nêu ở tầng thứ hai là gì?',
        ok: 'Dùng dung dịch chọn lọc ở nhiệt độ thấp giúp thu hồi trên 95% các kim loại quý như Lithium, Cobalt, Nickel và Đồng.',
        bad: [
          'Biến vỏ nhựa của pin thành nhiên liệu xăng sinh học cho động cơ đốt trong.',
          'Không cần sử dụng bất kỳ dung dịch hóa học hay quy trình phân tách nào.',
          'Tự động khôi phục khối pin cũ trở lại 100% dung lượng mà không cần tháo rời.',
        ],
        sol: 'Câu cuối đoạn 2 nêu rõ: *«dùng dung dịch hóa học chọn lọc ở nhiệt độ thấp để thu hồi trên 95% kim loại chiến lược như Lithium, Cobalt, Nickel và Đồng»*.',
        b: 0.0,
      },
      {
        topic: 'Đọc hiểu Khoa học · Lập luận logic',
        cog: 'HIEU',
        q: 'Vì sao việc đưa pin còn $70\\% - 80\\%$ dung lượng qua bước *second-life* trước khi đem tái chế thủy luyện lại tối ưu hơn đem tái chế ngay lập tức?',
        ok: 'Vì kéo dài thêm 5 – 7 năm giá trị khai thác hữu ích của viên pin mà chưa tốn năng lượng và hóa chất phân tách sớm.',
        bad: [
          'Vì pin còn 80% dung lượng không chứa Lithium hay Cobalt bên trong.',
          'Vì trạm điện mặt trời áp mái không cần bất kỳ kiểm định an toàn nào.',
          'Vì sau 5 – 7 năm lưu trữ tĩnh, khối lượng kim loại đồng trong pin sẽ tự nhân đôi.',
        ],
        sol: 'Nguyên tắc kinh tế tuần hoàn ưu tiên **kéo dài vòng đời sử dụng (Reuse/Repurpose)** trước khi **tái chế vật liệu (Recycle)** để tối đa hóa hiệu suất tài nguyên trên mỗi đơn vị năng lượng sản xuất ban đầu.',
        b: 0.3,
      },
      {
        topic: 'Đọc hiểu Khoa học · Đánh giá tổng hợp',
        cog: 'VAN_DUNG',
        q: 'Nhận định nào sau đây phản ánh khách quan nhất quan điểm của bài viết về quá trình chuyển đổi sang giao thông điện hóa?',
        ok: 'Giao thông điện giảm ô nhiễm không khí đô thị rõ rệt, và tính bền vững trọn vòng đời của nó phụ thuộc chặt chẽ vào hệ sinh thái tái sử dụng – tái chế pin.',
        bad: [
          'Xe điện gây ô nhiễm bụi mịn PM2.5 trên đường phố nặng hơn xe động cơ đốt trong.',
          'Pin Lithium-ion hoàn toàn không thể tái chế được bằng công nghệ hiện đại.',
          'Khai thác quặng nguyên sinh luôn rẻ và thân thiện môi trường hơn thu hồi kim loại từ pin cũ.',
        ],
        sol: 'Văn bản đánh giá khách quan hai mặt: ghi nhận lợi ích giảm $\\text{CO}_2, \\text{NO}_x, \\text{PM}_{2.5}$ tại đô thị và chỉ ra giải pháp kinh tế tuần hoàn 2 tầng để khép kín vòng đời vật liệu bền vững.',
        b: 0.4,
      },
    ],
  },

  // ĐỀ 5 · VB1 (Di sản văn hóa sống & Sáng tạo đương đại)
  {
    passageMd:
      '**Đọc ngữ liệu sau và trả lời các câu hỏi từ 21 đến 25:**\n\n' +
      'Nhiều người vẫn hình dung bảo tồn di sản văn hóa giống như việc đặt một chiếc bình gốm cổ vào tủ kính khóa chặt: càng ít chạm vào, di sản càng nguyên vẹn. Cách tiếp cận «đóng băng» ấy có thể đúng với hiện vật khảo cổ dễ vỡ, nhưng nếu áp dụng máy móc cho các **di sản văn hóa phi vật thể** như dân ca quan họ, đờn ca tài tử Nam Bộ, nghề dệt thổ cẩm hay nghệ thuật múa rối nước thì vô tình lại tách di sản khỏi hơi thở đời sống — mảnh đất duy nhất nuôi dưỡng chúng.\n\n' +
      'Một di sản phi vật thể chỉ thực sự sống khi thế hệ trẻ hôm nay tìm thấy trong đó chất liệu để kể câu chuyện của thời đại mình. Khi một nhạc sĩ trẻ phối âm giai điệu ngũ cung Nam Bộ cùng dàn nhạc giao hưởng hiện đại, hay một nhà thiết kế đưa hoa văn thổ cẩm lên trang phục ứng dụng hằng ngày với sự tôn trọng ngữ nghĩa văn hóa gốc, truyền thống không hề bị «pha loãng» mà trái lại được tiếp thêm sinh khí mới. Truyền thống không phải là đống tro tàn để thờ phụng, mà là ngọn lửa cần được truyền đi.\n\n' +
      '*(Theo Phan Cẩm Thượng, Truyền thống và sự tiếp biến sáng tạo, NXB Thế giới, 2025)*',
    questions: [
      {
        topic: 'Đọc hiểu Tiếng Việt · Phê phán quan niệm',
        cog: 'HIEU',
        q: 'Theo tác giả, hạn chế lớn nhất của cách tiếp cận bảo tồn «đóng băng» khi áp dụng máy móc vào di sản văn hóa phi vật thể là gì?',
        ok: 'Tách rời di sản phi vật thể khỏi đời sống thực hành đương đại, khiến di sản mất đi môi trường nuôi dưỡng tự nhiên.',
        bad: [
          'Làm hư hỏng các hiện vật khảo cổ bằng gốm sứ trưng bày trong bảo tàng.',
          'Khiến giới trẻ sáng tác quá nhiều bản nhạc giao hưởng mới.',
          'Làm tăng chi phí sản xuất trang phục thổ cẩm truyền thống.',
        ],
        sol: 'Đoạn 1 phân tích rõ: cách bảo tồn đóng băng có thể đúng với cổ vật dễ vỡ, nhưng áp vào di sản phi vật thể *«thì vô tình lại tách di sản khỏi hơi thở đời sống — mảnh đất duy nhất nuôi dưỡng chúng»*.',
        b: -0.3,
      },
      {
        topic: 'Đọc hiểu Tiếng Việt · Biện pháp tu từ',
        cog: 'HIEU',
        q: 'Câu kết *«Truyền thống không phải là đống tro tàn để thờ phụng, mà là ngọn lửa cần được truyền đi»* sử dụng phép tu từ nổi bật nào?',
        ok: 'Ẩn dụ kết hợp tương phản đối lập («đống tro tàn» >< «ngọn lửa»).',
        bad: [
          'Nói giảm nói tránh nhằm che giấu sự mai một của nghề thủ công.',
          'Liệt kê tăng tiến các loại hình sân khấu dân gian Việt Nam.',
          'Hoán dụ lấy bộ phận cơ thể chỉ người nghệ sĩ biểu diễn.',
        ],
        sol: '*«Đống tro tàn»* (cái tĩnh tại, nguội lạnh của quá khứ) và *«ngọn lửa»* (sức sống ấm nóng tiếp nối sáng tạo) là cặp **ẩn dụ đối lập** giàu sức gợi.',
        b: -0.2,
      },
      {
        topic: 'Đọc hiểu Tiếng Việt · Điều kiện sáng tạo',
        cog: 'BIET',
        q: 'Trong đoạn thứ hai, tác giả nhấn mạnh điều kiện quan trọng nào khi người trẻ đưa chất liệu truyền thống (như hoa văn thổ cẩm) vào sản phẩm đương đại?',
        ok: 'Phải dựa trên sự thấu hiểu và tôn trọng ngữ nghĩa văn hóa gốc của di sản.',
        bad: [
          'Phải giữ nguyên 100% kiểu dáng cổ mà không được thay đổi bất kỳ đường cắt nào.',
          'Phải tách hoàn toàn sản phẩm khỏi nhu cầu ứng dụng hằng ngày.',
          'Chỉ được phép biểu diễn cho các nhà nghiên cứu chuyên ngành xem.',
        ],
        sol: 'Đoạn 2 nêu rõ điều kiện chuẩn mực: *«đưa hoa văn thổ cẩm lên trang phục ứng dụng hằng ngày với sự tôn trọng ngữ nghĩa văn hóa gốc»*.',
        b: -0.4,
      },
      {
        topic: 'Đọc hiểu Tiếng Việt · Phân biệt phạm vi',
        cog: 'HIEU',
        q: 'Chi tiết nào chứng tỏ cái nhìn của tác giả rất biện chứng, không cực đoan phủ nhận bảo tồn nguyên trạng?',
        ok: 'Tác giả thừa nhận cách bảo quản trong tủ kính vẫn phù hợp và cần thiết đối với các hiện vật khảo cổ vật chất dễ vỡ.',
        bad: [
          'Tác giả đề nghị dỡ bỏ toàn bộ tủ kính tại các bảo tàng lịch sử quốc gia.',
          'Tác giả cho rằng đờn ca tài tử không cần nghệ nhân truyền dạy kỹ thuật cổ.',
          'Tác giả phủ nhận hoàn toàn giá trị của âm nhạc giao hưởng phương Tây.',
        ],
        sol: 'Câu 2 đoạn 1 viết rất khách quan: *«Cách tiếp cận "đóng băng" ấy có thể đúng với hiện vật khảo cổ dễ vỡ, nhưng nếu áp dụng máy móc cho các di sản văn hóa phi vật thể...»*.',
        b: 0.2,
      },
      {
        topic: 'Đọc hiểu Tiếng Việt · Vận dụng thực tiễn',
        cog: 'VAN_DUNG',
        q: 'Dự án nào của học sinh dưới đây thể hiện đúng nhất tinh thần «truyền đi ngọn lửa di sản» mà văn bản đề cập?',
        ok: 'Số hóa làn điệu đờn ca tài tử kèm podcast kể chuyện lịch sử vùng đất Nam Bộ và sáng tác ca khúc mới lấy cảm hứng từ điệu Dạ cổ hoài lang.',
        bad: [
          'Sao chép tư liệu đờn ca tài tử cất vào kho lưu trữ khóa kín, hạn chế công chúng tiếp cận.',
          'Lấy trang phục nghi lễ thiêng liêng của đồng bào dân tộc làm đạo cụ giễu nhại câu lượt xem mà không tìm hiểu ý nghĩa.',
          'Thay thế hoàn toàn âm nhạc dân tộc trong lễ hội truyền thống bằng nhạc điện tử nước ngoài.',
        ],
        sol: 'Phương án đúng kết hợp hài hòa giữa **tôn trọng giá trị gốc** (tư liệu chuẩn, lịch sử vùng đất) và **tiếp biến sáng tạo gần gũi người trẻ** (podcast, sáng tác mới).',
        b: 0.4,
      },
    ],
  },

  // ĐỀ 5 · VB2 (Khoa học y sinh: Nhịp sinh học Circadian & Ánh sáng xanh)
  {
    passageMd:
      '**Đọc ngữ liệu sau và trả lời các câu hỏi từ 26 đến 30:**\n\n' +
      'Mọi tế bào trong cơ thể người đều vận hành theo một đồng hồ sinh học nội sinh chu kỳ xấp xỉ $24$ giờ, gọi là **nhịp sinh học ngày – đêm** (*circadian rhythm*), được điều phối trung tâm bởi nhân trên giao thoa thị giác (*SCN*) nằm tại vùng dưới đồi của não bộ. Tín hiệu hiệu chỉnh mạnh nhất của đồng hồ này là ánh sáng đi qua nhóm tế bào hạch võng mạc nhạy sáng chứa sắc tố *melanopsin*, đặc biệt nhạy với dải ánh sáng xanh có bước sóng ngắn từ $460\\text{ nm}$ đến $480\\text{ nm}$.\n\n' +
      'Vào buổi sáng, ánh sáng mặt trời tự nhiên ức chế tuyến tùng tiết hormone gây buồn ngủ *melatonin* và kích hoạt *cortisol* ở mức sinh lí giúp cơ thể tỉnh táo, tập trung học tập. Ngược lại, việc tiếp xúc gần với màn hình LED phát ánh sáng xanh cường độ cao sau $22$ giờ đêm đánh lừa nhân *SCN* rằng «ban ngày vẫn chưa kết thúc», làm chậm thời điểm tiết *melatonin* từ $60$ đến $90$ phút. Tình trạng lệch pha sinh học kéo dài không chỉ rút ngắn pha ngủ sâu (*NREM*) — giai đoạn não bộ củng cố trí nhớ dài hạn từ vùng hồi hải mã sang vỏ não — mà còn làm rối loạn độ nhạy insulin và chuyển hóa năng lượng.\n\n' +
      '*(Theo Tạp chí Y sinh học & Thần kinh Nhận thức, Số 8, 2026)*',
    questions: [
      {
        topic: 'Đọc hiểu Khoa học · Cấu trúc giải phẫu',
        cog: 'BIET',
        q: 'Theo văn bản, trung tâm điều phối đồng hồ sinh học chu kỳ 24 giờ của cơ thể người nằm ở bộ phận nào?',
        ok: 'Nhân trên giao thoa thị giác (SCN) tại vùng dưới đồi của não bộ.',
        bad: [
          'Tuyến tụy nội tiết trong khoang bụng.',
          'Lớp giác mạc ngoài cùng của nhãn cầu.',
          'Tế bào cơ vân ở chi trên và chi dưới.',
        ],
        sol: 'Đoạn 1 nêu rõ: *«được điều phối trung tâm bởi nhân trên giao thoa thị giác (SCN) nằm tại vùng dưới đồi của não bộ»*.',
        b: -0.5,
      },
      {
        topic: 'Đọc hiểu Khoa học · Bước sóng ánh sáng',
        cog: 'BIET',
        q: 'Sắc tố *melanopsin* trong tế bào hạch võng mạc nhạy cảm đặc biệt với dải bước sóng ánh sáng nào?',
        ok: 'Dải ánh sáng xanh bước sóng ngắn từ 460 nm đến 480 nm.',
        bad: [
          'Tia hồng ngoại bước sóng trên 800 nm.',
          'Ánh sáng đỏ bước sóng từ 650 nm đến 700 nm.',
          'Sóng vô tuyến tần số thấp dưới 100 Hz.',
        ],
        sol: 'Câu cuối đoạn 1: *«đặc biệt nhạy với dải ánh sáng xanh có bước sóng ngắn từ 460 nm đến 480 nm»*.',
        b: -0.4,
      },
      {
        topic: 'Đọc hiểu Khoa học · Cơ chế sinh lí',
        cog: 'HIEU',
        q: 'Vì sao sử dụng màn hình LED sát mắt sau 22 giờ đêm lại khiến học sinh khó đi vào giấc ngủ?',
        ok: 'Vì ánh sáng xanh từ màn hình báo tín hiệu giả như ban ngày lên nhân SCN, làm ức chế và trì hoãn tiết hormone melatonin từ 60 đến 90 phút.',
        bad: [
          'Vì màn hình LED làm tuyến tùng tiết quá nhiều melatonin ngay lập tức lúc 22 giờ.',
          'Vì ánh sáng xanh phá hủy hoàn toàn vùng hồi hải mã chỉ sau một đêm.',
          'Vì ánh sáng màn hình làm nhiệt độ phòng tăng thêm 10°C.',
        ],
        sol: 'Đoạn 2 giải thích: ánh sáng xanh ban đêm *«đánh lừa nhân SCN rằng "ban ngày vẫn chưa kết thúc", làm chậm thời điểm tiết melatonin từ 60 đến 90 phút»*.',
        b: 0.0,
      },
      {
        topic: 'Đọc hiểu Khoa học · Trí nhớ & Giấc ngủ',
        cog: 'HIEU',
        q: 'Theo đoạn thứ hai, việc bị rút ngắn pha ngủ sâu (*NREM*) ảnh hưởng trực tiếp thế nào đến hiệu quả học tập?',
        ok: 'Làm suy giảm quá trình củng cố, chuyển giao trí nhớ dài hạn từ vùng hồi hải mã sang vỏ não.',
        bad: [
          'Làm tăng quá mức tốc độ đọc hiểu vào sáng hôm sau.',
          'Khiến sắc tố melanopsin ngừng phản ứng với ánh sáng mặt trời ban ngày.',
          'Giúp não bộ lưu trữ công thức tốt hơn nhờ thức khuya ôn bài liên tục.',
        ],
        sol: 'Câu cuối đoạn 2 chỉ rõ pha ngủ sâu (*NREM*) là *«giai đoạn não bộ củng cố trí nhớ dài hạn từ vùng hồi hải mã sang vỏ não»*.',
        b: 0.2,
      },
      {
        topic: 'Đọc hiểu Khoa học · Vận dụng thói quen',
        cog: 'VAN_DUNG',
        q: 'Từ cơ chế sinh học nêu trong bài, cặp thói quen nào dưới đây giúp học sinh tối ưu hóa cả sự tỉnh táo ban ngày lẫn khả năng ghi nhớ kiến thức lâu dài?',
        ok: 'Đón ánh sáng tự nhiên buổi sáng sớm để đồng bộ nhân SCN và ngưng nhìn màn hình phát ánh sáng xanh ít nhất 1 giờ trước khi ngủ đêm.',
        bad: [
          'Kéo kín rèm tối suốt buổi sáng và bật đèn LED trắng cường độ mạnh sau 22 giờ đêm để học bài.',
          'Đeo kính chắn sáng suốt ban ngày và dùng điện thoại sát mắt trên giường trước khi ngủ.',
          'Chỉ ngủ 3 tiếng mỗi đêm để dành tối đa thời gian nạp thông tin mới vào hồi hải mã.',
        ],
        sol: 'Ánh sáng mặt trời buổi sáng giúp ức chế melatonin + kích hoạt cortisol tỉnh táo; ngưng ánh sáng xanh sau 22h giúp melatonin tiết đúng nhịp và bảo toàn giấc ngủ sâu NREM củng cố trí nhớ.',
        b: 0.4,
      },
    ],
  },
]

// =========================================================================
// 25 CÂU ERROR IDENTIFICATION TIẾNG ANH CHUẨN ĐGNL ĐHQG-HCM (Câu 41–45 × 5 đề)
// =========================================================================
const VACT_EN_ERROR_25: StandaloneSeed[] = [
  // Đề 1 (0..4)
  {
    topic: 'Error Identification · Subject-Verb Agreement',
    cog: 'BIET',
    q: 'Identify the underlined part that needs correction: *"The **number** (A) of high school students **participating** (B) in AI research projects **have increased** (C) dramatically **over** (D) the past three years."*',
    ok: '(C) have increased → has increased',
    bad: ['(A) number', '(B) participating', '(D) over'],
    sol: 'Cấu trúc **The number of + N số nhiều + V số ít** (khác với *A number of + N số nhiều + V số nhiều*) → phải sửa `have increased` thành **`has increased`**.',
    tip: 'Quy tắc 3 giây: **The number of → V số ít (`has/is`)** · **A number of → V số nhiều (`have/are`)**!',
    b: -0.4,
  },
  {
    topic: 'Error Identification · Confusing Adjectives',
    cog: 'HIEU',
    q: 'Identify the underlined part that needs correction: *"Installing rooftop solar panels is an **economy** (A) and **environmentally** (B) friendly solution **that helps** (C) households reduce monthly electricity **bills** (D)."*',
    ok: '(A) economy → economical',
    bad: ['(B) environmentally', '(C) that helps', '(D) bills'],
    sol: 'Cần một tính từ mang nghĩa **tiết kiệm, hiệu quả chi phí** bổ nghĩa cho danh từ *solution* → dùng **`economical`** (*economy* là danh từ nền kinh tế; *economic* là thuộc về kinh tế).',
    tip: 'Cặp từ kinh điển V-ACT: **economic** (thuộc kinh tế) vs **economical** (tiết kiệm, ít tốn kém)!',
    b: 0.1,
  },
  {
    topic: 'Error Identification · Parallel Structure',
    cog: 'HIEU',
    q: 'Identify the underlined part that needs correction: *"Successful candidates must demonstrate strong **analytical** (A) thinking, effective **teamwork** (B), and **communicating** (C) clearly **under** (D) tight deadlines."*',
    ok: '(C) communicating → clear communication (cấu trúc song song cụm danh từ)',
    bad: ['(A) analytical', '(B) teamwork', '(D) under'],
    sol: 'Phép liệt kê song song sau động từ *demonstrate*: cụm danh từ 1 (*strong analytical thinking*), cụm danh từ 2 (*effective teamwork*) → thành phần thứ 3 cũng phải là cụm danh từ (**`clear communication`**), không dùng mệnh đề V-ing lệch cấu trúc.',
    tip: 'Thấy `A, B, and C`: kiểm tra từ loại của A, B, C phải **song song đồng dạng (N – N – N hoặc V-ing – V-ing – V-ing)**!',
    b: 0.2,
  },
  {
    topic: 'Error Identification · Dangling Participle',
    cog: 'VAN_DUNG',
    q: 'Identify the underlined part that needs correction: *"**Walking** (A) along the Saigon River at sunset, **the skyline** (B) of Thu Thiem **appeared** (C) breathtakingly vibrant **to** (D) the tourists."*',
    ok: '(B) the skyline → the tourists saw the skyline (lỗi phân từ treo không cùng chủ ngữ)',
    bad: ['(A) Walking', '(C) appeared', '(D) to'],
    sol: 'Mệnh đề phân từ rút gọn mở đầu *Walking along the Saigon River...* đòi hỏi chủ ngữ chính ngay sau dấu phẩy phải là **người đi bộ** (*the tourists*), không thể là *the skyline* (đường chân trời không biết đi bộ!).',
    tip: 'Mở đầu bằng `V-ing / V3, S + V`: kiểm tra ngay `S` có thực hiện được hành động đầu câu không (Dangling Participle)!',
    b: 0.6,
  },
  {
    topic: 'Error Identification · Pronoun Reference',
    cog: 'HIEU',
    q: 'Identify the underlined part that needs correction: *"When **a lithium-ion battery** (A) loses **their** (B) storage capacity below seventy percent, **engineers** (C) can repurpose it **for** (D) stationary solar storage."*',
    ok: '(B) their → its',
    bad: ['(A) a lithium-ion battery', '(C) engineers', '(D) for'],
    sol: 'Tiền ngữ *a lithium-ion battery* là danh từ số ít chỉ vật (phía sau cũng dùng *it*), nên tính từ sở hữu phải là **`its`** chứ không phải *their*.',
    tip: 'Gạch chân mọi tính từ sở hữu `its / their / his` trong bài Error ID và dò ngược về danh từ số ít hay số nhiều!',
    b: -0.2,
  },

  // Đề 2 (5..9)
  {
    topic: 'Error Identification · Subject-Verb Agreement',
    cog: 'BIET',
    q: 'Identify the underlined part that needs correction: *"Neither the **project manager** (A) nor the two **research assistants** (B) **was** (C) aware of the server outage **until** (D) midnight."*',
    ok: '(C) was → were',
    bad: ['(A) project manager', '(B) research assistants', '(D) until'],
    sol: 'Cấu trúc **Neither $S_1$ nor $S_2$ + V**: động từ chia theo chủ ngữ gần nó nhất ($S_2 = \\text{the two research assistants}$, số nhiều) → sửa `was` thành **`were`**.',
    tip: 'Với `Either...or / Neither...nor / Not only...but also`: chia động từ theo **chủ ngữ đứng gần động từ nhất ($S_2$)**!',
    b: -0.3,
  },
  {
    topic: 'Error Identification · Confusing Adjectives',
    cog: 'HIEU',
    q: 'Identify the underlined part that needs correction: *"Reunification Palace is one of the most famous **history** (A) landmarks **in** (B) Ho Chi Minh City, **attracting** (C) millions of visitors **annually** (D)."*',
    ok: '(A) history → historic / historical',
    bad: ['(B) in', '(C) attracting', '(D) annually'],
    sol: 'Trước danh từ *landmarks* cần tính từ mang nghĩa có ý nghĩa lịch sử trọng đại (**`historic landmarks`**), không dùng danh từ *history* trực tiếp theo lối sai từ loại.',
    tip: '**historic** = mang dấu ấn lịch sử trọng đại (*historic landmark/victory*); **historical** = thuộc về nghiên cứu/tư liệu lịch sử.',
    b: 0.0,
  },
  {
    topic: 'Error Identification · Inversion Grammar',
    cog: 'HIEU',
    q: 'Identify the underlined part that needs correction: *"**Hardly** (A) the train **had left** (B) Ben Thanh Station **when** (C) heavy rain **began** (D) to pour across the city."*',
    ok: '(B) the train had left → had the train left',
    bad: ['(A) Hardly', '(C) when', '(D) began'],
    sol: 'Trạng từ phủ định **Hardly / Scarcely** đứng đầu câu bắt buộc **đảo ngữ trợ động từ `had` lên trước chủ ngữ**: **`Hardly had the train left... when...`**.',
    tip: 'Công thức đảo ngữ vàng: **`Hardly / Scarcely + had + S + V3 + when + S + V2`** (`No sooner + had + S + V3 + than...`)!',
    b: 0.2,
  },
  {
    topic: 'Error Identification · Quantifiers & Nouns',
    cog: 'BIET',
    q: 'Identify the underlined part that needs correction: *"Researchers collected **a large amount** (A) of **water samples** (B) from **different** (C) monitoring stations along **the** (D) Dong Nai River."*',
    ok: '(A) a large amount → a large number',
    bad: ['(B) water samples', '(C) different', '(D) the'],
    sol: '*Water samples* (các mẫu nước) là **danh từ đếm được số nhiều**, nên phải dùng **`a large number of`** (*amount of* chỉ đi với danh từ không đếm được!).',
    tip: '**amount of / deal of** + Danh từ KHÔNG đếm được; **number of / many / few** + Danh từ ĐẾM ĐƯỢC số nhiều!',
    b: -0.2,
  },
  {
    topic: 'Error Identification · Subjunctive Mood',
    cog: 'VAN_DUNG',
    q: 'Identify the underlined part that needs correction: *"The medical council **strongly** (A) recommended that every laboratory technician **wears** (B) protective goggles **while** (C) handling concentrated **acids** (D)."*',
    ok: '(B) wears → (should) wear',
    bad: ['(A) strongly', '(C) while', '(D) acids'],
    sol: 'Thức giả định (Subjunctive) sau `recommend / suggest / insist / demand that + S + (should) + V nguyên mẫu không chia` → sửa `wears` thành **`wear`**.',
    tip: 'Sau `suggest / recommend / insist / essential / vital that + S`: động từ LUÔN ở dạng **nguyên mẫu không "to" (`wear`, `be`)** dù chủ ngữ số ít!',
    b: 0.5,
  },

  // Đề 3 (10..14)
  {
    topic: 'Error Identification · Accompaniment S-V Agreement',
    cog: 'HIEU',
    q: 'Identify the underlined part that needs correction: *"The lead **architect** (A), together with three structural **engineers** (B), **are reviewing** (C) the bridge blueprint **this** (D) afternoon."*',
    ok: '(C) are reviewing → is reviewing',
    bad: ['(A) architect', '(B) engineers', '(D) this'],
    sol: 'Khi hai danh từ nối bằng **`together with / along with / as well as / accompanied by`**, động từ chia theo **chủ ngữ đầu tiên** (*The lead architect* — số ít) → sửa thành **`is reviewing`**.',
    tip: 'Gặp `S1, along with / together with / as well as S2, + V`: bỏ qua `S2`, chia động từ theo **`S1`**!',
    b: -0.1,
  },
  {
    topic: 'Error Identification · Transitive vs Intransitive Verbs',
    cog: 'HIEU',
    q: 'Identify the underlined part that needs correction: *"Rising sea temperatures **have risen** (A) the risk **of** (B) coral bleaching **across** (C) tropical marine ecosystems **worldwide** (D)."*',
    ok: '(A) have risen → have raised / increased',
    bad: ['(B) of', '(C) across', '(D) worldwide'],
    sol: '**`rise – rose – risen`** là nội động từ (không có tân ngữ trực tiếp theo sau). Phía sau có tân ngữ *the risk*, bắt buộc dùng ngoại động từ **`raise – raised – raised`** (*have raised the risk*).',
    tip: 'Phân biệt nhanh: **rise** (nội động từ: tự tăng lên, KHÔNG có tân ngữ) vs **raise + O** (ngoại động từ: làm tăng cái gì đó)!',
    b: 0.3,
  },
  {
    topic: 'Error Identification · Comparison Ellipsis',
    cog: 'VAN_DUNG',
    q: 'Identify the underlined part that needs correction: *"The carbon sequestration rate of **coastal mangroves** (A) is **up to** (B) four times higher than **tropical rainforests** (C) on **dry** (D) land."*',
    ok: '(C) tropical rainforests → that of tropical rainforests',
    bad: ['(A) coastal mangroves', '(B) up to', '(D) dry'],
    sol: 'Đối tượng đang được so sánh là **tốc độ cô lập carbon** (*The carbon sequestration rate* — số ít), không thể so sánh trực tiếp "tốc độ" với "những khu rừng". Phải dùng đại từ thay thế **`that of tropical rainforests`** (*those of* nếu danh từ số nhiều).',
    tip: 'Bẫy so sánh kinh điển V-ACT & SAT: so sánh `The N of A` với `that of B` (số ít) hoặc `those of B` (số nhiều)!',
    b: 0.7,
  },
  {
    topic: 'Error Identification · Preposition + Gerund',
    cog: 'BIET',
    q: 'Identify the underlined part that needs correction: *"Many freshmen **look forward** (A) to **join** (B) the robotics club **after** (C) completing their orientation **week** (D)."*',
    ok: '(B) join → joining',
    bad: ['(A) look forward', '(C) after', '(D) week'],
    sol: 'Trong cụm **`look forward to`**, chữ `to` là giới từ (không phải `to-infinitive`) nên theo sau bắt buộc là **`V-ing` (`joining`)**.',
    tip: '4 cụm có `to + V-ing` hay ra thi nhất: **`look forward to`, `be used to`, `object to`, `contribute to` + V-ing**!',
    b: -0.4,
  },
  {
    topic: 'Error Identification · Double Negative / Conjunction',
    cog: 'HIEU',
    q: 'Identify the underlined part that needs correction: *"**Although** (A) the experiment yielded unexpected data, **but** (B) the team **verified** (C) every sensor calibration **twice** (D)."*',
    ok: '(B) but → bỏ "but" (không dùng chung Although và but)',
    bad: ['(A) Although', '(C) verified', '(D) twice'],
    sol: 'Trong tiếng Anh chuẩn, đã dùng liên từ phụ thuộc **`Although / Though / Even though`** ở mệnh đề đầu thì **tuyệt đối không dùng `but`** ở mệnh đề chính (thừa liên từ giống tiếng Việt "Mặc dù... nhưng...").',
    tip: 'Bẫy dịch từng chữ Việt→Anh: Có **Although** thì bỏ **but**; có **Because** thì bỏ **so**!',
    b: -0.3,
  },

  // Đề 4 (15..19)
  {
    topic: 'Error Identification · Relative Clause / Preposition',
    cog: 'HIEU',
    q: 'Identify the underlined part that needs correction: *"The renewable energy conference **in that** (A) our professor **delivered** (B) the keynote speech **attracted** (C) delegates from twenty **nations** (D)."*',
    ok: '(A) in that → at which / in which',
    bad: ['(B) delivered', '(C) attracted', '(D) nations'],
    sol: 'Sau giới từ (`in, at, on, to, for...`) trong mệnh đề quan hệ, chỉ được dùng **`which`** (cho vật) hoặc **`whom`** (cho người), **không dùng `that` ngay sau giới từ** trong cấu trúc mệnh đề quan hệ định ngữ (*in which / at which*).',
    tip: 'Giới từ đứng trước đại từ quan hệ: chỉ dùng **`Giới từ + which / whom`**, KHÔNG dùng `Giới từ + that / who`!',
    b: 0.2,
  },
  {
    topic: 'Error Identification · Confusing Adjectives',
    cog: 'HIEU',
    q: 'Identify the underlined part that needs correction: *"A **considerate** (A) amount of funding **has been** (B) allocated **to upgrade** (C) public libraries across **suburban** (D) districts."*',
    ok: '(A) considerate → considerable',
    bad: ['(B) has been', '(C) to upgrade', '(D) suburban'],
    sol: '**`considerate`** nghĩa là *chu đáo, biết quan tâm đến người khác* (chỉ tính cách người); để chỉ số lượng **đáng kể, lớn** bổ nghĩa cho *amount of funding* phải dùng **`considerable`**.',
    tip: 'Cặp tính từ bẫy V-ACT: **considerable** (đáng kể, lớn) vs **considerate** (ân cần, chu đáo)!',
    b: 0.3,
  },
  {
    topic: 'Error Identification · Conditional Tense',
    cog: 'BIET',
    q: 'Identify the underlined part that needs correction: *"If the sensor **had detected** (A) the pressure drop earlier, the automated valve **will shut** (B) down the pipeline **before** (C) any leakage **occurred** (D)."*',
    ok: '(B) will shut → would have shut',
    bad: ['(A) had detected', '(C) before', '(D) occurred'],
    sol: 'Mệnh đề *If* chia quá khứ hoàn thành (`had detected`) diễn tả giả định trái thực tế trong quá khứ (Câu điều kiện loại 3) → mệnh đề chính phải chia **`would have + V3` (`would have shut`)**.',
    tip: 'Điều kiện loại 3 trái quá khứ: **`If + S + had V3, S + would/could have V3`**!',
    b: -0.3,
  },
  {
    topic: 'Error Identification · Participle Voice (-ing vs -ed)',
    cog: 'HIEU',
    q: 'Identify the underlined part that needs correction: *"Data **collecting** (A) from five coastal weather buoys **confirm** (B) that wave height **peaks** (C) during the northeast monsoon **season** (D)."*',
    ok: '(A) collecting → collected',
    bad: ['(B) confirm', '(C) peaks', '(D) season'],
    sol: 'Dữ liệu (*Data*) **được thu thập** (bị động rút gọn mệnh đề quan hệ *which were collected*) → phải dùng quá khứ phân từ **`collected`**, không dùng *collecting*.',
    tip: 'Rút gọn mệnh đề quan hệ: Chủ động dùng **`V-ing`**, Bị động (thường có `by / from` theo sau vật) dùng **`V3/ed`**!',
    b: 0.1,
  },
  {
    topic: 'Error Identification · Uncountable Nouns',
    cog: 'BIET',
    q: 'Identify the underlined part that needs correction: *"The career counselor gave the twelfth graders **many useful advices** (A) on **choosing** (B) interdisciplinary majors **at** (C) national **universities** (D)."*',
    ok: '(A) many useful advices → much useful advice / many useful pieces of advice',
    bad: ['(B) choosing', '(C) at', '(D) universities'],
    sol: '**`advice`** (lời khuyên), `information`, `equipment`, `furniture`, `research` là **danh từ không đếm được**, tuyệt đối không thêm `-s` và không đi trực tiếp với `many`.',
    tip: '5 danh từ KHÔNG đếm được cấm thêm `-s`: **`advice, information, equipment, furniture, knowledge`**!',
    b: -0.4,
  },

  // Đề 5 (20..24)
  {
    topic: 'Error Identification · Fractional S-V Agreement',
    cog: 'HIEU',
    q: 'Identify the underlined part that needs correction: *"Nearly **two-thirds** (A) of the freshwater **consumed** (B) in the region **are used** (C) for agricultural **irrigation** (D)."*',
    ok: '(C) are used → is used',
    bad: ['(A) two-thirds', '(B) consumed', '(D) irrigation'],
    sol: 'Với phân số / phần trăm **`two-thirds / 70% of + N`**, động từ chia theo danh từ `N` đứng sau *of*. Ở đây *the freshwater* là danh từ không đếm được → động từ phải chia số ít **`is used`**.',
    tip: '`Phân số / Phần trăm + of + N + V`: chia `V` theo danh từ **`N`** (không chia theo tử số phân số)!',
    b: 0.1,
  },
  {
    topic: 'Error Identification · Confusing Adjectives',
    cog: 'HIEU',
    q: 'Identify the underlined part that needs correction: *"All online transactions on the education portal are encrypted to keep **personal** (A) academic records **strictly** (B) **confident** (C) at all **times** (D)."*',
    ok: '(C) confident → confidential',
    bad: ['(A) personal', '(B) strictly', '(D) times'],
    sol: '**`confident`** nghĩa là *tự tin*; để chỉ hồ sơ dữ liệu được giữ **bảo mật, tuyệt mật** phải dùng tính từ **`confidential`** (*strictly confidential*).',
    tip: 'Cặp từ bẫy đề ĐGNL: **confident** (tự tin) vs **confidential** (bảo mật, bí mật)!',
    b: 0.2,
  },
  {
    topic: 'Error Identification · Causative Structure',
    cog: 'BIET',
    q: 'Identify the underlined part that needs correction: *"Before submitting the thesis, Mai **had** (A) all statistical tables **checking** (B) carefully **by** (C) her research **supervisor** (D)."*',
    ok: '(B) checking → checked',
    bad: ['(A) had', '(C) by', '(D) supervisor'],
    sol: 'Thể sai khiến bị động: **`have / get + something + V3/ed (+ by someone)`** (*all statistical tables* được kiểm tra bởi giáo viên hướng dẫn) → sửa `checking` thành **`checked`**.',
    tip: 'Sai khiến chủ động: `have sb V / get sb to V`; Sai khiến bị động: **`have / get + vật + V3/ed`**!',
    b: -0.2,
  },
  {
    topic: 'Error Identification · Inversion with Only After',
    cog: 'VAN_DUNG',
    q: 'Identify the underlined part that needs correction: *"**Only after** (A) the calibration test **was completed** (B) **the engineers realized** (C) why the optical sensor **had drifted** (D)."*',
    ok: '(C) the engineers realized → did the engineers realize',
    bad: ['(A) Only after', '(B) was completed', '(D) had drifted'],
    sol: 'Khi **`Only after / Only when + mệnh đề phụ`** đứng đầu câu, **đảo ngữ xảy ra ở mệnh đề chính đứng phía sau** (không đảo ở mệnh đề phụ!): `Only after the test was completed` + **`did the engineers realize...`**.',
    tip: 'Bẫy bậc cao `Only after / Not until + S1 + V1 + Trợ ĐT + S2 + V2`: **luôn đảo ngữ ở mệnh đề thứ 2 (`did S2 V`)**!',
    b: 0.7,
  },
  {
    topic: 'Error Identification · Word Order in Indirect Questions',
    cog: 'BIET',
    q: 'Identify the underlined part that needs correction: *"Could you explain **how** (A) **does the wetland** (B) filter heavy **metals** (C) from industrial **runoff** (D)?"*',
    ok: '(B) does the wetland → the wetland filters (trật tự câu hỏi gián tiếp)',
    bad: ['(A) how', '(C) metals', '(D) runoff'],
    sol: 'Câu hỏi nhúng / gián tiếp (*Embedded question*) đứng sau *Could you explain / Do you know...* giữ nguyên trật tự trần thuật **`wh-word + S + V`**, không đảo trợ động từ *does* → **`how the wetland filters...`**.',
    tip: 'Sau `Could you tell me / Do you know / Explain + wh-word`: dùng trật tự **`S + V`** (không đảo `do/does/did`)!',
    b: -0.3,
  },
]

// =========================================================================
// 10 ENGLISH ACADEMIC READING PASSAGES (5 ĐỀ × 2 BÀI × 5 CÂU = 50 CÂU ĐỘC LẬP)
// =========================================================================
const VACT_EN_PASSAGES_10: ReadingClusterSeed[] = [
  // ĐỀ 1 · Passage 1 (Sponge Cities & Urban Flood Resilience)
  {
    passageMd:
      '**Read the following passage and mark the letter A, B, C, or D to indicate the correct answer to each of the questions from 51 to 55:**\n\n' +
      'For over a century, modern urban engineering treated rainwater primarily as a nuisance to be expelled as rapidly as possible through concrete storm drains. While effective during moderate showers, this impermeable "gray infrastructure" often fails when cities face intense monsoon downpours combined with rising tidal surges. Because asphalt and concrete prevent water from soaking into the soil, runoff accumulates within minutes, overwhelming underground pipes and causing flash floods.\n\n' +
      'In response, urban planners across Asia and Europe are adopting the **"sponge city"** model. Instead of fighting water solely with concrete barriers, sponge cities absorb, store, and purify rainfall naturally. Permeable pavements, sunken rain gardens, restored wetlands, and vegetated rooftops work together like a giant ecological sponge. During heavy storms, **they** hold excess water and allow it to infiltrate underground aquifers; during dry spells, the stored moisture evaporates slowly, cooling surrounding neighborhoods and easing urban drought.',
    questions: [
      {
        topic: 'English Reading · Main Idea',
        cog: 'HIEU',
        q: 'What is the passage mainly about?',
        ok: 'How the "sponge city" approach overcomes the limitations of traditional concrete drainage in managing urban rainwater.',
        bad: [
          'The historical invention of underground concrete pipes in nineteenth-century Europe.',
          'Why monsoon rainfall has completely stopped in major coastal cities.',
          'A step-by-step chemical formula for manufacturing asphalt pavements.',
        ],
        sol: 'Paragraph 1 outlines the failure of traditional concrete "gray infrastructure" during extreme storms, and Paragraph 2 introduces how the ecological "sponge city" model absorbs, stores, and reuses rainwater.',
        b: -0.3,
      },
      {
        topic: 'English Reading · Vocabulary in Context',
        cog: 'HIEU',
        q: 'The word **"impermeable"** in paragraph 1 is closest in meaning to ______.',
        ok: 'not allowing liquid to pass through',
        bad: [
          'easily dissolved in rainwater',
          'inexpensive to construct rapidly',
          'capable of growing wild plants',
        ],
        sol: 'The next sentence gives the context clue: *"Because asphalt and concrete prevent water from soaking into the soil..."* → **impermeable** means not allowing water/liquid to pass through.',
        b: 0.0,
      },
      {
        topic: 'English Reading · Pronoun Referent',
        cog: 'BIET',
        q: 'The word **"they"** in paragraph 2 refers to ______.',
        ok: 'permeable pavements, sunken rain gardens, restored wetlands, and vegetated rooftops',
        bad: [
          'concrete storm drains and barriers',
          'intense monsoon downpours',
          'underground pipes in gray infrastructure',
        ],
        sol: 'Look at the preceding sentence: *"Permeable pavements, sunken rain gardens, restored wetlands, and vegetated rooftops work together... During heavy storms, **they** hold excess water..."*.',
        b: -0.5,
      },
      {
        topic: 'English Reading · Factual Detail',
        cog: 'BIET',
        q: 'According to paragraph 2, what happens to the moisture stored in a sponge city during dry periods?',
        ok: 'It evaporates gradually, helping cool nearby areas and reduce drought stress.',
        bad: [
          'It is pumped immediately out to the ocean through concrete pipes.',
          'It freezes underground and blocks city water supplies.',
          'It increases flash flooding across surrounding neighborhoods.',
        ],
        sol: 'The final clause states: *"during dry spells, the stored moisture evaporates slowly, cooling surrounding neighborhoods and easing urban drought."*',
        b: -0.3,
      },
      {
        topic: 'English Reading · Inference',
        cog: 'VAN_DUNG',
        q: 'Which of the following can be inferred from the passage about sponge cities?',
        ok: 'They address both flood peak reduction in rainy seasons and microclimate cooling in dry seasons.',
        bad: [
          'They require demolishing every road and building in an existing metropolis.',
          'They function effectively only in cold polar climates with little rainfall.',
          'They eliminate the need for underground aquifers entirely.',
        ],
        sol: 'By retaining storm water during heavy rains and releasing cooling moisture during dry spells, sponge cities provide dual seasonal resilience.',
        b: 0.4,
      },
    ],
  },

  // ĐỀ 1 · Passage 2 (The Testing Effect in Cognitive Psychology)
  {
    passageMd:
      '**Read the following passage and mark the letter A, B, C, or D to indicate the correct answer to each of the questions from 56 to 60:**\n\n' +
      'When preparing for major examinations, most students rely on rereading highlighted textbooks until the pages feel comforting and familiar. Cognitive psychologists, however, warn that this sense of **"fluency illusion"** often masks shallow memory. Recognizing a formula while looking directly at it is far easier than reconstructing it from scratch inside an exam hall.\n\n' +
      'Decades of controlled experiments demonstrate the superiority of **retrieval practice**—actively pulling information out of memory through self-quizzing, flashcards, or practice problems before rechecking notes. Even when a student struggles or answers incorrectly at first, the mental effort of searching memory strengthens neural pathways and reveals precise knowledge gaps. Remarkably, learners who spend half their study time testing themselves consistently outperform peers who spend twice as long passively rereading the same material a week later.',
    questions: [
      {
        topic: 'English Reading · Main Purpose',
        cog: 'HIEU',
        q: 'What is the primary purpose of the passage?',
        ok: 'To explain why active retrieval practice produces stronger long-term learning than passive rereading.',
        bad: [
          'To argue that textbooks should no longer include any formulas or diagrams.',
          'To encourage students to study twice as many hours every night before exams.',
          'To describe how highlighters are manufactured for school stationery stores.',
        ],
        sol: 'Paragraph 1 exposes the "fluency illusion" of passive rereading, while Paragraph 2 presents experimental evidence supporting active retrieval practice.',
        b: -0.3,
      },
      {
        topic: 'English Reading · Concept Meaning',
        cog: 'HIEU',
        q: 'What do cognitive psychologists mean by **"fluency illusion"** in paragraph 1?',
        ok: 'Mistaking visual familiarity with a reread page for genuine ability to recall the knowledge independently.',
        bad: [
          'The ability to speak multiple foreign languages effortlessly after one lesson.',
          'Feeling anxious despite having mastered every practice test.',
          'Reading aloud rapidly in order to memorize poetic rhythm.',
        ],
        sol: 'The author clarifies directly: *"Recognizing a formula while looking directly at it is far easier than reconstructing it from scratch inside an exam hall."*',
        b: 0.1,
      },
      {
        topic: 'English Reading · Vocabulary in Context',
        cog: 'HIEU',
        q: 'The word **"reconstructing"** in paragraph 1 is closest in meaning to ______.',
        ok: 'rebuilding or recalling step by step',
        bad: ['erasing completely', 'decorating visually', 'copying word for word'],
        sol: 'In contrast to passively *recognizing* a formula on an open page, *reconstructing it from scratch* means rebuilding/recalling it independently from memory.',
        b: -0.1,
      },
      {
        topic: 'English Reading · Factual Detail (True/NOT True)',
        cog: 'HIEU',
        q: 'According to paragraph 2, why is making an initial mistake during self-quizzing still beneficial?',
        ok: 'The effort of attempting retrieval reinforces memory pathways and pinpoints exact areas needing review.',
        bad: [
          'Mistakes automatically raise a student’s official exam score without further study.',
          'Incorrect answers prevent the brain from forming any new neural connections.',
          'Students never need to check the correct solution after taking a practice quiz.',
        ],
        sol: 'Paragraph 2 states: *"Even when a student struggles or answers incorrectly at first, the mental effort of searching memory strengthens neural pathways and reveals precise knowledge gaps."*',
        b: 0.2,
      },
      {
        topic: 'English Reading · Inference',
        cog: 'VAN_DUNG',
        q: 'Which study strategy best applies the findings described in the passage?',
        ok: 'Closing the textbook after a short review to solve practice questions from memory, then checking errors.',
        bad: [
          'Highlighting every paragraph in three different colors and reading it four times consecutively.',
          'Avoiding practice tests until one feels 100% certain no mistakes will be made.',
          'Copying textbook definitions neatly into a notebook while looking at every word.',
        ],
        sol: 'Closing the book and solving questions from memory before checking feedback directly implements *retrieval practice*.',
        b: 0.4,
      },
    ],
  },

  // ĐỀ 2 · Passage 1 (Mycorrhizal Underground Fungal Networks)
  {
    passageMd:
      '**Read the following passage and mark the letter A, B, C, or D to indicate the correct answer to each of the questions from 51 to 55:**\n\n' +
      'Beneath the quiet floor of a forest lies an intricate biological marketplace known as the **mycorrhizal network**. Microscopic fungal threads, far thinner than plant roots, weave through soil particles and fuse with the root tips of trees. Far from being parasites, these fungi engage in a mutually beneficial trade: trees supply the fungi with carbon-rich sugars produced via photosynthesis, while the fungi deliver phosphorus, nitrogen, and water extracted from tiny soil pores that tree roots cannot reach on their own.\n\n' +
      'Isotope-tracing studies have revealed an even more surprising function. Through **this subterranean web**, mature hub trees standing in full sunlight can transfer surplus carbon to shaded seedlings struggling on the forest floor. Furthermore, when caterpillars attack one tree, chemical warning signals travel through fungal filaments to neighboring trees within hours, prompting them to produce defensive bitter compounds before the insects arrive.',
    questions: [
      {
        topic: 'English Reading · Main Idea',
        cog: 'HIEU',
        q: 'Which title best summarizes the passage?',
        ok: 'The Hidden Fungal Network Connecting and Supporting Forest Trees',
        bad: [
          'How Parasitic Fungi Destroy Mature Timber Forests',
          'Chemical Pesticides Used Against Forest Caterpillars',
          'Why Seedlings Grow Faster Without Sunlight or Soil Nutrients',
        ],
        sol: 'Both paragraphs explain how mycorrhizal fungal networks trade nutrients with trees, share carbon with shaded seedlings, and transmit early warning signals.',
        b: -0.3,
      },
      {
        topic: 'English Reading · Factual Detail',
        cog: 'BIET',
        q: 'In the symbiotic exchange described in paragraph 1, what do trees provide to mycorrhizal fungi?',
        ok: 'Carbon-rich sugars generated through photosynthesis.',
        bad: [
          'Phosphorus and nitrogen mined from tiny rock pores.',
          'Microscopic threads thinner than root hairs.',
          'Bitter compounds designed to dissolve soil particles.',
        ],
        sol: 'Paragraph 1 states: *"trees supply the fungi with carbon-rich sugars produced via photosynthesis, while the fungi deliver phosphorus, nitrogen, and water..."*',
        b: -0.5,
      },
      {
        topic: 'English Reading · Referent Phrase',
        cog: 'BIET',
        q: 'The phrase **"this subterranean web"** in paragraph 2 refers to ______.',
        ok: 'the underground mycorrhizal network of fungal threads',
        bad: [
          'a spider web spun among upper tree branches',
          'the canopy of leaves receiving full sunlight',
          'an electronic sensor grid installed by foresters',
        ],
        sol: '*Subterranean* means underground, referring directly back to the *mycorrhizal network* of microscopic fungal threads weaving through the soil.',
        b: -0.2,
      },
      {
        topic: 'English Reading · Vocabulary in Context',
        cog: 'HIEU',
        q: 'The word **"prompting"** in paragraph 2 is closest in meaning to ______.',
        ok: 'stimulating or causing',
        bad: ['preventing', 'delaying', 'punishing'],
        sol: 'Chemical warning signals stimulate/cause (*prompt*) neighboring trees to synthesize defensive bitter compounds ahead of insect attack.',
        b: 0.0,
      },
      {
        topic: 'English Reading · Inference',
        cog: 'VAN_DUNG',
        q: 'What can be inferred if soil disturbance or heavy fungicide use severs the mycorrhizal network in a forest?',
        ok: 'Both nutrient uptake and early chemical defense coordination among neighboring trees would likely weaken.',
        bad: [
          'Tree roots would instantly become thinner than microscopic fungal threads.',
          'Shaded seedlings would suddenly receive twice as much direct sunlight.',
          'Caterpillars would stop feeding on leaves altogether.',
        ],
        sol: 'Since the fungal network enables mineral/water access, seedling carbon support, and pest defense signaling, destroying it would impair those vital functions.',
        b: 0.5,
      },
    ],
  },

  // ĐỀ 2 · Passage 2 (Precision Fermentation & Sustainable Food Tech)
  {
    passageMd:
      '**Read the following passage and mark the letter A, B, C, or D to indicate the correct answer to each of the questions from 56 to 60:**\n\n' +
      'Meeting global demand for protein without clearing remaining tropical forests has pushed food scientists toward **precision fermentation**. Borrowing techniques long used to manufacture human insulin, researchers insert the specific DNA sequence coding for milk proteins—such as whey or casein—into harmless microorganisms like yeast. Placed inside stainless-steel bioreactors fed with plant sugars, water, and minerals, these microbes brew proteínas bio-identical to those found in cow’s milk without involving a single dairy herd.\n\n' +
      'Life-cycle assessments indicate that producing dairy proteins via fermentation can cut land use by over $90\\%$ and greenhouse gas emissions by up to $80\\%$ compared with conventional livestock farming, provided the bioreactors run on renewable electricity. Nevertheless, scaling up bioreactor capacity to compete with farm prices and earning consumer trust through transparent labeling remain decisive hurdles before fermentation-derived foods become everyday supermarket staples.',
    questions: [
      {
        topic: 'English Reading · Main Idea',
        cog: 'HIEU',
        q: 'What is the main focus of the passage?',
        ok: 'The mechanism, environmental promise, and commercialization challenges of precision fermentation for food proteins.',
        bad: [
          'The medical history of diabetes treatment in twentieth-century hospitals.',
          'Traditional methods of grazing dairy cattle on alpine pastures.',
          'Why plant sugars contain more protein than whey or casein.',
        ],
        sol: 'Paragraph 1 explains how precision fermentation produces bio-identical milk proteins, and Paragraph 2 evaluates its environmental benefits alongside scaling and consumer-trust hurdles.',
        b: -0.2,
      },
      {
        topic: 'English Reading · Factual Detail',
        cog: 'BIET',
        q: 'How do microorganisms in precision fermentation know how to produce milk proteins like whey or casein?',
        ok: 'Scientists program them with the specific DNA sequence that codes for those proteins.',
        bad: [
          'They are mixed directly with fresh cow’s milk inside wooden barrels.',
          'They naturally evolve into dairy cells when exposed to sunlight.',
          'They absorb animal proteins from tropical forest soil.',
        ],
        sol: 'Paragraph 1 states: *"researchers insert the specific DNA sequence coding for milk proteins—such as whey or casein—into harmless microorganisms like yeast."*',
        b: -0.4,
      },
      {
        topic: 'English Reading · Condition Detail',
        cog: 'HIEU',
        q: 'According to paragraph 2, achieving the full greenhouse gas reduction of up to 80% depends on which condition?',
        ok: 'Powering the fermentation bioreactors with renewable electricity.',
        bad: [
          'Eliminating all transparent food labels on supermarket packaging.',
          'Building bioreactors exclusively inside tropical rainforests.',
          'Feeding the yeast purely on animal-derived fats.',
        ],
        sol: 'Paragraph 2 specifies the key condition: *"provided the bioreactors run on renewable electricity."*',
        b: 0.1,
      },
      {
        topic: 'English Reading · Vocabulary in Context',
        cog: 'HIEU',
        q: 'The word **"hurdles"** in paragraph 2 is closest in meaning to ______.',
        ok: 'obstacles',
        bad: ['guarantees', 'shortcuts', 'ingredients'],
        sol: 'Scaling bioreactor capacity to lower costs and winning consumer trust are major challenges or **obstacles** (*hurdles*) to overcome.',
        b: -0.2,
      },
      {
        topic: 'English Reading · Author’s Tone',
        cog: 'VAN_DUNG',
        q: 'The author’s attitude toward precision fermentation can best be described as ______.',
        ok: 'cautiously optimistic, recognizing major ecological benefits alongside practical market barriers',
        bad: [
          'completely dismissive of its scientific feasibility',
          'uncritically promotional, claiming it has already replaced livestock farming',
          'alarmed that bio-identical whey is toxic to human digestion',
        ],
        sol: 'The passage balances impressive lifecycle savings (>90% land, up to 80% emissions) with a realistic assessment of cost-scaling and consumer labeling challenges.',
        b: 0.4,
      },
    ],
  },

  // ĐỀ 3 · Passage 1 (Desalination Brine & Circular Mineral Recovery)
  {
    passageMd:
      '**Read the following passage and mark the letter A, B, C, or D to indicate the correct answer to each of the questions from 51 to 55:**\n\n' +
      'Reverse-osmosis desalination plants have become lifelines for arid coastal regions, forcing seawater through ultra-fine membranes to supply millions of cubic meters of drinking water daily. Yet for every liter of freshwater produced, roughly $1{,}5$ liters of hypersaline **brine**—twice as salty as ocean water and often containing treatment chemicals—are discharged back into coastal waters. Because dense brine sinks to the seabed, it can deplete dissolved oxygen near benthic habitats if poorly diffused.\n\n' +
      'Rather than viewing brine merely as hazardous waste, chemical engineers are pioneering **"brine mining."** Seawater concentrate is rich in dissolved magnesium, calcium, sodium, and even trace lithium. By passing brine through selective electrodialysis stacks, plants can extract industrial-grade magnesium for lightweight alloys and convert sodium chloride into caustic soda used by the desalination facility itself, turning an environmental liability into a circular revenue stream while releasing cleaner water.',
    questions: [
      {
        topic: 'English Reading · Main Idea',
        cog: 'HIEU',
        q: 'What does the passage primarily discuss?',
        ok: 'An environmental byproduct of seawater desalination and emerging technologies that recover valuable minerals from it.',
        bad: [
          'Why reverse-osmosis membranes cannot remove salt from ocean water.',
          'How freshwater rivers naturally increase the salinity of deep oceans.',
          'Reasons arid coastal cities are shutting down all drinking-water plants.',
        ],
        sol: 'Paragraph 1 identifies the environmental challenge of hypersaline brine from desalination, and Paragraph 2 presents "brine mining" to extract minerals and close the loop.',
        b: -0.3,
      },
      {
        topic: 'English Reading · Factual Detail',
        cog: 'BIET',
        q: 'Why can hypersaline brine harm seabed ecosystems when discharged without proper diffusion?',
        ok: 'Its high density causes it to sink to the ocean floor, where it can lower dissolved oxygen levels.',
        bad: [
          'It floats on the ocean surface and blocks 100% of sunlight.',
          'It is half as salty as normal seawater, shocking marine fish.',
          'It freezes solid upon touching warm coastal currents.',
        ],
        sol: 'The last sentence of Paragraph 1 states: *"Because dense brine sinks to the seabed, it can deplete dissolved oxygen near benthic habitats if poorly diffused."*',
        b: -0.2,
      },
      {
        topic: 'English Reading · Vocabulary in Context',
        cog: 'HIEU',
        q: 'The word **"liability"** in paragraph 2 is closest in meaning to ______.',
        ok: 'a costly burden or disadvantage',
        bad: ['a guaranteed profit', 'a natural reserve', 'a scientific award'],
        sol: 'Contrasted with *"a circular revenue stream,"* *"an environmental liability"* refers to a costly problem/burden.',
        b: 0.1,
      },
      {
        topic: 'English Reading · Circular Economy Detail',
        cog: 'HIEU',
        q: 'According to paragraph 2, how can a desalination plant directly reuse one of the chemicals derived from its own brine?',
        ok: 'By converting sodium chloride from the brine into caustic soda needed within the desalination process.',
        bad: [
          'By burning solid magnesium to boil seawater in open tanks.',
          'By weaving lithium crystals into reverse-osmosis plastic pipes.',
          'By selling untreated brine directly as agricultural irrigation water.',
        ],
        sol: 'Paragraph 2 notes that plants *"convert sodium chloride into caustic soda used by the desalination facility itself."*',
        b: 0.2,
      },
      {
        topic: 'English Reading · Quantitative Inference',
        cog: 'VAN_DUNG',
        q: 'Based on the ratio given in paragraph 1, a desalination plant producing 10,000 liters of freshwater typically generates approximately how much brine?',
        ok: '15,000 liters',
        bad: ['6,600 liters', '10,000 liters', '25,000 liters'],
        sol: 'Paragraph 1 states *"for every liter of freshwater produced, roughly 1.5 liters of hypersaline brine... are discharged"* → $10{,}000 \\times 1{,}5 = 15{,}000$ liters.',
        b: 0.3,
      },
    ],
  },

  // ĐỀ 3 · Passage 2 (The IKEA Effect & Effort-Driven Valuation)
  {
    passageMd:
      '**Read the following passage and mark the letter A, B, C, or D to indicate the correct answer to each of the questions from 56 to 60:**\n\n' +
      'Behavioral economists have repeatedly observed a curious quirk in human judgment: people place disproportionately high value on products they partially created themselves. Dubbed the **"IKEA effect,"** this bias was demonstrated when participants who assembled simple wooden storage boxes were willing to pay over $60\\%$ more to keep their own slightly crooked creations than to buy identical boxes pre-assembled by skilled carpenters.\n\n' +
      'Crucially, experiments show that **this surge in attachment** occurs only when the task is successfully completed; when participants were halted halfway through assembly, the valuation premium vanished. In education and workplace design, the finding carries a powerful lesson. Students and employees feel far greater ownership over a study plan or project workflow when they help shape it rather than receiving a polished template imposed entirely from above—yet designers must keep tasks achievable so frustration does not erase the reward of completion.',
    questions: [
      {
        topic: 'English Reading · Main Concept',
        cog: 'BIET',
        q: 'What does the **"IKEA effect"** describe according to paragraph 1?',
        ok: 'People’s tendency to value items more highly when they have invested personal effort in building them.',
        bad: [
          'Consumers’ preference for antique furniture built entirely by master carpenters.',
          'The drop in retail prices when factories automate wooden box assembly.',
          'The frustration shoppers feel when assembly instructions contain typos.',
        ],
        sol: 'Paragraph 1 defines the IKEA effect directly: *"people place disproportionately high value on products they partially created themselves."*',
        b: -0.5,
      },
      {
        topic: 'English Reading · Referent Phrase',
        cog: 'BIET',
        q: 'The phrase **"this surge in attachment"** in paragraph 2 refers to ______.',
        ok: 'the sharp increase in value and fondness people feel toward self-assembled items',
        bad: [
          'the physical glue used by skilled carpenters on wooden joints',
          'the rise in shipping fees for flat-pack storage boxes',
          'the penalty charged when participants fail to finish a task',
        ],
        sol: 'It refers back to the $>60\\%$ valuation premium and emotional ownership participants felt for the boxes they assembled.',
        b: -0.2,
      },
      {
        topic: 'English Reading · Experimental Condition',
        cog: 'HIEU',
        q: 'What happened in the experiment when participants were prevented from finishing the assembly task?',
        ok: 'The extra value they placed on the item disappeared.',
        bad: [
          'They offered to pay twice as much as participants who finished.',
          'They rated their unfinished boxes higher than professional carpentry.',
          'They refused to return the tools to the researchers.',
        ],
        sol: 'Paragraph 2 states: *"when participants were halted halfway through assembly, the valuation premium vanished."*',
        b: -0.1,
      },
      {
        topic: 'English Reading · Vocabulary in Context',
        cog: 'HIEU',
        q: 'The word **"imposed"** in paragraph 2 is closest in meaning to ______.',
        ok: 'forced upon others without their input',
        bad: ['co-designed collaboratively', 'praised enthusiastically', 'postponed indefinitely'],
        sol: 'Contrasted with *"when they help shape it,"* a template *"imposed entirely from above"* means handed down/enforced without their participation.',
        b: 0.1,
      },
      {
        topic: 'English Reading · Pedagogical Application',
        cog: 'VAN_DUNG',
        q: 'According to paragraph 2, how should an educator apply the IKEA effect effectively in classroom project design?',
        ok: 'Allow students meaningful input in building their project while scaffolding difficulty so they can reach completion.',
        bad: [
          'Give students fully completed solutions so they never experience mental effort.',
          'Assign impossibly complex projects that no student can finish before the deadline.',
          'Grade self-made student models 60% harsher than pre-made commercial models.',
        ],
        sol: 'The final sentence highlights two pillars: letting learners help shape the work (ownership) AND keeping tasks achievable so completion is reached.',
        b: 0.4,
      },
    ],
  },

  // ĐỀ 4 · Passage 1 (Dark Sky Reserves & Ecological Light Pollution)
  {
    passageMd:
      '**Read the following passage and mark the letter A, B, C, or D to indicate the correct answer to each of the questions from 51 to 55:**\n\n' +
      'Artificial light at night has transformed modern cities into 24-hour hubs of commerce and safety, yet satellite imagery reveals that skyglow is expanding by roughly $2\\%$ to $6\\%$ per year globally. For millions of years, life on Earth evolved under a predictable cycle of bright days and genuinely dark nights. Unshielded streetlights and illuminated billboards disrupt **that ancient cue**, disorienting newly hatched sea turtles that mistake coastal boulevards for moonlight over the ocean and throwing nocturnal pollinating moths off course.\n\n' +
      'Addressing ecological light pollution is remarkably straightforward compared with cleaning up persistent chemical pollutants: the moment a poorly aimed lamp is turned off or shielded, darkness returns instantly. Cities establishing **"dark-sky friendly"** lighting codes do not plunge streets into unsafe blackness; instead, they replace harsh blue-white glare with warm-spectrum amber LEDs pointed strictly downward and dimmed by motion sensors during late-night hours, cutting electricity bills while restoring starry skies.',
    questions: [
      {
        topic: 'English Reading · Main Idea',
        cog: 'HIEU',
        q: 'What is the main message of the passage?',
        ok: 'Nighttime light pollution disrupts wildlife, but smart downward-shielded warm lighting can restore dark skies without sacrificing public safety.',
        bad: [
          'Cities must turn off every streetlight permanently after sunset to save sea turtles.',
          'Light pollution takes centuries to decay in the atmosphere after lamps are switched off.',
          'Blue-white unshielded billboards help nocturnal moths pollinate crops more accurately.',
        ],
        sol: 'Paragraph 1 details the ecological disruption of skyglow, and Paragraph 2 shows how dark-sky lighting codes solve it immediately while maintaining street safety and saving energy.',
        b: -0.3,
      },
      {
        topic: 'English Reading · Referent Phrase',
        cog: 'BIET',
        q: 'The phrase **"that ancient cue"** in paragraph 1 refers to ______.',
        ok: 'the natural cycle of bright days and dark nights that guided organisms for millions of years',
        bad: [
          'annual satellite measurements of urban commerce',
          'motion-sensor streetlights along coastal highways',
          'twenty-four-hour shopping districts in modern cities',
        ],
        sol: 'Look at the preceding sentence: *"For millions of years, life on Earth evolved under a predictable cycle of bright days and genuinely dark nights. Unshielded streetlights... disrupt **that ancient cue**..."*',
        b: -0.4,
      },
      {
        topic: 'English Reading · Comparison Detail',
        cog: 'HIEU',
        q: 'Why does the author compare light pollution with persistent chemical pollutants in paragraph 2?',
        ok: 'To emphasize that light pollution vanishes immediately once fixtures are shielded or switched off, leaving no lingering residue.',
        bad: [
          'To argue that streetlights release toxic heavy metals into coastal seawater.',
          'To show that chemical spills are much easier to clean up than skyglow.',
          'To prove that amber LEDs require hazardous chemicals to operate.',
        ],
        sol: 'Paragraph 2 explains: *"the moment a poorly aimed lamp is turned off or shielded, darkness returns instantly"*—unlike persistent chemical pollutants.',
        b: 0.1,
      },
      {
        topic: 'English Reading · Vocabulary in Context',
        cog: 'HIEU',
        q: 'The word **"plunge"** in paragraph 2 is closest in meaning to ______.',
        ok: 'throw suddenly into a state',
        bad: ['illuminate gradually', 'measure precisely', 'decorate brightly'],
        sol: '*"do not plunge streets into unsafe blackness"* means do not suddenly throw/drop streets into total darkness.',
        b: 0.0,
      },
      {
        topic: 'English Reading · Factual Detail (NOT Mentioned)',
        cog: 'VAN_DUNG',
        q: 'Which of the following measures is **NOT** mentioned as part of "dark-sky friendly" urban lighting codes?',
        ok: 'Banning all vehicle headlights on urban roads after 10 p.m.',
        bad: [
          'Using warm-spectrum amber LEDs instead of harsh blue-white glare.',
          'Directing light fixtures strictly downward toward the ground.',
          'Dimming street lamps with motion sensors during late-night hours.',
        ],
        sol: 'Paragraph 2 mentions warm-spectrum amber LEDs, pointing fixtures strictly downward, and motion-sensor dimming; banning vehicle headlights is never mentioned.',
        b: 0.3,
      },
    ],
  },

  // ĐỀ 4 · Passage 2 (Citizen Science & AI Biodiversity Mapping)
  {
    passageMd:
      '**Read the following passage and mark the letter A, B, C, or D to indicate the correct answer to each of the questions from 56 to 60:**\n\n' +
      'Tracking shifts in global biodiversity once depended almost exclusively on small teams of professional taxonomists conducting seasonal field surveys. While rigorous, professional expeditions could sample only a tiny fraction of habitats at any given time. Over the past decade, smartphone-enabled **citizen science** platforms have expanded ecological observation by orders of magnitude: millones of hikers, students, and backyard gardeners upload geotagged photographs and bird-call recordings every week.\n\n' +
      'To ensure scientific reliability, leading platforms pair computer-vision species suggestions with consensus verification by experienced naturalists. Although amateur records tend to cluster near roads and city parks—a phenomenon researchers call **spatial sampling bias**—statistical weighting models now correct for uneven observer density. As a result, citizen datasets have detected the early spread of invasive insects and shifts in migratory bird arrival dates months before conventional surveys could spot them.',
    questions: [
      {
        topic: 'English Reading · Main Idea',
        cog: 'HIEU',
        q: 'What is the passage mainly about?',
        ok: 'How smartphone citizen science, quality verification, and statistical correction are transforming large-scale biodiversity monitoring.',
        bad: [
          'Why professional taxonomists are no longer needed in biological science.',
          'How invasive insects damage smartphone cameras during field expeditions.',
          'A guide to building urban hiking trails inside municipal parks.',
        ],
        sol: 'The passage traces the shift from limited field surveys to massive citizen-science datasets verified by AI + experts and corrected for spatial bias to detect ecological changes early.',
        b: -0.3,
      },
      {
        topic: 'English Reading · Limitation of Traditional Surveys',
        cog: 'BIET',
        q: 'According to paragraph 1, what was the main limitation of relying solely on professional field expeditions?',
        ok: 'Small teams could cover only a very limited portion of habitats at a time.',
        bad: [
          'Professional taxonomists lacked rigorous scientific training.',
          'Field expeditions were conducted only inside urban city parks.',
          'Taxonomists refused to record migratory bird arrival dates.',
        ],
        sol: 'Paragraph 1 states: *"While rigorous, professional expeditions could sample only a tiny fraction of habitats at any given time."*',
        b: -0.4,
      },
      {
        topic: 'English Reading · Concept Definition',
        cog: 'HIEU',
        q: 'What does **"spatial sampling bias"** in paragraph 2 refer to?',
        ok: 'The tendency for public wildlife observations to concentrate heavily around easily accessible places like roads and parks.',
        bad: [
          'Computer-vision errors caused by blurry nighttime photographs.',
          'The preference of migratory birds for remote mountain peaks.',
          'Disagreements among taxonomists over Latin species names.',
        ],
        sol: 'The clause right before the dash defines it: *"amateur records tend to cluster near roads and city parks—a phenomenon researchers call spatial sampling bias."*',
        b: 0.0,
      },
      {
        topic: 'English Reading · Quality Control',
        cog: 'BIET',
        q: 'How do leading citizen-science platforms maintain the accuracy of species identifications?',
        ok: 'By combining AI computer-vision suggestions with community review by skilled naturalists.',
        bad: [
          'By accepting only photographs taken with laboratory microscopes.',
          'By deleting all observations submitted by high school students.',
          'By restricting uploads to one bird species per country.',
        ],
        sol: 'Sentence 1 of Paragraph 2 states: *"leading platforms pair computer-vision species suggestions with consensus verification by experienced naturalists."*',
        b: -0.2,
      },
      {
        topic: 'English Reading · Practical Impact',
        cog: 'VAN_DUNG',
        q: 'What advantage of corrected citizen-science data is highlighted at the end of the passage?',
        ok: 'It serves as an early-warning system for invasive species and climate-linked migration shifts ahead of traditional surveys.',
        bad: [
          'It completely eliminates the need for statistical modeling in ecology.',
          'It guarantees equal observer density across remote deserts and city parks.',
          'It prevents insects from migrating across national borders.',
        ],
        sol: 'The final sentence confirms that corrected citizen datasets detect invasive pests and migratory shifts *months before conventional surveys could spot them*.',
        b: 0.4,
      },
    ],
  },

  // ĐỀ 5 · Passage 1 (Mass Timber & Low-Carbon High-Rise Architecture)
  {
    passageMd:
      '**Read the following passage and mark the letter A, B, C, or D to indicate the correct answer to each of the questions from 51 to 55:**\n\n' +
      'Cement and steel form the skeleton of the modern skyline, yet producing these two materials accounts for roughly $14\\%$ to $16\\%$ of global carbon dioxide emissions. Searching for structural alternatives, architects are turning to **cross-laminated timber (CLT)**—thick structural panels made by gluing layers of kiln-dried softwood boards at alternating right angles under immense hydraulic pressure. This perpendicular grain arrangement gives CLT strength-to-weight ratios comparable to reinforced concrete while weighing only one-fifth as much.\n\n' +
      'Skeptics often assume wooden towers pose extreme fire hazards. In controlled furnace tests, however, thick CLT panels behave very differently from thin framing lumber: when exposed to flames, the outer millimeter of a massive timber beam chars into an insulating carbon crust that starves the inner core of oxygen, allowing the structure to retain load-bearing integrity for hours. Provided the timber comes from sustainably replanted forests, CLT buildings lock biogenic carbon inside city walls for decades.',
    questions: [
      {
        topic: 'English Reading · Main Idea',
        cog: 'HIEU',
        q: 'What is the passage primarily about?',
        ok: 'How cross-laminated timber offers a strong, fire-resistant, low-carbon alternative to concrete and steel in construction.',
        bad: [
          'Why reinforced concrete weighs one-fifth as much as kiln-dried softwood.',
          'The causes of forest fires in northern softwood plantations.',
          'Methods for reducing hydraulic pressure in steel manufacturing.',
        ],
        sol: 'Paragraph 1 introduces CLT’s manufacturing, high strength-to-weight ratio, and low-carbon motive; Paragraph 2 explains its charring fire resistance and sustainable carbon-storage requirement.',
        b: -0.3,
      },
      {
        topic: 'English Reading · Engineering Mechanism',
        cog: 'BIET',
        q: 'What gives cross-laminated timber (CLT) panels their exceptional structural strength?',
        ok: 'Bonding layers of kiln-dried wooden boards with their grains oriented at alternating 90-degree angles under high pressure.',
        bad: [
          'Embedding thick steel cables inside wet tree bark without drying.',
          'Coating thin framing lumber with liquid cement on construction sites.',
          'Carving an entire multi-story building from a single giant tree trunk.',
        ],
        sol: 'Paragraph 1 explains: *"gluing layers of kiln-dried softwood boards at alternating right angles under immense hydraulic pressure. This perpendicular grain arrangement gives CLT strength-to-weight ratios comparable to reinforced concrete..."*',
        b: -0.2,
      },
      {
        topic: 'English Reading · Fire Behavior',
        cog: 'HIEU',
        q: 'According to paragraph 2, why do thick CLT beams resist collapsing rapidly during furnace fire tests?',
        ok: 'Their outer surface forms a charred carbon layer that insulates the interior wood and blocks oxygen.',
        bad: [
          'Kiln-dried softwood cannot reach temperatures high enough to char.',
          'Hydraulic glue releases large volumes of liquid water when heated.',
          'Thin framing lumber burns much more slowly than thick CLT panels.',
        ],
        sol: 'Paragraph 2 details the mechanism: *"the outer millimeter of a massive timber beam chars into an insulating carbon crust that starves the inner core of oxygen..."*',
        b: 0.1,
      },
      {
        topic: 'English Reading · Vocabulary in Context',
        cog: 'HIEU',
        q: 'The word **"integrity"** in paragraph 2 is closest in meaning to ______.',
        ok: 'structural soundness and stability',
        bad: ['moral honesty', 'visual decoration', 'flexibility to melt'],
        sol: 'In engineering (*retain load-bearing integrity*), **integrity** means structural soundness, wholeness, and stability under load.',
        b: 0.2,
      },
      {
        topic: 'English Reading · Sustainability Condition',
        cog: 'VAN_DUNG',
        q: 'What can be inferred about the climate benefit of CLT construction from the passage?',
        ok: 'Its net carbon advantage depends on harvesting wood from responsibly managed, replanted forests rather than clear-cutting old-growth woodland.',
        bad: [
          'CLT buildings automatically reduce global CO₂ emissions by 16% regardless of forestry practices.',
          'Because CLT weighs five times more than concrete, foundation costs are much higher.',
          'Once a CLT panel chars on the outside, it releases more carbon than steel smelting.',
        ],
        sol: 'The final sentence sets the essential condition: *"Provided the timber comes from sustainably replanted forests, CLT buildings lock biogenic carbon inside city walls for decades."*',
        b: 0.4,
      },
    ],
  },

  // ĐỀ 5 · Passage 2 (Algorithmic Echo Chambers & Epistemic Humility)
  {
    passageMd:
      '**Read the following passage and mark the letter A, B, C, or D to indicate the correct answer to each of the questions from 56 to 60:**\n\n' +
      'Recommendation algorithms on digital platforms are engineered around a simple metric: maximizing engagement time. Because users naturally linger longer on posts that validate their existing beliefs or spark moral outrage, personalization engines gradually filter out dissenting viewpoints. Over months, two neighbors using the same platform may inhabit entirely separate **"filter bubbles,"** each convinced that their feed reflects an obvious consensus shared by all reasonable citizens.\n\n' +
      'Breaking out of algorithmic echo chambers requires more than tweaking software code; it demands **epistemic humility**—the willingness to recognize that one’s own knowledge is incomplete and that thoughtful people can interpret complex evidence differently. Deliberately reading reputable sources across perspectives, distinguishing primary data from emotional commentary, and pausing before sharing sensational claims help citizens reclaim agency over how they form judgments.',
    questions: [
      {
        topic: 'English Reading · Main Idea',
        cog: 'HIEU',
        q: 'What is the central argument of the passage?',
        ok: 'Engagement-driven algorithms create isolated filter bubbles, and overcoming them requires conscious epistemic humility and critical reading habits.',
        bad: [
          'Digital platforms intentionally show users only viewpoints they strongly disagree with.',
          'Rewriting recommendation code alone will permanently eliminate human bias without reader effort.',
          'Neighbors in the same city always receive identical news feeds on social media.',
        ],
        sol: 'Paragraph 1 explains how engagement algorithms build filter bubbles, and Paragraph 2 argues that overcoming them requires *epistemic humility* and deliberate critical-media habits.',
        b: -0.3,
      },
      {
        topic: 'English Reading · Causal Mechanism',
        cog: 'BIET',
        q: 'Why do recommendation engines gradually narrow the range of viewpoints shown to a user?',
        ok: 'They optimize for engagement time, and users tend to spend more time on content that confirms their beliefs or triggers outrage.',
        bad: [
          'Internet bandwidth is too slow to load articles from more than one newspaper.',
          'Users are required to sign a contract banning dissenting articles.',
          'Primary scientific data generate more moral outrage than sensational headlines.',
        ],
        sol: 'Sentences 1–2 of Paragraph 1 explain the causal chain: optimizing engagement time + user tendency to linger on validating/outrage content → filtering out dissenting views.',
        b: -0.2,
      },
      {
        topic: 'English Reading · Vocabulary in Context',
        cog: 'HIEU',
        q: 'The word **"dissenting"** in paragraph 1 is closest in meaning to ______.',
        ok: 'disagreeing or differing',
        bad: ['supporting', 'entertaining', 'repetitive'],
        sol: 'Contrasted with *"posts that validate their existing beliefs,"* **dissenting viewpoints** are opposing/differing opinions.',
        b: 0.1,
      },
      {
        topic: 'English Reading · Concept Definition',
        cog: 'HIEU',
        q: 'How does the author define **"epistemic humility"** in paragraph 2?',
        ok: 'Acknowledging the limits of one’s own knowledge and accepting that reasonable people may weigh complex evidence differently.',
        bad: [
          'Refusing to form any opinion on scientific or civic questions.',
          'Trusting every sensational claim shared within one’s social circle.',
          'Designing faster personalization engines for digital news platforms.',
        ],
        sol: 'The definition follows the em-dash in Paragraph 2: *"the willingness to recognize that one’s own knowledge is incomplete and that thoughtful people can interpret complex evidence differently."*',
        b: 0.0,
      },
      {
        topic: 'English Reading · Inference',
        cog: 'VAN_DUNG',
        q: 'What psychological misconception do "filter bubbles" foster among users according to paragraph 1?',
        ok: 'A false impression that almost everyone reasonable shares the exact same view seen on their personalized feed.',
        bad: [
          'A belief that algorithms cannot track how long a user reads an article.',
          'An awareness that their personal feed omits important counterarguments.',
          'A preference for dry statistical tables over emotional headlines.',
        ],
        sol: 'The end of Paragraph 1 states: *"each convinced that their feed reflects an obvious consensus shared by all reasonable citizens."*',
        b: 0.4,
      },
    ],
  },
]

// Cached pools so building all 5 exams runs in <10ms
let cachedLitBank: ReturnType<typeof buildSecondaryLiterature> | null = null
let cachedEnBank: ReturnType<typeof buildSecondaryEnglish> | null = null

function getBanks() {
  if (!cachedLitBank) cachedLitBank = buildSecondaryLiterature(12, 800)
  if (!cachedEnBank) cachedEnBank = buildSecondaryEnglish(12, 800)
  return { litBank: cachedLitBank, enBank: cachedEnBank }
}

function mapMasterToVactMcq(
  item: ReturnType<typeof buildSecondaryLiterature>[number],
  examId: string,
  order: number,
  sectionLabel: string,
  topicTag: string,
  b: number,
): ExamQuestion {
  const opts = (item.options ?? []).map((o) => o.text) as [string, string, string, string]
  const cog: CognitiveLevel =
    item.difficulty === 'NHAN_BIET'
      ? 'BIET'
      : item.difficulty === 'THONG_HIEU'
        ? 'HIEU'
        : 'VAN_DUNG'
  return makeVactMcq({
    examId,
    order,
    sectionIndex: 1,
    sectionLabel,
    topicTag,
    cognitiveLevel: cog,
    promptMd: item.prompt,
    options: opts,
    answerKey: (item.answer as McqOptionKey) || 'A',
    solutionMd: item.solutionSteps.join('\n'),
    quickTipMd: item.quickTrick,
    irtDifficulty: b,
  })
}

/**
 * Generates Questions 1–60 (Phần 1 · Sử dụng Ngôn ngữ: 30 Tiếng Việt + 30 Tiếng Anh)
 * for each of the 5 Full 120-Question V-ACT exams (zero overlap across exams 0..4!).
 */
export function buildVactPart1Language(
  examIdx: VactExamIndex,
  examId: string,
): ExamQuestion[] {
  const { litBank, enBank } = getBanks()
  const questions: ExamQuestion[] = []

  // =====================================================================
  // 1.1. TIẾNG VIỆT (Câu 1 – 30)
  // - Câu 1–5: 5 câu chuyên biệt Lịch sử Văn học, Chính tả bẫy & Lỗi câu V-ACT
  // - Câu 6–20: 15 câu độc lập từ 5 module Tiếng Việt – Văn học (không trùng giữa 5 đề)
  // - Câu 21–30: 2 bài đọc hiểu văn bản dài × 5 câu = 10 câu
  // =====================================================================
  for (let k = 0; k < 5; k++) {
    const seed = VACT_VI_SPECIAL_25[examIdx * 5 + k]
    const rot = rotateOptions(seed.ok, seed.bad, examIdx * 7 + k)
    questions.push(
      makeVactMcq({
        examId,
        order: k + 1,
        sectionIndex: 1,
        sectionLabel: 'Phần 1.1 · Tiếng Việt',
        topicTag: seed.topic,
        cognitiveLevel: seed.cog,
        promptMd: seed.q,
        options: rot.options,
        answerKey: rot.key,
        solutionMd: seed.sol,
        quickTipMd: seed.tip,
        irtDifficulty: seed.b,
      }),
    )
  }

  // 15 non-overlapping items per exam across Modules 0, 1a, 1b, 2, 3 (3 items × 5 slices)
  const viSlices: Array<{ base: number; tag: string; b: number }> = [
    { base: 0 + examIdx * 12, tag: 'Biện pháp tu từ & Thơ Việt Nam', b: -0.3 },
    { base: 100 + examIdx * 8, tag: 'Từ loại · Từ láy · Từ ghép', b: -0.4 },
    { base: 150 + examIdx * 8, tag: 'Nghĩa yếu tố Hán Việt', b: 0.0 },
    { base: 200 + examIdx * 12, tag: 'Cấu trúc ngữ pháp câu Tiếng Việt', b: 0.1 },
    { base: 300 + examIdx * 12, tag: 'Liên kết văn bản · Hàm ý · Thể loại', b: 0.3 },
  ]
  let viOrder = 6
  for (const sl of viSlices) {
    for (let j = 0; j < 3; j++) {
      // Step by 2 in Module 0 so we don't pick two questions on the exact same poem line in 1 exam
      const step = sl.base < 100 ? j * 2 : j
      const item = litBank[sl.base + step]
      questions.push(
        mapMasterToVactMcq(
          item,
          examId,
          viOrder,
          'Phần 1.1 · Tiếng Việt',
          sl.tag,
          Number((sl.b + j * 0.15).toFixed(2)),
        ),
      )
      viOrder += 1
    }
  }

  // Câu 21–25 & Câu 26–30: 2 bài đọc hiểu dài
  for (let p = 0; p < 2; p++) {
    const cluster = VACT_VI_PASSAGES_10[examIdx * 2 + p]
    cluster.questions.forEach((rq, qIdx) => {
      const order = 21 + p * 5 + qIdx
      const rot = rotateOptions(rq.ok, rq.bad, examIdx * 11 + p * 5 + qIdx)
      questions.push(
        makeVactMcq({
          examId,
          order,
          sectionIndex: 1,
          sectionLabel: `Phần 1.1 · Đọc hiểu Tiếng Việt (VB${p + 1})`,
          topicTag: rq.topic,
          cognitiveLevel: rq.cog,
          stimulusMd: cluster.passageMd,
          promptMd: rq.q,
          options: rot.options,
          answerKey: rot.key,
          solutionMd: rq.sol,
          irtDifficulty: rq.b,
        }),
      )
    })
  }

  // =====================================================================
  // 1.2. TIẾNG ANH (Câu 31 – 60)
  // - Câu 31–40: 10 câu Sentence Completion (Word Family, Tenses, Conditionals/Inversion, Clauses, Phrasal Verbs/Collocations)
  // - Câu 41–45: 5 câu Error Identification chuẩn form ĐGNL ĐHQG-HCM
  // - Câu 46–50: 5 câu Sentence Transformation (Closest in Meaning)
  // - Câu 51–60: 2 bài Reading Comprehension học thuật × 5 câu = 10 câu
  // =====================================================================
  const enCompletionSlices: Array<{ base: number; tag: string; b: number }> = [
    { base: 100 + examIdx * 12, tag: 'English · Word Formation', b: -0.4 },
    { base: 200 + examIdx * 12, tag: 'English · Verb Tenses & Aspect', b: -0.3 },
    { base: 300 + examIdx * 12, tag: 'English · Conditionals & Inversion', b: 0.1 },
    { base: 400 + examIdx * 12, tag: 'English · Clauses & Participles', b: 0.2 },
    { base: 500 + examIdx * 12, tag: 'English · Phrasal Verbs & Collocations', b: 0.3 },
  ]
  let enOrder = 31
  for (const sl of enCompletionSlices) {
    for (let j = 0; j < 2; j++) {
      const item = enBank[sl.base + j * 4]
      questions.push(
        mapMasterToVactMcq(
          item,
          examId,
          enOrder,
          'Phần 1.2 · Tiếng Anh',
          sl.tag,
          Number((sl.b + j * 0.15).toFixed(2)),
        ),
      )
      enOrder += 1
    }
  }

  // Câu 41–45: 5 Error Identification questions
  for (let k = 0; k < 5; k++) {
    const seed = VACT_EN_ERROR_25[examIdx * 5 + k]
    const rot = rotateOptions(seed.ok, seed.bad, examIdx * 9 + k + 1)
    questions.push(
      makeVactMcq({
        examId,
        order: 41 + k,
        sectionIndex: 1,
        sectionLabel: 'Phần 1.2 · Tiếng Anh (Tìm lỗi sai)',
        topicTag: seed.topic,
        cognitiveLevel: seed.cog,
        promptMd: seed.q,
        options: rot.options,
        answerKey: rot.key,
        solutionMd: seed.sol,
        quickTipMd: seed.tip,
        irtDifficulty: seed.b,
      }),
    )
  }

  // Câu 46–50: 5 Sentence Transformation questions (Module 6: 600..699)
  for (let k = 0; k < 5; k++) {
    const item = enBank[600 + examIdx * 20 + k * 4]
    questions.push(
      mapMasterToVactMcq(
        item,
        examId,
        46 + k,
        'Phần 1.2 · Tiếng Anh (Câu đồng nghĩa)',
        'English · Sentence Transformation',
        Number((-0.1 + k * 0.18).toFixed(2)),
      ),
    )
  }

  // Câu 51–55 & Câu 56–60: 2 bài Reading Comprehension học thuật
  for (let p = 0; p < 2; p++) {
    const cluster = VACT_EN_PASSAGES_10[examIdx * 2 + p]
    cluster.questions.forEach((rq, qIdx) => {
      const order = 51 + p * 5 + qIdx
      const rot = rotateOptions(rq.ok, rq.bad, examIdx * 13 + p * 5 + qIdx)
      questions.push(
        makeVactMcq({
          examId,
          order,
          sectionIndex: 1,
          sectionLabel: `Phần 1.2 · Reading Comprehension (Passage ${p + 1})`,
          topicTag: rq.topic,
          cognitiveLevel: rq.cog,
          stimulusMd: cluster.passageMd,
          promptMd: rq.q,
          options: rot.options,
          answerKey: rot.key,
          solutionMd: rq.sol,
          irtDifficulty: rq.b,
        }),
      )
    })
  }

  return questions
}
