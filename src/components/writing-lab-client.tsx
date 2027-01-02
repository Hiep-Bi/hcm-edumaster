'use client'

import { useEffect, useState } from 'react'
import {
  AlertCircle,
  Camera,
  CheckCircle2,
  Eye,
  EyeOff,
  FileText,
  ImagePlus,
  KeyRound,
  Loader2,
  PenTool,
  Sparkles,
  Trash2,
  Wand2,
} from 'lucide-react'
import type { AiRubricFeedbackPayload } from '@/types/exam'
import type { GradeRequestBody } from '@/lib/local-rubric-grader'
import {
  GEMINI_KEY_STORAGE,
  compressImageFileToJpeg,
  gradeSubmissionLive,
} from '@/lib/cloud-vision-grader'
import { AnimatedTabs, MovingBorderButton, SpotlightCard } from '@/components/aceternity/ui'
import { MathText } from '@/components/math-text'
import { Badge, Button } from '@/components/ui/primitives'

const LIT_PROMPTS = [
  {
    id: 'nlxh-video',
    label: 'NLXH TP.HCM · Bài 600 chữ (4,0đ)',
    targetWords: 550,
    maxScore: 4.0,
    prompt:
      'Viết bài văn nghị luận (khoảng 500–600 chữ) trình bày giải pháp khắc phục thói quen lạm dụng video ngắn để rèn luyện sự tập trung sâu ở học sinh TP.HCM hiện nay.',
    sample:
      'Hiện nay nhiều học sinh TP.HCM dành gần 3 giờ mỗi ngày để lướt video ngắn dưới 60 giây, khiến khả năng tập trung đọc sách giảm sút rõ rệt. Nguyên nhân vừa do thuật toán mạng xã hội quá cuốn hút, vừa do nhiều bạn trẻ chưa biết cách sắp xếp thời gian giải trí hợp lí. Để khắc phục, mỗi học sinh cần chủ động áp dụng phương pháp Pomodoro 25 phút học sâu không thông báo và đặt giới hạn ứng dụng trên điện thoại. Gia đình và nhà trường cũng có thể khuyến khích thói quen đọc sách cuối tuần tại Đường sách Nguyễn Văn Bình. Tuy nhiên, mỗi học sinh chúng ta cần phải cố gắng hơn nữa để trở thành người có ích cho xã hội.',
  },
  {
    id: 'nlvh-200',
    label: 'Đoạn văn NLVH 200 chữ (2,0đ)',
    targetWords: 200,
    maxScore: 2.0,
    prompt:
      'Viết đoạn văn khoảng 200 chữ phân tích ý nghĩa biểu tượng của chi tiết "chiếc đồng hồ chạy chậm hai nhịp" trong đời sống đô thị TP.HCM hiện đại.',
    sample:
      'Chi tiết chiếc đồng hồ quả quýt chạy chậm hai nhịp mỗi phút là điểm sáng nghệ thuật đầy tinh tế của đoạn trích. Đặt trong nhịp sống hối hả của thành phố hiện đại, sự "chậm lại" ấy không hề lạc hậu mà tạo nên phép tương phản sâu sắc, gợi nhắc về khoảng lặng yêu thương trong gia đình. Bằng giọng kể trầm ấm và lời thoại mộc mạc của ông Năm, tác giả đã gửi gắm thông điệp nhân văn: hạnh phúc đôi khi chỉ bắt đầu từ việc sống chậm lại một nhịp để kịp hỏi thăm những người thân yêu.',
  },
]

