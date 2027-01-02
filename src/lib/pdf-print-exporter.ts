import katex from 'katex'
import type { ExamDefinition, ExamQuestion } from '@/types/exam'
import type { MasterProblem } from '@/types/master-bank'
import { MASTER_SUBJECT_META } from '@/types/master-bank'

export type PrintExportMode = 'STUDENT' | 'TEACHER'

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/**
 * Converts Markdown + inline/block LaTeX ($...$, $$...$$) into vector-sharp KaTeX HTML for A4 printing.
 */
function renderMathAndMdToHtml(raw: string): string {
  if (!raw) return ''
  const tokens: string[] = []
  const stash = (html: string) => {
    const idx = tokens.length
    tokens.push(html)
    return `@@KATEX_TOK_${idx}@@`
  }

  // 1. Block math $$...$$
  let text = raw.replace(/\$\$([\s\S]+?)\$\$/g, (_m, expr) => {
    try {
      return stash(
        `<div class="katex-block-wrap">${katex.renderToString(String(expr).trim(), {
          displayMode: true,
          throwOnError: false,
          strict: false,
        })}</div>`,
      )
    } catch {
      return stash(`<code>${escapeHtml(String(expr))}</code>`)
    }
  })

  // 2. Inline math $...$
  text = text.replace(/\$([^$\n]+?)\$/g, (_m, expr) => {
    try {
      return stash(
        katex.renderToString(String(expr).trim(), {
          displayMode: false,
          throwOnError: false,
          strict: false,
        }),
      )
    } catch {
      return stash(`<code>${escapeHtml(String(expr))}</code>`)
    }
  })

  // 3. Escape remaining HTML, then convert simple Markdown formatting
  text = escapeHtml(text)
  text = text.replace(/\*\*([^*]+?)\*\*/g, '<strong>$1</strong>')
  text = text.replace(/\*([^*\n]+?)\*/g, '<em>$1</em>')
  text = text.replace(/`([^`\n]+?)`/g, '<code class="inline-code">$1</code>')
  text = text.replace(/\n/g, '<br/>')

  // 4. Restore KaTeX tokens
  return text.replace(/@@KATEX_TOK_(\d+)@@/g, (_m, idx) => tokens[Number(idx)] ?? '')
}

function collectKatexStylesFromDocument(): string {
  if (typeof document === 'undefined') return ''
  const parts: string[] = []
  for (const sheet of Array.from(document.styleSheets)) {
    try {
      const rules = sheet.cssRules
      if (!rules) continue
      let sheetCss = ''
      let hasKatex = false
      for (const rule of Array.from(rules)) {
        const cssText = rule.cssText
        if (cssText.includes('.katex') || cssText.includes('KaTeX')) {
          hasKatex = true
          sheetCss += cssText + '\n'
        }
      }
      if (hasKatex) parts.push(sheetCss)
    } catch {
      // Cross-origin stylesheet fallback via CDN link below
    }
  }
  return parts.join('\n')
}

function renderQuestionTableHtml(q: ExamQuestion): string {
  const td = q.mediaConfig?.tableData
  if (!td || !td.headers || !td.rows) return ''
  const headCells = td.headers
    .map((h) => `<th>${renderMathAndMdToHtml(h)}</th>`)
    .join('')
  const bodyRows = td.rows
    .map(
      (row) =>
        `<tr>${row.map((cell) => `<td>${renderMathAndMdToHtml(cell)}</td>`).join('')}</tr>`,
    )
    .join('')
  return `<table class="data-table"><thead><tr>${headCells}</tr></thead><tbody>${bodyRows}</tbody></table>`
}

function formatExamCorrectAnswer(q: ExamQuestion): string {
  const ca = q.correctAnswer as Record<string, unknown>
  if (q.questionType === 'MCQ') {
    return `Đáp án <strong>${String(ca.key ?? '')}</strong>`
  }
  if (q.questionType === 'TRUE_FALSE') {
    const items = ['a', 'b', 'c', 'd']
      .map((k) => `${k}) <strong>${ca[k] ? 'Đúng' : 'Sai'}</strong>`)
      .join(' &nbsp;·&nbsp; ')
    return items
  }
  if (q.questionType === 'SHORT_ANSWER') {
    const acc = Array.isArray(ca.accepted) ? ca.accepted[0] : ca.numericValue
    return `Đáp số: <strong>${escapeHtml(String(acc ?? ''))}</strong>`
  }
  return 'Tự luận (chấm theo barem Sở GD-ĐT TP.HCM)'
}

function buildExamQuestionsHtml(exam: ExamDefinition, mode: PrintExportMode): string {
  let currentSection = -1
  const blocks: string[] = []

  for (const q of exam.questions) {
    if (q.sectionIndex !== currentSection) {
      currentSection = q.sectionIndex
      const sec = exam.sections.find((s) => s.sectionIndex === currentSection)
      if (sec) {
        blocks.push(
          `<div class="section-banner">
            <span>${escapeHtml(sec.title)}</span>
            <span class="sec-note">${escapeHtml(sec.scoringNote || `${sec.totalPoints} điểm`)}</span>
          </div>`,
        )
      }
    }

    let bodyHtml = ''
    if (q.questionType === 'MCQ' && q.options) {
      const opts = q.options
        .map(
          (o) =>
            `<div class="opt-item"><span class="opt-key">${o.key}.</span> <span>${renderMathAndMdToHtml(o.textMd)}</span></div>`,
        )
        .join('')
      bodyHtml = `<div class="opt-grid">${opts}</div>`
    } else if (q.questionType === 'TRUE_FALSE' && q.options) {
      const stmts = q.options
        .map(
          (st) =>
            `<div class="tf-row">
              <div class="tf-text"><strong>${st.key})</strong> ${renderMathAndMdToHtml(st.textMd)}</div>
              <div class="tf-boxes">☐ Đúng &nbsp; ☐ Sai</div>
            </div>`,
        )
        .join('')
      bodyHtml = `<div class="tf-list">${stmts}</div>`
    } else if (q.questionType === 'SHORT_ANSWER') {
      bodyHtml =
        mode === 'STUDENT'
          ? `<div class="short-ans-line">Đáp số của học sinh: ....................................................</div>`
          : ''
    } else if (q.questionType === 'ESSAY') {
      bodyHtml =
        mode === 'STUDENT'
          ? `<div class="essay-lines">
              <div class="line"></div><div class="line"></div><div class="line"></div><div class="line"></div>
            </div>`
          : ''
    }

    const teacherBox =
      mode === 'TEACHER'
        ? `<div class="teacher-solution">
            <div class="teacher-ans-row">✓ ${formatExamCorrectAnswer(q)}</div>
            <div class="teacher-sol-body"><strong>Lời giải chi tiết:</strong> ${renderMathAndMdToHtml(q.solutionMd)}</div>
            ${q.quickTipMd ? `<div class="teacher-tip"><strong>Mẹo / Tránh bẫy:</strong> ${renderMathAndMdToHtml(q.quickTipMd)}</div>` : ''}
          </div>`
        : ''

    blocks.push(`
      <div class="q-card">
        <div class="q-header">
          <span class="q-num">Câu ${q.questionOrder}</span>
          <span class="q-meta">${escapeHtml(q.topicTag)} · ${q.maxScore}đ</span>
        </div>
        <div class="q-prompt">${renderMathAndMdToHtml(q.promptMd)}</div>
        ${renderQuestionTableHtml(q)}
        ${bodyHtml}
        ${teacherBox}
      </div>
    `)
  }

  // Quick Answer Key Table at the end of Teacher Edition
  if (mode === 'TEACHER') {
    const keyCells = exam.questions
      .map((q) => {
        const ca = q.correctAnswer as Record<string, unknown>
        let shortKey = 'TL'
        if (q.questionType === 'MCQ') shortKey = String(ca.key ?? '')
        else if (q.questionType === 'TRUE_FALSE')
          shortKey = ['a', 'b', 'c', 'd'].map((k) => (ca[k] ? 'Đ' : 'S')).join('')
        else if (q.questionType === 'SHORT_ANSWER')
          shortKey = String(Array.isArray(ca.accepted) ? ca.accepted[0] : ca.numericValue ?? '')
        return `<div class="ans-cell"><span class="ans-q">C${q.questionOrder}</span><span class="ans-v">${escapeHtml(shortKey)}</span></div>`
      })
      .join('')
    blocks.push(`
      <div class="answer-key-sheet">
        <div class="answer-key-title">BẢNG ĐÁP ÁN CHẤM NHANH (BẢN GIÁO VIÊN)</div>
        <div class="ans-grid">${keyCells}</div>
      </div>
    `)
  }

  return blocks.join('\n')
}

function buildPracticeProblemsHtml(problems: MasterProblem[], mode: PrintExportMode): string {
  const blocks: string[] = []
  problems.forEach((p, idx) => {
    const subjLabel = MASTER_SUBJECT_META[p.subject ?? 'toan']?.shortLabel ?? 'Toán'
    let bodyHtml = ''
    if (p.format === 'MCQ' && p.options) {
      const opts = p.options
        .map(
          (o) =>
            `<div class="opt-item"><span class="opt-key">${o.key}.</span> <span>${renderMathAndMdToHtml(o.text)}</span></div>`,
        )
        .join('')
      bodyHtml = `<div class="opt-grid">${opts}</div>`
    } else if (mode === 'STUDENT') {
      bodyHtml = `<div class="short-ans-line">Đáp số: .................................................... ${p.unit ? `(${escapeHtml(p.unit)})` : ''}</div>`
    }

    const teacherBox =
      mode === 'TEACHER'
        ? `<div class="teacher-solution">
            <div class="teacher-ans-row">✓ Đáp án: <strong>${escapeHtml(p.answer)}${p.unit ? ` ${escapeHtml(p.unit)}` : ''}</strong></div>
            <div class="teacher-sol-body">
              ${p.solutionSteps.map((st) => `<div>${renderMathAndMdToHtml(st)}</div>`).join('')}
            </div>
            ${p.quickTrick ? `<div class="teacher-tip"><strong>Mẹo giải nhanh:</strong> ${renderMathAndMdToHtml(p.quickTrick)}</div>` : ''}
          </div>`
        : ''

    blocks.push(`
      <div class="q-card">
        <div class="q-header">
          <span class="q-num">Bài ${idx + 1} (${escapeHtml(p.code)})</span>
          <span class="q-meta">${escapeHtml(subjLabel)} · ${escapeHtml(p.sourceTag)}</span>
        </div>
        <div class="q-prompt">${renderMathAndMdToHtml(p.prompt)}</div>
        ${bodyHtml}
        ${teacherBox}
      </div>
    `)
  })
  return blocks.join('\n')
}

function buildPrintableDocumentHtml(params: {
  docTitle: string
  headerSubtitle: string
  gradeLabel: string
  durationLabel: string
  questionCountLabel: string
  studentBodyHtml: string
  teacherBodyHtml: string
  initialMode: PrintExportMode
}): string {
  const inlineKatexCss = collectKatexStylesFromDocument()
  const fallbackCdn = inlineKatexCss
    ? ''
    : '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" />'

  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(params.docTitle)}</title>
  ${fallbackCdn}
  <style>
    ${inlineKatexCss}
    @page { size: A4 portrait; margin: 13mm 14mm 14mm 14mm; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 0;
      font-family: "Times New Roman", Georgia, "Segoe UI", serif;
      color: #0f172a;
      background: #e2e8f0;
      font-size: 13.5px;
      line-height: 1.5;
    }
    .toolbar {
      position: sticky;
      top: 0;
      z-index: 50;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      background: #0f172a;
      color: #fff;
      padding: 10px 20px;
      font-family: system-ui, -apple-system, sans-serif;
      box-shadow: 0 4px 16px rgba(15, 23, 42, 0.25);
    }
    .toolbar-left { font-size: 13px; font-weight: 700; }
    .toolbar-actions { display: flex; flex-wrap: wrap; gap: 8px; }
    .btn {
      border: 1px solid #334155;
      background: #1e293b;
      color: #e2e8f0;
      padding: 7px 14px;
      border-radius: 8px;
      font-size: 12.5px;
      font-weight: 700;
      cursor: pointer;
    }
    .btn.active { background: #2563eb; border-color: #2563eb; color: #fff; }
    .btn.print-btn { background: #10b981; border-color: #10b981; color: #052e16; }
    .page-sheet {
      max-width: 210mm;
      min-height: 297mm;
      margin: 18px auto 32px;
      background: #fff;
      padding: 14mm 15mm;
      box-shadow: 0 10px 35px rgba(15, 23, 42, 0.16);
      border-radius: 6px;
    }
    .exam-masthead {
      display: grid;
      grid-template-columns: 1fr 1.3fr;
      gap: 12px;
      border-bottom: 2px solid #0f172a;
      padding-bottom: 10px;
      margin-bottom: 12px;
    }
    .masthead-left { text-align: center; }
    .masthead-left .dept { font-size: 11.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.3px; }
    .masthead-left .brand { font-size: 13px; font-weight: 800; margin-top: 2px; }
    .masthead-left .sub { font-size: 11px; font-style: italic; color: #334155; margin-top: 2px; }
    .masthead-right { text-align: center; }
    .masthead-right .exam-title { font-size: 14.5px; font-weight: 800; text-transform: uppercase; line-height: 1.3; }
    .masthead-right .exam-meta { font-size: 12px; margin-top: 4px; color: #1e293b; }
    .student-info-bar {
      display: grid;
      grid-template-columns: 1.7fr 0.9fr 1fr 0.8fr;
      gap: 8px;
      border: 1px solid #475569;
      padding: 7px 10px;
      border-radius: 4px;
      margin-bottom: 14px;
      font-size: 12.5px;
    }
    .mode-pill {
      display: inline-block;
      margin-top: 5px;
      padding: 2px 10px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 700;
      font-family: system-ui, sans-serif;
      border: 1px solid #0f172a;
    }
    .mode-pill.teacher { background: #fef3c7; border-color: #d97706; color: #92400e; }
    .section-banner {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      background: #f1f5f9;
      border-left: 4px solid #1d4ed8;
      padding: 6px 10px;
      margin: 14px 0 10px;
      font-weight: 800;
      font-size: 13px;
      text-transform: uppercase;
      break-after: avoid;
    }
    .sec-note { font-size: 11.5px; font-weight: 600; text-transform: none; color: #334155; }
    .q-card {
      margin-bottom: 12px;
      padding-bottom: 8px;
      border-bottom: 1px dashed #cbd5e1;
      break-inside: avoid;
    }
    .q-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 3px;
    }
    .q-num { font-weight: 800; color: #0f172a; font-size: 13.5px; }
    .q-meta { font-size: 11px; color: #475569; font-style: italic; }
    .q-prompt { margin-bottom: 6px; text-align: justify; }
    .opt-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 4px 16px;
      margin-top: 5px;
    }
    .opt-item { display: flex; gap: 6px; align-items: baseline; }
    .opt-key { font-weight: 800; min-width: 18px; }
    .tf-list { margin-top: 6px; border: 1px solid #cbd5e1; border-radius: 4px; }
    .tf-row {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 12px;
      padding: 5px 8px;
      border-bottom: 1px solid #e2e8f0;
    }
    .tf-row:last-child { border-bottom: none; }
    .tf-boxes { white-space: nowrap; font-weight: 700; font-size: 12px; color: #334155; }
    .short-ans-line { margin-top: 6px; font-weight: 700; color: #334155; }
    .essay-lines { margin-top: 8px; }
    .essay-lines .line { height: 22px; border-bottom: 1px dotted #94a3b8; }
    .data-table {
      width: 100%;
      border-collapse: collapse;
      margin: 7px 0;
      font-size: 12.5px;
    }
    .data-table th, .data-table td {
      border: 1px solid #475569;
      padding: 4px 7px;
      text-align: center;
    }
    .data-table th { background: #f1f5f9; font-weight: 700; }
    .teacher-solution {
      margin-top: 7px;
      padding: 7px 10px;
      background: #f8fafc;
      border: 1px solid #93c5fd;
      border-left: 3px solid #2563eb;
      border-radius: 4px;
      font-size: 12.5px;
    }
    .teacher-ans-row { font-weight: 800; color: #1d4ed8; margin-bottom: 3px; }
    .teacher-tip { margin-top: 4px; color: #92400e; font-size: 12px; }
    .answer-key-sheet {
      margin-top: 18px;
      padding: 10px 12px;
      border: 1.5px solid #0f172a;
      border-radius: 4px;
      break-inside: avoid;
    }
    .answer-key-title { font-weight: 800; text-align: center; margin-bottom: 8px; font-size: 13px; }
    .ans-grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 4px; }
    .ans-cell {
      display: flex;
      justify-content: space-between;
      border: 1px solid #cbd5e1;
      padding: 3px 6px;
      font-size: 11.5px;
    }
    .ans-q { font-weight: 700; color: #475569; }
    .ans-v { font-weight: 800; color: #0f172a; }
    .footer-sign {
      margin-top: 16px;
      text-align: center;
      font-style: italic;
      font-size: 12px;
      color: #475569;
    }
    .inline-code {
      font-family: Consolas, monospace;
      background: #f1f5f9;
      padding: 0 3px;
      border-radius: 3px;
      font-size: 12px;
    }
    .katex-block-wrap { margin: 5px 0; text-align: center; }
    .hidden-view { display: none; }
    @media print {
      body { background: #fff; }
      .toolbar { display: none !important; }
      .page-sheet {
        margin: 0;
        padding: 0;
        max-width: none;
        min-height: 0;
        box-shadow: none;
        border-radius: 0;
      }
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <div class="toolbar-left">🖨️ Bản In A4 Chuẩn · Thầy Hịp Academy</div>
    <div class="toolbar-actions">
      <button id="btn-student" class="btn ${params.initialMode === 'STUDENT' ? 'active' : ''}" onclick="setMode('STUDENT')">📄 Đề phát Học sinh (Ẩn đáp án)</button>
      <button id="btn-teacher" class="btn ${params.initialMode === 'TEACHER' ? 'active' : ''}" onclick="setMode('TEACHER')">✅ Bản Giáo viên (Kèm Đáp án &amp; Lời giải)</button>
      <button class="btn print-btn" onclick="window.print()">⬇️ In / Lưu File PDF (A4)</button>
    </div>
  </div>

  <div class="page-sheet">
    <div class="exam-masthead">
      <div class="masthead-left">
        <div class="dept">SỞ GD-ĐT TP. HỒ CHÍ MINH · CHUẨN GDPT 2018</div>
        <div class="brand">THẦY HỊP ACADEMY</div>
        <div class="sub">${escapeHtml(params.headerSubtitle)}</div>
      </div>
      <div class="masthead-right">
        <div class="exam-title">${escapeHtml(params.docTitle)}</div>
        <div class="exam-meta">
          <strong>${escapeHtml(params.gradeLabel)}</strong> · ${escapeHtml(params.durationLabel)} · ${escapeHtml(params.questionCountLabel)}
        </div>
        <div id="mode-badge" class="mode-pill ${params.initialMode === 'TEACHER' ? 'teacher' : ''}">
          ${params.initialMode === 'TEACHER' ? 'BẢN GIÁO VIÊN · KÈM ĐÁP ÁN & LỜI GIẢI CHI TIẾT' : 'ĐỀ THI / PHIẾU BÀI TẬP PHÁT HỌC SINH'}
        </div>
      </div>
    </div>

    <div class="student-info-bar">
      <div><strong>Họ và tên:</strong> ...........................................</div>
      <div><strong>Lớp:</strong> .................</div>
      <div><strong>SBD / Mã đề:</strong> ..........</div>
      <div><strong>Điểm:</strong> .........</div>
    </div>

    <div id="view-student" class="${params.initialMode === 'STUDENT' ? '' : 'hidden-view'}">
      ${params.studentBodyHtml}
    </div>
    <div id="view-teacher" class="${params.initialMode === 'TEACHER' ? '' : 'hidden-view'}">
      ${params.teacherBodyHtml}
    </div>

    <div class="footer-sign">
      ——— HẾT ——— · Tài liệu luyện tập nội bộ Thầy Hịp Academy (Bấm Ctrl+P → Lưu dưới dạng PDF khổ A4)
    </div>
  </div>

  <script>
    function setMode(m) {
      var s = document.getElementById('view-student');
      var t = document.getElementById('view-teacher');
      var bs = document.getElementById('btn-student');
      var bt = document.getElementById('btn-teacher');
      var badge = document.getElementById('mode-badge');
      if (m === 'TEACHER') {
        s.classList.add('hidden-view');
        t.classList.remove('hidden-view');
        bs.classList.remove('active');
        bt.classList.add('active');
        badge.className = 'mode-pill teacher';
        badge.textContent = 'BẢN GIÁO VIÊN · KÈM ĐÁP ÁN & LỜI GIẢI CHI TIẾT';
      } else {
        t.classList.add('hidden-view');
        s.classList.remove('hidden-view');
        bt.classList.remove('active');
        bs.classList.add('active');
        badge.className = 'mode-pill';
        badge.textContent = 'ĐỀ THI / PHIẾU BÀI TẬP PHÁT HỌC SINH';
      }
    }
  </script>
</body>
</html>`
}

