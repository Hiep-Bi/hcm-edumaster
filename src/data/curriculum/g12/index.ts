import type { CurriculumChapter } from '@/types/curriculum'
import { G12_TOAN_CHAPTERS } from './toan'
import { G12_VAN_CHAPTERS } from './van'
import { G12_ANH_CHAPTERS } from './anh'
import { G12_LY_CHAPTERS } from './ly'
import { G12_HOA_CHAPTERS } from './hoa'
import { G12_SINH_CHAPTERS } from './sinh'

export {
  G12_TOAN_CHAPTERS,
  G12_VAN_CHAPTERS,
  G12_ANH_CHAPTERS,
  G12_LY_CHAPTERS,
  G12_HOA_CHAPTERS,
  G12_SINH_CHAPTERS,
}

export const GRADE_12_CURRICULUM: CurriculumChapter[] = [
  ...G12_TOAN_CHAPTERS,
  ...G12_VAN_CHAPTERS,
  ...G12_ANH_CHAPTERS,
  ...G12_LY_CHAPTERS,
  ...G12_HOA_CHAPTERS,
  ...G12_SINH_CHAPTERS,
]
