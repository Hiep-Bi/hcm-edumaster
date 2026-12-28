'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  CheckCircle2,
  ClipboardCheck,
  Database,
  RefreshCw,
  Sparkles,
  Upload,
} from 'lucide-react'
import type { ExamDefinition } from '@/types/exam'
import { AnimatedTabs, SpotlightCard } from '@/components/aceternity/ui'
import { MathText } from '@/components/math-text'
import { Badge, Button } from '@/components/ui/primitives'

const SAMPLE_IMPORT_JSON = JSON.stringify(
  {
    id: 'exam-custom-metro-1',
    slug: 'toan-9-thuc-te-metro-tu-import',
    title: 'Đề luyện nhanh Toán 9 TP.HCM (Tuyến Metro số 1)',
    preset: 'PERIODIC_7991',
    grade: 9,
    subjectCode: 'TOAN_THCS',
    schoolYear: '2026-2027',
    durationMinutes: 20,
    totalScore: 10,
    hcmContextTags: ['Tự Import', 'Metro số 1'],
    isOfficialSample: false,
    sections: [
      {
        sectionIndex: 1,
        title: 'Phần I · Trắc nghiệm',
        questionType: 'MCQ',
        questionCount: 1,
        totalPoints: 5,
        scoringNote: '5đ / câu',
      },
      {
        sectionIndex: 2,
        title: 'Phần II · Trả lời ngắn',
        questionType: 'SHORT_ANSWER',
        questionCount: 1,
        totalPoints: 5,
        scoringNote: '5đ / câu',
      },
    ],
    questions: [
      {
        id: 'imp-q1',
        examId: 'exam-custom-metro-1',
        sectionIndex: 1,
        sectionLabel: 'Phần I · MCQ',
        questionOrder: 1,
        questionType: 'MCQ',
        cognitiveLevel: 'HIEU',
        topicTag: 'Hệ thức Viète',
        promptMd: 'Tổng hai nghiệm của phương trình $x^2 - 7x + 10 = 0$ là:',
        options: [
          { key: 'A', textMd: '$-7$' },
          { key: 'B', textMd: '$7$' },
          { key: 'C', textMd: '$10$' },
          { key: 'D', textMd: '$-10$' },
        ],
        correctAnswer: { key: 'B' },
        maxScore: 5,
        scoringRule: { mode: 'ALL_OR_NOTHING', points: 5 },
        solutionMd: 'Theo Viète: $S = x_1 + x_2 = -b/a = 7$.',
      },
      {
        id: 'imp-q2',
        examId: 'exam-custom-metro-1',
        sectionIndex: 2,
        sectionLabel: 'Phần II · Trả lời ngắn',
        questionOrder: 2,
        questionType: 'SHORT_ANSWER',
        cognitiveLevel: 'HIEU',
        topicTag: 'Toán thực tế TP.HCM',
        promptMd:
          'Vé lượt Metro số 1 là $15\\,000$đ, vé tháng học sinh là $150\\,000$đ. Cần đi ít nhất bao nhiêu lượt/tháng để vé tháng rẻ hơn vé lượt?',
        correctAnswer: { accepted: ['11'], numericValue: 11, tolerance: 0.01 },
        maxScore: 5,
        scoringRule: { mode: 'SHORT_ANSWER_TOLERANCE', points: 5, tolerance: 0.01 },
        solutionMd: '$15\\,000x > 150\\,000 \\Leftrightarrow x > 10 \\Rightarrow x_{\\min} = 11$ lượt.',
      },
    ],
  },
  null,
  2,
)

