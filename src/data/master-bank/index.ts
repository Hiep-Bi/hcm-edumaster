import type { MasterGrade, MasterProblem, MasterTopicMeta } from '@/types/master-bank'
import { PRIMARY_TOPICS } from './primary-banks'
import { THCS_TOPICS } from './thcs-banks'
import { GRADE_9_TOPICS } from './grade-9-bank'
import { THPT_10_11_TOPICS } from './thpt-banks'
import { GRADE_12_TOPICS } from './grade-12-bank'

export const MASTER_COUNT_BY_GRADE: Record<MasterGrade, number> = {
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

export const MASTER_BANK_STATS = {
  grade9Count: 1050,
  grade12Count: 2040,
  totalCount: Object.values(MASTER_COUNT_BY_GRADE).reduce((a, b) => a + b, 0), // 7,890
}

export function getTopicsForMasterGrade(grade: MasterGrade): MasterTopicMeta[] {
  if (grade <= 5) return PRIMARY_TOPICS[grade as 1 | 2 | 3 | 4 | 5]
  if (grade <= 8) return THCS_TOPICS[grade as 6 | 7 | 8]
  if (grade === 9) return GRADE_9_TOPICS
  if (grade <= 11) return THPT_10_11_TOPICS[grade as 10 | 11]
  return GRADE_12_TOPICS
}

/**
 * Lazy-loads the problem bank per grade so every page stays ultra-light on Desktop & Mobile.
 */
export async function loadMasterBankByGrade(grade: MasterGrade): Promise<MasterProblem[]> {
  if (grade <= 5) {
    const mod = await import('./primary-banks')
    return mod.getPrimaryMasterBank(grade as 1 | 2 | 3 | 4 | 5)
  }
  if (grade <= 8) {
    const mod = await import('./thcs-banks')
    return mod.getThcsMasterBank(grade as 6 | 7 | 8)
  }
  if (grade === 9) {
    const mod = await import('./grade-9-bank')
    return mod.getGrade9MasterBank()
  }
  if (grade <= 11) {
    const mod = await import('./thpt-banks')
    return mod.getThpt1011MasterBank(grade as 10 | 11)
  }
  const mod = await import('./grade-12-bank')
  return mod.getGrade12MasterBank()
}
