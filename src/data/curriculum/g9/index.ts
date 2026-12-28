import type { CurriculumChapter } from '@/types/curriculum'
import { G9_ANH_CHAPTERS } from './anh'
import { G9_KHTN_CHAPTERS } from './khtn'
import { G9_TOAN_CHAPTERS } from './toan'
import { G9_VAN_CHAPTERS } from './van'

export { G9_TOAN_CHAPTERS, G9_VAN_CHAPTERS, G9_ANH_CHAPTERS, G9_KHTN_CHAPTERS }

export const GRADE_9_CURRICULUM: CurriculumChapter[] = [
  ...G9_TOAN_CHAPTERS,
  ...G9_VAN_CHAPTERS,
  ...G9_ANH_CHAPTERS,
  ...G9_KHTN_CHAPTERS,
]