function openPrintPreviewWindow(html: string): boolean {
  if (typeof window === 'undefined') return false
  const win = window.open('', '_blank', 'width=980,height=820')
  if (win) {
    win.document.open()
    win.document.write(html)
    win.document.close()
    return true
  }
  // Fallback if popup blocker blocks window.open: download as standalone printable HTML file
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'Thay-Hip-Academy-Ban-In-A4.html'
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 4000)
  return false
}

export function exportExamToPrintablePdf(
  exam: ExamDefinition,
  mode: PrintExportMode = 'STUDENT',
): void {
  const html = buildPrintableDocumentHtml({
    docTitle: exam.title,
    headerSubtitle: exam.hcmContextTags.slice(0, 3).join(' · ') || 'Chuẩn cấu trúc Sở GD-ĐT TP.HCM',
    gradeLabel: exam.grade ? `Khối Lớp ${exam.grade}` : 'ĐGNL ĐHQG-HCM',
    durationLabel: `Thời gian: ${exam.durationMinutes} phút`,
    questionCountLabel: `${exam.questions.length} câu · Thang ${exam.totalScore}đ`,
    studentBodyHtml: buildExamQuestionsHtml(exam, 'STUDENT'),
    teacherBodyHtml: buildExamQuestionsHtml(exam, 'TEACHER'),
    initialMode: mode,
  })
  openPrintPreviewWindow(html)
}

export function exportPracticeSetToPrintablePdf(
  problems: MasterProblem[],
  title: string,
  grade: number,
  mode: PrintExportMode = 'STUDENT',
): void {
  const slice = problems.slice(0, 20)
  if (slice.length === 0) return
  const html = buildPrintableDocumentHtml({
    docTitle: title,
    headerSubtitle: 'Phiếu Bài Tập Luyện Chuyên Sâu · Chuẩn SGK GDPT 2018',
    gradeLabel: `Khối Lớp ${grade}`,
    durationLabel: 'Phiếu tự luyện tại lớp / về nhà',
    questionCountLabel: `${slice.length} bài chọn lọc`,
    studentBodyHtml: buildPracticeProblemsHtml(slice, 'STUDENT'),
    teacherBodyHtml: buildPracticeProblemsHtml(slice, 'TEACHER'),
    initialMode: mode,
  })
  openPrintPreviewWindow(html)
}