const HCM_CONTEXTS = [
  {
    id: 'metro',
    name: 'Tuyến Metro số 1 (Bến Thành – Suối Tiên)',
    gen: (seed: number) => {
      const price = 10 + (seed % 4) * 2 // 10, 12, 14, 16 nghìn
      const monthly = 150
      const minTrips = Math.floor(monthly / price) + 1
      return {
        title: `Bài toán thực tế Metro số 1 (Biến thể #${seed + 1})`,
        promptMd: `Tuyến **Metro số 1 (Bến Thành – Suối Tiên)** bán vé lượt không tiền mặt giá $${price}\\,000$ đồng/lượt, trong khi vé tháng học sinh là $${monthly}\\,000$ đồng/tháng.\n\na) Lập biểu thức $A$ (đồng) tính tổng chi phí khi đi $x$ lượt ($x \\in \\mathbb{N}^*$).\nb) Tìm số lượt tối thiểu trong tháng để mua vé tháng tiết kiệm hơn.`,
        solutionMd: `a) $A = ${price}\\,000x$ (đồng).\nb) Giải $${price}\\,000x > ${monthly}\\,000 \\Leftrightarrow x > ${(monthly / price).toFixed(2)}$. Vì $x \\in \\mathbb{N}^*$ nên cần đi ít nhất **${minTrips} lượt/tháng**.`,
        answerNum: minTrips,
      }
    },
  },
  {
    id: 'bason',
    name: 'Cầu Ba Son & Sông Sài Gòn (Lượng giác)',
    gen: (seed: number) => {
      const dist = 80 + (seed % 4) * 20 // 80, 100, 120, 140 m
      const h = Math.round(dist * Math.tan((45 * Math.PI) / 180))
      return {
        title: `Bài toán góc nâng Cầu Ba Son (Biến thể #${seed + 1})`,
        promptMd: `Một học sinh đứng tại công viên bờ sông Sài Gòn cách chân trụ tháp **Cầu Ba Son** một khoảng ngang $d = ${dist}\\text{ m}$, đo được góc nâng nhìn lên đỉnh trụ là $45^\\circ$ (bỏ qua chiều cao mắt).\n\nTính chiều cao $h$ của trụ tháp Cầu Ba Son theo đơn vị mét.`,
        solutionMd: `Xét tam giác vuông: $h = d \\cdot \\tan 45^\\circ = ${dist} \\cdot 1 = ${h}\\text{ m}$.`,
        answerNum: h,
      }
    },
  },
  {
    id: 'water',
    name: 'Hóa đơn nước sinh hoạt TP.HCM (SAWACO)',
    gen: (seed: number) => {
      const m3 = 18 + (seed % 5) * 2
      const total = 16 * 6700 + (m3 - 16) * 12900
      return {
        title: `Hóa đơn nước bậc thang TP.HCM (Biến thể #${seed + 1})`,
        promptMd: `Tại TP.HCM, giá nước sinh hoạt bậc 1 ($16\\text{ m}^3$ đầu) là $6\\,700$ đồng/$\\text{m}^3$, bậc 2 (từ $\\text{m}^3$ thứ $17$ đến $24$) là $12\\,900$ đồng/$\\text{m}^3$.\n\nTính số tiền nước (chưa VAT) gia đình 4 người phải trả nếu tháng này dùng hết $${m3}\\text{ m}^3$.`,
        solutionMd: `Tiền nước $= 16 \\times 6\\,700 + (${m3} - 16) \\times 12\\,900 = ${total.toLocaleString('vi-VN')}$ đồng.`,
        answerNum: total,
      }
    },
  },
]

