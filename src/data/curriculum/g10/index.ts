import type { CurriculumChapter } from '@/types/curriculum'
import { G10_TOAN_CHAPTERS } from './toan'
import { G10_VAN_CHAPTERS } from './van'
import { G10_ANH_CHAPTERS } from './anh'
import { G10_LY_CHAPTERS } from './ly'
import { G10_HOA_CHAPTERS } from './hoa'
import { G10_SINH_CHAPTERS } from './sinh'

export {
  G10_TOAN_CHAPTERS,
  G10_VAN_CHAPTERS,
  G10_ANH_CHAPTERS,
  G10_LY_CHAPTERS,
  G10_HOA_CHAPTERS,
  G10_SINH_CHAPTERS,
}

export const GRADE_10_CURRICULUM: CurriculumChapter[] = [
  ...G10_TOAN_CHAPTERS,
  ...G10_VAN_CHAPTERS,
  ...G10_ANH_CHAPTERS,
  ...G10_LY_CHAPTERS,
  ...G10_HOA_CHAPTERS,
  ...G10_SINH_CHAPTERS,
]
