import type { CurriculumChapter } from '@/types/curriculum'
import { G7_ANH_CHAPTERS } from './anh'
import { G7_KHTN_CHAPTERS } from './khtn'
import { G7_TOAN_CHAPTERS } from './toan'
import { G7_VAN_CHAPTERS } from './van'

export { G7_TOAN_CHAPTERS, G7_VAN_CHAPTERS, G7_ANH_CHAPTERS, G7_KHTN_CHAPTERS }

export const GRADE_7_CURRICULUM: CurriculumChapter[] = [
  ...G7_TOAN_CHAPTERS,
  ...G7_VAN_CHAPTERS,
  ...G7_ANH_CHAPTERS,
  ...G7_KHTN_CHAPTERS,
]
