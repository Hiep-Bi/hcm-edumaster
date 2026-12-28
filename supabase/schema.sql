-- ============================================================================
-- HCM-EduMaster · Supabase PostgreSQL Schema (Phase 1)
-- Scope: Grades 6-12 (TP.HCM · CV 7991 · TS 10 TP.HCM 2027 · TN THPT 2027 · V-ACT)
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. ENUMS
-- ----------------------------------------------------------------------------
CREATE TYPE user_role AS ENUM ('student', 'teacher', 'admin');
CREATE TYPE education_level AS ENUM ('THCS', 'THPT');
CREATE TYPE textbook_series AS ENUM ('KNTT', 'CTST');
CREATE TYPE khtn_sub_discipline AS ENUM ('VAT_LI', 'HOA_HOC', 'SINH_HOC');
CREATE TYPE exam_preset AS ENUM (
  'PERIODIC_7991',
  'HCM_GRADE_10_2027',
  'THPT_2027',
  'VACT_HCM'
);
CREATE TYPE question_type AS ENUM (
  'MCQ',
  'TRUE_FALSE',
  'SHORT_ANSWER',
  'ESSAY'
);
CREATE TYPE cognitive_level AS ENUM ('BIET', 'HIEU', 'VAN_DUNG');
CREATE TYPE submission_status AS ENUM ('IN_PROGRESS', 'SUBMITTED', 'AI_GRADED');
CREATE TYPE ai_feedback_mode AS ENUM (
  'LITERATURE_RUBRIC',
  'STEM_ESSAY_TEXT',
  'STEM_ESSAY_IMAGE'
);

-- ----------------------------------------------------------------------------
-- 2. USER PROFILES (extends auth.users)
-- ----------------------------------------------------------------------------
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  role user_role NOT NULL DEFAULT 'student',
  grade SMALLINT CHECK (grade BETWEEN 6 AND 12),
  school_name TEXT,
  district_hcm TEXT,
  preferred_textbook textbook_series NOT NULL DEFAULT 'KNTT',
  target_exam exam_preset NOT NULL DEFAULT 'HCM_GRADE_10_2027',
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 3. SUBJECTS (THCS: Toán, Ngữ văn, KHTN | THPT: Toán, Ngữ văn, Lí, Hóa, Sinh)
-- ----------------------------------------------------------------------------
CREATE TABLE public.subjects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT NOT NULL UNIQUE,                 -- e.g. 'TOAN_THCS', 'KHTN', 'TOAN_THPT', 'VAT_LI_THPT'
  name TEXT NOT NULL,                        -- e.g. 'Toán học', 'Khoa học tự nhiên'
  short_name TEXT NOT NULL,                  -- e.g. 'Toán', 'KHTN'
  level education_level NOT NULL,
  grades SMALLINT[] NOT NULL,                -- e.g. '{6,7,8,9}' or '{10,11,12}'
  has_sub_disciplines BOOLEAN NOT NULL DEFAULT FALSE,
  sub_disciplines khtn_sub_discipline[] DEFAULT NULL,
  accent_color TEXT NOT NULL DEFAULT '#2563eb',
  icon_name TEXT NOT NULL DEFAULT 'book-open',
  display_order SMALLINT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 4. CHAPTERS (Hỗ trợ mapping KNTT <-> CTST cho học sinh TP.HCM)
-- ----------------------------------------------------------------------------
CREATE TABLE public.chapters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  subject_id UUID NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  grade SMALLINT NOT NULL CHECK (grade BETWEEN 6 AND 12),
  sub_discipline khtn_sub_discipline DEFAULT NULL, -- chỉ dùng khi subject = KHTN
  chapter_number SMALLINT NOT NULL,
  title_kntt TEXT NOT NULL,                  -- Mục lục chuẩn Kết nối tri thức
  title_ctst TEXT,                           -- Mapping mục lục Chân trời sáng tạo (TP.HCM)
  ctst_chapter_ref TEXT,                     -- VD: 'Chương 2 (CTST Tập 1)'
  semester SMALLINT CHECK (semester IN (1, 2)),
  exam_weight_note TEXT,                     -- VD: 'Ra 1.5đ Câu 1 Tuyển sinh 10 TP.HCM'
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (subject_id, grade, chapter_number, sub_discipline)
);

