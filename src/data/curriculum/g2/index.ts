import type { CurriculumChapter } from '@/types/curriculum'
import { G2_TOAN_CHAPTERS } from './toan'
import { G2_TV_CHAPTERS } from './tieng-viet'

export { G2_TOAN_CHAPTERS, G2_TV_CHAPTERS }

export const GRADE_2_CURRICULUM: CurriculumChapter[] = [
  ...G2_TOAN_CHAPTERS,
  ...G2_TV_CHAPTERS,
]