export function AdminCmsClient() {
  const [tab, setTab] = useState<'generate' | 'import'>('generate')
  const [ctxId, setCtxId] = useState(HCM_CONTEXTS[0].id)
  const [seed, setSeed] = useState(0)
  const [jsonInput, setJsonInput] = useState(SAMPLE_IMPORT_JSON)
  const [statusMsg, setStatusMsg] = useState('')
  const [errorMsg, setErrorMsg] = useState('')

  const activeCtx = HCM_CONTEXTS.find((c) => c.id === ctxId) ?? HCM_CONTEXTS[0]
  const generated = activeCtx.gen(seed)

  const saveExamToLobby = (exam: ExamDefinition) => {
    try {
      const raw = window.localStorage.getItem('hcm-edumaster-custom-exams')
      const existing: ExamDefinition[] = raw ? JSON.parse(raw) : []
      const filtered = existing.filter((e) => e.id !== exam.id)
      window.localStorage.setItem(
        'hcm-edumaster-custom-exams',
        JSON.stringify([exam, ...filtered]),
      )
      setStatusMsg(`Đã thêm "${exam.title}" vào Phòng Thi (/exam)!`)
      setErrorMsg('')
    } catch {
      setErrorMsg('Không thể lưu vào trình duyệt.')
    }
  }

  const handleImportJson = () => {
    try {
      const parsed = JSON.parse(jsonInput) as ExamDefinition
      if (!parsed.id || !parsed.title || !Array.isArray(parsed.questions)) {
        setErrorMsg('JSON thiếu trường bắt buộc: id, title hoặc questions[].')
        return
      }
      saveExamToLobby(parsed)
    } catch {
      setErrorMsg('JSON không hợp lệ — vui lòng kiểm tra lại dấu ngoặc hoặc escape \\\\ trong LaTeX.')
    }
  }

  const pushGeneratedToExam = () => {
    const newExam: ExamDefinition = {
      id: `exam-gen-${ctxId}-${seed}`,
      slug: `gen-${ctxId}-${seed}`,
      title: `[AI Tạo] ${generated.title}`,
      preset: 'HCM_GRADE_10_2027',
      grade: 9,
      subjectCode: 'TOAN_THCS',
      schoolYear: '2026-2027',
      durationMinutes: 15,
      totalScore: 10,
      hcmContextTags: ['AI Sinh Đề', activeCtx.name],
      isOfficialSample: false,
      sections: [
        {
          sectionIndex: 1,
          title: 'Toán thực tế TP.HCM (Tự chấm nhanh)',
          questionType: 'SHORT_ANSWER',
          questionCount: 1,
          totalPoints: 10,
          scoringNote: 'Điền kết quả số cuối cùng',
        },
      ],
      questions: [
        {
          id: `gen-q-${ctxId}-${seed}`,
          examId: `exam-gen-${ctxId}-${seed}`,
          sectionIndex: 1,
          sectionLabel: 'Bài toán thực tế TP.HCM',
          questionOrder: 1,
          questionType: 'SHORT_ANSWER',
          cognitiveLevel: 'HIEU',
          topicTag: 'Toán thực tế TP.HCM',
          promptMd: generated.promptMd,
          correctAnswer: {
            accepted: [String(generated.answerNum)],
            numericValue: generated.answerNum,
            tolerance: 0.01,
          },
          maxScore: 10,
          scoringRule: { mode: 'SHORT_ANSWER_TOLERANCE', points: 10, tolerance: 0.01 },
          solutionMd: generated.solutionMd,
        },
      ],
    }
    saveExamToLobby(newExam)
  }

  return (
    <div className="space-y-5 pb-24 md:pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Badge tone="emerald">Ngân Hàng Đề &amp; AI Generator</Badge>
          <h1 className="mt-1.5 text-2xl font-bold text-slate-900 dark:text-white">
            Kho Đề &amp; Sinh Đề Tương Đương TP.HCM
          </h1>
        </div>
        <AnimatedTabs
          layoutId="admin-cms-tabs"
          activeTab={tab}
          onChange={setTab}
          tabs={[
            { id: 'generate', label: 'AI Sinh Đề TP.HCM', icon: <Sparkles className="h-3.5 w-3.5" /> },
            { id: 'import', label: 'Import JSON / LaTeX', icon: <Upload className="h-3.5 w-3.5" /> },
          ]}
        />
      </div>

      {statusMsg && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            {statusMsg}
          </span>
          <Link href="/exam" className="underline font-bold">
            Mở Phòng Thi ngay →
          </Link>
        </div>
      )}

      {errorMsg && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-800 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-200">
          {errorMsg}
        </div>
      )}

      {tab === 'generate' ? (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <SpotlightCard className="space-y-4 p-5 lg:col-span-5">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <Database className="h-4 w-4 text-emerald-600" />
              Chọn bối cảnh thực tế TP.HCM
            </div>
            <div className="space-y-2">
              {HCM_CONTEXTS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCtxId(c.id)}
                  className={`w-full rounded-2xl border p-3.5 text-left text-xs font-bold transition-all ${
                    ctxId === c.id
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                      : 'border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
            <Button
              className="w-full"
              onClick={() => setSeed((s) => s + 1)}
            >
              <RefreshCw className="h-4 w-4" />
              Đổi số &amp; Sinh biến thể mới (giữ nguyên độ khó)
            </Button>
          </SpotlightCard>

          <SpotlightCard className="space-y-4 p-5 sm:p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge tone="blue">{generated.title}</Badge>
              <Button size="sm" onClick={pushGeneratedToExam}>
                <ClipboardCheck className="h-4 w-4" />
                Đẩy vào Phòng Thi (/exam)
              </Button>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 text-sm leading-relaxed text-slate-900 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-100">
              <MathText text={generated.promptMd} />
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 text-xs leading-relaxed text-emerald-950 dark:border-emerald-900/60 dark:bg-emerald-950/35 dark:text-emerald-200">
              <div className="mb-1 font-bold text-emerald-700 dark:text-emerald-400">
                Đáp án tự kiểm chứng (Đáp số: {generated.answerNum}):
              </div>
              <MathText text={generated.solutionMd} />
            </div>
          </SpotlightCard>
        </div>
      ) : (
        <SpotlightCard className="space-y-4 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Import đề hàng loạt bằng JSON chuẩn LaTeX
              </h2>
              <p className="text-xs text-slate-500">
                Dán JSON đề thi rồi bấm Lưu — đề sẽ xuất hiện ngay trong Phòng Thi `/exam`.
              </p>
            </div>
            <Button size="sm" onClick={handleImportJson}>
              <Upload className="h-4 w-4" />
              Lưu đề vào Phòng Thi
            </Button>
          </div>
          <textarea
            rows={14}
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
            className="w-full rounded-2xl border border-slate-200 bg-slate-950 p-4 font-mono text-xs text-emerald-300 outline-none focus:border-blue-500 dark:border-slate-800"
          />
        </SpotlightCard>
      )}
    </div>
  )
}