-- ----------------------------------------------------------------------------
-- 5. LESSONS (Tóm tắt 3 phút, KaTeX, IUPAC phát âm, Ví dụ tương tác)
-- ----------------------------------------------------------------------------
CREATE TABLE public.lessons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  chapter_id UUID NOT NULL REFERENCES public.chapters(id) ON DELETE CASCADE,
  slug TEXT NOT NULL UNIQUE,
  lesson_order SMALLINT NOT NULL DEFAULT 1,
  title_kntt TEXT NOT NULL,
  title_ctst TEXT,
  estimated_minutes SMALLINT NOT NULL DEFAULT 3,
  summary_md TEXT NOT NULL,                  -- Markdown + KaTeX ($...$, $$...$$, \ce{...})
  key_formulas JSONB NOT NULL DEFAULT '[]'::jsonb, -- [{ label, latex, note }]
  iupac_terms JSONB NOT NULL DEFAULT '[]'::jsonb,  -- [{ formula, iupacName, phonetic, viName }]
  diagram_svg TEXT,                          -- Optional SVG / chart descriptor
  interactive_checks JSONB NOT NULL DEFAULT '[]'::jsonb, -- Quick micro-quizzes per section
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 6. TRICKS (Kho "Mẹo Giải Nhanh Đỉnh Cao" & Bẫy Đề Thi)
-- ----------------------------------------------------------------------------
CREATE TABLE public.tricks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lesson_id UUID NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
  subject_id UUID NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  grade SMALLINT NOT NULL CHECK (grade BETWEEN 6 AND 12),
  title TEXT NOT NULL,                       -- VD: 'Ghép trục tìm cực trị hàm hợp'
  technique_tag TEXT NOT NULL,               -- VD: 'Ghép trục', 'Sơ đồ cây Bayes', 'P-A-S-R', '7 mô hình Hình 9 TP.HCM'
  target_presets exam_preset[] NOT NULL DEFAULT '{PERIODIC_7991}',
  standard_method_md TEXT NOT NULL,          -- Cách thường (5 phút)
  standard_time_sec INTEGER NOT NULL DEFAULT 300,
  pro_trick_md TEXT NOT NULL,                -- Cách đỉnh cao (45 giây)
  pro_time_sec INTEGER NOT NULL DEFAULT 45,
  common_traps JSONB NOT NULL DEFAULT '[]'::jsonb, -- [{ trap, howToAvoid }]
  worked_example_md TEXT,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 7. EXAMS (4 Preset chuẩn 2026-2027)
