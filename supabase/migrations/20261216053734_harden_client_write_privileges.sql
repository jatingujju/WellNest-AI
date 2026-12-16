/*
# Harden client write privileges

1. Purpose
- Narrow authenticated browser writes to user-editable columns only.
- Keep ownership, audit timestamps, report provenance, and assistant-authored messages server-controlled.

2. Changes
- Profiles: clients can insert and update only display_name and timezone.
- Mood entries: clients can insert and update mood content, factors, and recorded date, but not ownership or timestamps.
- Sleep entries: clients can insert and update sleep details, but not ownership or timestamps.
- Habits: clients can insert and update habit details, but not ownership or timestamps.
- Habit completions: clients can insert completion details and delete their own completion, but cannot rewrite completion ownership or timestamps.
- Journal entries: clients can insert and update journal content, but not ownership or timestamps.
- Assistant threads: clients can create and rename their own threads, but not ownership or timestamps.
- Assistant messages: clients can insert only user-role messages; assistant and system messages are reserved for trusted server code. Messages are immutable from the browser.
- Wellness reports: browser inserts and updates are revoked; reports will be created by a future trusted report-generation path.

3. Security
- Existing owner-scoped RLS policies remain active.
- The assistant message insert policy now requires role = user.
- No anonymous privileges are added.
*/

REVOKE INSERT, UPDATE ON public.profiles FROM authenticated;
GRANT INSERT (display_name, timezone) ON public.profiles TO authenticated;
GRANT UPDATE (display_name, timezone) ON public.profiles TO authenticated;

REVOKE INSERT, UPDATE ON public.mood_entries FROM authenticated;
GRANT INSERT (mood, score, note, factors, recorded_on) ON public.mood_entries TO authenticated;
GRANT UPDATE (mood, score, note, factors, recorded_on) ON public.mood_entries TO authenticated;

REVOKE INSERT, UPDATE ON public.sleep_entries FROM authenticated;
GRANT INSERT (recorded_on, bed_time, wake_time, duration_minutes, quality, notes) ON public.sleep_entries TO authenticated;
GRANT UPDATE (recorded_on, bed_time, wake_time, duration_minutes, quality, notes) ON public.sleep_entries TO authenticated;

REVOKE INSERT, UPDATE ON public.habits FROM authenticated;
GRANT INSERT (name, emoji, is_archived) ON public.habits TO authenticated;
GRANT UPDATE (name, emoji, is_archived) ON public.habits TO authenticated;

REVOKE INSERT, UPDATE ON public.habit_completions FROM authenticated;
GRANT INSERT (habit_id, completed_on) ON public.habit_completions TO authenticated;

REVOKE INSERT, UPDATE ON public.journal_entries FROM authenticated;
GRANT INSERT (title, content, prompt, mood) ON public.journal_entries TO authenticated;
GRANT UPDATE (title, content, prompt, mood) ON public.journal_entries TO authenticated;

REVOKE INSERT, UPDATE ON public.assistant_threads FROM authenticated;
GRANT INSERT (title) ON public.assistant_threads TO authenticated;
GRANT UPDATE (title) ON public.assistant_threads TO authenticated;

REVOKE INSERT, UPDATE ON public.assistant_messages FROM authenticated;
GRANT INSERT (thread_id, role, content) ON public.assistant_messages TO authenticated;
DROP POLICY IF EXISTS "messages_insert_own" ON public.assistant_messages;
CREATE POLICY "messages_insert_own" ON public.assistant_messages
FOR INSERT TO authenticated
WITH CHECK (
  auth.uid() = user_id
  AND role = 'user'
  AND EXISTS (
    SELECT 1 FROM public.assistant_threads
    WHERE assistant_threads.id = assistant_messages.thread_id
    AND assistant_threads.user_id = auth.uid()
  )
);

REVOKE INSERT, UPDATE ON public.wellness_reports FROM authenticated;
