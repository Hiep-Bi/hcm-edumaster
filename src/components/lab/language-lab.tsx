'use client'

import { useState } from 'react'
import { BookOpen, Globe, Layers, Sparkles, Volume2 } from 'lucide-react'
import { cn } from '@/lib/utils'

type LangTab = 'van_tutu' | 'van_pasr' | 'eng_tenses' | 'eng_transform'

interface RhetoricDevice {
  id: string
  name: string
  sign: string
  example: string
  formula: string
}

const RHETORIC_DEVICES: RhetoricDevice[] = [
  {
    id: 'andu',
    name: 'Ẩn dụ',
    sign: 'Gọi tên sự vật này bằng tên sự vật khác có nét TƯƠNG ĐỒNG (ẩn đi từ so sánh).',
    example: '“Ngày ngày mặt trời đi qua trên lăng / Thấy một mặt trời trong lăng rất đỏ.”',
    formula: 'Nêu tên (Ẩn dụ: "mặt trời trong lăng" = Bác Hồ) → Gợi hình ảnh đẹp, trang trọng → Thể hiện lòng biết ơn, tôn kính sâu sắc.',
  },
  {
    id: 'hoandu',
    name: 'Hoán dụ',
    sign: 'Gọi tên sự vật bằng đặc điểm GẦN GŨI đi kèm (bộ phận chỉ toàn thể, vật chứa chỉ vật bị chứa).',
    example: '“Áo nâu cùng với áo xanh / Nông thôn cùng với thị thành đứng lên.”',
    formula: 'Chỉ rõ hình ảnh hoán dụ (“áo nâu” = nông dân, “áo xanh” = công nhân) → Tăng sức gợi hình, ngắn gọn → Ca ngợi khối đại đoàn kết dân tộc.',
  },
  {
    id: 'diepngu',
    name: 'Điệp ngữ / Điệp cấu trúc',
    sign: 'Lặp lại từ ngữ hoặc cấu trúc câu nhiều lần có chủ đích.',
    example: '“Đất nước là nơi em đánh rơi chiếc khăn… Đất nước là nơi con chim phượng hoàng…”',
    formula: 'Tạo nhịp điệu dồn dập, âm hưởng tha thiết → Nhấn mạnh ý cốt lõi → Bộc lộ cảm xúc dâng trào của tác giả.',
  },
  {
    id: 'nhanhoa',
    name: 'Nhân hóa',
    sign: 'Dùng từ chỉ hành động, tâm trạng con người cho thiên nhiên, đồ vật.',
    example: '“Sông được lúc dềnh dàng / Chim bắt đầu vội vã.”',
    formula: 'Làm sự vật trở nên sinh động, gần gũi có hồn như con người → Truyền tải rung cảm tinh tế của nhà thơ trước thiên nhiên.',
  },
  {
    id: 'lietke',
    name: 'Liệt kê',
    sign: 'Sắp xếp nối tiếp hàng loạt từ/cụm từ cùng loại.',
    example: '“Tre giữ làng, giữ nước, giữ mái nhà tranh, giữ đồng lúa chín.”',
    formula: 'Diễn tả đầy đủ, sâu sắc, phong phú mọi khía cạnh của sự vật → Nhấn mạnh vai trò to lớn, toàn diện.',
  },
  {
    id: 'cauhoitutu',
    name: 'Câu hỏi tu từ',
    sign: 'Đặt câu hỏi nhưng KHÔNG nhằm mục đích lấy câu trả lời mà để bộc lộ cảm xúc/khẳng định.',
    example: '“Mình đi có nhớ những ngày / Mưa nguồn suối lũ những mây cùng mù?”',
    formula: 'Tạo giọng điệu da diết, trăn trở, khơi gợi suy ngẫm nơi người đọc → Khẳng định nỗi nhớ khôn nguôi.',
  },
]

interface PasrTopic {
  id: string
  title: string
  p: string
  a: string
  s: string
  r: string
  evidence: string
}

