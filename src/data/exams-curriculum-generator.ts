import {
  getCurriculumUnitTerm,
  KHTN_SUB_LABELS,
  type CognitiveLevel,
  type Grade,
  type SubjectCode,
} from '@/types/domain'
import type {
  CurriculumChapter,
  CurriculumLesson,
  PracticeProblem,
} from '@/types/curriculum'
import type {
  ExamDefinition,
  ExamQuestion,
  McqOptionKey,
  TrueFalseKey,
} from '@/types/exam'
import { THPT_PROGRESSIVE_TF_POINTS } from '@/lib/exam-presets'
import { loadGradeCurriculum } from '@/data/curriculum'

const MCQ_KEYS: McqOptionKey[] = ['A', 'B', 'C', 'D']
const TF_KEYS: TrueFalseKey[] = ['a', 'b', 'c', 'd']

/**
 * Strips leading redundant prefixes like "Chương 1:", "Bài 2:", "Units 1–3:" so titles never double-prefix.
 */
export function stripLeadingUnitPrefix(raw: string): {
  extractedUnitTag: string | null
  cleanBody: string
} {
  const unitMatch = raw.match(/^(Units?\s*[\d–-]+(?:\s*\(HK[12]\))?)\s*[:.\-·]+\s*(.+)$/i)
  if (unitMatch) {
    return {
      extractedUnitTag: unitMatch[1].trim(),
      cleanBody: unitMatch[2].trim(),
    }
  }
  const stripped = raw
    .replace(
      /^(?:Chương|Chủ đề|Chủ điểm|Bài(?:\s+học)?|Cụm\s+Unit)\s*\d+(?:\s*\(HK[12]\))?\s*[:.\-·]+\s*/i,
      '',
    )
    .trim()
  return {
    extractedUnitTag: null,
    cleanBody: stripped || raw.trim(),
  }
}

function getSubjectDisplayName(code: SubjectCode): string {
  switch (code) {
    case 'TOAN_TH':
    case 'TOAN_THCS':
    case 'TOAN_THPT':
      return 'Toán'
    case 'TIENG_VIET':
      return 'Tiếng Việt'
    case 'TIENG_ANH_TH':
    case 'TIENG_ANH_THCS':
    case 'TIENG_ANH_THPT':
      return 'Tiếng Anh'
    case 'NGU_VAN_THCS':
    case 'NGU_VAN_THPT':
      return 'Ngữ văn'
    case 'KHTN':
      return 'KHTN'
    case 'VAT_LI_THPT':
      return 'Vật lí'
    case 'HOA_HOC_THPT':
      return 'Hóa học'
    case 'SINH_HOC_THPT':
      return 'Sinh học'
    case 'LICH_SU_THCS':
    case 'LICH_SU_THPT':
      return 'Lịch sử'
    case 'DIA_LI_THCS':
    case 'DIA_LI_THPT':
      return 'Địa lí'
    default:
      return String(code)
  }
}

function rotateMcq(
  correct: string,
  wrongs: [string, string, string],
  seed: number,
): { options: Array<{ key: McqOptionKey; textMd: string }>; key: McqOptionKey } {
  const base = [correct, wrongs[0], wrongs[1], wrongs[2]]
  const pos = ((seed % 4) + 4) % 4
  const rotated = [0, 1, 2, 3].map((i) => base[(i - pos + 4) % 4])
  return {
    options: MCQ_KEYS.map((key, idx) => ({ key, textMd: rotated[idx] })),
    key: MCQ_KEYS[pos],
  }
}

function parseNumericAnswer(raw: string): number | undefined {
  const cleaned = raw.trim().replace(/\s+/g, '').replace(/,/g, '.')
  if (/^[+-]?\d+(\.\d+)?$/.test(cleaned)) {
    return Number(cleaned)
  }
  const frac = cleaned.match(/^([+-]?\d+(?:\.\d+)?)\/([+-]?\d+(?:\.\d+)?)$/)
  if (frac) {
    const denom = Number(frac[2])
    if (denom !== 0) return Number(frac[1]) / denom
  }
  return undefined
}

function buildAcceptedAnswers(expected: string): string[] {
  const trimmed = expected.trim()
  const set = new Set<string>([trimmed])
  if (trimmed.includes('.')) set.add(trimmed.replace(/\./g, ','))
  if (trimmed.includes(',')) set.add(trimmed.replace(/,/g, '.'))
  const num = parseNumericAnswer(trimmed)
  if (num !== undefined && Number.isFinite(num)) {
    const rounded2 = Number(num.toFixed(2))
    set.add(String(rounded2))
    set.add(String(rounded2).replace('.', ','))
  }
  return Array.from(set)
}

/**
 * Checks if a practice problem embeds inline "(A. ... B. ... C. ... D. ...)" with expectedAnswer A/B/C/D
 * and converts it into a clean 4-option MCQ!
 */
function tryParseInlineMcq(
  p: PracticeProblem,
): { cleanPrompt: string; options: [string, string, string, string]; key: McqOptionKey } | null {
  const ans = (p.expectedAnswer || '').trim().toUpperCase()
  if (ans !== 'A' && ans !== 'B' && ans !== 'C' && ans !== 'D') return null
  const m = p.promptMd.match(
    /^([\s\S]*?)\(\s*A\.\s*([\s\S]+?)\s+B\.\s*([\s\S]+?)\s+C\.\s*([\s\S]+?)\s+D\.\s*([\s\S]+?)\s*\)\s*$/,
  )
  if (!m) return null
  return {
    cleanPrompt: m[1].trim(),
    options: [m[2].trim(), m[3].trim(), m[4].trim(), m[5].trim()],
    key: ans as McqOptionKey,
  }
}

