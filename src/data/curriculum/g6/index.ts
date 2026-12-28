import type { CurriculumChapter } from '@/types/curriculum'
import { G6_TOAN_CHAPTERS } from './toan'
import { G6_VAN_CHAPTERS } from './van'
import { G6_ANH_CHAPTERS } from './anh'
import { G6_KHTN_CHAPTERS } from './khtn'

export { G6_TOAN_CHAPTERS, G6_VAN_CHAPTERS, G6_ANH_CHAPTERS, G6_KHTN_CHAPTERS }

export const GRADE_6_CURRICULUM: CurriculumChapter[] = [
  ...G6_TOAN_CHAPTERS,
  ...G6_VAN_CHAPTERS,
  ...G6_ANH_CHAPTERS,
  ...G6_KHTN_CHAPTERS,
]
