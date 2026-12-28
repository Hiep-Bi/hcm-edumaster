import { NextResponse } from 'next/server'
import type { AiRubricFeedbackPayload } from '@/types/exam'
import {
  buildLocalRubricFeedback,
  type GradeRequestBody,
} from '@/lib/local-rubric-grader'

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as GradeRequestBody
    const apiKey = process.env.GEMINI_API_KEY
    const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash'

    if (!apiKey) {
      return NextResponse.json({
        provider: 'local-rubric-engine',
        feedback: buildLocalRubricFeedback(body),
      })
    }

    const systemInstruction = `Bạn là giáo viên chấm thi giàu kinh nghiệm tại TP.HCM (Sở GD-ĐT TP.HCM, Chương trình GDPT 2018).
Chấm bài theo phong cách gia sư tận tâm, ngắn gọn, chỉ ra chính xác lỗi mất điểm và trả về STRICT JSON theo schema:
{
  "mode": "${body.mode}",
  "totalScore": number,
  "maxScore": ${body.maxScore ?? 4.0},
  "rubricScores": [{ "criterion": string, "score": number, "maxScore": number, "comment": string }],
  "inlineAnnotations": [{ "quote": string, "issueType": "LAP_TU"|"SAO_RONG"|"LAC_DE"|"DIEN_DAT"|"CHINH_TA", "suggestion": string }],
  "missingSteps": [{ "step": string, "deductedPoints": number, "reason": string }],
  "upgradedSampleMd": string,
  "tutorSummaryMd": string
}`

    const parts: Array<Record<string, unknown>> = [
      {
        text: `Đề bài: ${body.prompt}\nMục tiêu số chữ (nếu có): ${body.targetWords ?? 'không giới hạn'}\nBài làm của học sinh:\n${body.text || '(Học sinh nộp ảnh chụp bài viết tay đính kèm)'}`,
      },
    ]

    if (body.imageBase64) {
      parts.push({
        inlineData: {
          mimeType: body.imageMimeType || 'image/jpeg',
          data: body.imageBase64,
        },
      })
    }

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents: [{ role: 'user', parts }],
          generationConfig: {
            responseMimeType: 'application/json',
            temperature: 0.3,
          },
        }),
      },
    )

    if (!res.ok) {
      return NextResponse.json({
        provider: 'local-rubric-engine',
        feedback: buildLocalRubricFeedback(body),
      })
    }

    const data = await res.json()
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text
    const parsed = rawText
      ? (JSON.parse(rawText) as AiRubricFeedbackPayload)
      : buildLocalRubricFeedback(body)

    return NextResponse.json({
      provider: `gemini:${model}`,
      feedback: parsed,
    })
  } catch {
    return NextResponse.json(
      { error: 'Không thể chấm bài lúc này. Vui lòng thử lại.' },
      { status: 500 },
    )
  }
}
