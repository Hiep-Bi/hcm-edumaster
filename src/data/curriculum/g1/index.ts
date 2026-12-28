import type { CurriculumChapter } from '../../../types/curriculum'
import { G1_TOAN_CHAPTERS } from './toan'
import { G1_TV_CHAPTERS } from './tieng-viet'

export const GRADE_1_CURRICULUM: CurriculumChapter[] = [
  ...G1_TOAN_CHAPTERS,
  ...G1_TV_CHAPTERS,
]

export { G1_TOAN_CHAPTERS, G1_TV_CHAPTERS }