-- ----------------------------------------------------------------------------
CREATE TABLE public.exams (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  preset exam_preset NOT NULL,
  grade SMALLINT CHECK (grade BETWEEN 6 AND 12), -- NULL allowed for V-ACT tổng hợp
  subject_id UUID REFERENCES public.subjects(id) ON DELETE SET NULL, -- NULL for V-ACT
  school_year TEXT NOT NULL DEFAULT '2026-2027',
  duration_minutes SMALLINT NOT NULL,        -- 45/50/60/90/120/150
  total_score NUMERIC(6,2) NOT NULL DEFAULT 10.00, -- 10.00 hoặc 1200.00 (V-ACT)
  section_config JSONB NOT NULL,             -- Cấu trúc từng phần + luật chấm điểm
  hcm_context_tags TEXT[] NOT NULL DEFAULT '{}', -- VD: '{Metro số 1, Cầu Ba Son, Sở GD TP.HCM}'
  is_official_sample BOOLEAN NOT NULL DEFAULT FALSE,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 8. QUESTIONS (MCQ, True/False lũy tiến, Short Answer, Essay)
-- ----------------------------------------------------------------------------
CREATE TABLE public.questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  exam_id UUID NOT NULL REFERENCES public.exams(id) ON DELETE CASCADE,
  section_index SMALLINT NOT NULL,           -- 1, 2, 3, 4 (tương ứng Phần I/II/III/IV hoặc Bài 1..7)
  section_label TEXT NOT NULL,               -- VD: 'Phần II · Đúng/Sai' hoặc 'Bài 7 · Hình học phẳng'
  question_order SMALLINT NOT NULL,
  question_type question_type NOT NULL,
  sub_discipline khtn_sub_discipline DEFAULT NULL,
  cognitive_level cognitive_level NOT NULL DEFAULT 'HIEU',
  topic_tag TEXT NOT NULL,                   -- Dùng cho báo cáo phân tích lỗ hổng kiến thức
  related_lesson_id UUID REFERENCES public.lessons(id) ON DELETE SET NULL,

  -- Nội dung đề bài & dữ liệu minh họa
  stimulus_md TEXT,                          -- Ngữ liệu chung (Văn <= 1300 chữ, chùm câu hỏi V-ACT)
  prompt_md TEXT NOT NULL,                   -- Nội dung câu hỏi (Markdown + KaTeX + mhchem)
  media_config JSONB DEFAULT NULL,           -- { type: 'svg' | 'chart' | 'image' | 'table', payload }

  -- Cấu hình phương án & đáp án theo từng loại câu hỏi:
  -- MCQ:          options=[{key:'A',text_md}], correct_answer={key:'B'}
  -- TRUE_FALSE:   options=[{key:'a',text_md}..{key:'d'}], correct_answer={a:true,b:false,c:true,d:false}
  -- SHORT_ANSWER: options=null, correct_answer={accepted:['3.5','3,5'], numericValue:3.5, tolerance:0.01, unit:'cm'}
  -- ESSAY:        options=null, correct_answer={sampleAnswerMd, minWords, maxWords, allowHandwrittenImage:true}
  options JSONB DEFAULT NULL,
  correct_answer JSONB NOT NULL,

  -- Luật chấm điểm
  max_score NUMERIC(5,2) NOT NULL,
  scoring_rule JSONB NOT NULL DEFAULT '{}'::jsonb, -- VD: { mode:'PROGRESSIVE_TF', pointsByCorrectCount:{1:0.1,2:0.25,3:0.5,4:1.0} }
  rubric JSONB DEFAULT NULL,                 -- Barem chi tiết cho Tự luận Văn / Toán TP.HCM
  irt_difficulty NUMERIC(4,2) DEFAULT NULL,  -- Tham số b trong mô phỏng IRT cho V-ACT (-3.0 đến +3.0)
  irt_discrimination NUMERIC(4,2) DEFAULT NULL,

  solution_md TEXT NOT NULL,                 -- Lời giải chi tiết chuẩn barem
  quick_tip_md TEXT,                         -- Mẹo giải nhanh kèm theo câu hỏi
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (exam_id, section_index, question_order)
);

-- ----------------------------------------------------------------------------
-- 9. SUBMISSIONS (Bài làm của học sinh + Báo cáo lỗ hổng kiến thức)
-- ----------------------------------------------------------------------------
CREATE TABLE public.submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  exam_id UUID NOT NULL REFERENCES public.exams(id) ON DELETE CASCADE,
  status submission_status NOT NULL DEFAULT 'IN_PROGRESS',
  started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  submitted_at TIMESTAMPTZ,
  duration_spent_sec INTEGER NOT NULL DEFAULT 0,
  tab_switch_count SMALLINT NOT NULL DEFAULT 0,
  anti_cheat_enabled BOOLEAN NOT NULL DEFAULT FALSE,

  -- Lưu toàn bộ câu trả lời theo question_id
  -- { "<question_id>": { type, selectedKey?, tfMap?, shortText?, essayText?, imageUrls?, flagged? } }
  answers JSONB NOT NULL DEFAULT '{}'::jsonb,

  -- Kết quả chấm
  auto_score NUMERIC(6,2) NOT NULL DEFAULT 0,
  essay_score NUMERIC(6,2) NOT NULL DEFAULT 0,
  total_score NUMERIC(6,2) NOT NULL DEFAULT 0,
  scaled_vact_score SMALLINT DEFAULT NULL,   -- Thang 1200 (chỉ áp dụng V-ACT IRT)

  -- Phân tích lỗ hổng kiến thức (Biết / Hiểu / Vận dụng + bài học gợi ý vá lỗ hổng)
  competency_breakdown JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 10. AI_FEEDBACK (Kết quả chấm Tự luận Văn & Toán/Lý/Hóa viết tay qua Gemini)
