export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

type Table<Row, Insert, Update> = {
  Row: Row;
  Insert: Insert;
  Update: Update;
  Relationships: [];
};

export interface Database {
  public: {
    Tables: {
      profiles: Table<
        { id: string; display_name: string; timezone: string; created_at: string; updated_at: string },
        { id?: string; display_name?: string; timezone?: string; created_at?: string; updated_at?: string },
        { id?: string; display_name?: string; timezone?: string; created_at?: string; updated_at?: string }
      >;
      mood_entries: Table<
        { id: string; user_id: string; mood: string; score: number; note: string; factors: Json; recorded_on: string; created_at: string },
        { id?: string; user_id?: string; mood: string; score: number; note?: string; factors?: Json; recorded_on?: string; created_at?: string },
        { id?: string; user_id?: string; mood?: string; score?: number; note?: string; factors?: Json; recorded_on?: string; created_at?: string }
      >;
      sleep_entries: Table<
        { id: string; user_id: string; recorded_on: string; bed_time: string; wake_time: string; duration_minutes: number; quality: string; notes: string; created_at: string },
        { id?: string; user_id?: string; recorded_on?: string; bed_time: string; wake_time: string; duration_minutes: number; quality: string; notes?: string; created_at?: string },
        { id?: string; user_id?: string; recorded_on?: string; bed_time?: string; wake_time?: string; duration_minutes?: number; quality?: string; notes?: string; created_at?: string }
      >;
      habits: Table<
        { id: string; user_id: string; name: string; emoji: string; is_archived: boolean; created_at: string },
        { id?: string; user_id?: string; name: string; emoji?: string; is_archived?: boolean; created_at?: string },
        { id?: string; user_id?: string; name?: string; emoji?: string; is_archived?: boolean; created_at?: string }
      >;
      habit_completions: Table<
        { id: string; habit_id: string; user_id: string; completed_on: string; created_at: string },
        { id?: string; habit_id: string; user_id?: string; completed_on?: string; created_at?: string },
        { id?: string; habit_id?: string; user_id?: string; completed_on?: string; created_at?: string }
      >;
      journal_entries: Table<
        { id: string; user_id: string; title: string; content: string; prompt: string; mood: string; created_at: string; updated_at: string },
        { id?: string; user_id?: string; title?: string; content: string; prompt?: string; mood?: string; created_at?: string; updated_at?: string },
        { id?: string; user_id?: string; title?: string; content?: string; prompt?: string; mood?: string; created_at?: string; updated_at?: string }
      >;
      assistant_threads: Table<
        { id: string; user_id: string; title: string; created_at: string; updated_at: string },
        { id?: string; user_id?: string; title?: string; created_at?: string; updated_at?: string },
        { id?: string; user_id?: string; title?: string; created_at?: string; updated_at?: string }
      >;
      assistant_messages: Table<
        { id: string; thread_id: string; user_id: string; role: string; content: string; created_at: string },
        { id?: string; thread_id: string; user_id?: string; role: string; content: string; created_at?: string },
        { id?: string; thread_id?: string; user_id?: string; role?: string; content?: string; created_at?: string }
      >;
      wellness_reports: Table<
        { id: string; user_id: string; period_type: string; period_start: string; summary: string; calculations: Json; ai_generated: boolean; created_at: string },
        { id?: string; user_id?: string; period_type: string; period_start: string; summary?: string; calculations?: Json; ai_generated?: boolean; created_at?: string },
        { id?: string; user_id?: string; period_type?: string; period_start?: string; summary?: string; calculations?: Json; ai_generated?: boolean; created_at?: string }
      >;
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
