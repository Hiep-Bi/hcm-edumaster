import type { CurriculumChapter } from '@/types/curriculum'
import { G4_TOAN_CHAPTERS } from './toan'
import { G4_TV_CHAPTERS } from './tieng-viet'

export const GRADE_4_CURRICULUM: CurriculumChapter[] = [
  ...G4_TOAN_CHAPTERS,
  ...G4_TV_CHAPTERS,
]

export { G4_TOAN_CHAPTERS, G4_TV_CHAPTERS }
