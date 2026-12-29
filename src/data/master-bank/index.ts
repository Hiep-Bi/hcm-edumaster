import type { MasterGrade, MasterProblem, MasterSubject, MasterTopicMeta } from '@/types/master-bank'
import { PRIMARY_TOPICS } from './primary-banks'
import { THCS_TOPICS } from './thcs-banks'
import { GRADE_9_TOPICS } from './grade-9-bank'
import { THPT_10_11_TOPICS } from './thpt-banks'
import { GRADE_12_TOPICS } from './grade-12-bank'
import { MULTI_SUBJECT_COUNTS, getMultiSubjectTopics } from './multi-subject-banks'

export const MATH_COUNT_BY_GRADE: Record<MasterGrade, number> = {
  1: 300,
  2: 300,
  3: 300,
  4: 300,
  5: 300,
  6: 500,
  7: 500,
  8: 500,
  9: 1050,
  10: 900,
  11: 900,
  12: 2040,
}

export const MASTER_COUNT_BY_GRADE: Record<MasterGrade, number> = {
  1: 500,   // 300 Toán + 100 TV + 100 Anh
  2: 500,
  3: 500,
  4: 500,
  5: 500,
  6: 840,   // 500 Toán + 100 Văn + 120 Anh + 120 KHTN
  7: 840,
  8: 840,
  9: 1390,  // 1050 Toán + 100 Văn + 120 Anh + 120 KHTN
  10: 1550, // 900 Toán + 100 Văn + 150 Anh + 150 Lý + 150 Hóa + 100 Sinh
  11: 1550,
  12: 2690, // 2040 Toán + 100 Văn + 150 Anh + 150 Lý + 150 Hóa + 100 Sinh
}

export const MASTER_BANK_STATS = {
  mathCount: Object.values(MATH_COUNT_BY_GRADE).reduce((a, b) => a + b, 0), // 7,890
  multiSubjectCount: Object.values(MULTI_SUBJECT_COUNTS).reduce(
    (sum, obj) => sum + Object.values(obj).reduce((a, b) => a + (b ?? 0), 0),
    0,
  ), // 4,310
  grade9Count: MASTER_COUNT_BY_GRADE[9],
  grade12Count: MASTER_COUNT_BY_GRADE[12],
  totalCount: Object.values(MASTER_COUNT_BY_GRADE).reduce((a, b) => a + b, 0), // 12,200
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
  const all = [...mathTopics, ...multiTopics]
  if (subject === 'ALL') return all
  return all.filter((t) => (t.subject ?? 'toan') === subject)
}

/**
 * Lazy-loads both Math and Multi-Subject banks per grade so every page stays ultra-light.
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
  return [...mathList, ...multiList]
}
