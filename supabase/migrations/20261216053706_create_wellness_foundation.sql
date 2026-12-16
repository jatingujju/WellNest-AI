/*
# Create WellNest AI wellness foundation

1. Purpose
- Establish the persistent, multi-user data model for WellNest AI.
- Every user-owned record is isolated to the signed-in account through Supabase Row Level Security (RLS).
- This migration supports the current tracking flows and leaves durable storage ready for future analysis agents and reports.

2. New tables and columns
- `profiles`
  - `id`: authenticated user id and primary key; defaults to the current session user.
  - `display_name`: user-editable display name.
  - `timezone`: user-editable IANA/timezone label, defaulting to UTC.
  - `created_at`, `updated_at`: profile timestamps.
- `mood_entries`
  - `id`: record identifier.
  - `user_id`: owning authenticated user, defaulting to the current session user.
  - `mood`: one of Great, Good, Okay, or Low.
  - `score`: numeric mood score from 1 to 5.
  - `note`: optional user note.
  - `factors`: optional JSON array of user-selected context factors.
  - `recorded_on`, `created_at`: record date and creation timestamp.
- `sleep_entries`
  - `id`: record identifier.
  - `user_id`: owning authenticated user, defaulting to the current session user.
  - `recorded_on`: date the sleep was recorded for.
  - `bed_time`, `wake_time`: user-entered local times.
  - `duration_minutes`: calculated duration bounded to a valid day range.
  - `quality`: Excellent, Good, Fair, or Poor.
  - `notes`, `created_at`: optional context and timestamp.
- `habits`
  - `id`: habit identifier.
  - `user_id`: owning authenticated user, defaulting to the current session user.
  - `name`, `emoji`: user-editable habit details.
  - `is_archived`: archive flag for preserving history.
  - `created_at`: creation timestamp.
- `habit_completions`
  - `id`: completion identifier.
  - `habit_id`: related habit.
  - `user_id`: owning authenticated user, defaulting to the current session user.
  - `completed_on`: date completed.
  - `created_at`: timestamp.
- `journal_entries`
  - `id`: journal entry identifier.
  - `user_id`: owning authenticated user, defaulting to the current session user.
  - `title`, `content`, `prompt`, `mood`: user-authored reflection content.
  - `created_at`, `updated_at`: entry timestamps.
- `assistant_threads`
  - `id`: private conversation identifier.
  - `user_id`: owning authenticated user, defaulting to the current session user.
  - `title`, `created_at`, `updated_at`: conversation metadata.
- `assistant_messages`
  - `id`: message identifier.
  - `thread_id`: related private conversation.
  - `user_id`: owning authenticated user, defaulting to the current session user.
  - `role`: user, assistant, or system.
  - `content`, `created_at`: message content and timestamp.
- `wellness_reports`
  - `id`: generated report identifier.
  - `user_id`: owning authenticated user, defaulting to the current session user.
  - `period_type`: week or month.
  - `period_start`: start date for the reporting period.
  - `summary`: generated or rules-based report summary.
  - `calculations`: structured deterministic calculations used by the report.
  - `ai_generated`: identifies whether natural-language interpretation was added.
  - `created_at`: report timestamp.

3. Security
- RLS is enabled on every new table.
- All table access is restricted to the authenticated owner.
- Child records are additionally checked against their parent owner where needed.
- Anonymous users receive no grants and no policies.
- Four separate RLS policies are created for each table: SELECT, INSERT, UPDATE, and DELETE.
- Table grants are limited to the authenticated role and the CRUD operations used by the application.

4. Important notes
- No auth users are created by this migration; Supabase Auth manages `auth.users`.
- No AI provider, payment service, or service-role access is added in this phase.
- Account deletion can remove the auth user and cascade owned rows through the foreign keys in a later controlled flow.
*/

CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name text NOT NULL DEFAULT '',
  timezone text NOT NULL DEFAULT 'UTC',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.mood_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  mood text NOT NULL CHECK (mood IN ('Great', 'Good', 'Okay', 'Low')),
  score smallint NOT NULL CHECK (score BETWEEN 1 AND 5),
  note text NOT NULL DEFAULT '',
  factors jsonb NOT NULL DEFAULT '[]'::jsonb,
  recorded_on date NOT NULL DEFAULT current_date,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.sleep_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  recorded_on date NOT NULL DEFAULT current_date,
  bed_time time NOT NULL,
  wake_time time NOT NULL,
  duration_minutes integer NOT NULL CHECK (duration_minutes BETWEEN 0 AND 1440),
  quality text NOT NULL CHECK (quality IN ('Excellent', 'Good', 'Fair', 'Poor')),
  notes text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.habits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL CHECK (char_length(trim(name)) BETWEEN 1 AND 120),
  emoji text NOT NULL DEFAULT '✨',
  is_archived boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.habit_completions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  habit_id uuid NOT NULL REFERENCES public.habits(id) ON DELETE CASCADE,
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  completed_on date NOT NULL DEFAULT current_date,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (habit_id, completed_on)
);