function buildNumericDistractors(val: number, raw: string, seed: number): [string, string, string] {
  if (raw.includes('/')) {
    const [nStr, dStr] = raw.split('/')
    const n = Number(nStr)
    const d = Number(dStr)
    if (Number.isFinite(n) && Number.isFinite(d) && d > 0) {
      return [
        `${n + 1}/${d}`,
        `${Math.max(1, Math.abs(n - 1))}/${d + 1}`,
        `${n + 2}/${d}`,
      ]
    }
  }
  if (Number.isInteger(val)) {
    const step = Math.max(1, Math.round(Math.abs(val) * 0.15) || 1 + (seed % 3))
    const d1 = val + step
    const d2 = val - step === val ? val + 2 : val - step
    const d3 = val + step * 2 + 1
    return [String(d1), String(d2), String(d3)]
  }
  const r1 = Number((val + 0.5).toFixed(2))
  const r2 = Number((val * 2).toFixed(2))
  const r3 = Number((Math.max(0.1, Math.abs(val - 0.5))).toFixed(2))
  return [String(r1), String(r2), String(r3)]
}

/**
 * Converts a lesson formula or practice item into a domain-accurate 4-option MCQ
 * using sibling formulas/answers from the same subject chapters as distractors.
 */
function buildExtraChapterMcqs(
  ch: CurriculumChapter,
  sameSubjectChapters: CurriculumChapter[],
  needed: number,
  examId: string,
  startOrder: number,
  sectionIndex: number,
  sectionLabel: string,
  pointsEach: number,
): ExamQuestion[] {
  const out: ExamQuestion[] = []
  if (needed <= 0) return out

  // Pool 1: Formula recognition MCQs from this chapter
  const siblingFormulas = sameSubjectChapters
    .filter((c) => c.id !== ch.id)
    .flatMap((c) => c.lessons.flatMap((l) => l.formulas))

  for (const les of ch.lessons) {
    for (let fIdx = 0; fIdx < les.formulas.length && out.length < needed; fIdx++) {
      const fm = les.formulas[fIdx]
      const distractors = siblingFormulas
        .map((sf) => sf.latex)
        .filter((lx) => lx !== fm.latex)
      // Also pull wrong options from quickChecks of this lesson as fallback formula/concept distractors
      const qcWrongs = les.quickChecks.flatMap((qc) =>
        qc.options.filter((_, idx) => idx !== qc.correctIdx),
      )
      const combinedWrongs = Array.from(new Set([...distractors, ...qcWrongs])).filter(
        (x) => x !== fm.latex,
      )
      if (combinedWrongs.length >= 3) {
        const order = startOrder + out.length
        const seed = ch.chapterNumber * 7 + order
        const w0 = combinedWrongs[seed % combinedWrongs.length]
        const w1 = combinedWrongs[(seed + 1) % combinedWrongs.length]
        const w2 = combinedWrongs[(seed + 2) % combinedWrongs.length]
        if (w0 !== w1 && w1 !== w2 && w0 !== w2) {
          const rot = rotateMcq(fm.latex, [w0, w1, w2], seed)
          out.push({
            id: `${examId}-q${order}`,
            examId,
            sectionIndex,
            sectionLabel,
            questionOrder: order,
            questionType: 'MCQ',
            subDiscipline: ch.subDiscipline,
            cognitiveLevel: 'BIET',
            topicTag: les.titleKntt,
            relatedLessonId: les.id,
            promptMd: `Biểu thức / quy tắc cốt lõi của **${fm.label}** trong bài *${les.titleKntt}* là:`,
            options: rot.options,
            correctAnswer: { key: rot.key },
            maxScore: pointsEach,
            scoringRule: { mode: 'ALL_OR_NOTHING', points: pointsEach },
            solutionMd: `**${fm.label}:** ${fm.latex} (${fm.note}).`,
            quickTipMd: fm.note,
          })
        }
      }
    }
  }

  // Pool 2: Practice items converted to MCQs (if still needed)
  const allPractice = ch.lessons.flatMap((les) =>
    les.problemTypes.flatMap((pt) =>
      pt.practiceItems.map((p) => ({ les, pt, p })),
    ),
  )
  const siblingAnswers = Array.from(
    new Set(
      sameSubjectChapters
        .flatMap((c) =>
          c.lessons.flatMap((l) =>
            l.problemTypes.flatMap((pt) =>
              pt.practiceItems.map((p) => (p.expectedAnswer || '').trim()),
            ),
          ),
        )
        .filter((a) => a.length > 0 && !/^[A-D]$/i.test(a)),
    ),
  )

  for (let i = 0; i < allPractice.length && out.length < needed; i++) {
    const { les, p } = allPractice[i]
    const order = startOrder + out.length
    const inline = tryParseInlineMcq(p)
    if (inline) {
      out.push({
        id: `${examId}-q${order}`,
        examId,
        sectionIndex,
        sectionLabel,
        questionOrder: order,
        questionType: 'MCQ',
        subDiscipline: ch.subDiscipline,
        cognitiveLevel: p.level === 'THONG_HIEU' ? 'HIEU' : 'VAN_DUNG',
        topicTag: les.titleKntt,
        relatedLessonId: les.id,
        promptMd: inline.cleanPrompt,
        options: MCQ_KEYS.map((key, idx) => ({ key, textMd: inline.options[idx] })),
        correctAnswer: { key: inline.key },
        maxScore: pointsEach,
        scoringRule: { mode: 'ALL_OR_NOTHING', points: pointsEach },
        solutionMd: p.solutionMd,
        quickTipMd: p.hintMd,
      })
      continue
    }

    if (p.expectedAnswer) {
      const ans = p.expectedAnswer.trim()
      const num = parseNumericAnswer(ans)
      let wrongs: [string, string, string] | null = null
      if (num !== undefined) {
        wrongs = buildNumericDistractors(num, ans, order + ch.chapterNumber)
      } else {
        const pool = siblingAnswers.filter((a) => a.toLowerCase() !== ans.toLowerCase())
        if (pool.length >= 3) {
          const s = (ch.chapterNumber * 5 + i) % pool.length
          wrongs = [
            pool[s],
            pool[(s + 1) % pool.length],
            pool[(s + 2) % pool.length],
          ]
        }
      }
      if (wrongs) {
        const rot = rotateMcq(ans, wrongs, order + ch.grade)
        out.push({
          id: `${examId}-q${order}`,
          examId,
          sectionIndex,
          sectionLabel,
          questionOrder: order,
          questionType: 'MCQ',
          subDiscipline: ch.subDiscipline,
          cognitiveLevel: p.level === 'THONG_HIEU' ? 'HIEU' : 'VAN_DUNG',
          topicTag: les.titleKntt,
          relatedLessonId: les.id,
          promptMd: p.promptMd,
          options: rot.options,
          correctAnswer: { key: rot.key },
          maxScore: pointsEach,
          scoringRule: { mode: 'ALL_OR_NOTHING', points: pointsEach },
          solutionMd: p.solutionMd,
          quickTipMd: p.hintMd,
        })
      }
    }
  }

  // Pool 3: Summary bullet comprehension MCQs (for Literature chapters without expectedAnswer)
  const siblingBullets = sameSubjectChapters
    .filter((c) => c.id !== ch.id)
    .flatMap((c) => c.lessons.flatMap((l) => l.summaryBullets))

  for (const les of ch.lessons) {
    for (let bIdx = 0; bIdx < les.summaryBullets.length && out.length < needed; bIdx++) {
      const trueBullet = les.summaryBullets[bIdx]
      const pool = siblingBullets.filter((b) => b !== trueBullet)
      if (pool.length >= 3) {
        const order = startOrder + out.length
        const s = (ch.chapterNumber * 3 + bIdx) % pool.length
        const rot = rotateMcq(
          trueBullet,
          [pool[s], pool[(s + 1) % pool.length], pool[(s + 2) % pool.length]],
          order,
        )
        out.push({
          id: `${examId}-q${order}`,
          examId,
          sectionIndex,
          sectionLabel,
          questionOrder: order,
          questionType: 'MCQ',
          subDiscipline: ch.subDiscipline,
          cognitiveLevel: 'HIEU',
          topicTag: les.titleKntt,
          relatedLessonId: les.id,
          promptMd: `Nhận định nào sau đây nêu **CHÍNH XÁC** kiến thức trọng tâm của bài *${les.titleKntt}*?`,
          options: rot.options,
          correctAnswer: { key: rot.key },
          maxScore: pointsEach,
          scoringRule: { mode: 'ALL_OR_NOTHING', points: pointsEach },
          solutionMd: `Theo kiến thức chuẩn SGK của bài *${les.titleKntt}*: ${trueBullet}`,
          quickTipMd: les.trick.title,
        })
      }
    }
  }

  return out
}

