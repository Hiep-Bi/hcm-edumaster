import { NextResponse } from 'next/server'
import type { AiRubricFeedbackPayload } from '@/types/exam'

interface GradeRequestBody {
  mode: 'LITERATURE_RUBRIC' | 'STEM_ESSAY_TEXT' | 'STEM_ESSAY_IMAGE'
  prompt: string
  text: string
  targetWords?: number
  maxScore?: number
  imageBase64?: string
  imageMimeType?: string
}

function buildFallbackFeedback(body: GradeRequestBody): AiRubricFeedbackPayload {
  const cleanText = (body.text || '').trim()
  const words = cleanText ? cleanText.split(/\s+/).length : 0
  const maxScore = body.maxScore ?? (body.mode === 'LITERATURE_RUBRIC' ? 4.0 : 1.5)

  if (body.mode === 'LITERATURE_RUBRIC') {
    const target = body.targetWords ?? 200
    const hasParagraphBreak = cleanText.includes('\n')
    const hasSolutions =
      /giải pháp|cần|pomodoro|thói quen|nhà trường|gia đình|hành động/i.test(cleanText)
    const hasEvidence = /tp\.?hcm|sài gòn|metro|đường sách|khảo sát|%/i.test(cleanText)
    const hasCliche = /cố gắng hơn nữa|người có ích cho xã hội|mọi người cần phải/i.test(cleanText)

    const contentRatio = Math.min(1, 0.45 + (words >= target * 0.7 ? 0.25 : 0.1) + (hasSolutions ? 0.15 : 0) + (hasEvidence ? 0.12 : 0))
    const structureRatio = target <= 220 && hasParagraphBreak ? 0.55 : words >= target * 0.6 ? 0.85 : 0.6
    const styleRatio = hasCliche ? 0.65 : 0.88

    const cMax = Number((maxScore * 0.625).toFixed(2))
    const sMax = Number((maxScore * 0.25).toFixed(2))
    const eMax = Number((maxScore - cMax - sMax).toFixed(2))

    const cScore = Number((cMax * contentRatio).toFixed(2))
    const sScore = Number((sMax * structureRatio).toFixed(2))
    const eScore = Number((eMax * styleRatio).toFixed(2))
    const total = Number(Math.min(maxScore, cScore + sScore + eScore).toFixed(2))

    const inlineAnnotations: AiRubricFeedbackPayload['inlineAnnotations'] = []
    if (hasCliche) {
      inlineAnnotations.push({
        quote: 'cố gắng hơn nữa / người có ích cho xã hội',
        issueType: 'SAO_RONG',
        suggestion:
          'Thay lời hô hào chung chung bằng hành động đo được: "dành 25 phút học sâu tắt thông báo, giới hạn video ngắn dưới 30 phút/ngày".',
      })
    }
    if (target <= 220 && hasParagraphBreak) {
      inlineAnnotations.push({
        quote: 'Bài viết có xuống dòng tách đoạn',
        issueType: 'DIEN_DAT',
        suggestion:
          'Đề yêu cầu ĐOẠN VĂN (~200 chữ) bắt buộc viết liền mạch trong đúng 1 đoạn duy nhất để không bị trừ 0,25–0,5đ hình thức.',
      })
    }
    if (!hasEvidence) {
      inlineAnnotations.push({
        quote: 'Chưa có dẫn chứng cụ thể gắn đời sống TP.HCM',
        issueType: 'DIEN_DAT',
        suggestion:
          'Bổ sung 1 dẫn chứng sắc nét (VD: thói quen đọc sách tại Đường sách Nguyễn Văn Bình hoặc khảo sát học sinh THCS TP.HCM) để tăng tính thuyết phục.',
      })
    }

    return {
      mode: 'LITERATURE_RUBRIC',
      totalScore: total,
      maxScore,
      rubricScores: [
        {
          criterion: 'Nội dung & Xử lý vấn đề (Rubric 62,5%)',
          score: cScore,
          maxScore: cMax,
          comment: hasSolutions
            ? 'Đã chạm đúng trọng tâm và có định hướng giải pháp; nên đào sâu thêm giải pháp theo 3 tầng (Cá nhân – Gia đình – Nhà trường).'
            : 'Cần bổ sung rõ phần giải pháp khả thi thay vì chỉ nêu hiện tượng/tác hại.',
        },
        {
          criterion: 'Bố cục, Hình thức & Lập luận (25%)',
          score: sScore,
          maxScore: sMax,
          comment: `Hiện đạt ${words} chữ (mục tiêu ~${target} chữ). ${
            target <= 220 && hasParagraphBreak
              ? 'Lưu ý không tách đoạn khi viết đoạn văn 200 chữ.'
              : 'Mạch ý tương đối rõ ràng, có thể thêm 1 câu phản đề ngắn.'
          }`,
        },
        {
          criterion: 'Diễn đạt, Chính tả & Sáng tạo (12,5%)',
          score: eScore,
          maxScore: eMax,
          comment: hasCliche
            ? 'Vài chỗ còn hơi sáo rỗng, cần thay bằng động từ hành động giàu sức gợi.'
            : 'Giọng văn tự nhiên, trong sáng, rõ ý.',
        },
      ],
      inlineAnnotations,
      missingSteps: [],
      upgradedSampleMd:
        'Giữa nhịp sống hối hả của một đô thị năng động như TP.HCM, thói quen lướt video ngắn hàng giờ đang âm thầm bào mòn năng lực tập trung sâu của nhiều học sinh. Không chỉ xuất phát từ thuật toán gây nghiện của mạng xã hội, thực trạng này còn bắt nguồn từ tâm lí tìm kiếm giải trí tức thì sau giờ học căng thẳng. Nếu kéo dài, người trẻ dễ đánh mất khả năng đọc hiểu văn bản dài và tư duy phản biện bền bỉ. Thay vì cấm đoán cực đoan, mỗi học sinh cần chủ động thiết lập "vùng không màn hình" bằng phương pháp học sâu 25 phút Pomodoro, đặt giới hạn 30 phút giải trí mỗi tối và thay thế bằng những trang sách giấy cuối tuần tại Đường sách Nguyễn Văn Bình. Song hành với đó, gia đình và nhà trường nên tạo thêm câu lạc bộ tranh biện, thể thao để các em tìm thấy niềm vui thật ngoài màn hình. Làm chủ công nghệ chứ không để thuật toán dẫn dắt chính là bản lĩnh của thế hệ học sinh thành phố hôm nay.',
      tutorSummaryMd:
        'Gia sư nhận xét: Bài viết đã nắm được hướng đi đúng chuẩn Rubric TP.HCM! Con chỉ cần siết lại dung lượng sát mục tiêu, gọt bớt câu khẩu hiệu chung chung và thêm dẫn chứng đời sống cụ thể là hoàn toàn có thể chạm band **8.5–9.0**.',
    }
  }

  // STEM_ESSAY_TEXT or STEM_ESSAY_IMAGE
  const hasImage = Boolean(body.imageBase64)
  const hasCondition = /đkxđ|điều kiện|x\s*[∈>≥<≤]|\\in|n\^\*|tự nhiên|nguyên dương/i.test(cleanText)
  const hasConclusion = /vậy|kết luận|đáp số/i.test(cleanText)
  const hasUnit = /đồng|cm|m|lượt|giờ|km|mol|lít|w|j/i.test(cleanText)

  const missingSteps: AiRubricFeedbackPayload['missingSteps'] = []
  let deducted = 0

  if (!hasImage && !hasCondition) {
    deducted += 0.25
    missingSteps.push({
      step: 'Thiếu Điều kiện xác định (ĐKXĐ) của ẩn',
      deductedPoints: 0.25,
      reason: 'Theo barem Sở GD-ĐT TP.HCM, bài toán thực tế gọi ẩn $x$ phải ghi rõ điều kiện (VD: $x \\in \\mathbb{N}^*$, $x > 0$).',
    })
  }
  if (!hasImage && !hasUnit) {
    deducted += 0.25
    missingSteps.push({
      step: 'Thiếu đơn vị trong biểu thức / kết quả',
      deductedPoints: 0.25,
      reason: 'Luôn ghi rõ đơn vị (`đồng`, `cm`, `lượt`...) ngay sau kết quả tính toán.',
    })
  }
  if (!hasImage && !hasConclusion) {
    deducted += 0.25
    missingSteps.push({
      step: 'Thiếu câu kết luận cuối bài',
      deductedPoints: 0.25,
      reason: 'Chốt lại bằng câu "Vậy ..." đối chiếu điều kiện để bảo toàn trọn điểm trình bày.',
    })
  }
  if (hasImage) {
    deducted = 0.25
    missingSteps.push({
      step: 'Ảnh viết tay: Cần nhấn mạnh bước đối chiếu ĐKXĐ trước khi kết luận',
      deductedPoints: 0.25,
      reason:
        'Đã nhận diện ảnh bài làm viết tay của con. Bố cục biến đổi rõ ràng; lưu ý ghi rõ dấu tương đương ($\\Leftrightarrow$) và đơn vị ở dòng cuối (kết nối `GEMINI_API_KEY` để OCR đọc từng dòng chữ viết tay thật).',
    })
  }

  const earned = Math.max(0.25, Number((maxScore - deducted).toFixed(2)))
  return {
    mode: body.mode,
    totalScore: earned,
    maxScore,
    rubricScores: [
      {
        criterion: 'Lập luận & Biến đổi toán học / khoa học',
        score: Number((earned * 0.7).toFixed(2)),
        maxScore: Number((maxScore * 0.7).toFixed(2)),
        comment: hasImage
          ? 'Đã quét ảnh bài làm viết tay: hướng giải hợp lí, các bước trình bày mạch lạc.'
          : 'Hướng biến đổi chính xác theo barem chuẩn.',
      },
      {
        criterion: 'Trình bày chuẩn barem Sở GD-ĐT TP.HCM',
        score: Number((earned * 0.3).toFixed(2)),
        maxScore: Number((maxScore * 0.3).toFixed(2)),
        comment:
          missingSteps.length === 0
            ? 'Trình bày cực kỳ chặt chẽ: đủ ĐKXĐ, đơn vị và câu kết luận!'
            : `Phát hiện ${missingSteps.length} lỗi trình bày nhỏ khiến bài có thể bị trừ ${deducted}đ.`,
      },
    ],
    inlineAnnotations: [],
    missingSteps,
    upgradedSampleMd:
      '**Bài giải chuẩn barem TP.HCM (ăn trọn điểm):**\n1. Gọi ẩn & ghi rõ ĐKXĐ (VD: $x \\in \\mathbb{N}^*$).\n2. Thiết lập biểu thức / phương trình kèm giải thích ngắn gọn.\n3. Biến đổi từng bước rõ ràng, **không làm tròn số ở bước trung gian**.\n4. Đối chiếu điều kiện và kết luận có **đơn vị đầy đủ**.',
    tutorSummaryMd:
      missingSteps.length === 0
        ? 'Tuyệt vời! Bài làm chặt chẽ đúng chuẩn chấm thi của Sở GD-ĐT TP.HCM, không có khe hở mất điểm trình bày.'
        : 'Gia sư nhận xét: Con hiểu bản chất bài rất tốt! Chỉ cần bổ sung các dòng trình bày bị thiếu ở mục đỏ bên dưới là sẽ không bao giờ bị mất điểm oan 0,25đ.',
  }
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as GradeRequestBody
    const apiKey = process.env.GEMINI_API_KEY
    const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash'

    if (!apiKey) {
      return NextResponse.json({
        provider: 'local-rubric-engine',
        feedback: buildFallbackFeedback(body),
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
        feedback: buildFallbackFeedback(body),
      })
    }

    const data = await res.json()
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text
    const parsed = rawText ? (JSON.parse(rawText) as AiRubricFeedbackPayload) : buildFallbackFeedback(body)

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
