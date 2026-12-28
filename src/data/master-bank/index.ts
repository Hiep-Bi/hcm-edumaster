import type { MasterGrade, MasterProblem, MasterTopicMeta } from '@/types/master-bank'
import { GRADE_9_TOPICS } from './grade-9-bank'
import { GRADE_12_TOPICS } from './grade-12-bank'

export { GRADE_9_TOPICS, GRADE_12_TOPICS }

export const MASTER_BANK_STATS = {
  grade9Count: 1050,
  grade12Count: 2040,
  totalCount: 3090,
}

export function getTopicsForMasterGrade(grade: MasterGrade): MasterTopicMeta[] {
  return grade === 9 ? GRADE_9_TOPICS : GRADE_12_TOPICS
}

/**
 * Lazy-loads the 525-problem bank per grade so mobile & desktop bundles stay ultra-fast.
 */
export async function loadMasterBankByGrade(grade: MasterGrade): Promise<MasterProblem[]> {
  if (grade === 9) {
    const mod = await import('./grade-9-bank')
    return mod.getGrade9MasterBank()
  }
  const mod = await import('./grade-12-bank')
  return mod.getGrade12MasterBank()
}