/**
 * Builds a 4-statement Progressive True/False question (Phần II chuẩn CV 7991 & THPT 2027)
 * from a lesson's verified summaryBullets (TRUE) and sibling-chapter mismatch statements (FALSE).
 */
function buildLessonTrueFalseQuestion(
  ch: CurriculumChapter,
  les: CurriculumLesson,
  sameSubjectChapters: CurriculumChapter[],
  examId: string,
  order: number,
  seed: number,
): ExamQuestion {
  const trueStatements: Array<{ text: string; explain: string }> = []
  for (const b of les.summaryBullets) {
    trueStatements.push({
      text: b,
      explain: `ĐÚNG — kiến thức chuẩn bài *${les.titleKntt}*.`,
    })
  }
  for (const fm of les.formulas) {
    trueStatements.push({
      text: `**${fm.label}:** ${fm.latex} (${fm.note}).`,
      explain: `ĐÚNG — công thức chuẩn của bài *${les.titleKntt}*.`,
    })
  }
  trueStatements.push({
    text: `Phương pháp giải nhanh **${les.trick.title}**: ${les.trick.proMd}`,
    explain: `ĐÚNG — mẹo giải nhanh chuẩn của bài.`,
  })

  // Build unambiguously FALSE statements by pairing a quickCheck stem with one of its verified wrong options,
  // or attributing a completely different chapter's formula to this lesson.
  const falseStatements: Array<{ text: string; explain: string }> = []
  for (const qc of les.quickChecks) {
    const wrongIdx = (qc.correctIdx + 1) % qc.options.length
    const wrongOpt = qc.options[wrongIdx]
    const rightOpt = qc.options[qc.correctIdx]
    const cleanStem = qc.questionMd.replace(/[:?]+\s*$/, '')
    falseStatements.push({
      text: `Xét câu hỏi: *"${cleanStem}"* — đáp án đúng là **${wrongOpt}**.`,
      explain: `SAI — đáp án đúng phải là **${rightOpt}** (${qc.explainMd})`,
    })
  }
  const otherChapterBullets = sameSubjectChapters
    .filter((c) => c.id !== ch.id)
    .flatMap((c) =>
      c.lessons.flatMap((ol) =>
        ol.formulas.map((ofm) => ({
          text: `Trong bài *${les.titleKntt}*, công thức của **${les.formulas[0]?.label || les.titleKntt}** được viết là ${ofm.latex} (vốn là ${ofm.label} của chương khác).`,
          explain: `SAI — đó là biểu thức của *${ofm.label}*, không phải công thức của bài này.`,
        })),
      ),
    )
  falseStatements.push(...otherChapterBullets)

  // Pick 2 TRUE + 2 FALSE (or 3 TRUE + 1 FALSE depending on seed) and rotate positions deterministically
  const numTrue = seed % 2 === 0 ? 2 : 3
  const picked: Array<{ text: string; isTrue: boolean; explain: string }> = []
  for (let i = 0; i < numTrue && i < trueStatements.length; i++) {
    picked.push({ ...trueStatements[i], isTrue: true })
  }
  for (let i = 0; picked.length < 4 && i < falseStatements.length; i++) {
    picked.push({ ...falseStatements[i], isTrue: false })
  }
  while (picked.length < 4) {
    const fallback = trueStatements[picked.length % trueStatements.length]
    picked.push({ ...fallback, isTrue: true })
  }

  // Deterministic shuffle of 4 statements
  const perm = [
    [0, 2, 1, 3],
    [2, 0, 3, 1],
    [1, 3, 0, 2],
    [0, 1, 2, 3],
  ][seed % 4]
  const ordered = perm.map((idx) => picked[idx])

  const correctAnswer: Record<TrueFalseKey, boolean> = {
    a: ordered[0].isTrue,
    b: ordered[1].isTrue,
    c: ordered[2].isTrue,
    d: ordered[3].isTrue,
  }

  return {
    id: `${examId}-q${order}`,
    examId,
    sectionIndex: 2,
    sectionLabel: 'Phần II · Đúng / Sai lũy tiến (1,0đ)',
    questionOrder: order,
    questionType: 'TRUE_FALSE',
    subDiscipline: ch.subDiscipline,
    cognitiveLevel: 'HIEU',
    topicTag: les.titleKntt,
    relatedLessonId: les.id,
    promptMd: `Xét tính **Đúng / Sai** của từng phát biểu dưới đây về nội dung bài **${les.titleKntt}**:`,
    options: TF_KEYS.map((key, idx) => ({
      key,
      textMd: ordered[idx].text,
    })),
    correctAnswer,
    maxScore: 1.0,
    scoringRule: {
      mode: 'PROGRESSIVE_TF',
      pointsByCorrectCount: THPT_PROGRESSIVE_TF_POINTS,
    },
    solutionMd: ordered
      .map((st, idx) => `• **Ý ${TF_KEYS[idx]}):** ${st.explain}`)
      .join('\n'),
    quickTipMd: les.trick.traps[0] || les.trick.title,
  }
}