CREATE TABLE IF NOT EXISTS public.journal_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL DEFAULT '',
  content text NOT NULL,
  prompt text NOT NULL DEFAULT '',
  mood text NOT NULL DEFAULT 'Good' CHECK (mood IN ('Great', 'Good', 'Okay', 'Low')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.assistant_threads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL DEFAULT 'Wellness conversation',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.assistant_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  thread_id uuid NOT NULL REFERENCES public.assistant_threads(id) ON DELETE CASCADE,
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  role text NOT NULL CHECK (role IN ('user', 'assistant', 'system')),
  content text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.wellness_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  period_type text NOT NULL CHECK (period_type IN ('week', 'month')),
  period_start date NOT NULL,
  summary text NOT NULL DEFAULT '',
  calculations jsonb NOT NULL DEFAULT '{}'::jsonb,
  ai_generated boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, period_type, period_start)
);

CREATE INDEX IF NOT EXISTS mood_entries_user_recorded_idx ON public.mood_entries (user_id, recorded_on DESC);
CREATE INDEX IF NOT EXISTS sleep_entries_user_recorded_idx ON public.sleep_entries (user_id, recorded_on DESC);
CREATE INDEX IF NOT EXISTS habits_user_active_idx ON public.habits (user_id, is_archived, created_at DESC);
CREATE INDEX IF NOT EXISTS habit_completions_user_date_idx ON public.habit_completions (user_id, completed_on DESC);
CREATE INDEX IF NOT EXISTS journal_entries_user_created_idx ON public.journal_entries (user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS assistant_messages_thread_created_idx ON public.assistant_messages (thread_id, created_at ASC);
CREATE INDEX IF NOT EXISTS wellness_reports_user_period_idx ON public.wellness_reports (user_id, period_type, period_start DESC);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mood_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sleep_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.habits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.habit_completions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.journal_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assistant_threads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assistant_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wellness_reports ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.profiles TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.mood_entries TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.sleep_entries TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.habits TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.habit_completions TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.journal_entries TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.assistant_threads TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.assistant_messages TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.wellness_reports TO authenticated;

DROP POLICY IF EXISTS "profiles_select_own" ON public.profiles;
CREATE POLICY "profiles_select_own" ON public.profiles FOR SELECT TO authenticated USING (auth.uid() = id);
DROP POLICY IF EXISTS "profiles_insert_own" ON public.profiles;
CREATE POLICY "profiles_insert_own" ON public.profiles FOR INSERT TO authenticated WITH CHECK (auth.uid() = id);
DROP POLICY IF EXISTS "profiles_update_own" ON public.profiles;
CREATE POLICY "profiles_update_own" ON public.profiles FOR UPDATE TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);
DROP POLICY IF EXISTS "profiles_delete_own" ON public.profiles;
CREATE POLICY "profiles_delete_own" ON public.profiles FOR DELETE TO authenticated USING (auth.uid() = id);

DROP POLICY IF EXISTS "mood_select_own" ON public.mood_entries;
CREATE POLICY "mood_select_own" ON public.mood_entries FOR SELECT TO authenticated USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "mood_insert_own" ON public.mood_entries;
CREATE POLICY "mood_insert_own" ON public.mood_entries FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "mood_update_own" ON public.mood_entries;
CREATE POLICY "mood_update_own" ON public.mood_entries FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "mood_delete_own" ON public.mood_entries;
CREATE POLICY "mood_delete_own" ON public.mood_entries FOR DELETE TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "sleep_select_own" ON public.sleep_entries;
CREATE POLICY "sleep_select_own" ON public.sleep_entries FOR SELECT TO authenticated USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "sleep_insert_own" ON public.sleep_entries;
CREATE POLICY "sleep_insert_own" ON public.sleep_entries FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "sleep_update_own" ON public.sleep_entries;
CREATE POLICY "sleep_update_own" ON public.sleep_entries FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "sleep_delete_own" ON public.sleep_entries;
CREATE POLICY "sleep_delete_own" ON public.sleep_entries FOR DELETE TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "habits_select_own" ON public.habits;
CREATE POLICY "habits_select_own" ON public.habits FOR SELECT TO authenticated USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "habits_insert_own" ON public.habits;
CREATE POLICY "habits_insert_own" ON public.habits FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "habits_update_own" ON public.habits;
CREATE POLICY "habits_update_own" ON public.habits FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "habits_delete_own" ON public.habits;
CREATE POLICY "habits_delete_own" ON public.habits FOR DELETE TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "completions_select_own" ON public.habit_completions;
CREATE POLICY "completions_select_own" ON public.habit_completions FOR SELECT TO authenticated USING (auth.uid() = user_id AND EXISTS (SELECT 1 FROM public.habits WHERE habits.id = habit_completions.habit_id AND habits.user_id = auth.uid()));
DROP POLICY IF EXISTS "completions_insert_own" ON public.habit_completions;
CREATE POLICY "completions_insert_own" ON public.habit_completions FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id AND EXISTS (SELECT 1 FROM public.habits WHERE habits.id = habit_completions.habit_id AND habits.user_id = auth.uid()));
DROP POLICY IF EXISTS "completions_update_own" ON public.habit_completions;
CREATE POLICY "completions_update_own" ON public.habit_completions FOR UPDATE TO authenticated USING (auth.uid() = user_id AND EXISTS (SELECT 1 FROM public.habits WHERE habits.id = habit_completions.habit_id AND habits.user_id = auth.uid())) WITH CHECK (auth.uid() = user_id AND EXISTS (SELECT 1 FROM public.habits WHERE habits.id = habit_completions.habit_id AND habits.user_id = auth.uid()));
DROP POLICY IF EXISTS "completions_delete_own" ON public.habit_completions;
CREATE POLICY "completions_delete_own" ON public.habit_completions FOR DELETE TO authenticated USING (auth.uid() = user_id AND EXISTS (SELECT 1 FROM public.habits WHERE habits.id = habit_completions.habit_id AND habits.user_id = auth.uid()));