-- ----------------------------------------------------------------------------
CREATE TABLE public.ai_feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_id UUID REFERENCES public.submissions(id) ON DELETE CASCADE,
  question_id UUID REFERENCES public.questions(id) ON DELETE SET NULL,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  mode ai_feedback_mode NOT NULL,

  -- Đầu vào của học sinh (độc lập hoặc gắn với submission)
  student_text TEXT,
  word_count INTEGER DEFAULT 0,
  handwritten_image_urls TEXT[] NOT NULL DEFAULT '{}', -- Lưu path trong bucket 'handwritten-submissions'

  -- Kết quả Gemini structured JSON
  model_name TEXT NOT NULL DEFAULT 'gemini-2.5-flash',
  total_score NUMERIC(5,2) NOT NULL,
  max_score NUMERIC(5,2) NOT NULL,
  rubric_scores JSONB NOT NULL DEFAULT '[]'::jsonb,     -- [{ criterion, score, maxScore, comment }]
  inline_annotations JSONB NOT NULL DEFAULT '[]'::jsonb,-- [{ quote, issueType, suggestion }]
  missing_steps JSONB NOT NULL DEFAULT '[]'::jsonb,     -- [{ step, deductedPoints, reason }] (Toán/Lý/Hóa)
  upgraded_sample_md TEXT,                              -- Bản viết lại mẫu band 8.5-9.5
  tutor_summary_md TEXT NOT NULL,                       -- Nhận xét tổng quan phong cách gia sư tận tâm
  raw_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 11. INDEXES FOR PERFORMANCE
-- ----------------------------------------------------------------------------
CREATE INDEX idx_chapters_subject_grade ON public.chapters (subject_id, grade);
CREATE INDEX idx_lessons_chapter ON public.lessons (chapter_id, lesson_order);
CREATE INDEX idx_tricks_subject_grade ON public.tricks (subject_id, grade);
CREATE INDEX idx_exams_preset_grade ON public.exams (preset, grade) WHERE is_published = TRUE;
CREATE INDEX idx_questions_exam_order ON public.questions (exam_id, section_index, question_order);
CREATE INDEX idx_submissions_user_exam ON public.submissions (user_id, exam_id, created_at DESC);
CREATE INDEX idx_ai_feedback_user ON public.ai_feedback (user_id, created_at DESC);
CREATE INDEX idx_ai_feedback_submission ON public.ai_feedback (submission_id);

-- ----------------------------------------------------------------------------
-- 12. UPDATED_AT TRIGGER
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_profiles_updated_at BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_lessons_updated_at BEFORE UPDATE ON public.lessons
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_exams_updated_at BEFORE UPDATE ON public.exams
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_submissions_updated_at BEFORE UPDATE ON public.submissions
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 13. ROW LEVEL SECURITY (RLS)
-- ----------------------------------------------------------------------------
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chapters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tricks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exams ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_feedback ENABLE ROW LEVEL SECURITY;

-- Helper check admin/teacher role
CREATE OR REPLACE FUNCTION public.is_staff()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role IN ('teacher', 'admin')
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- Profiles: user reads/updates own profile; staff reads all
CREATE POLICY "Users read own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id OR public.is_staff());
CREATE POLICY "Users update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users insert own profile" ON public.profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Curriculum & published exams: public read, staff write
CREATE POLICY "Public read subjects" ON public.subjects FOR SELECT USING (TRUE);
CREATE POLICY "Staff write subjects" ON public.subjects FOR ALL USING (public.is_staff());

CREATE POLICY "Public read chapters" ON public.chapters FOR SELECT USING (TRUE);
CREATE POLICY "Staff write chapters" ON public.chapters FOR ALL USING (public.is_staff());

CREATE POLICY "Public read published lessons" ON public.lessons
  FOR SELECT USING (is_published = TRUE OR public.is_staff());
CREATE POLICY "Staff write lessons" ON public.lessons FOR ALL USING (public.is_staff());

CREATE POLICY "Public read tricks" ON public.tricks FOR SELECT USING (TRUE);
CREATE POLICY "Staff write tricks" ON public.tricks FOR ALL USING (public.is_staff());

CREATE POLICY "Public read published exams" ON public.exams
  FOR SELECT USING (is_published = TRUE OR public.is_staff());
CREATE POLICY "Staff write exams" ON public.exams FOR ALL USING (public.is_staff());