const STEM_PROMPTS = [
  {
    id: 'metro-math',
    label: 'Toán 9 TP.HCM · Bài 4 Metro số 1 (1,5đ)',
    maxScore: 1.5,
    prompt:
      'Tuyến Metro số 1 bán vé lượt 12.000đ/lượt, vé tháng học sinh 150.000đ/tháng. Viết biểu thức A theo số lượt x và tìm số lượt tối thiểu để mua vé tháng tiết kiệm hơn.',
    sample:
      'a) Biểu thức tiền vé lượt trong một tháng: A = 12000x.\nb) Để vé tháng tiết kiệm hơn: 12000x > 150000 => x > 12,5. Vậy chọn 13 lượt.',
  },
  {
    id: 'viete-math',
    label: 'Toán 9 TP.HCM · Bài 2 Hệ thức Viète (1,0đ)',
    maxScore: 1.0,
    prompt:
      'Cho phương trình $x^2 - 5x - 3 = 0$ có hai nghiệm $x_1, x_2$. Không giải phương trình, tính $A = x_1^2 + x_2^2 - x_1x_2$.',
    sample:
      'Ta có a.c = 1.(-3) = -3 < 0 nên phương trình có 2 nghiệm phân biệt x1, x2.\nTheo hệ thức Viète: S = x1 + x2 = 5; P = x1.x2 = -3.\nA = (x1 + x2)² - 3x1x2 = 5² - 3(-3) = 34.\nVậy A = 34.',
  },
  {
    id: 'toan12-ck1-opt',
    label: 'Toán 12 HK1 Sở TP.HCM · Tối ưu Cáp ngầm (1,5đ)',
    maxScore: 1.5,
    prompt:
      'Kéo cáp từ điểm $A$ trên bờ tới đảo $C$ cách bờ $BH = 4\\text{ km}$ ($AB = 9\\text{ km}$). Chi phí trên bờ $30$ triệu/km, dưới biển $50$ triệu/km. Tìm vị trí điểm tiếp bờ $M$ trên $AB$ để chi phí nhỏ nhất.',
    sample:
      'Đặt BM = x (km), ĐK: 0 <= x <= 9. Khi đó AM = 9 - x và MC = √(x² + 16).\nHàm chi phí f(x) = 30(9 - x) + 50√(x² + 16).\nf\'(x) = -30 + 50x / √(x² + 16) = 0 <=> 5x = 3√(x² + 16) <=> 16x² = 144 <=> x = 3 (nhận).\nVậy điểm M cách B đúng 3 km để chi phí kéo cáp nhỏ nhất.',
  },
]

const MATH_SYMBOLS = ['x²', '√', 'Δ', '⇒', '⇔', '≤', '≥', '∈ ℕ*', 'π', '°']