/**
 * Generates a dedicated Chapter / Chủ đề / Chủ điểm / Unit Timed Exam for ANY of the 360 chapters (Lớp 1–12).
 * - Slug convention: `test-${ch.id}` (e.g. `test-g5-toan-c1`, `test-g9-khtn-c1`, `test-g12-toan-c1`)
 * - Primary Grades 1–5: uses official pedagogical naming ("Phiếu kiểm tra Chủ đề", "Phiếu kiểm tra Chủ điểm", "Bài kiểm tra Units..."), 35 mins, 10 questions, 10 points.
 * - Secondary Grades 6–12: uses official Công văn 7991 3-part structure ("Đề kiểm tra Chương / Bài / Unit"), 45 mins, 12–14 questions, 10 points.
 */
export function buildChapterExam(
  ch: CurriculumChapter,
  sameSubjectChapters: CurriculumChapter[],
): ExamDefinition {
  const examId = `exam-ch-${ch.id}`
  const slug = `test-${ch.id}`
  const unitTerm = getCurriculumUnitTerm(ch.grade, ch.subjectCode)
  const subjectLabel = getSubjectDisplayName(ch.subjectCode)
  const { extractedUnitTag, cleanBody } = stripLeadingUnitPrefix(ch.titleKntt)

  const titlePrefix = extractedUnitTag
    ? `${ch.grade <= 5 ? 'Bài kiểm tra' : 'Đề kiểm tra'} ${subjectLabel} ${ch.grade} · ${extractedUnitTag}`
    : `${unitTerm.testPrefix} ${ch.chapterNumber} · ${subjectLabel} ${ch.grade}`
  const title = `${titlePrefix}: ${cleanBody}`

  const semTag = ch.semester ? `Học kì ${ch.semester}` : 'Cả năm'
  const subTag = ch.subDiscipline ? KHTN_SUB_LABELS[ch.subDiscipline] : subjectLabel

  // =====================================================================
  // A. TIỂU HỌC (LỚP 1 – 5): CHUẨN THÔNG TƯ 27 (35 PHÚT · 10 CÂU · 10Đ)
  // =====================================================================
  if (ch.grade <= 5) {
    const questions: ExamQuestion[] = []

    // Phần I: 6 câu Trắc nghiệm (6,0đ - mỗi câu 1,0đ)
    for (const les of ch.lessons) {
      for (const qc of les.quickChecks) {
        if (questions.length >= 6) break
        const order = questions.length + 1
        questions.push({
          id: `${examId}-q${order}`,
          examId,
          sectionIndex: 1,
          sectionLabel: 'Phần I · Trắc nghiệm (1,0đ)',
          questionOrder: order,
          questionType: 'MCQ',
          cognitiveLevel: order <= 3 ? 'BIET' : 'HIEU',
          topicTag: les.titleKntt,
          relatedLessonId: les.id,
          promptMd: qc.questionMd,
          options: MCQ_KEYS.map((key, idx) => ({
            key,
            textMd: qc.options[idx] ?? '',
          })),
          correctAnswer: { key: MCQ_KEYS[qc.correctIdx] ?? 'A' },
          maxScore: 1.0,
          scoringRule: { mode: 'ALL_OR_NOTHING', points: 1.0 },
          solutionMd: qc.explainMd,
          quickTipMd: les.trick.title,
        })
      }
    }

    if (questions.length < 6) {
      const extras = buildExtraChapterMcqs(
        ch,
        sameSubjectChapters,
        6 - questions.length,
        examId,
        questions.length + 1,
        1,
        'Phần I · Trắc nghiệm (1,0đ)',
        1.0,
      )
      questions.push(...extras)
    }

    // Phần II: 4 câu Tự luận điền đáp số thực hành (4,0đ - mỗi câu 1,0đ)
    const practicePool = ch.lessons.flatMap((les) =>
      les.problemTypes.flatMap((pt) =>
        pt.practiceItems
          .filter((p) => Boolean(p.expectedAnswer))
          .map((p) => ({ les, pt, p })),
      ),
    )
    // Pick evenly across lessons & difficulty tiers (THONG_HIEU -> VAN_DUNG -> NANG_CAO)
    const step = Math.max(1, Math.floor(practicePool.length / 4))
    const pickedPractice: typeof practicePool = []
    for (let i = 0; i < practicePool.length && pickedPractice.length < 4; i += step) {
      pickedPractice.push(practicePool[i])
    }
    for (const item of practicePool) {
      if (pickedPractice.length >= 4) break
      if (!pickedPractice.includes(item)) pickedPractice.push(item)
    }

    for (const { les, p } of pickedPractice) {
      const order = questions.length + 1
      const ans = (p.expectedAnswer || '').trim()
      const numVal = parseNumericAnswer(ans)
      const cog: CognitiveLevel =
        p.level === 'THONG_HIEU' ? 'HIEU' : 'VAN_DUNG'
      questions.push({
        id: `${examId}-q${order}`,
        examId,
        sectionIndex: 2,
        sectionLabel: 'Phần II · Điền đáp số thực hành (1,0đ)',
        questionOrder: order,
        questionType: 'SHORT_ANSWER',
        cognitiveLevel: cog,
        topicTag: les.titleKntt,
        relatedLessonId: les.id,
        promptMd: p.promptMd,
        correctAnswer: {
          accepted: buildAcceptedAnswers(ans),
          numericValue: numVal,
          tolerance: 0.02,
        },
        maxScore: 1.0,
        scoringRule: {
          mode: 'SHORT_ANSWER_TOLERANCE',
          points: 1.0,
          tolerance: 0.02,
        },
        solutionMd: p.solutionMd,
        quickTipMd: p.hintMd,
      })
    }

    const mcqCount = questions.filter((q) => q.sectionIndex === 1).length
    const saCount = questions.filter((q) => q.sectionIndex === 2).length

    return {
      id: examId,
      slug,
      title,
      preset: 'PERIODIC_7991',
      grade: ch.grade,
      subjectCode: ch.subjectCode,
      schoolYear: '2026-2027',
      durationMinutes: 35,
      totalScore: 10,
      hcmContextTags: [
        unitTerm.testPrefix,
        'Kiểm tra Chương', // giữ keyword nội bộ cho bộ lọc nhanh CHUONG hoạt động thống nhất
        `${subjectLabel} Lớp ${ch.grade} · ${semTag}`,
        'Chuẩn Thông tư 27 · Đề Thầy Hịp',
      ],
      isOfficialSample: false,
      sections: [
        {
          sectionIndex: 1,
          title: `Phần I · Trắc nghiệm khách quan (${mcqCount} câu)`,
          questionType: 'MCQ',
          questionCount: mcqCount,
          pointsPerQuestion: 1.0,
          totalPoints: mcqCount,
          scoringNote: '1,0đ / câu',
        },
        {
          sectionIndex: 2,
          title: `Phần II · Tự luận điền đáp số (${saCount} bài)`,
          questionType: 'SHORT_ANSWER',
          questionCount: saCount,
          pointsPerQuestion: 1.0,
          totalPoints: saCount,
          scoringNote: '1,0đ / bài · Tự động chấm đáp số',
        },
      ],
      questions,
    }
  }

  // =====================================================================
  // B. THCS & THPT (LỚP 6 – 12): CHUẨN CÔNG VĂN 7991 (45 PHÚT · THANG 10Đ)
  // - Phần I: 8 câu Trắc nghiệm 4 chọn 1 (8 × 0,5đ = 4,0đ)
  // - Phần II: 2 câu Đúng/Sai lũy tiến 4 ý a-b-c-d (2 × 1,0đ = 2,0đ)
  // - Phần III: 4 câu Trả lời ngắn / Thực hành (4 × 1,0đ = 4,0đ)
  //   (Riêng Ngữ văn nếu không có câu điền từ ngắn thì gồm 2 câu Đọc hiểu mở rộng 2,0đ + 1 câu Viết đoạn 200 chữ 2,0đ!)
  // =====================================================================
  const questions: ExamQuestion[] = []

  // Phần I: 8 câu MCQ (0,5đ/câu = 4,0đ)
  for (const les of ch.lessons) {
    for (const qc of les.quickChecks) {
      if (questions.length >= 8) break
      const order = questions.length + 1
      questions.push({
        id: `${examId}-q${order}`,
        examId,
        sectionIndex: 1,
        sectionLabel: 'Phần I · Trắc nghiệm 4 lựa chọn (0,5đ)',
        questionOrder: order,
        questionType: 'MCQ',
        subDiscipline: ch.subDiscipline,
        cognitiveLevel: order <= 4 ? 'BIET' : 'HIEU',
        topicTag: les.titleKntt,
        relatedLessonId: les.id,
        promptMd: qc.questionMd,
        options: MCQ_KEYS.map((key, idx) => ({
          key,
          textMd: qc.options[idx] ?? '',
        })),
        correctAnswer: { key: MCQ_KEYS[qc.correctIdx] ?? 'A' },
        maxScore: 0.5,
        scoringRule: { mode: 'ALL_OR_NOTHING', points: 0.5 },
        solutionMd: qc.explainMd,
        quickTipMd: les.trick.title,
      })
    }
  }

  if (questions.length < 8) {
    const extras = buildExtraChapterMcqs(
      ch,
      sameSubjectChapters,
      8 - questions.length,
      examId,
      questions.length + 1,
      1,
      'Phần I · Trắc nghiệm 4 lựa chọn (0,5đ)',
      0.5,
    )
    questions.push(...extras)
  }

  // Phần II: 2 câu Đúng/Sai lũy tiến (2 × 1,0đ = 2,0đ)
  const lesA = ch.lessons[0]
  const lesB = ch.lessons[1] ?? ch.lessons[0]
  if (lesA) {
    questions.push(
      buildLessonTrueFalseQuestion(
        ch,
        lesA,
        sameSubjectChapters,
        examId,
        questions.length + 1,
        ch.chapterNumber * 3 + 1,
      ),
    )
  }
  if (lesB) {
    questions.push(
      buildLessonTrueFalseQuestion(
        ch,
        lesB,
        sameSubjectChapters,
        examId,
        questions.length + 1,
        ch.chapterNumber * 3 + 2,
      ),
    )
  }

  // Phần III: 4,0đ Vận dụng
  const autoGradablePractice = ch.lessons.flatMap((les) =>
    les.problemTypes.flatMap((pt) =>
      pt.practiceItems
        .filter((p) => Boolean(p.expectedAnswer))
        .map((p) => ({ les, pt, p })),
    ),
  )

  if (autoGradablePractice.length >= 4) {
    const step = Math.max(1, Math.floor(autoGradablePractice.length / 4))
    const picked: typeof autoGradablePractice = []
    for (let i = 0; i < autoGradablePractice.length && picked.length < 4; i += step) {
      picked.push(autoGradablePractice[i])
    }
    for (const item of autoGradablePractice) {
      if (picked.length >= 4) break
      if (!picked.includes(item)) picked.push(item)
    }

    for (const { les, p } of picked) {
      const order = questions.length + 1
      const inline = tryParseInlineMcq(p)
      const cog: CognitiveLevel =
        p.level === 'THONG_HIEU' ? 'HIEU' : 'VAN_DUNG'

      if (inline) {
        questions.push({
          id: `${examId}-q${order}`,
          examId,
          sectionIndex: 3,
          sectionLabel: 'Phần III · Vận dụng thực hành (1,0đ)',
          questionOrder: order,
          questionType: 'MCQ',
          subDiscipline: ch.subDiscipline,
          cognitiveLevel: cog,
          topicTag: les.titleKntt,
          relatedLessonId: les.id,
          promptMd: inline.cleanPrompt,
          options: MCQ_KEYS.map((key, idx) => ({ key, textMd: inline.options[idx] })),
          correctAnswer: { key: inline.key },
          maxScore: 1.0,
          scoringRule: { mode: 'ALL_OR_NOTHING', points: 1.0 },
          solutionMd: p.solutionMd,
          quickTipMd: p.hintMd,
        })
      } else {
        const ans = (p.expectedAnswer || '').trim()
        const numVal = parseNumericAnswer(ans)
        questions.push({
          id: `${examId}-q${order}`,
          examId,
          sectionIndex: 3,
          sectionLabel: 'Phần III · Trả lời ngắn (1,0đ)',
          questionOrder: order,
          questionType: 'SHORT_ANSWER',
          subDiscipline: ch.subDiscipline,
          cognitiveLevel: cog,
          topicTag: les.titleKntt,
          relatedLessonId: les.id,
          promptMd: p.promptMd,
          correctAnswer: {
            accepted: buildAcceptedAnswers(ans),
            numericValue: numVal,
            tolerance: 0.02,
          },
          maxScore: 1.0,
          scoringRule: {
            mode: 'SHORT_ANSWER_TOLERANCE',
            points: 1.0,
            tolerance: 0.02,
          },
          solutionMd: p.solutionMd,
          quickTipMd: p.hintMd,
        })
      }
    }

    return {
      id: examId,
      slug,
      title,
      preset: 'PERIODIC_7991',
      grade: ch.grade,
      subjectCode: ch.subjectCode,
      schoolYear: '2026-2027',
      durationMinutes: 45,
      totalScore: 10,
      hcmContextTags: [
        unitTerm.testPrefix,
        'Kiểm tra Chương',
        `${subTag} Lớp ${ch.grade} · ${semTag}`,
        'Chuẩn CV 7991 · Đề Thầy Hịp',
      ],
      isOfficialSample: false,
      sections: [
        {
          sectionIndex: 1,
          title: 'Phần I · Trắc nghiệm 4 lựa chọn (8 câu · 4,0đ)',
          questionType: 'MCQ',
          questionCount: 8,
          pointsPerQuestion: 0.5,
          totalPoints: 4.0,
          scoringNote: '0,5đ / câu',
        },
        {
          sectionIndex: 2,
          title: 'Phần II · Đúng / Sai lũy tiến 4 ý (2 câu · 2,0đ)',
          questionType: 'TRUE_FALSE',
          questionCount: 2,
          pointsPerQuestion: 1.0,
          totalPoints: 2.0,
          scoringNote: '1 ý=0,1 · 2 ý=0,25 · 3 ý=0,5 · 4 ý=1,0đ',
        },
        {
          sectionIndex: 3,
          title: 'Phần III · Trả lời ngắn & Vận dụng (4 câu · 4,0đ)',
          questionType: 'SHORT_ANSWER',
          questionCount: 4,
          pointsPerQuestion: 1.0,
          totalPoints: 4.0,
          scoringNote: '1,0đ / câu · Tự động chấm dung sai',
        },
      ],
      questions,
    }
  }

  // Ngữ văn (hoặc bài tự luận mở): thêm 2 câu Đọc hiểu vận dụng (2 × 1,0đ = 2,0đ, tổng tự chấm 8,0đ!) + 1 câu Viết đoạn văn 200 chữ (2,0đ)
  const extraLitMcqs = buildExtraChapterMcqs(
    ch,
    sameSubjectChapters,
    2,
    examId,
    questions.length + 1,
    3,
    'Phần III · Đọc hiểu Vận dụng (1,0đ)',
    1.0,
  )
  questions.push(...extraLitMcqs)

  const openEssays = ch.lessons.flatMap((les) =>
    les.problemTypes.flatMap((pt) =>
      pt.practiceItems.map((p) => ({ les, pt, p })),
    ),
  )
  const chosenEssay = openEssays[openEssays.length - 1] ?? openEssays[0]
  if (chosenEssay) {
    const order = questions.length + 1
    questions.push({
      id: `${examId}-q${order}`,
      examId,
      sectionIndex: 4,
      sectionLabel: 'Phần IV · Viết đoạn văn nghị luận (2,0đ)',
      questionOrder: order,
      questionType: 'ESSAY',
      essayKind: 'LITERATURE_PARAGRAPH',
      cognitiveLevel: 'VAN_DUNG',
      topicTag: chosenEssay.les.titleKntt,
      relatedLessonId: chosenEssay.les.id,
      promptMd: `${chosenEssay.p.promptMd}\n\n*(Viết đoạn văn ngắn khoảng 150–200 chữ trình bày rõ luận điểm và dẫn chứng).*`,
      correctAnswer: {
        sampleAnswerMd: chosenEssay.p.solutionMd,
        minWords: 100,
        maxWords: 250,
        allowHandwrittenImage: false,
      },
      rubric: [
        {
          id: 'r1',
          label: 'Đúng hình thức đoạn văn & Trọng tâm yêu cầu',
          maxScore: 0.75,
          description: 'Mở đoạn nêu đúng vấn đề, không xuống dòng tách đoạn.',
        },
        {
          id: 'r2',
          label: 'Lập luận & Dẫn chứng văn bản sâu sắc',
          maxScore: 1.25,
          description: 'Phân tích trúng chi tiết nghệ thuật / tư tưởng trọng tâm.',
        },
      ],
      maxScore: 2.0,
      scoringRule: { mode: 'RUBRIC_AI', maxPoints: 2.0 },
      solutionMd: chosenEssay.p.solutionMd,
      quickTipMd: chosenEssay.p.hintMd,
    })
  }

  return {
    id: examId,
    slug,
    title,
    preset: 'PERIODIC_7991',
    grade: ch.grade,
    subjectCode: ch.subjectCode,
    schoolYear: '2026-2027',
    durationMinutes: 45,
    totalScore: 10,
    hcmContextTags: [
      unitTerm.testPrefix,
      'Kiểm tra Chương',
      `${subjectLabel} Lớp ${ch.grade} · ${semTag}`,
      'Chuẩn CV 7991 · Đề Thầy Hịp',
    ],
    isOfficialSample: false,
    sections: [
      {
        sectionIndex: 1,
        title: 'Phần I · Trắc nghiệm Đọc hiểu & Tiếng Việt (8 câu · 4,0đ)',
        questionType: 'MCQ',
        questionCount: 8,
        pointsPerQuestion: 0.5,
        totalPoints: 4.0,
        scoringNote: '0,5đ / câu',
      },
      {
        sectionIndex: 2,
        title: 'Phần II · Nhận định Đúng / Sai lũy tiến (2 câu · 2,0đ)',
        questionType: 'TRUE_FALSE',
        questionCount: 2,
        pointsPerQuestion: 1.0,
        totalPoints: 2.0,
        scoringNote: 'Chấm lũy tiến 0,1 → 1,0đ',
      },
      {
        sectionIndex: 3,
        title: 'Phần III · Đọc hiểu Vận dụng & Viết đoạn văn (4,0đ)',
        questionType: 'ESSAY',
        questionCount: 1 + extraLitMcqs.length,
        totalPoints: 4.0,
        scoringNote: '2,0đ tự chấm + 2,0đ Viết đoạn chuẩn Rubric',
      },
    ],
    questions,
  }
}

