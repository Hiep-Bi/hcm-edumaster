-- ============================================================================
-- Thầy Hịp Academy · Cloud Sync, Mistake Notebook & Homework Schema
-- Project: thay-hip-academy (ap-southeast-1 Singapore)
-- Security: Strict RLS + Least-Privilege PIN-verified RPCs (search_path = '')
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. STUDENT & ADMIN ROSTER
CREATE TABLE IF NOT EXISTS public.thayhip_students (
  id text PRIMARY KEY,
  display_name text NOT NULL,
  subtitle text NOT NULL,
  grade smallint NOT NULL CHECK (grade BETWEEN 1 AND 12),
  textbook text NOT NULL DEFAULT 'KNTT' CHECK (textbook IN ('KNTT', 'CTST')),
  pin_code text NOT NULL,
  avatar text NOT NULL DEFAULT '🎓',
  accent text NOT NULL DEFAULT 'blue',
  goal_note text NOT NULL DEFAULT '',
  role text NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'admin')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 2. STUDENT LEARNING PROGRESS & MISTAKE NOTEBOOK
CREATE TABLE IF NOT EXISTS public.thayhip_progress (
  student_id text PRIMARY KEY REFERENCES public.thayhip_students(id) ON DELETE CASCADE,
  completed_lesson_ids text[] NOT NULL DEFAULT '{}',
  solved_practice_ids text[] NOT NULL DEFAULT '{}',
  wrong_practice_ids text[] NOT NULL DEFAULT '{}',
  exam_history jsonb NOT NULL DEFAULT '[]'::jsonb,
  last_active_at timestamptz,
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 3. TEACHER HOMEWORK ASSIGNMENTS
CREATE TABLE IF NOT EXISTS public.thayhip_assignments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  target_student_id text REFERENCES public.thayhip_students(id) ON DELETE CASCADE,
  target_grade smallint CHECK (target_grade IS NULL OR target_grade BETWEEN 1 AND 12),
  title text NOT NULL,
  note text NOT NULL DEFAULT '',
  target_link text NOT NULL DEFAULT '/practice',
  target_count integer NOT NULL DEFAULT 10,
  due_label text NOT NULL DEFAULT 'Tuần này',
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_thayhip_assignments_student
  ON public.thayhip_assignments (target_student_id)
  WHERE is_active = true;

CREATE INDEX IF NOT EXISTS idx_thayhip_assignments_grade
  ON public.thayhip_assignments (target_grade)
  WHERE is_active = true;

-- 4. STRICT ROW LEVEL SECURITY & DIRECT TABLE LOCKDOWN
ALTER TABLE public.thayhip_students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.thayhip_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.thayhip_assignments ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.thayhip_students FORCE ROW LEVEL SECURITY;
ALTER TABLE public.thayhip_progress FORCE ROW LEVEL SECURITY;
ALTER TABLE public.thayhip_assignments FORCE ROW LEVEL SECURITY;

REVOKE ALL ON public.thayhip_students FROM anon, authenticated;
REVOKE ALL ON public.thayhip_progress FROM anon, authenticated;
REVOKE ALL ON public.thayhip_assignments FROM anon, authenticated;

-- 5. SEED INITIAL ACCOUNTS & PROGRESS
INSERT INTO public.thayhip_students (id, display_name, subtitle, grade, textbook, pin_code, avatar, accent, goal_note, role)
VALUES
  ('thayhip', 'Thầy Hịp (Admin)', 'Giáo viên · Toàn bộ Lớp 1–12', 12, 'KNTT', '2027', '👨‍🏫', 'blue', 'Quản trị toàn bộ hệ thống Thầy Hịp Academy · 27.500+ bài · 103 đề · Siêu Lab 6 Khu', 'admin'),
  ('xaxi8', 'Xá Xị', 'Học trò · Lớp 8 (THCS)', 8, 'KNTT', '8888', '🥤', 'cyan', 'Nắm chắc Toán 8 (HĐT, Thalès, Đồng dạng), KHTN, Văn & Tiếng Anh', 'student'),
  ('bin12', 'Bin (Lớp 12)', 'Học trò · Lớp 12 (Ôn ĐH)', 12, 'KNTT', '1212', '🚀', 'violet', 'Chinh phục Tốt nghiệp THPT 2027 & ĐGNL V-ACT ĐHQG-HCM', 'student'),
  ('zangbeu12', 'Zang Bếu', 'Học trò · Lớp 12 (Ôn ĐH)', 12, 'KNTT', '1222', '🐻', 'amber', 'Chinh phục Tốt nghiệp THPT 2027 & ĐGNL V-ACT ĐHQG-HCM', 'student'),
  ('bin9', 'Bin (Cháu · Lớp 9)', 'Cháu · Lớp 9 (Ôn vào 10 TP.HCM)', 9, 'KNTT', '0909', '⚡', 'blue', 'Tuyển sinh 10 TP.HCM 2027 · CV 14084 (Toán – Văn – Tiếng Anh)', 'student'),
  ('tien9', 'Bé Tiền', 'Cháu · Lớp 9 (Ôn vào 10 TP.HCM)', 9, 'KNTT', '9999', '🌸', 'rose', 'Tuyển sinh 10 TP.HCM 2027 · CV 14084 (Toán – Văn – Tiếng Anh)', 'student'),
  ('bin4', 'Bin (Lớp 5)', 'Em bạn gái · Lớp 5 (Tiểu học)', 5, 'KNTT', '0404', '🦁', 'amber', 'Toán 5 (Số thập phân, Tỉ số %, Chuyển động, Ôn vào 6) & Tiếng Việt 5', 'student'),
  ('tho4', 'Bé Thỏ', 'Cháu · Lớp 5 (Tiểu học)', 5, 'KNTT', '4444', '🐰', 'emerald', 'Toán 5 (Số thập phân, Tỉ số %, Chuyển động, Ôn vào 6) & Tiếng Việt 5', 'student')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.thayhip_progress (student_id)
SELECT id FROM public.thayhip_students
ON CONFLICT (student_id) DO NOTHING;

-- Seed default missions only if table is currently empty
INSERT INTO public.thayhip_assignments (target_student_id, target_grade, title, note, target_link, target_count, due_label)
SELECT * FROM (VALUES
  (NULL::text, 12::smallint, 'Luyện 15 câu Hàm số & Tiệm cận xiên + 1 đề Sở TP.HCM', 'Đọc kỹ khung Công thức tổng quát trước khi bấm đáp số.', '/practice?grade=12&subject=toan', 15, 'Tuần này'),
  (NULL::text, 9::smallint, 'Cày 15 câu Toán thực tế & Hình tròn TS10 TP.HCM', 'Chú ý viết đủ ĐKXĐ và đơn vị khi trình bày tự luận.', '/practice?grade=9&subject=toan', 15, 'Tuần này'),
  (NULL::text, 8::smallint, 'Hoàn thành 10 câu Định lí Thalès & KHTN Lớp 8', 'Ôn kỹ tỉ số đồng dạng và Định luật Ohm.', '/practice?grade=8', 10, 'Tuần này'),
  (NULL::text, 5::smallint, 'Luyện 10 bài Toán Tỉ số phần trăm & Tiếng Việt 5', 'Làm chậm, kiểm tra dấu phẩy số thập phân.', '/practice?grade=5', 10, 'Tuần này')
) AS seed(target_student_id, target_grade, title, note, target_link, target_count, due_label)
WHERE NOT EXISTS (SELECT 1 FROM public.thayhip_assignments LIMIT 1);

-- ============================================================================
-- 6. SECURE RPC FUNCTIONS (PIN-VERIFIED, SECURITY DEFINER, search_path = '')
-- ============================================================================

-- 6.1 Lightweight Keep-Alive Heartbeat (prevents 7-day Free Tier pause)
CREATE OR REPLACE FUNCTION public.thayhip_keepalive()
RETURNS jsonb
LANGUAGE sql
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT jsonb_build_object(
    'ok', true,
    'students', (SELECT count(*) FROM public.thayhip_students),
    'checkedAt', now()
  );
$$;

-- Helper: internal admin verification
CREATE OR REPLACE FUNCTION public._thayhip_is_valid_admin(p_admin_id text, p_admin_pin text)
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.thayhip_students s
    WHERE lower(s.id) = lower(btrim(coalesce(p_admin_id, '')))
      AND s.pin_code = btrim(coalesce(p_admin_pin, ''))
      AND s.role = 'admin'
  );
