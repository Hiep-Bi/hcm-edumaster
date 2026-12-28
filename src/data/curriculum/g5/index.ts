import type { CurriculumChapter } from '@/types/curriculum'
import { G5_TOAN_CHAPTERS } from './toan'
import { G5_TV_CHAPTERS } from './tieng-viet'

export const GRADE_5_CURRICULUM: CurriculumChapter[] = [
  ...G5_TOAN_CHAPTERS,
  ...G5_TV_CHAPTERS,
]

export { G5_TOAN_CHAPTERS, G5_TV_CHAPTERS }
