import type { AiRubricFeedbackPayload } from '@/types/exam'
import {
  buildLocalRubricFeedback,
  type GradeRequestBody,
} from '@/lib/local-rubric-grader'
import {
  SUPABASE_PUBLIC_ANON_KEY,
  SUPABASE_PUBLIC_URL,
} from '@/lib/supabase/client'

export const GEMINI_KEY_STORAGE = 'thayhip-gemini-api-key'

export interface CloudGradeResult {
  feedback: AiRubricFeedbackPayload
  provider: string
  extractedHandwritingText?: string
}

/**
 * Compresses mobile camera photos on-device (< 1280px, JPEG 0.82) so OCR / Vision uploads stay fast & crisp.
 */
export function compressImageFileToJpeg(file: File): Promise<{
  dataUrl: string
  base64: string
  mimeType: string
}> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Không đọc được file ảnh'))
    reader.onload = () => {
      const rawUrl = String(reader.result || '')
      const img = new Image()
      img.onload = () => {
        const MAX_DIM = 1280
        let { width, height } = img
        if (width > MAX_DIM || height > MAX_DIM) {
          const scale = MAX_DIM / Math.max(width, height)
          width = Math.round(width * scale)
          height = Math.round(height * scale)
        }
        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          const [, b64] = rawUrl.split(',')
          resolve({ dataUrl: rawUrl, base64: b64 || '', mimeType: file.type || 'image/jpeg' })
          return
        }
        ctx.fillStyle = '#ffffff'
        ctx.fillRect(0, 0, width, height)
        ctx.drawImage(img, 0, 0, width, height)
        const compressedUrl = canvas.toDataURL('image/jpeg', 0.82)
        const [, b64] = compressedUrl.split(',')
        resolve({
          dataUrl: compressedUrl,
          base64: b64 || '',
          mimeType: 'image/jpeg',
        })
      }
      img.onerror = () => {
        const [, b64] = rawUrl.split(',')
        resolve({ dataUrl: rawUrl, base64: b64 || '', mimeType: file.type || 'image/jpeg' })
      }
      img.src = rawUrl
    }
    reader.readAsDataURL(file)
  })
}

function extractJsonFromText(raw: string): Record<string, unknown> | null {
  const cleaned = raw
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim()
  try {
    return JSON.parse(cleaned)
  } catch {
    const first = cleaned.indexOf('{')
    const last = cleaned.lastIndexOf('}')
    if (first >= 0 && last > first) {
      try {
        return JSON.parse(cleaned.slice(first, last + 1))
      } catch {
        return null
      }
    }
    return null
  }
}

async function callGeminiVisionDirect(
  apiKey: string,
  payload: GradeRequestBody,
): Promise<AiRubricFeedbackPayload | null> {
  const isLit = payload.mode === 'LITERATURE_RUBRIC'
  const instruction = isLit
    ? `Bạn là Giám khảo chấm Ngữ văn Sở GD-ĐT TP.HCM (GDPT 2018). Chấm thang ${payload.maxScore}đ (mục tiêu ~${payload.targetWords ?? 500} chữ). Nếu có ảnh viết tay, đọc toàn bộ ảnh trước rồi chấm.
Trả về DUY NHẤT JSON đúng schema:
{
  "mode": "LITERATURE_RUBRIC",
  "totalScore": number (0..${payload.maxScore}),
  "maxScore": ${payload.maxScore},
  "rubricScores": [{"criterion": string, "score": number, "maxScore": number, "comment": string}],
  "inlineAnnotations": [{"quote": string, "issueType": "LAP_TU"|"SAO_RONG"|"LAC_DE"|"DIEN_DAT"|"CHINH_TA", "suggestion": string}],
  "missingSteps": [],
  "upgradedSampleMd": string,
  "tutorSummaryMd": string
}`
    : `Bạn là Thầy giáo chấm Tự luận Toán / Lý / Hóa theo barem Sở GD-ĐT TP.HCM (thang ${payload.maxScore}đ). Nếu có ảnh viết tay, hãy đọc kỹ từng dòng viết tay, bắt chính xác lỗi quên ĐKXĐ, quên ±, thiếu đơn vị, thiếu kết luận.
Trả về DUY NHẤT JSON đúng schema:
{
  "mode": "${payload.mode}",
  "totalScore": number (0..${payload.maxScore}),
  "maxScore": ${payload.maxScore},
  "rubricScores": [{"criterion": string, "score": number, "maxScore": number, "comment": string}],
  "inlineAnnotations": [],
  "missingSteps": [{"step": string, "deductedPoints": number, "reason": string}],
  "upgradedSampleMd": string,
  "tutorSummaryMd": string
}`

  const parts: Array<Record<string, unknown>> = [
    {
      text: `${instruction}\n\nĐỀ BÀI:\n${payload.prompt}\n\nBÀI LÀM HỌC SINH:\n${payload.text || '(Đọc từ ảnh bài viết tay đính kèm)'}`,
    },
  ]
  if (payload.imageBase64) {
    parts.push({
      inline_data: {
        mime_type: payload.imageMimeType || 'image/jpeg',
        data: payload.imageBase64,
      },
    })
  }

  const resp = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts }],
        generationConfig: {
          temperature: 0.25,
          responseMimeType: 'application/json',
        },
      }),
    },
  )
  if (!resp.ok) return null
  const json = await resp.json()
  const raw = json?.candidates?.[0]?.content?.parts?.[0]?.text
  if (!raw || typeof raw !== 'string') return null
  const parsed = extractJsonFromText(raw)
  if (!parsed || typeof parsed.totalScore !== 'number') return null
  const maxSc = Number(payload.maxScore ?? 4)
  return {
    mode: payload.mode,
    totalScore: Math.max(0, Math.min(maxSc, Number(parsed.totalScore))),
    maxScore: maxSc,
    rubricScores: Array.isArray(parsed.rubricScores) ? (parsed.rubricScores as AiRubricFeedbackPayload['rubricScores']) : [],
    inlineAnnotations: Array.isArray(parsed.inlineAnnotations) ? (parsed.inlineAnnotations as AiRubricFeedbackPayload['inlineAnnotations']) : [],
    missingSteps: Array.isArray(parsed.missingSteps) ? (parsed.missingSteps as AiRubricFeedbackPayload['missingSteps']) : [],
    upgradedSampleMd: String(parsed.upgradedSampleMd || ''),
    tutorSummaryMd: String(parsed.tutorSummaryMd || ''),
  }
}