const PASR_TOPICS: PasrTopic[] = [
  {
    id: 'short-video',
    title: 'Khắc phục thói quen lạm dụng video ngắn ở học sinh TP.HCM',
    p: 'Thực trạng (2–3 câu): Học sinh dễ sa đà lướt TikTok/Reels hàng giờ liền, giảm khả năng tập trung sâu khi đọc sách & làm bài dài.',
    a: 'Nguyên nhân & Tác hại: Thuật toán kích thích dopamine nhanh + tâm lý giải trí thụ động → suy giảm trí nhớ ngắn hạn, mất ngủ, trì hoãn học tập.',
    s: 'Giải pháp 3 tầng (Trọng tâm 4,0đ): (1) Cá nhân: Áp dụng kỹ thuật Pomodoro 25–5 & tắt thông báo; (2) Gia đình: Đặt “giờ vàng không màn hình” buổi tối; (3) Nhà trường: Mở CLB đọc sách, thể thao & trải nghiệm thực tế.',
    r: 'Liên hệ bản thân: Tự cài giới hạn 30 phút/ngày cho app giải trí, dành 20 phút mỗi tối đọc sách giấy trước khi ngủ.',
    evidence: 'Dẫn chứng TP.HCM: Phong trào “Đường sách Nguyễn Văn Bình” & CLB Đọc sách cuối tuần của học sinh TP.HCM giúp phục hồi thói quen đọc sâu.',
  },
  {
    id: 'ai-study',
    title: 'Sử dụng Trí tuệ nhân tạo (AI) thông minh mà không lệ thuộc',
    p: 'Thực trạng: AI hỗ trợ tra cứu, giải thích bài tập cực nhanh nhưng nhiều bạn sao chép nguyên xi lời giải làm tê liệt tư duy độc lập.',
    a: 'Nguyên nhân & Tác hại: Áp lực điểm số + tâm lý thích đường tắt → hổng kiến thức nền, mất năng lực tự viết và giải quyết vấn đề khi vào phòng thi thật.',
    s: 'Giải pháp 3 tầng: (1) Cá nhân: Dùng quy tắc “Tự làm trước – Hỏi AI phản biện sau”; (2) Gia đình & Thầy cô: Giao bài tập mở gắn thực tiễn; (3) Cộng đồng: Xây quy ước đạo đức số học đường.',
    r: 'Liên hệ bản thân: Biến AI thành “gia sư hỏi ngược tại sao” thay vì cái máy chép bài.',
    evidence: 'Dẫn chứng thực tế: Các kỳ thi STEM & AI Challenge TP.HCM khuyến khích học sinh dùng AI giải quyết bài toán giao thông, môi trường đô thị.',
  },
  {
    id: 'green-city',
    title: 'Xây dựng lối sống xanh & giao thông bền vững tại đô thị',
    p: 'Thực trạng: Rác thải nhựa dùng một lần và kẹt xe giờ cao điểm tạo áp lực lớn lên không khí và kênh rạch thành phố.',
    a: 'Nguyên nhân & Tác hại: Thói quen tiện tay dùng ly nhựa, ngại phân loại rác → ô nhiễm vi nhựa, ngập úng đô thị và hiệu ứng đảo nhiệt.',
    s: 'Giải pháp 3 tầng: (1) Cá nhân: Mang bình nước cá nhân, phân loại rác tại nguồn, đi xe buýt điện/Metro số 1; (2) Gia đình: Giảm túi nilon khi đi chợ; (3) Nhà trường: Tổ chức “Ngày hội đổi rác lấy cây xanh”.',
    r: 'Liên hệ bản thân: Thực hiện thử thách “30 ngày không ly nhựa dùng một lần” ngay tại lớp.',
    evidence: 'Dẫn chứng TP.HCM: Tuyến Metro số 1 Bến Thành – Suối Tiên & mạng lưới xe buýt điện VinBus đang thay đổi thói quen di chuyển của giới trẻ Sài Gòn.',
  },
]

interface TenseItem {
  id: string
  name: string
  viet: string
  formula: string
  signals: string
  example: string
  startPct: number
  widthPct: number
  isPoint?: boolean
}

