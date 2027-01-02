export type MasterGrade = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12

export type MasterSubject =
  | 'toan'
  | 'tieng_viet'
  | 'ngu_van'
  | 'tieng_anh'
  | 'khtn'
  | 'vat_li'
  | 'hoa_hoc'
  | 'sinh_hoc'
  | 'lich_su'
  | 'dia_li'

export const MASTER_SUBJECT_META: Record<
  MasterSubject,
  { label: string; shortLabel: string; emoji: string; badgeClass: string }
> = {
  toan: {
    label: 'Toán học',
    shortLabel: 'Toán',
    emoji: '📐',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-900',
  },
  tieng_viet: {
    label: 'Tiếng Việt',
    shortLabel: 'Tiếng Việt',
    emoji: '📖',
    badgeClass: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-900',
  },
  ngu_van: {
    label: 'Ngữ văn',
    shortLabel: 'Ngữ văn',
    emoji: '✍️',
    badgeClass: 'bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-900',
  },
  tieng_anh: {
    label: 'Tiếng Anh',
    shortLabel: 'Tiếng Anh',
    emoji: '🇬🇧',
    badgeClass: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-900',
  },
  khtn: {
    label: 'KHTN (Lý·Hóa·Sinh)',
    shortLabel: 'KHTN',
    emoji: '🔬',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-900',
  },
  vat_li: {
    label: 'Vật lí',
    shortLabel: 'Vật lí',
    emoji: '⚡',
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-900',
  },
  hoa_hoc: {
    label: 'Hóa học',
    shortLabel: 'Hóa học',
    emoji: '🧪',
    badgeClass: 'bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-900',
  },
  sinh_hoc: {
    label: 'Sinh học',
    shortLabel: 'Sinh học',
    emoji: '🧬',
    badgeClass: 'bg-pink-50 text-pink-700 border-pink-200 dark:bg-pink-950/60 dark:text-pink-300 dark:border-pink-900',
  },
  lich_su: {
    label: 'Lịch sử',
    shortLabel: 'Lịch sử',
    emoji: '🏛️',
    badgeClass: 'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/60 dark:text-orange-300 dark:border-orange-900',
  },
  dia_li: {
    label: 'Địa lí',
    shortLabel: 'Địa lí',
    emoji: '🌏',
    badgeClass: 'bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-950/60 dark:text-cyan-300 dark:border-cyan-900',
  },
}

export type MasterDifficulty = 'NHAN_BIET' | 'THONG_HIEU' | 'VAN_DUNG' | 'VAN_DUNG_CAO'

export type MasterFormat = 'MCQ' | 'SHORT_ANSWER'

export interface MasterOption {
  key: 'A' | 'B' | 'C' | 'D'
  text: string
}

