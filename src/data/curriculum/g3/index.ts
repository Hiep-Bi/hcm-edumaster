import type { CurriculumChapter } from '@/types/curriculum'
import { G3_TOAN_CHAPTERS } from './toan'
import { G3_TV_CHAPTERS } from './tieng-viet'

export { G3_TOAN_CHAPTERS, G3_TV_CHAPTERS }

export const GRADE_3_CURRICULUM: CurriculumChapter[] = [
  ...G3_TOAN_CHAPTERS,
  ...G3_TV_CHAPTERS,
]