$$;

-- 6.2 Student / Admin Login + Fetch Personal Progress & Active Homework
CREATE OR REPLACE FUNCTION public.thayhip_login(p_student_id text, p_pin text)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_student public.thayhip_students%ROWTYPE;
  v_prog public.thayhip_progress%ROWTYPE;
  v_assignments jsonb;
BEGIN
  SELECT *
  INTO v_student
  FROM public.thayhip_students s
  WHERE lower(s.id) = lower(btrim(coalesce(p_student_id, '')))
    AND s.pin_code = btrim(coalesce(p_pin, ''));

  IF NOT FOUND THEN
    RETURN jsonb_build_object(
      'ok', false,
      'error', 'Tài khoản hoặc mật khẩu không đúng. Vui lòng kiểm tra lại.'
    );
  END IF;

  INSERT INTO public.thayhip_progress (student_id)
  VALUES (v_student.id)
  ON CONFLICT (student_id) DO NOTHING;

  SELECT *
  INTO v_prog
  FROM public.thayhip_progress p
  WHERE p.student_id = v_student.id;

  SELECT coalesce(
    jsonb_agg(
      jsonb_build_object(
        'id', a.id,
        'targetStudentId', a.target_student_id,
        'targetGrade', a.target_grade,
        'title', a.title,
        'note', a.note,
        'targetLink', a.target_link,
        'targetCount', a.target_count,
        'dueLabel', a.due_label,
        'createdAt', a.created_at
      )
      ORDER BY a.created_at DESC
    ),
    '[]'::jsonb
  )
  INTO v_assignments
  FROM public.thayhip_assignments a
  WHERE a.is_active = true
    AND (
      a.target_student_id = v_student.id
      OR (a.target_student_id IS NULL AND a.target_grade = v_student.grade)
    );

  RETURN jsonb_build_object(
    'ok', true,
    'student', jsonb_build_object(
      'id', v_student.id,
      'displayName', v_student.display_name,
      'subtitle', v_student.subtitle,
      'grade', v_student.grade,
      'textbook', v_student.textbook,
      'pin', v_student.pin_code,
      'avatar', v_student.avatar,
      'accent', v_student.accent,
      'goalNote', v_student.goal_note,
      'role', v_student.role,
      'createdAt', v_student.created_at
    ),
    'progress', jsonb_build_object(
      'completedLessonIds', coalesce(to_jsonb(v_prog.completed_lesson_ids), '[]'::jsonb),
      'solvedPracticeIds', coalesce(to_jsonb(v_prog.solved_practice_ids), '[]'::jsonb),
      'wrongPracticeIds', coalesce(to_jsonb(v_prog.wrong_practice_ids), '[]'::jsonb),
      'examHistory', coalesce(v_prog.exam_history, '[]'::jsonb),
      'lastActiveAt', v_prog.last_active_at
    ),
    'assignments', v_assignments
  );