const TENSES: TenseItem[] = [
  { id: 'pres-simple', name: 'Present Simple', viet: 'Hiện tại đơn', formula: 'S + V(s/es) | do/does + V', signals: 'always, usually, often, every day', example: 'She practices math every evening.', startPct: 35, widthPct: 30 },
  { id: 'pres-cont', name: 'Present Continuous', viet: 'Hiện tại tiếp diễn', formula: 'S + am/is/are + V-ing', signals: 'now, at the moment, Look!, Listen!', example: 'Look! The students are doing an experiment right now.', startPct: 47, widthPct: 8 },
  { id: 'pres-perf', name: 'Present Perfect', viet: 'Hiện tại hoàn thành', formula: 'S + have/has + V3/ed', signals: 'since, for, already, yet, ever, just, so far', example: 'I have lived in Ho Chi Minh City for ten years.', startPct: 22, widthPct: 28 },
  { id: 'past-simple', name: 'Past Simple', viet: 'Quá khứ đơn', formula: 'S + V2/ed | did + V', signals: 'yesterday, ago, last week, in 2024', example: 'Metro Line 1 officially opened in late 2024.', startPct: 24, widthPct: 4, isPoint: true },
  { id: 'past-cont', name: 'Past Continuous', viet: 'Quá khứ tiếp diễn', formula: 'S + was/were + V-ing', signals: 'at 8 p.m. yesterday, while, when (cắt ngang)', example: 'I was studying physics when my friend called.', startPct: 18, widthPct: 16 },
  { id: 'past-perf', name: 'Past Perfect', viet: 'Quá khứ hoàn thành', formula: 'S + had + V3/ed', signals: 'before, after, by the time (xảy ra TRƯỚC quá khứ)', example: 'By the time we arrived, the bus had already left.', startPct: 8, widthPct: 12 },
  { id: 'fut-simple', name: 'Future Simple', viet: 'Tương lai đơn', formula: 'S + will + V (bare)', signals: 'tomorrow, next year, think, promise, hope', example: 'We will pass the Grade 10 entrance exam with flying colors!', startPct: 74, widthPct: 6, isPoint: true },
  { id: 'fut-perf', name: 'Future Perfect', viet: 'Tương lai hoàn thành', formula: 'S + will have + V3/ed', signals: 'by + mốc tương lai (by 2027, by next month)', example: 'By June 2027, she will have mastered all 12 grades.', startPct: 55, widthPct: 26 },
]

const TRANSFORM_CASES = [
  {
    id: 'passive',
    label: 'Câu Bị Động (Passive Voice)',
    active: 'Students solve this math problem easily.',
    passive: 'This math problem is solved easily by students.',
    rule: 'Chủ động: S + V + O  ⟹  Bị động: O + be (chia theo thì V) + V3/ed + (by S)',
  },
  {
    id: 'reported',
    label: 'Câu Tường Thuật (Reported Speech)',
    active: 'Lan said: "I am revising for the exam now."',
    passive: 'Lan said (that) she was revising for the exam then.',
    rule: 'Lùi 1 thì (am → was) · Đổi đại từ (I → she) · Đổi trạng từ (now → then, today → that day).',
  },
  {
    id: 'cond2',
    label: 'Câu Điều Kiện Loại 2 (Không có thật ở hiện tại)',
    active: 'I do not have enough time, so I cannot join the club.',
    passive: 'If I had enough time, I could join the club.',
    rule: 'If + S + V2/ed (were), S + would/could + V (bare) — Đảo ngược khẳng định ↔ phủ định!',
  },
  {
    id: 'sothat',
    label: 'So...that ↔ Too...to ↔ Enough...to',
    active: 'The exercise was so hard that nobody could finish it.',
    passive: 'The exercise was too hard for anybody to finish.',
    rule: 'so + adj + that (quá...đến nỗi) = too + adj + (for sb) + to V (quá...không thể).',
  },
]

function speakText(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
  try {
    window.speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(text)
    u.lang = 'en-US'
    u.rate = 0.92
    window.speechSynthesis.speak(u)
  } catch {
    // ignore
  }
}