DROP POLICY IF EXISTS "journal_select_own" ON public.journal_entries;
CREATE POLICY "journal_select_own" ON public.journal_entries FOR SELECT TO authenticated USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "journal_insert_own" ON public.journal_entries;
CREATE POLICY "journal_insert_own" ON public.journal_entries FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "journal_update_own" ON public.journal_entries;
CREATE POLICY "journal_update_own" ON public.journal_entries FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "journal_delete_own" ON public.journal_entries;
CREATE POLICY "journal_delete_own" ON public.journal_entries FOR DELETE TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "threads_select_own" ON public.assistant_threads;
CREATE POLICY "threads_select_own" ON public.assistant_threads FOR SELECT TO authenticated USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "threads_insert_own" ON public.assistant_threads;
CREATE POLICY "threads_insert_own" ON public.assistant_threads FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "threads_update_own" ON public.assistant_threads;
CREATE POLICY "threads_update_own" ON public.assistant_threads FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "threads_delete_own" ON public.assistant_threads;
CREATE POLICY "threads_delete_own" ON public.assistant_threads FOR DELETE TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "messages_select_own" ON public.assistant_messages;
CREATE POLICY "messages_select_own" ON public.assistant_messages FOR SELECT TO authenticated USING (auth.uid() = user_id AND EXISTS (SELECT 1 FROM public.assistant_threads WHERE assistant_threads.id = assistant_messages.thread_id AND assistant_threads.user_id = auth.uid()));
DROP POLICY IF EXISTS "messages_insert_own" ON public.assistant_messages;
CREATE POLICY "messages_insert_own" ON public.assistant_messages FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id AND EXISTS (SELECT 1 FROM public.assistant_threads WHERE assistant_threads.id = assistant_messages.thread_id AND assistant_threads.user_id = auth.uid()));
DROP POLICY IF EXISTS "messages_update_own" ON public.assistant_messages;
CREATE POLICY "messages_update_own" ON public.assistant_messages FOR UPDATE TO authenticated USING (auth.uid() = user_id AND EXISTS (SELECT 1 FROM public.assistant_threads WHERE assistant_threads.id = assistant_messages.thread_id AND assistant_threads.user_id = auth.uid())) WITH CHECK (auth.uid() = user_id AND EXISTS (SELECT 1 FROM public.assistant_threads WHERE assistant_threads.id = assistant_messages.thread_id AND assistant_threads.user_id = auth.uid()));
DROP POLICY IF EXISTS "messages_delete_own" ON public.assistant_messages;
CREATE POLICY "messages_delete_own" ON public.assistant_messages FOR DELETE TO authenticated USING (auth.uid() = user_id AND EXISTS (SELECT 1 FROM public.assistant_threads WHERE assistant_threads.id = assistant_messages.thread_id AND assistant_threads.user_id = auth.uid()));

DROP POLICY IF EXISTS "reports_select_own" ON public.wellness_reports;
CREATE POLICY "reports_select_own" ON public.wellness_reports FOR SELECT TO authenticated USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "reports_insert_own" ON public.wellness_reports;
CREATE POLICY "reports_insert_own" ON public.wellness_reports FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "reports_update_own" ON public.wellness_reports;
CREATE POLICY "reports_update_own" ON public.wellness_reports FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "reports_delete_own" ON public.wellness_reports;
CREATE POLICY "reports_delete_own" ON public.wellness_reports FOR DELETE TO authenticated USING (auth.uid() = user_id);
