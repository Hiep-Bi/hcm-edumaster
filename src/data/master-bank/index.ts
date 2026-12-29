import type { MasterGrade, MasterProblem, MasterSubject, MasterTopicMeta } from '@/types/master-bank'
import { PRIMARY_TOPICS } from './primary-banks'
import { THCS_TOPICS } from './thcs-banks'
import { GRADE_9_TOPICS } from './grade-9-bank'
import { THPT_10_11_TOPICS } from './thpt-banks'
import { GRADE_12_TOPICS } from './grade-12-bank'
import { MULTI_SUBJECT_COUNTS, getMultiSubjectTopics } from './multi-subject-banks'
import { REAL_EXAM_VDC_TOPICS } from './real-exam-vdc-pack'
import { SUPER_VDC_COUNT_BY_GRADE, SUPER_VDC_TOPICS } from './super-vdc-9-10-pack'

export const MATH_COUNT_BY_GRADE: Record<MasterGrade, number> = {
  1: 300,
  2: 300,
  3: 300,
  4: 300,
  5: 300,
  6: 500,
  7: 500,
  8: 500,
  9: 1080,  // 1050 + 30 TS10 TP.HCM 2022-2026 & Bài 7c VDC
  10: 900,
  11: 900,
  12: 2070, // 2040 + 30 TN THPT 2025-2026 VDC 9-10đ
}

export const MASTER_COUNT_BY_GRADE: Record<MasterGrade, number> = {
  1: 500,
  2: 500,
  3: 500,
  4: 500,
  5: 500,
  6: 840,
  7: 840,
  8: 840 + SUPER_VDC_COUNT_BY_GRADE[8],
  9: 1450 + SUPER_VDC_COUNT_BY_GRADE[9],
  10: 1550 + SUPER_VDC_COUNT_BY_GRADE[10],
  11: 1550 + SUPER_VDC_COUNT_BY_GRADE[11],
  12: 2790 + SUPER_VDC_COUNT_BY_GRADE[12],
}

export const MASTER_BANK_STATS = {
  mathCount: Object.values(MATH_COUNT_BY_GRADE).reduce((a, b) => a + b, 0), // 7,950
  multiSubjectCount:
    Object.values(MULTI_SUBJECT_COUNTS).reduce(
      (sum, obj) => sum + Object.values(obj).reduce((a, b) => a + (b ?? 0), 0),
      0,
    ) + 100, // 4,410
  grade9Count: MASTER_COUNT_BY_GRADE[9],
  grade12Count: MASTER_COUNT_BY_GRADE[12],
  totalCount: Object.values(MASTER_COUNT_BY_GRADE).reduce((a, b) => a + b, 0), // 12,360
}

export function getSubjectsForGrade(grade: MasterGrade): MasterSubject[] {
  if (grade <= 5) return ['toan', 'tieng_viet', 'tieng_anh']
  if (grade <= 9) return ['toan', 'ngu_van', 'tieng_anh', 'khtn']
  return ['toan', 'ngu_van', 'tieng_anh', 'vat_li', 'hoa_hoc', 'sinh_hoc']
}

export function getTopicsForMasterGrade(
  grade: MasterGrade,
  subject: MasterSubject | 'ALL' = 'ALL',
): MasterTopicMeta[] {
  let mathTopics: MasterTopicMeta[]
  if (grade <= 5) mathTopics = PRIMARY_TOPICS[grade as 1 | 2 | 3 | 4 | 5]
  else if (grade <= 8) mathTopics = THCS_TOPICS[grade as 6 | 7 | 8]
  else if (grade === 9) mathTopics = GRADE_9_TOPICS
  else if (grade <= 11) mathTopics = THPT_10_11_TOPICS[grade as 10 | 11]
  else mathTopics = GRADE_12_TOPICS

  const multiTopics = getMultiSubjectTopics(grade)
  const vdcTopics = grade === 9 || grade === 12 ? REAL_EXAM_VDC_TOPICS[grade] : []
  const superVdcTopics = SUPER_VDC_TOPICS[grade] ?? []
  const all = [...superVdcTopics, ...vdcTopics, ...mathTopics, ...multiTopics]
  if (subject === 'ALL') return all
  return all.filter((t) => (t.subject ?? 'toan') === subject)
}

/**
 * Lazy-loads Math, Multi-Subject, and Real-Exam VDC 9-10pt banks per grade.
 */
export async function loadMasterBankByGrade(grade: MasterGrade): Promise<MasterProblem[]> {
  let mathList: MasterProblem[]
  if (grade <= 5) {
    const mod = await import('./primary-banks')
    mathList = mod.getPrimaryMasterBank(grade as 1 | 2 | 3 | 4 | 5)
  } else if (grade <= 8) {
    const mod = await import('./thcs-banks')
    mathList = mod.getThcsMasterBank(grade as 6 | 7 | 8)
  } else if (grade === 9) {
    const mod = await import('./grade-9-bank')
    mathList = mod.getGrade9MasterBank()
  } else if (grade <= 11) {
    const mod = await import('./thpt-banks')
    mathList = mod.getThpt1011MasterBank(grade as 10 | 11)
  } else {
    const mod = await import('./grade-12-bank')
    mathList = mod.getGrade12MasterBank()
  }

  const msMod = await import('./multi-subject-banks')
  const multiList = msMod.getMultiSubjectBank(grade)

  const svdcMod = await import('./super-vdc-9-10-pack')
  const superVdcList = svdcMod.getSuperVdcBank(grade)

  if (grade === 9 || grade === 12) {
    const vdcMod = await import('./real-exam-vdc-pack')
    const vdcList = vdcMod.getRealExamVdcBank(grade)
    return [...superVdcList, ...vdcList, ...mathList, ...multiList]
  }
  return [...superVdcList, ...mathList, ...multiList]
}
