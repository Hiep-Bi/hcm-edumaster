import type { CurriculumChapter } from '@/types/curriculum'
import { G8_TOAN_CHAPTERS } from './toan'
import { G8_VAN_CHAPTERS } from './van'
import { G8_ANH_CHAPTERS } from './anh'
import { G8_KHTN_CHAPTERS } from './khtn'

export const GRADE_8_CURRICULUM: CurriculumChapter[] = [
  ...G8_TOAN_CHAPTERS,
  ...G8_VAN_CHAPTERS,
  ...G8_ANH_CHAPTERS,
  ...G8_KHTN_CHAPTERS,
]

export { G8_TOAN_CHAPTERS, G8_VAN_CHAPTERS, G8_ANH_CHAPTERS, G8_KHTN_CHAPTERS }
