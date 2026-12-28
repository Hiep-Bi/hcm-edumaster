import type { CurriculumChapter } from '@/types/curriculum'
import { G11_ANH_CHAPTERS } from './anh'
import { G11_HOA_CHAPTERS } from './hoa'
import { G11_LY_CHAPTERS } from './ly'
import { G11_SINH_CHAPTERS } from './sinh'
import { G11_TOAN_CHAPTERS } from './toan'
import { G11_VAN_CHAPTERS } from './van'

export {
  G11_ANH_CHAPTERS,
  G11_HOA_CHAPTERS,
  G11_LY_CHAPTERS,
  G11_SINH_CHAPTERS,
  G11_TOAN_CHAPTERS,
  G11_VAN_CHAPTERS,
}

export const GRADE_11_CURRICULUM: CurriculumChapter[] = [
  ...G11_TOAN_CHAPTERS,
  ...G11_VAN_CHAPTERS,
  ...G11_ANH_CHAPTERS,
  ...G11_LY_CHAPTERS,
  ...G11_HOA_CHAPTERS,
  ...G11_SINH_CHAPTERS,
]