/**
 * Synthesizes complete Semester Periodic Exams (Giữa kì 1, Cuối học kì 1, Giữa kì 2, Cuối học kì 2)
 * for every subject of a grade by combining questions across that semester's chapters!
 */
export function buildSemesterExamsForGrade(
  grade: Grade,
  gradeChapters: CurriculumChapter[],
): ExamDefinition[] {
  const bySubject = new Map<SubjectCode, CurriculumChapter[]>()
  for (const ch of gradeChapters) {
    const arr = bySubject.get(ch.subjectCode) ?? []
    arr.push(ch)
    bySubject.set(ch.subjectCode, arr)
  }

  const periods: Array<{
    code: 'gk1' | 'ck1' | 'gk2' | 'ck2'
    label: string
    tag: string
    sem: 1 | 2
    halfOnly: boolean
    duration: number
  }> = [
    {
      code: 'gk1',
      label: 'Đề kiểm tra Giữa học kì 1',
      tag: 'Giữa kì 1',
      sem: 1,
      halfOnly: true,
      duration: grade <= 5 ? 40 : 60,
    },
    {
      code: 'ck1',
      label: 'Đề kiểm tra Cuối học kì 1',
      tag: 'Cuối HK1',
      sem: 1,
      halfOnly: false,
      duration: grade <= 5 ? 40 : 60,
    },
    {
      code: 'gk2',
      label: 'Đề kiểm tra Giữa học kì 2',
      tag: 'Giữa kì 2',
      sem: 2,
      halfOnly: true,
      duration: grade <= 5 ? 40 : 60,
    },
    {
      code: 'ck2',
      label: 'Đề kiểm tra Cuối học kì 2',
      tag: 'Cuối HK2',
      sem: 2,
      halfOnly: false,
      duration: grade <= 5 ? 40 : 60,
    },
  ]

  const exams: ExamDefinition[] = []

  for (const [subjectCode, subChapters] of bySubject.entries()) {
    const subjectLabel = getSubjectDisplayName(subjectCode)
    const hk1 = subChapters.filter((c) => (c.semester ?? 1) === 1)
    const hk2 = subChapters.filter((c) => c.semester === 2)
    const safeHk1 = hk1.length > 0 ? hk1 : subChapters.slice(0, Math.ceil(subChapters.length / 2))
    const safeHk2 = hk2.length > 0 ? hk2 : subChapters.slice(Math.floor(subChapters.length / 2))

    for (const per of periods) {
      const semPool = per.sem === 1 ? safeHk1 : safeHk2
      const targetChapters = per.halfOnly
        ? semPool.slice(0, Math.max(1, Math.ceil(semPool.length / 2)))
        : semPool
      if (targetChapters.length === 0) continue

      const subSlug = subjectCode.toLowerCase().replace(/_/g, '-')
      const examId = `exam-sem-g${grade}-${subSlug}-${per.code}`
      const slug = `ky-thi-g${grade}-${subSlug}-${per.code}`

      // Sample questions balanced across targetChapters' chapter exams
      const chapterExams = targetChapters.map((c) => buildChapterExam(c, subChapters))
      const mcqs = chapterExams.flatMap((ce) =>
        ce.questions.filter((q) => q.questionType === 'MCQ' && q.sectionIndex === 1),
      )
      const tfs = chapterExams.flatMap((ce) =>
        ce.questions.filter((q) => q.questionType === 'TRUE_FALSE'),
      )
      const sas = chapterExams.flatMap((ce) =>
        ce.questions.filter((q) => q.sectionIndex >= 2 && q.questionType !== 'TRUE_FALSE'),
      )

      const pickedQuestions: ExamQuestion[] = []

      if (grade <= 5) {
        // Tiểu học: 6 MCQ (1,0đ) + 4 Điền đáp số (1,0đ) = 10 câu / 10đ
        const stepM = Math.max(1, Math.floor(mcqs.length / 6))
        for (let i = 0; i < mcqs.length && pickedQuestions.length < 6; i += stepM) {
          pickedQuestions.push(mcqs[i])
        }
        for (const q of mcqs) {
          if (pickedQuestions.length >= 6) break
          if (!pickedQuestions.includes(q)) pickedQuestions.push(q)
        }
        const stepS = Math.max(1, Math.floor(sas.length / 4))
        const pickedSa: ExamQuestion[] = []
        for (let i = 0; i < sas.length && pickedSa.length < 4; i += stepS) {
          pickedSa.push(sas[i])
        }
        for (const q of sas) {
          if (pickedSa.length >= 4) break
          if (!pickedSa.includes(q)) pickedSa.push(q)
        }
        pickedQuestions.push(...pickedSa)
      } else {
        // THCS & THPT: 8 MCQ (0,5đ) + 2 TRUE_FALSE (1,0đ) + 4 SA/Vận dụng (1,0đ) = 10đ
        const stepM = Math.max(1, Math.floor(mcqs.length / 8))
        for (let i = 0; i < mcqs.length && pickedQuestions.length < 8; i += stepM) {
          pickedQuestions.push(mcqs[i])
        }
        for (const q of mcqs) {
          if (pickedQuestions.length >= 8) break
          if (!pickedQuestions.includes(q)) pickedQuestions.push(q)
        }

        const pickedTf = [tfs[0], tfs[tfs.length - 1]].filter(Boolean)
        if (pickedTf.length === 2 && pickedTf[0] === pickedTf[1] && tfs[1]) {
          pickedTf[1] = tfs[1]
        }
        pickedQuestions.push(...pickedTf.slice(0, 2))

        const nonEssaySas = sas.filter((q) => q.questionType !== 'ESSAY')
        const essays = sas.filter((q) => q.questionType === 'ESSAY')
        if (nonEssaySas.length >= 4) {
          const stepS = Math.max(1, Math.floor(nonEssaySas.length / 4))
          const pickedSa: ExamQuestion[] = []
          for (let i = 0; i < nonEssaySas.length && pickedSa.length < 4; i += stepS) {
            pickedSa.push(nonEssaySas[i])
          }
          for (const q of nonEssaySas) {
            if (pickedSa.length >= 4) break
            if (!pickedSa.includes(q)) pickedSa.push(q)
          }
          pickedQuestions.push(...pickedSa)
        } else {
          pickedQuestions.push(...nonEssaySas.slice(0, 2))
          if (essays[0]) pickedQuestions.push(essays[0])
        }
      }

      const renumbered = pickedQuestions.map((q, idx) => ({
        ...q,
        id: `${examId}-q${idx + 1}`,
        examId,
        questionOrder: idx + 1,
      }))

      const coveredRange = targetChapters
        .map((c) => stripLeadingUnitPrefix(c.titleKntt).cleanBody.split('(')[0].trim())
        .slice(0, 3)
        .join(' · ')

      exams.push({
        id: examId,
        slug,
        title: `${per.label} · ${subjectLabel} Lớp ${grade} (${coveredRange})`,
        preset: 'PERIODIC_7991',
        grade,
        subjectCode,
        schoolYear: '2026-2027',
        durationMinutes: per.duration,
        totalScore: 10,
        hcmContextTags: [
          per.tag,
          `${subjectLabel} Lớp ${grade}`,
          grade <= 5 ? 'Chuẩn Thông tư 27 · Đề Thầy Hịp' : 'Chuẩn CV 7991 · Đề Thầy Hịp',
        ],
        isOfficialSample: false,
        sections: chapterExams[0].sections,
        questions: renumbered,
      })
    }
  }

  return exams
}