CREATE POLICY "Public read questions of published exams" ON public.questions
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.exams e
      WHERE e.id = exam_id AND (e.is_published = TRUE OR public.is_staff())
    )
  );
CREATE POLICY "Staff write questions" ON public.questions FOR ALL USING (public.is_staff());

-- Submissions & AI Feedback: strictly scoped to owner (and staff for review)
CREATE POLICY "Users manage own submissions" ON public.submissions
  FOR ALL USING (auth.uid() = user_id OR public.is_staff())
  WITH CHECK (auth.uid() = user_id OR public.is_staff());

CREATE POLICY "Users manage own ai_feedback" ON public.ai_feedback
  FOR ALL USING (auth.uid() = user_id OR public.is_staff())
  WITH CHECK (auth.uid() = user_id OR public.is_staff());

-- ----------------------------------------------------------------------------
-- 14. STORAGE BUCKET FOR HANDWRITTEN ESSAY / MATH SUBMISSIONS
-- ----------------------------------------------------------------------------
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'handwritten-submissions',
  'handwritten-submissions',
  FALSE,
  10485760, -- 10MB per image
  ARRAY['image/jpeg', 'image/png', 'image/webp']
)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Students upload own handwritten images"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'handwritten-submissions'
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Students view own handwritten images"
  ON storage.objects FOR SELECT
  USING (
    bucket_id = 'handwritten-submissions'
    AND (auth.uid()::text = (storage.foldername(name))[1] OR public.is_staff())
  );


-- ============================================================================
-- 9. STUDENT ACCOUNTS ROSTER (Lớp 1–12 · 6 học trò khởi tạo sẵn)
-- ============================================================================
create table if not exists public.student_accounts (
  id text primary key,
  display_name text not null,
  subtitle text not null,
  grade smallint not null check (grade between 1 and 12),
  textbook text not null default 'KNTT' check (textbook in ('KNTT', 'CTST')),
  pin_code text not null default '1234',
  avatar text not null default '🎓',
  goal_note text,
  completed_lesson_ids text[] not null default '{}',
  solved_practice_ids text[] not null default '{}',
  created_at timestamptz not null default now()
);

insert into public.student_accounts (id, display_name, subtitle, grade, textbook, pin_code, avatar, goal_note)
values
  ('xaxi8', 'Xá Xị', 'Học trò · Lớp 8 (THCS)', 8, 'KNTT', '8888', '🥤', 'Toán 8 (HĐT, Thalès, Đồng dạng), KHTN, Văn & Tiếng Anh'),
  ('bin12', 'Bin (Lớp 12)', 'Học trò · Lớp 12 (Ôn ĐH)', 12, 'KNTT', '1212', '🚀', 'Tốt nghiệp THPT 2027 & ĐGNL V-ACT ĐHQG-HCM'),
  ('zangbeu12', 'Zang Bếu', 'Học trò · Lớp 12 (Ôn ĐH)', 12, 'KNTT', '1222', '🐻', 'Tốt nghiệp THPT 2027 & ĐGNL V-ACT ĐHQG-HCM'),
  ('bin9', 'Bin (Cháu · Lớp 9)', 'Cháu · Lớp 9 (Ôn vào 10 TP.HCM)', 9, 'KNTT', '0909', '⚡', 'Tuyển sinh 10 TP.HCM 2027 · CV 14084 (Toán – Văn – Tiếng Anh)'),
  ('tien9', 'Bé Tiền', 'Cháu · Lớp 9 (Ôn vào 10 TP.HCM)', 9, 'KNTT', '9999', '🌸', 'Tuyển sinh 10 TP.HCM 2027 · CV 14084 (Toán – Văn – Tiếng Anh)'),
  ('bin4', 'Bin (Lớp 5)', 'Em bạn gái · Lớp 5 (Tiểu học)', 5, 'KNTT', '0404', '🦁', 'Toán 5 (Số thập phân, Tỉ số %, Chuyển động, Ôn vào 6) & Tiếng Việt 5'),
  ('tho4', 'Bé Thỏ', 'Cháu · Lớp 5 (Tiểu học)', 5, 'KNTT', '4444', '🐰', 'Toán 5 (Số thập phân, Tỉ số %, Chuyển động, Ôn vào 6) & Tiếng Việt 5')
on conflict (id) do nothing;