/**
 * Zero-key live Cloud Vision OCR (OCREngine 2 — supports Vietnamese + Math equations, CORS `*`)
 * Extracts the student's actual handwritten / printed lines from an uploaded photo!
 */
export async function extractHandwritingViaCloudOcr(
  base64: string,
  mimeType = 'image/jpeg',
): Promise<string | null> {
  try {
    const form = new FormData()
    form.append('apikey', 'helloworld')
    form.append('language', 'vnm')
    form.append('OCREngine', '2')
    form.append('scale', 'true')
    form.append('base64Image', `data:${mimeType};base64,${base64}`)

    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 16000)
    const resp = await fetch('https://api.ocr.space/parse/image', {
      method: 'POST',
      body: form,
      signal: controller.signal,
    })
    clearTimeout(timer)
    if (!resp.ok) return null
    const data = await resp.json()
    const parsed = data?.ParsedResults?.[0]?.ParsedText
    if (typeof parsed === 'string' && parsed.trim().length > 0) {
      return parsed.trim()
    }
    return null
  } catch {
    return null
  }
}

/**
 * Multi-tier live grading pipeline:
 * 1) Direct Google Gemini 2.5 Flash Vision (when teacher configured a free Google AI Studio key)
 * 2) Supabase Edge Function `grade-essay` / Next.js `/api/grade-essay` (when deployed)
 * 3) Zero-key Live Cloud Vision OCR (`api.ocr.space` OCREngine 2) + TP.HCM Rubric Step Auditor
 * 4) Deterministic TP.HCM Rubric Engine fallback
 */
export async function gradeSubmissionLive(
  payload: GradeRequestBody,
  customGeminiKey?: string,
): Promise<CloudGradeResult> {
  const key = (customGeminiKey || '').trim()

  // Tier 1: Gemini 2.5 Flash Vision directly via CORS
  if (key) {
    try {
      const gem = await callGeminiVisionDirect(key, payload)
      if (gem) {
        return { feedback: gem, provider: 'Gemini 2.5 Flash Vision (Cloud)' }
      }
    } catch {
      // continue to next tier
    }
  }

  // Tier 2: Try Supabase Edge Function (if deployed) or local Next.js API route
  const endpoints: Array<{ url: string; headers: Record<string, string>; label: string }> = [
    {
      url: `${SUPABASE_PUBLIC_URL}/functions/v1/grade-essay`,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${SUPABASE_PUBLIC_ANON_KEY}`,
        apikey: SUPABASE_PUBLIC_ANON_KEY,
      },
      label: 'Supabase Cloud Edge AI',
    },
    {
      url: '/api/grade-essay',
      headers: { 'Content-Type': 'application/json' },
      label: 'Next.js AI Grader API',
    },
  ]

  for (const ep of endpoints) {
    try {
      const controller = new AbortController()
      const t = setTimeout(() => controller.abort(), 5000)
      const res = await fetch(ep.url, {
        method: 'POST',
        headers: ep.headers,
        body: JSON.stringify(payload),
        signal: controller.signal,
      })
      clearTimeout(t)
      if (res.ok) {
        const data = await res.json()
        const fb = data?.feedback ?? (typeof data?.totalScore === 'number' ? data : null)
        if (fb && typeof fb.totalScore === 'number') {
          return { feedback: fb, provider: data?.provider || ep.label }
        }
      }
    } catch {
      // continue cleanly
    }
  }

  // Tier 3: Zero-key Live Cloud Vision OCR when student attaches a handwritten image!
  let extractedHandwritingText: string | undefined
  let effectivePayload = payload

  if (payload.imageBase64) {
    const ocrText = await extractHandwritingViaCloudOcr(
      payload.imageBase64,
      payload.imageMimeType || 'image/jpeg',
    )
    if (ocrText) {
      extractedHandwritingText = ocrText
      const mergedText = payload.text.trim()
        ? `${payload.text.trim()}\n\n[Nội dung đọc từ ảnh viết tay]:\n${ocrText}`
        : ocrText
      effectivePayload = { ...payload, text: mergedText }
    }
  }

  const rubricFeedback = buildLocalRubricFeedback(effectivePayload)
  if (extractedHandwritingText) {
    rubricFeedback.tutorSummaryMd = `**📷 Cloud Vision OCR đã đọc được bài viết tay từ ảnh:**\n> ${extractedHandwritingText.replace(/\n/g, ' · ').slice(0, 260)}\n\n${rubricFeedback.tutorSummaryMd}`
  }

  return {
    feedback: rubricFeedback,
    provider: extractedHandwritingText
      ? 'Cloud Vision OCR + Rubric Sở TP.HCM'
      : 'Rubric Engine Sở TP.HCM',
    extractedHandwritingText,
  }
}
