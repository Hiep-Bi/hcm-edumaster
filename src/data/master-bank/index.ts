import type { MasterGrade, MasterProblem, MasterSubject, MasterTopicMeta } from '@/types/master-bank'
import { PRIMARY_TOPICS } from './primary-banks'
import { THCS_TOPICS } from './thcs-banks'
import { GRADE_9_TOPICS } from './grade-9-bank'
import { THPT_10_11_TOPICS } from './thpt-banks'
import { GRADE_12_TOPICS } from './grade-12-bank'
import { MULTI_SUBJECT_COUNTS, getMultiSubjectTopics } from './multi-subject-banks'
import { HIST_GEO_COUNTS, getHistGeoTopics } from './history-geography-bank'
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
  1: 600,
  2: 600,
  3: 600,
  4: 600,
  5: 600,
  6: 2000 + (HIST_GEO_COUNTS[6]!.lich_su + HIST_GEO_COUNTS[6]!.dia_li),
  7: 2000 + (HIST_GEO_COUNTS[7]!.lich_su + HIST_GEO_COUNTS[7]!.dia_li),
  8: 2000 + SUPER_VDC_COUNT_BY_GRADE[8] + (HIST_GEO_COUNTS[8]!.lich_su + HIST_GEO_COUNTS[8]!.dia_li),
  9: 2580 + SUPER_VDC_COUNT_BY_GRADE[9] + (HIST_GEO_COUNTS[9]!.lich_su + HIST_GEO_COUNTS[9]!.dia_li),
  10: 4900 + SUPER_VDC_COUNT_BY_GRADE[10] + (HIST_GEO_COUNTS[10]!.lich_su + HIST_GEO_COUNTS[10]!.dia_li),
  11: 4900 + SUPER_VDC_COUNT_BY_GRADE[11] + (HIST_GEO_COUNTS[11]!.lich_su + HIST_GEO_COUNTS[11]!.dia_li),
  12: 6070 + SUPER_VDC_COUNT_BY_GRADE[12] + (HIST_GEO_COUNTS[12]!.lich_su + HIST_GEO_COUNTS[12]!.dia_li),
}

export const MASTER_BANK_STATS = {
  mathCount: Object.values(MATH_COUNT_BY_GRADE).reduce((a, b) => a + b, 0),
  multiSubjectCount: Object.values(MULTI_SUBJECT_COUNTS).reduce(
    (sum, obj) => sum + Object.values(obj).reduce((a, b) => a + (b ?? 0), 0),
    0,
  ),
  grade9Count: MASTER_COUNT_BY_GRADE[9],
  grade12Count: MASTER_COUNT_BY_GRADE[12],
  totalCount: Object.values(MASTER_COUNT_BY_GRADE).reduce((a, b) => a + b, 0),
}

export function getSubjectsForGrade(grade: MasterGrade): MasterSubject[] {
  if (grade <= 5) return ['toan', 'tieng_viet', 'tieng_anh']
  if (grade <= 9) return ['toan', 'ngu_van', 'tieng_anh', 'khtn', 'lich_su', 'dia_li']
  return ['toan', 'ngu_van', 'tieng_anh', 'vat_li', 'hoa_hoc', 'sinh_hoc', 'lich_su', 'dia_li']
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
  const hgTopics = getHistGeoTopics(grade)
  const vdcTopics = grade === 9 || grade === 12 ? REAL_EXAM_VDC_TOPICS[grade] : []
  const superVdcTopics = SUPER_VDC_TOPICS[grade] ?? []
  const all = [...superVdcTopics, ...vdcTopics, ...mathTopics, ...multiTopics, ...hgTopics]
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

  const hgMod = await import('./history-geography-bank')
  const hgList = hgMod.getHistoryGeographyBank(grade)

  const svdcMod = await import('./super-vdc-9-10-pack')
  const superVdcList = svdcMod.getSuperVdcBank(grade)

  if (grade === 9 || grade === 12) {
    const vdcMod = await import('./real-exam-vdc-pack')
    const vdcList = vdcMod.getRealExamVdcBank(grade)
    return [...superVdcList, ...vdcList, ...mathList, ...multiList, ...hgList]
  }
  return [...superVdcList, ...mathList, ...multiList, ...hgList]
}