const gradeExamsCache = new Map<Grade, ExamDefinition[]>()
let allGradesPromise: Promise<ExamDefinition[]> | null = null

/**
 * Loads all Chapter / Chủ đề / Chủ điểm / Unit exams + GK1/CK1/GK2/CK2 periodic exams
 * for a single grade (using the code-split grade curriculum chunk).
 */
export async function loadCurriculumExamsForGrade(
  grade: Grade,
): Promise<ExamDefinition[]> {
  const cached = gradeExamsCache.get(grade)
  if (cached) return cached

  const chapters = await loadGradeCurriculum(grade)
  const bySubject = new Map<SubjectCode, CurriculumChapter[]>()
  for (const ch of chapters) {
    const arr = bySubject.get(ch.subjectCode) ?? []
    arr.push(ch)
    bySubject.set(ch.subjectCode, arr)
  }

  const chapterExams = chapters.map((ch) =>
    buildChapterExam(ch, bySubject.get(ch.subjectCode) ?? [ch]),
  )
  const semesterExams = buildSemesterExamsForGrade(grade, chapters)
  const combined = [...chapterExams, ...semesterExams]
  gradeExamsCache.set(grade, combined)
  return combined
}

/**
 * Resolves the grade directly from a chapter/semester exam slug (`test-g5-toan-c1` or `ky-thi-g9-...`)
 * so deep links like `/exam?slug=test-g5-toan-c1` can load JUST that 1 grade chunk first!
 */
export function resolveGradeFromCurriculumExamSlug(slug: string | null): Grade | null {
  if (!slug) return null
  const m = slug.match(/^(?:test|ky-thi)-g(\d+)-/)
  if (!m) return null
  const g = Number(m[1])
  if (g >= 1 && g <= 12) return g as Grade
  return null
}

/**
 * Asynchronously loads all 12 grades' Chapter/Chủ đề/Unit & Semester exams (552 generated exams!).
 */
export async function loadAllCurriculumExams(): Promise<ExamDefinition[]> {
  if (!allGradesPromise) {
    const grades: Grade[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
    allGradesPromise = Promise.all(
      grades.map((g) => loadCurriculumExamsForGrade(g)),
    ).then((chunks) => chunks.flat())
  }
  return allGradesPromise
}