export function LanguageLab() {
  const [tab, setTab] = useState<LangTab>('van_tutu')
  const [rhetId, setRhetId] = useState(RHETORIC_DEVICES[0].id)
  const [pasrId, setPasrId] = useState(PASR_TOPICS[0].id)
  const [tenseId, setTenseId] = useState(TENSES[2].id)
  const [transId, setTransId] = useState(TRANSFORM_CASES[0].id)

  const rhet = RHETORIC_DEVICES.find((r) => r.id === rhetId) ?? RHETORIC_DEVICES[0]
  const pasr = PASR_TOPICS.find((p) => p.id === pasrId) ?? PASR_TOPICS[0]
  const tense = TENSES.find((t) => t.id === tenseId) ?? TENSES[0]
  const trans = TRANSFORM_CASES.find((c) => c.id === transId) ?? TRANSFORM_CASES[0]

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'van_tutu' as const, label: 'Ngữ văn · 6 Biện pháp Tu từ', icon: BookOpen },
          { id: 'van_pasr' as const, label: 'Ngữ văn · Lắp ráp Dàn ý P-A-S-R', icon: Layers },
          { id: 'eng_tenses' as const, label: 'Tiếng Anh · Trục 8 Thì + Loa đọc', icon: Globe },
          { id: 'eng_transform' as const, label: 'Tiếng Anh · Biến đổi câu CV 14084', icon: Sparkles },
        ].map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition',
                tab === item.id
                  ? 'border-violet-600 bg-violet-600 text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
              )}
            >
              <Icon className="h-3.5 w-3.5" /> {item.label}
            </button>
          )
        })}
      </div>

      {tab === 'van_tutu' && (
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-4 grid grid-cols-2 gap-2">
            {RHETORIC_DEVICES.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setRhetId(d.id)}
                className={cn(
                  'rounded-xl border p-3 text-left text-xs font-black transition',
                  rhetId === d.id
                    ? 'border-violet-500 bg-violet-600 text-white shadow-sm'
                    : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
                )}
              >
                {d.name}
              </button>
            ))}
          </div>

          <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/90 space-y-3">
            <span className="rounded-full bg-violet-100 px-3 py-0.5 text-[11px] font-bold text-violet-700 dark:bg-violet-950/60 dark:text-violet-300">
              Ăn trọn 1,0đ câu Đọc hiểu Văn 6–12
            </span>
            <h3 className="text-xl font-black text-slate-900 dark:text-white">Biện pháp {rhet.name}</h3>
            <p className="text-xs text-slate-600 dark:text-slate-300"><strong>📌 Dấu hiệu nhận biết:</strong> {rhet.sign}</p>
            <blockquote className="rounded-xl border-l-4 border-violet-500 bg-violet-50/70 p-3 text-sm italic font-medium text-slate-800 dark:bg-violet-950/30 dark:text-slate-200">
              {rhet.example}
            </blockquote>
            <div className="rounded-xl bg-emerald-50 p-3 text-xs text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
              <strong>✍️ Công thức viết câu trả lời chuẩn Barems TP.HCM:</strong>
              <p className="mt-1">{rhet.formula}</p>
            </div>
          </div>
        </div>
      )}

      {tab === 'van_pasr' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {PASR_TOPICS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setPasrId(t.id)}
                className={cn(
                  'rounded-xl border px-3.5 py-2 text-xs font-bold transition',
                  pasrId === t.id
                    ? 'border-violet-500 bg-violet-50 text-violet-800 dark:border-violet-700 dark:bg-violet-950/50 dark:text-violet-200'
                    : 'border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                )}
              >
                📝 {t.title}
              </button>
            ))}
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {[
              { code: 'P', title: 'Problem · Mở bài & Thực trạng', body: pasr.p, tone: 'border-sky-200 bg-sky-50/70 dark:border-sky-900 dark:bg-sky-950/30' },
              { code: 'A', title: 'Analysis · Nguyên nhân & Tác hại', body: pasr.a, tone: 'border-amber-200 bg-amber-50/70 dark:border-amber-900 dark:bg-amber-950/30' },
              { code: 'S', title: 'Solutions · Giải pháp 3 tầng (Trọng tâm)', body: pasr.s, tone: 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-900 dark:bg-emerald-950/30' },
              { code: 'R', title: 'Reflection · Liên hệ & Dẫn chứng TP.HCM', body: `${pasr.r} — ${pasr.evidence}`, tone: 'border-violet-200 bg-violet-50/70 dark:border-violet-900 dark:bg-violet-950/30' },
            ].map((block) => (
              <div key={block.code} className={cn('rounded-2xl border p-4 space-y-1.5', block.tone)}>
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-900 text-xs font-black text-white dark:bg-white dark:text-slate-900">
                    {block.code}
                  </span>
                  <h4 className="text-xs font-black text-slate-900 dark:text-white">{block.title}</h4>
                </div>
                <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">{block.body}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'eng_tenses' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {TENSES.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTenseId(t.id)}
                className={cn(
                  'rounded-lg border px-3 py-1.5 text-xs font-bold transition',
                  tenseId === t.id
                    ? 'border-sky-600 bg-sky-600 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                )}
              >
                {t.name}
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/90 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-lg font-black text-slate-900 dark:text-white">
                  {tense.name} · <span className="text-sky-600 dark:text-sky-400">{tense.viet}</span>
                </h3>
                <p className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-300">{tense.formula}</p>
              </div>
              <button
                type="button"
                onClick={() => speakText(tense.example)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-sky-700"
              >
                <Volume2 className="h-4 w-4" /> Nghe câu mẫu (US)
              </button>
            </div>

            {/* Interactive Timeline Bar */}
            <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-950">
              <div className="relative h-12">
                <div className="absolute left-0 right-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-slate-300 dark:bg-slate-700" />
                {/* NOW marker */}
                <div className="absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 bg-rose-500" />
                {/* Highlighted tense region */}
                <div
                  className={cn(
                    'absolute top-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-sky-500 to-indigo-600 shadow-md transition-all duration-300',
                    tense.isPoint ? 'h-5 w-5' : 'h-4'
                  )}
                  style={{ left: `${tense.startPct}%`, width: tense.isPoint ? '20px' : `${tense.widthPct}%` }}
                />
              </div>
              <div className="mt-1 flex justify-between text-[11px] font-bold text-slate-500">
                <span>◀ PAST (Quá khứ)</span>
                <span className="text-rose-600">NOW (Hiện tại)</span>
                <span>FUTURE (Tương lai) ▶</span>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 text-xs">
              <div className="rounded-xl bg-amber-50 p-3 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
                <strong>🔎 Dấu hiệu nhận biết:</strong> {tense.signals}
              </div>
              <div className="rounded-xl bg-emerald-50 p-3 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
                <strong>💬 Ví dụ chuẩn:</strong> &ldquo;{tense.example}&rdquo;
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'eng_transform' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {TRANSFORM_CASES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setTransId(c.id)}
                className={cn(
                  'rounded-xl border px-3 py-1.5 text-xs font-bold transition',
                  transId === c.id
                    ? 'border-violet-600 bg-violet-600 text-white'
                    : 'border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                )}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/90 space-y-3">
            <h3 className="text-base font-black text-slate-900 dark:text-white">{trans.label}</h3>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-slate-800/70">
              <div className="text-[11px] font-bold uppercase text-slate-500">Câu gốc (Đề bài):</div>
              <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">{trans.active}</p>
            </div>
            <div className="text-center text-lg font-black text-violet-600">⬇ Biến đổi chuẩn ăn trọn 0,5đ ⬇</div>
            <div className="flex items-center justify-between gap-2 rounded-xl border border-emerald-300 bg-emerald-50 p-3.5 dark:border-emerald-800 dark:bg-emerald-950/40">
              <div>
                <div className="text-[11px] font-bold uppercase text-emerald-700 dark:text-emerald-300">Câu viết lại đúng:</div>
                <p className="mt-1 text-sm font-black text-emerald-900 dark:text-emerald-100">{trans.passive}</p>
              </div>
              <button
                type="button"
                onClick={() => speakText(trans.passive)}
                className="shrink-0 rounded-lg bg-emerald-600 p-2 text-white hover:bg-emerald-700"
                title="Đọc câu viết lại"
              >
                <Volume2 className="h-4 w-4" />
              </button>
            </div>
            <p className="rounded-xl bg-amber-50 p-3 text-xs font-semibold text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
              💡 <strong>Quy tắc vàng:</strong> {trans.rule}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