export type DiagramSpec =
  | {
      type: 'parabola_line'
      a: number // y = a*x^2
      m?: number // y = m*x + n
      n?: number
      xRange?: [number, number]
      yRange?: [number, number]
      intersections?: Array<{ x: number; y: number; label?: string }>
      caption?: string
    }
  | {
      type: 'cubic_function'
      a: number
      b: number
      c: number
      d: number
      isDerivative?: boolean // true => graph of y = f'(x)
      horizontalLineY?: number
      xRange?: [number, number]
      yRange?: [number, number]
      highlights?: Array<{ x: number; y: number; label: string }>
      caption?: string
    }
  | {
      type: 'rational_asymptote'
      // Supports either y = (numA*x + numB)/(denC*x + denD) OR y = p*x + q + r/(x - x0)
      mode: 'linear_over_linear' | 'oblique'
      x0: number // TCĐ x = x0
      p: number // slope of oblique asymptote (0 for TCN)
      q: number // intercept of TCN/TCX (y = p*x + q)
      r: number // remainder numerator: y = p*x + q + r/(x - x0)
      xRange?: [number, number]
      yRange?: [number, number]
      caption?: string
    }
  | {
      type: 'integral_area'
      // Shaded area between f(x) = fA*x^2 + fB*x + fC and g(x) = gA*x^2 + gB*x + gC on [x1, x2]
      fCoeffs: [number, number, number]
      gCoeffs: [number, number, number]
      x1: number
      x2: number
      fLabel?: string
      gLabel?: string
      caption?: string
    }
  | {
      type: 'bayes_tree'
      eventALabel: string
      eventNotALabel: string
      pA: string
      pNotA: string
      eventBLabel: string
      pBGivenA: string
      pNotBGivenA: string
      pBGivenNotA: string
      pNotBGivenNotA: string
      caption?: string
    }
  | {
      type: 'garden_rect'
      outerLengthLabel: string
      outerWidthLabel: string
      walkwayLabel: string
      innerLabel: string
      caption?: string
    }
  | {
      type: 'geometry_solid'
      variant:
        | 'cylinder_balls'
        | 'cylinder'
        | 'cone_inscribed_cylinder'
        | 'sphere_cylinder'
        | 'norman_window'
        | 'trapezoid_gutter'
        | 'elevation_2pts'
        | 'sector_annulus'
      labels: Record<string, string>
      ballCount?: number
      caption?: string
    }
  | {
      type: 'geometry_circle_orthocenter'
      variant: 'orthocenter' | 'tangent_secant'
      caption?: string
    }
  | {
      type: 'oxyz_scene'
      variant: 'sphere_plane' | 'reflection_plane' | 'box_room'
      labels: Record<string, string>
      caption?: string
    }
  | {
      type: 'bar_chart_grouped'
      title: string
      xUnit: string
      bars: Array<{ range: string; freq: number }>
      caption?: string
    }
  | {
      type: 'sign_table'
      xValues: string[]
      derivSigns: Array<'+' | '-' | '0' | '||'>
      yTrend: Array<{ value: string; pos: 'top' | 'mid' | 'bot' | 'asym' }>
      caption?: string
    }
  | {
      type: 'triangle_similarity'
      variant: 'thales' | 'right_altitude' | 'pythagoras' | 'isosceles'
      labels: Record<string, string>
      caption?: string
    }
  | {
      type: 'polygon_area'
      variant: 'trapezoid' | 'parallelogram' | 'rhombus' | 'circle_area' | 'rectangle'
      labels: Record<string, string>
      caption?: string
    }
  | {
      type: 'solid_3d_net'
      variant: 'cuboid' | 'pyramid_square' | 'prism_triangle' | 'pyramid_tri_ortho'
      labels: Record<string, string>
      caption?: string
    }
  | {
      type: 'trig_unit_circle'
      angleDeg: number
      sinLabel: string
      cosLabel: string
      caption?: string
    }
  | {
      type: 'vector_2d'
      u: [number, number]
      v?: [number, number]
      uLabel?: string
      vLabel?: string
      caption?: string
    }
  | {
      type: 'lp_feasible_region'
      vertices: Array<{ label: string; x: number; y: number; value?: string; best?: boolean }>
      line1Label: string
      line2Label: string
      caption?: string
    }
  | {
      type: 'piston_thermo'
      qLabel: string
      aLabel: string
      duLabel: string
      caption?: string
    }
  | {
      type: 'carnot_engine'
      tHot: string
      tCold: string
      efficiency: string
      caption?: string
    }
  | {
      type: 'radioactive_decay'
      halfLifeLabel: string
      highlightPeriods: number // e.g. 2 or 3
      resultLabel: string
      caption?: string
    }
  | {
      type: 'galvanic_electrolysis'
      mode: 'galvanic' | 'electrolysis' | 'titration'
      leftLabel: string
      rightLabel: string
      flowLabel: string
      equationLabel: string
      caption?: string
    }
  | {
      type: 'pedigree_tree'
      noteTop: string
      noteBottom: string
      probLabel: string
      caption?: string
    }
  | {
      type: 'gene_crossover'
      parentLabel: string
      fPercent: number
      linkedLabel: string
      recombLabel: string
      caption?: string
    }
  | {
      type: 'visual_step_flow'
      theme?: 'blue' | 'emerald' | 'amber' | 'rose' | 'violet'
      steps: Array<{ badge: string; title: string; detail: string }>
      caption?: string
    }

export interface MasterProblem {
  id: string
  code: string // e.g. "L9-001" or "L12-001"
  grade: MasterGrade
  subject?: MasterSubject // Defaults to 'toan' when omitted
  topicId: string
  topicTitle: string
  difficulty: MasterDifficulty
  format: MasterFormat
  isRealExam?: boolean // Flagship real exam / user photographed exam
  sourceTag: string // e.g. "Đề thật TS10 TP.HCM 2025", "Đề học trò Thầy chụp (Đề 8)"
  title: string
  prompt: string // KaTeX supported
  diagram?: DiagramSpec
  solutionDiagram?: DiagramSpec // Dedicated visual diagram shown inside Step-by-step Solution!
  options?: MasterOption[] // For MCQ
  answer: string // Primary canonical answer
  acceptedAnswers?: string[] // Alternative valid inputs for SHORT_ANSWER
  unit?: string
  hint: string // Quick hint / Casio shortcut
  solutionSteps: string[] // Clear step-by-step KaTeX walkthrough
  quickTrick: string // Fast method + common trap warning
  casioTip?: string // Specific Casio 580VNX / 880BTG keystrokes
}

export interface MasterTopicMeta {
  id: string
  grade: MasterGrade
  subject?: MasterSubject // Defaults to 'toan' when omitted
  title: string
  shortLabel: string
  badge: string
  description: string
}

export const DIFFICULTY_META: Record<
  MasterDifficulty,
  { label: string; colorClass: string }
> = {
  NHAN_BIET: {
    label: 'Nhận biết',
    colorClass:
      'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-900',
  },
  THONG_HIEU: {
    label: 'Thông hiểu',
    colorClass:
      'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-900',
  },
  VAN_DUNG: {
    label: 'Vận dụng',
    colorClass:
      'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-900',
  },
  VAN_DUNG_CAO: {
    label: 'Vận dụng cao',
    colorClass:
      'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-900',
  },
}