export function WritingLabClient() {
  const [labMode, setLabMode] = useState<'lit' | 'stem'>('lit')
  const [litIdx, setLitIdx] = useState(0)
  const [stemIdx, setStemIdx] = useState(0)
  const [text, setText] = useState('')
  const [showHints, setShowHints] = useState(true)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [imageBase64, setImageBase64] = useState<string | undefined>(undefined)
  const [imageMime, setImageMime] = useState<string | undefined>(undefined)
  const [loading, setLoading] = useState(false)
  const [provider, setProvider] = useState('')
  const [feedback, setFeedback] = useState<AiRubricFeedbackPayload | null>(null)
  const [useCustomPrompt, setUseCustomPrompt] = useState(false)
  const [customPrompt, setCustomPrompt] = useState('')
  const [showKeyBox, setShowKeyBox] = useState(false)
  const [geminiKey, setGeminiKey] = useState('')
  const [extractedOcr, setExtractedOcr] = useState<string | null>(null)

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(GEMINI_KEY_STORAGE)
      if (saved) setGeminiKey(saved)
    } catch {
      // ignore storage errors
    }
  }, [])

  const currentLit = LIT_PROMPTS[litIdx]
  const currentStem = STEM_PROMPTS[stemIdx]
  const activePrompt = useCustomPrompt && customPrompt.trim()
    ? customPrompt.trim()
    : labMode === 'lit'
      ? currentLit.prompt
      : currentStem.prompt
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0
  const targetPct = Math.min(100, Math.round((wordCount / currentLit.targetWords) * 100))

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const compressed = await compressImageFileToJpeg(file)
      setImagePreview(compressed.dataUrl)
      setImageBase64(compressed.base64)
      setImageMime(compressed.mimeType)
      setExtractedOcr(null)
    } catch {
      // fallback FileReader
      const reader = new FileReader()
      reader.onload = () => {
        const result = String(reader.result || '')
        setImagePreview(result)
        const [meta, b64] = result.split(',')
        setImageBase64(b64)
        setImageMime(meta?.match(/data:(.*);base64/)?.[1] || file.type)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleGrade = async () => {
    if (!text.trim() && !imageBase64) return
    setLoading(true)
    setFeedback(null)
    setExtractedOcr(null)
    const payload: GradeRequestBody =
      labMode === 'lit'
        ? {
            mode: 'LITERATURE_RUBRIC',
            prompt: activePrompt,
            text,
            targetWords: currentLit.targetWords,
            maxScore: currentLit.maxScore,
            imageBase64,
            imageMimeType: imageMime,
          }
        : {
            mode: imageBase64 ? 'STEM_ESSAY_IMAGE' : 'STEM_ESSAY_TEXT',
            prompt: activePrompt,
            text,
            maxScore: currentStem.maxScore,
            imageBase64,
            imageMimeType: imageMime,
          }

    try {
      const res = await gradeSubmissionLive(payload, geminiKey)
      setFeedback(res.feedback)
      setProvider(res.provider)
      if (res.extractedHandwritingText) {
        setExtractedOcr(res.extractedHandwritingText)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-5 pb-24 md:pb-8">
      {/* Header + Mode Switch */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="rose">Cloud Vision OCR &amp; Gemini AI · Chuẩn Sở GD-ĐT TP.HCM</Badge>
            <button
              type="button"
              onClick={() => setShowKeyBox((v) => !v)}
              className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-bold text-slate-600 hover:border-blue-400 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
            >
              <KeyRound className="h-3 w-3" />
              {geminiKey ? 'Gemini 2.5 Vision: Đã kết nối ✓' : 'Gắn Gemini Key (tùy chọn)'}
            </button>
          </div>
          <h1 className="mt-1.5 text-2xl font-bold text-slate-900 dark:text-white">
            Xưởng Viết Bài Thật &amp; Chấm Ảnh Bài Viết Tay AI
          </h1>
        </div>
        <AnimatedTabs
          layoutId="writing-lab-mode"
          activeTab={labMode}
          onChange={(next) => {
            setLabMode(next)
            setFeedback(null)
            setText('')
            setImagePreview(null)
            setImageBase64(undefined)
          }}
          tabs={[
            { id: 'lit', label: 'Ngữ văn (200 / 600 chữ)', icon: <PenTool className="h-3.5 w-3.5" /> },
            { id: 'stem', label: 'Toán / KHTN + Ảnh viết tay', icon: <Camera className="h-3.5 w-3.5" /> },
          ]}
        />
      </div>

      {/* Optional Teacher Gemini API Key Config Drawer */}
      {showKeyBox && (
        <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-blue-200 bg-blue-50/60 p-3.5 text-xs dark:border-blue-900/60 dark:bg-blue-950/30">
          <span className="font-bold text-slate-800 dark:text-slate-100">
            Google AI Studio Key (miễn phí 1.500 lượt/ngày · lưu riêng trên trình duyệt):
          </span>
          <input
            type="password"
            value={geminiKey}
            onChange={(e) => {
              const v = e.target.value
              setGeminiKey(v)
              try {
                if (v.trim()) window.localStorage.setItem(GEMINI_KEY_STORAGE, v.trim())
                else window.localStorage.removeItem(GEMINI_KEY_STORAGE)
              } catch {
                // ignore
              }
            }}
            placeholder="Dán AIza... (không bắt buộc — mặc định đã có Cloud Vision OCR)"
            className="min-w-[240px] flex-1 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
          <button
            type="button"
            onClick={() => setShowKeyBox(false)}
            className="rounded-xl bg-blue-600 px-3 py-1.5 font-bold text-white hover:bg-blue-700"
          >
            Xong
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* LEFT: DISTRACTION-FREE EDITOR */}
        <SpotlightCard className="space-y-4 p-5 sm:p-6 lg:col-span-7">
          {/* Prompt Picker */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {(labMode === 'lit' ? LIT_PROMPTS : STEM_PROMPTS).map((item, idx) => {
                const active = (labMode === 'lit' ? litIdx : stemIdx) === idx
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      if (labMode === 'lit') setLitIdx(idx)
                      else setStemIdx(idx)
                      setFeedback(null)
                    }}
                    className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'border-rose-500 bg-rose-50 text-rose-700 dark:border-rose-400 dark:bg-rose-950/60 dark:text-rose-200'
                        : 'border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                    }`}
                  >
                    {item.label}
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              onClick={() =>
                setText(labMode === 'lit' ? currentLit.sample : currentStem.sample)
              }
              className="inline-flex items-center gap-1 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200"
            >
              <Wand2 className="h-3.5 w-3.5 text-blue-500" />
              Nạp bài mẫu thử AI
            </button>
          </div>

          {/* Prompt Display + Custom Prompt Toggle */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 text-sm leading-relaxed text-slate-900 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-100">
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                Đề bài
              </span>
              <button
                type="button"
                onClick={() => setUseCustomPrompt((v) => !v)}
                className="text-[11px] font-bold text-blue-600 hover:underline dark:text-blue-400"
              >
                {useCustomPrompt ? '← Dùng đề mẫu có sẵn' : '+ Tự nhập đề bài trên lớp'}
              </button>
            </div>
            {useCustomPrompt ? (
              <textarea
                rows={2}
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                placeholder="Dán hoặc gõ đề bài trên lớp / đề cương học kì của con vào đây..."
                className="w-full rounded-xl border border-slate-300 bg-white p-2.5 text-xs text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            ) : (
              <MathText text={labMode === 'lit' ? currentLit.prompt : currentStem.prompt} />
            )}
          </div>

          {/* Literature Hints Bar OR Math Quick Symbols */}
          {labMode === 'lit' ? (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => setShowHints((s) => !s)}
                  className="inline-flex items-center gap-1 font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                >
                  {showHints ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  {showHints ? 'Ẩn gợi ý khung P-A-S-R (chế độ thi thật)' : 'Hiện gợi ý khung P-A-S-R'}
                </button>
                <span className="font-mono font-bold text-slate-700 dark:text-slate-300">
                  {wordCount} / ~{currentLit.targetWords} chữ
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 to-rose-500 transition-all"
                  style={{ width: `${targetPct}%` }}
                />
              </div>
              {showHints && (
                <div className="flex flex-wrap gap-1.5 pt-1 text-[11px]">
                  {['1. Thực trạng (2 câu)', '2. Nguyên nhân (Chủ + Khách quan)', '3. Giải pháp 3 tầng', '4. Liên hệ bản thân'].map(
                    (h) => (
                      <span
                        key={h}
                        className="rounded-lg bg-blue-50 px-2.5 py-1 font-semibold text-blue-700 dark:bg-blue-950/50 dark:text-blue-300"
                      >
                        {h}
                      </span>
                    ),
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {/* Quick Math Symbols */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-semibold text-slate-500">Ký hiệu nhanh:</span>
                {MATH_SYMBOLS.map((sym) => (
                  <button
                    key={sym}
                    type="button"
                    onClick={() => setText((t) => `${t}${sym}`)}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-bold text-slate-800 hover:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    {sym}
                  </button>
                ))}
              </div>

              {/* Handwritten Photo Upload */}
              <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/60 p-4 dark:border-slate-700 dark:bg-slate-950/50">
                {imagePreview ? (
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={imagePreview}
                        alt="Ảnh bài viết tay"
                        className="h-16 w-16 rounded-xl object-cover ring-1 ring-slate-200"
                      />
                      <div className="text-xs">
                        <div className="font-bold text-emerald-700 dark:text-emerald-400">
                          Đã đính kèm ảnh bài làm viết tay ✓
                        </div>
                        <div className="text-slate-500">AI sẽ đọc từng dòng và bắt lỗi trình bày</div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setImagePreview(null)
                        setImageBase64(undefined)
                      }}
                      className="rounded-xl p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <label className="flex cursor-pointer items-center justify-center gap-2 text-xs font-semibold text-slate-600 hover:text-blue-600 dark:text-slate-300">
                    <ImagePlus className="h-5 w-5 text-blue-500" />
                    <span>Chụp / Tải ảnh bài giải viết tay từ giấy (JPG, PNG)</span>
                    <input
                      type="file"
                      accept="image/*"
                      capture="environment"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                )}
              </div>
            </div>
          )}

          {/* Main Editor */}
          {extractedOcr && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-xs text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/35 dark:text-emerald-200">
              <div className="font-bold">📷 Nội dung Cloud Vision OCR vừa đọc từ ảnh viết tay:</div>
              <div className="mt-1 whitespace-pre-wrap font-mono text-[11.5px]">{extractedOcr}</div>
            </div>
          )}
          <textarea
            rows={10}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={
              labMode === 'lit'
                ? 'Viết bài văn của con tại đây...'
                : 'Gõ các bước giải của con (hoặc chụp ảnh bài viết tay ở trên)...'
            }
            className="w-full rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-relaxed text-slate-900 outline-none focus:border-blue-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
          />

          <div className="flex flex-wrap items-center justify-between gap-2">
            <Button variant="ghost" size="sm" onClick={() => setText('')}>
              Xóa trắng
            </Button>
            <MovingBorderButton
              onClick={handleGrade}
              disabled={loading || (!text.trim() && !imageBase64)}
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  AI đang chấm chuẩn TP.HCM...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 text-cyan-400" />
                  Nộp &amp; Chấm chuẩn Rubric TP.HCM
                </>
              )}
            </MovingBorderButton>
          </div>
        </SpotlightCard>

        {/* RIGHT: AI RUBRIC FEEDBACK PANEL */}
        <SpotlightCard className="flex flex-col p-5 sm:p-6 lg:col-span-5">
          {!feedback ? (
            <div className="my-auto py-12 text-center">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-300">
                <FileText className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                Gia sư AI sẵn sàng chấm bài
              </h3>
              <p className="mx-auto mt-1.5 max-w-xs text-xs text-slate-500 dark:text-slate-400">
                Bấm <b>&quot;Nạp bài mẫu thử AI&quot;</b> rồi bấm <b>Nộp &amp; Chấm</b> để xem chấm điểm Rubric, highlight lỗi và bản nâng cấp band 9.0 ngay!
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                    Kết quả chấm AI ({provider})
                  </div>
                  <div className="mt-1 flex items-baseline gap-1.5">
                    <span className="font-mono text-4xl font-bold text-slate-950 dark:text-white">
                      {feedback.totalScore}
                    </span>
                    <span className="text-sm font-semibold text-slate-500">
                      / {feedback.maxScore} điểm
                    </span>
                  </div>
                </div>
                <Badge tone="emerald">Chuẩn TP.HCM</Badge>
              </div>

              {/* Tutor Summary */}
              <div className="rounded-2xl bg-blue-50/70 p-3.5 text-xs leading-relaxed text-blue-950 dark:bg-blue-950/40 dark:text-blue-200">
                <MathText text={feedback.tutorSummaryMd} />
              </div>

              {/* Rubric Breakdown */}
              <div className="space-y-2.5">
                {feedback.rubricScores.map((r) => (
                  <div
                    key={r.criterion}
                    className="rounded-2xl border border-slate-200 p-3 text-xs dark:border-slate-800"
                  >
                    <div className="flex items-center justify-between font-bold text-slate-900 dark:text-white">
                      <span>{r.criterion}</span>
                      <span className="font-mono text-blue-600 dark:text-blue-400">
                        {r.score}/{r.maxScore}đ
                      </span>
                    </div>
                    <p className="mt-1 text-[11.5px] text-slate-600 dark:text-slate-400">
                      {r.comment}
                    </p>
                  </div>
                ))}
              </div>

              {/* Literature Inline Annotations */}
              {feedback.inlineAnnotations.length > 0 && (
                <div className="space-y-2">
                  <div className="text-xs font-bold text-rose-600 dark:text-rose-400">
                    Câu cần sửa / nâng cấp:
                  </div>
                  {feedback.inlineAnnotations.map((ann, i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-rose-200 bg-rose-50/60 p-3 text-xs dark:border-rose-900/60 dark:bg-rose-950/35"
                    >
                      <div className="flex items-center gap-1.5 font-bold text-rose-700 dark:text-rose-300">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>[{ann.issueType}] &quot;{ann.quote}&quot;</span>
                      </div>
                      <p className="mt-1 text-slate-700 dark:text-slate-300">
                        → {ann.suggestion}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* STEM Missing Presentation Steps */}
              {feedback.missingSteps.length > 0 && (
                <div className="space-y-2">
                  <div className="text-xs font-bold text-rose-600 dark:text-rose-400">
                    Dòng bị trừ điểm trình bày (Barem TP.HCM):
                  </div>
                  {feedback.missingSteps.map((ms, i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-xs dark:border-amber-900/60 dark:bg-amber-950/35"
                    >
                      <div className="flex items-center justify-between font-bold text-amber-900 dark:text-amber-300">
                        <span>{ms.step}</span>
                        <span className="font-mono text-rose-600">-{ms.deductedPoints}đ</span>
                      </div>
                      <div className="mt-1 text-slate-700 dark:text-slate-300">
                        <MathText text={ms.reason} />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Upgraded Band 8.5-9.5 Sample */}
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-3.5 text-xs dark:border-emerald-900/60 dark:bg-emerald-950/35">
                <div className="mb-1.5 flex items-center gap-1.5 font-bold text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" />
                  Bản nâng cấp mẫu chuẩn Band 8.5 – 9.5
                </div>
                <div className="leading-relaxed text-emerald-950 dark:text-emerald-100">
                  <MathText text={feedback.upgradedSampleMd} />
                </div>
              </div>
            </div>
          )}
        </SpotlightCard>
      </div>
    </div>
  )
}