END;
$$;

-- 6.3 Save / Sync Student Progress (including Mistake Notebook wrong_practice_ids)
CREATE OR REPLACE FUNCTION public.thayhip_save_progress(
  p_student_id text,
  p_pin text,
  p_completed_lessons text[],
  p_solved_practices text[],
  p_wrong_practices text[],
  p_exam_history jsonb
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_student_id text;
BEGIN
  SELECT s.id
  INTO v_student_id
  FROM public.thayhip_students s
  WHERE lower(s.id) = lower(btrim(coalesce(p_student_id, '')))
    AND s.pin_code = btrim(coalesce(p_pin, ''));

  IF v_student_id IS NULL THEN
    RETURN jsonb_build_object('ok', false, 'error', 'Unauthorized');
  END IF;

  INSERT INTO public.thayhip_progress (
    student_id,
    completed_lesson_ids,
    solved_practice_ids,
    wrong_practice_ids,
    exam_history,
    last_active_at,
    updated_at
  )
  VALUES (
    v_student_id,
    coalesce(p_completed_lessons, '{}'::text[]),
    coalesce(p_solved_practices, '{}'::text[]),
    coalesce(p_wrong_practices, '{}'::text[]),
    coalesce(p_exam_history, '[]'::jsonb),
    now(),
    now()
  )
  ON CONFLICT (student_id) DO UPDATE SET
    completed_lesson_ids = EXCLUDED.completed_lesson_ids,
    solved_practice_ids = EXCLUDED.solved_practice_ids,
    wrong_practice_ids = EXCLUDED.wrong_practice_ids,
    exam_history = EXCLUDED.exam_history,
    last_active_at = now(),
    updated_at = now();

  RETURN jsonb_build_object('ok', true, 'syncedAt', now());
END;
$$;

-- 6.4 Teacher Overview (All Students, Live Cloud Progress, Mistakes & Homework)
CREATE OR REPLACE FUNCTION public.thayhip_teacher_overview(p_admin_id text, p_admin_pin text)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_accounts jsonb;
  v_progress_map jsonb;
  v_assignments jsonb;
BEGIN
  IF NOT public._thayhip_is_valid_admin(p_admin_id, p_admin_pin) THEN
    RETURN jsonb_build_object('ok', false, 'error', 'Không có quyền Giáo viên / Admin.');
  END IF;

  SELECT coalesce(
    jsonb_agg(
      jsonb_build_object(
        'id', s.id,
        'displayName', s.display_name,
        'subtitle', s.subtitle,
        'grade', s.grade,
        'textbook', s.textbook,
        'pin', s.pin_code,
        'avatar', s.avatar,
        'accent', s.accent,
        'goalNote', s.goal_note,
        'role', s.role,
        'createdAt', s.created_at
      )
      ORDER BY (s.role = 'admin') DESC, s.grade DESC, s.id ASC
    ),
    '[]'::jsonb
  )
  INTO v_accounts
  FROM public.thayhip_students s;

  SELECT coalesce(
    jsonb_object_agg(
      p.student_id,
      jsonb_build_object(
        'completedLessonIds', coalesce(to_jsonb(p.completed_lesson_ids), '[]'::jsonb),
        'solvedPracticeIds', coalesce(to_jsonb(p.solved_practice_ids), '[]'::jsonb),
        'wrongPracticeIds', coalesce(to_jsonb(p.wrong_practice_ids), '[]'::jsonb),
        'examHistory', coalesce(p.exam_history, '[]'::jsonb),
        'lastActiveAt', p.last_active_at
      )
    ),
    '{}'::jsonb
  )
  INTO v_progress_map
  FROM public.thayhip_progress p;

  SELECT coalesce(
    jsonb_agg(
      jsonb_build_object(
        'id', a.id,
        'targetStudentId', a.target_student_id,
        'targetGrade', a.target_grade,
        'title', a.title,
        'note', a.note,
        'targetLink', a.target_link,
        'targetCount', a.target_count,
        'dueLabel', a.due_label,
        'createdAt', a.created_at
      )
      ORDER BY a.created_at DESC
    ),
    '[]'::jsonb
  )
  INTO v_assignments
  FROM public.thayhip_assignments a
  WHERE a.is_active = true;

  RETURN jsonb_build_object(
    'ok', true,
    'accounts', v_accounts,
    'progressById', v_progress_map,
    'assignments', v_assignments
  );
END;
$$;

-- 6.5 Teacher Upsert Student Account
CREATE OR REPLACE FUNCTION public.thayhip_teacher_upsert_student(
  p_admin_id text,
  p_admin_pin text,
  p_id text,
  p_display_name text,
  p_subtitle text,
  p_grade smallint,
  p_textbook text,
  p_pin text,
  p_avatar text,
  p_accent text,
  p_goal_note text
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_clean_id text := lower(btrim(coalesce(p_id, '')));
BEGIN
  IF NOT public._thayhip_is_valid_admin(p_admin_id, p_admin_pin) THEN
    RETURN jsonb_build_object('ok', false, 'error', 'Không có quyền Giáo viên / Admin.');
  END IF;

  IF v_clean_id = '' THEN
    RETURN jsonb_build_object('ok', false, 'error', 'Mã học sinh không hợp lệ.');
  END IF;

  INSERT INTO public.thayhip_students (
    id, display_name, subtitle, grade, textbook, pin_code, avatar, accent, goal_note, updated_at
  )
  VALUES (
    v_clean_id,
    btrim(coalesce(p_display_name, v_clean_id)),
    btrim(coalesce(p_subtitle, 'Học trò')),
    least(12, greatest(1, coalesce(p_grade, 9))),
    CASE WHEN p_textbook = 'CTST' THEN 'CTST' ELSE 'KNTT' END,
    CASE WHEN btrim(coalesce(p_pin, '')) = '' THEN '1234' ELSE btrim(p_pin) END,
    coalesce(nullif(btrim(p_avatar), ''), '🎓'),
    coalesce(nullif(btrim(p_accent), ''), 'blue'),
    coalesce(btrim(p_goal_note), ''),
    now()
  )
  ON CONFLICT (id) DO UPDATE SET
    display_name = EXCLUDED.display_name,
    subtitle = EXCLUDED.subtitle,
    grade = EXCLUDED.grade,
    textbook = EXCLUDED.textbook,
    pin_code = EXCLUDED.pin_code,
    avatar = EXCLUDED.avatar,
    accent = EXCLUDED.accent,
    goal_note = EXCLUDED.goal_note,
    updated_at = now();

  INSERT INTO public.thayhip_progress (student_id)
  VALUES (v_clean_id)
  ON CONFLICT (student_id) DO NOTHING;

  RETURN jsonb_build_object('ok', true, 'id', v_clean_id);
END;
$$;

-- 6.6 Teacher Delete Student Account
CREATE OR REPLACE FUNCTION public.thayhip_teacher_delete_student(
  p_admin_id text,
  p_admin_pin text,
  p_target_id text
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF NOT public._thayhip_is_valid_admin(p_admin_id, p_admin_pin) THEN
    RETURN jsonb_build_object('ok', false, 'error', 'Không có quyền Giáo viên / Admin.');
  END IF;

  IF lower(btrim(coalesce(p_target_id, ''))) = 'thayhip' THEN
    RETURN jsonb_build_object('ok', false, 'error', 'Không thể xóa tài khoản Admin gốc.');
  END IF;

  DELETE FROM public.thayhip_students
  WHERE lower(id) = lower(btrim(coalesce(p_target_id, '')));

  RETURN jsonb_build_object('ok', true);
END;
$$;

-- 6.7 Teacher Create Homework Assignment
CREATE OR REPLACE FUNCTION public.thayhip_teacher_create_assignment(
  p_admin_id text,
  p_admin_pin text,
  p_target_student_id text,
  p_target_grade smallint,
  p_title text,
  p_note text,
  p_target_link text,
  p_target_count integer,
  p_due_label text
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_new_id uuid;
BEGIN
  IF NOT public._thayhip_is_valid_admin(p_admin_id, p_admin_pin) THEN
    RETURN jsonb_build_object('ok', false, 'error', 'Không có quyền Giáo viên / Admin.');
  END IF;

  INSERT INTO public.thayhip_assignments (
    target_student_id,
    target_grade,
    title,
    note,
    target_link,
    target_count,
    due_label,
    is_active
  )
  VALUES (
    nullif(btrim(coalesce(p_target_student_id, '')), ''),
    p_target_grade,
    btrim(coalesce(p_title, 'Bài tập Thầy Hịp giao')),
    btrim(coalesce(p_note, '')),
    coalesce(nullif(btrim(p_target_link), ''), '/practice'),
    greatest(1, coalesce(p_target_count, 10)),
    coalesce(nullif(btrim(p_due_label), ''), 'Tuần này'),
    true
  )
  RETURNING id INTO v_new_id;

  RETURN jsonb_build_object('ok', true, 'id', v_new_id);
END;
$$;

-- 6.8 Teacher Delete Homework Assignment
CREATE OR REPLACE FUNCTION public.thayhip_teacher_delete_assignment(
  p_admin_id text,
  p_admin_pin text,
  p_assignment_id uuid
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF NOT public._thayhip_is_valid_admin(p_admin_id, p_admin_pin) THEN
    RETURN jsonb_build_object('ok', false, 'error', 'Không có quyền Giáo viên / Admin.');
  END IF;

  DELETE FROM public.thayhip_assignments WHERE id = p_assignment_id;
  RETURN jsonb_build_object('ok', true);
END;
$$;

-- 7. LEAST-PRIVILEGE FUNCTION GRANTS
GRANT USAGE ON SCHEMA public TO anon, authenticated;

REVOKE ALL ON FUNCTION public._thayhip_is_valid_admin(text, text) FROM PUBLIC, anon, authenticated;

REVOKE ALL ON FUNCTION public.thayhip_keepalive() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.thayhip_keepalive() TO anon, authenticated;

REVOKE ALL ON FUNCTION public.thayhip_login(text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.thayhip_login(text, text) TO anon, authenticated;

REVOKE ALL ON FUNCTION public.thayhip_save_progress(text, text, text[], text[], text[], jsonb) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.thayhip_save_progress(text, text, text[], text[], text[], jsonb) TO anon, authenticated;

REVOKE ALL ON FUNCTION public.thayhip_teacher_overview(text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.thayhip_teacher_overview(text, text) TO anon, authenticated;

REVOKE ALL ON FUNCTION public.thayhip_teacher_upsert_student(text, text, text, text, text, smallint, text, text, text, text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.thayhip_teacher_upsert_student(text, text, text, text, text, smallint, text, text, text, text, text) TO anon, authenticated;

REVOKE ALL ON FUNCTION public.thayhip_teacher_delete_student(text, text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.thayhip_teacher_delete_student(text, text, text) TO anon, authenticated;

REVOKE ALL ON FUNCTION public.thayhip_teacher_create_assignment(text, text, text, smallint, text, text, text, integer, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.thayhip_teacher_create_assignment(text, text, text, smallint, text, text, text, integer, text) TO anon, authenticated;

REVOKE ALL ON FUNCTION public.thayhip_teacher_delete_assignment(text, text, uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.thayhip_teacher_delete_assignment(text, text, uuid) TO anon, authenticated;

NOTIFY pgrst, 'reload schema';
