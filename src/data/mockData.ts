export interface MoodEntry {
  id: number;
  day: string;
  mood: 'Great' | 'Good' | 'Okay' | 'Low';
  moodScore: number;
  note: string;
  emoji: string;
}

export interface SleepEntry {
  id: number;
  day: string;
  hours: number;
  quality: 'Excellent' | 'Good' | 'Fair' | 'Poor';
  bedTime: string;
  wakeTime: string;
}

export interface Habit {
  id: number;
  name: string;
  emoji: string;
  streak: number;
  completedToday: boolean;
  weeklyDone: number[];
}

export interface JournalEntry {
  id: number;
  date: string;
  title: string;
  excerpt: string;
  mood: string;
  prompt: string;
}

export interface ChatMessage {
  id: number;
  from: 'user' | 'assistant';
  text: string;
}

export interface WeeklyPoint {
  label: string;
  mood: number;
  sleep: number;
  habits: number;
}

export const demoMoodEntries: MoodEntry[] = [
  { id: 1, day: 'Today', mood: 'Good', moodScore: 4, note: 'Morning walk helped me start the day focused.', emoji: '🙂' },
  { id: 2, day: 'Yesterday', mood: 'Okay', moodScore: 3, note: 'Busy day at work, felt scattered by the afternoon.', emoji: '😐' },
  { id: 3, day: 'Saturday', mood: 'Great', moodScore: 5, note: 'Lunch with family, phone on silent all afternoon.', emoji: '😄' },
  { id: 4, day: 'Friday', mood: 'Good', moodScore: 4, note: 'Finished the week strong, journaling felt good.', emoji: '🙂' },
  { id: 5, day: 'Thursday', mood: 'Low', moodScore: 2, note: 'Slept badly, low energy most of the day.', emoji: '😞' },
  { id: 6, day: 'Wednesday', mood: 'Good', moodScore: 4, note: 'Cooked a proper dinner instead of ordering in.', emoji: '🙂' },
  { id: 7, day: 'Tuesday', mood: 'Okay', moodScore: 3, note: 'Average day, kept the streak going.', emoji: '😐' },
];

export const demoSleepEntries: SleepEntry[] = [
  { id: 1, day: 'Sun', hours: 7.5, quality: 'Good', bedTime: '22:45', wakeTime: '06:30' },
  { id: 2, day: 'Mon', hours: 6.8, quality: 'Fair', bedTime: '23:30', wakeTime: '06:20' },
  { id: 3, day: 'Tue', hours: 8.1, quality: 'Excellent', bedTime: '22:10', wakeTime: '06:25' },
  { id: 4, day: 'Wed', hours: 7.2, quality: 'Good', bedTime: '22:50', wakeTime: '06:15' },
  { id: 5, day: 'Thu', hours: 5.9, quality: 'Poor', bedTime: '00:40', wakeTime: '06:30' },
  { id: 6, day: 'Fri', hours: 7.8, quality: 'Good', bedTime: '22:30', wakeTime: '06:30' },
  { id: 7, day: 'Sat', hours: 8.4, quality: 'Excellent', bedTime: '22:00', wakeTime: '06:45' },
];

export const demoHabits: Habit[] = [
  {
    id: 1,
    name: 'Morning walk',
    emoji: '🚶',
    streak: 12,
    completedToday: true,
    weeklyDone: [1, 1, 1, 1, 1, 1, 1],
  },
  {
    id: 2,
    name: 'Drink 8 glasses of water',
    emoji: '💧',
    streak: 5,
    completedToday: true,
    weeklyDone: [1, 0, 1, 1, 1, 1, 1],
  },
  {
    id: 3,
    name: 'Read 20 minutes',
    emoji: '📚',
    streak: 8,
    completedToday: false,
    weeklyDone: [1, 1, 1, 0, 1, 1, 0],
  },
  {
    id: 4,
    name: 'Stretch before bed',
    emoji: '🧘',
    streak: 3,
    completedToday: false,
    weeklyDone: [0, 1, 1, 1, 1, 0, 0],
  },
  {
    id: 5,
    name: 'No screens after 10pm',
    emoji: '🌙',
    streak: 6,
    completedToday: false,
    weeklyDone: [1, 1, 0, 1, 1, 1, 0],
  },
];

export const demoJournalEntries: JournalEntry[] = [
  {
    id: 1,
    date: 'Today, 8:12 AM',
    title: 'A calmer start to the week',
    excerpt:
      'Woke up before my alarm and had coffee on the balcony. Small thing, but I noticed I felt steadier all morning afterwards.',
    mood: 'Good',
    prompt: 'What gave you energy today?',
  },
  {
    id: 2,
    date: 'Yesterday, 9:40 PM',
    title: 'Busy but okay',
    excerpt:
      'Back-to-back meetings drained me, but the evening walk with music reset my mood. I want more days like that.',
    mood: 'Okay',
    prompt: 'What drained you today?',
  },
  {
    id: 3,
    date: 'Saturday, 4:15 PM',
    title: 'Slow weekend, happy heart',
    excerpt:
      'No plans, no rush. Read half the novel, called mom, cooked. I want to protect one day like this every week.',
    mood: 'Great',
    prompt: 'What are you grateful for this week?',
  },
];

export const demoChatMessages: ChatMessage[] = [
  {
    id: 1,
    from: 'user',
    text: "I've been feeling a bit low-energy this week. Any ideas?",
  },
  {
    id: 2,
    from: 'assistant',
    text: "Looking at your week, your sleep dropped to under 6 hours on Thursday, and your mood dipped the next day. A gentle idea: try a consistent wind-down time tonight. Small routine shifts like that often help energy more than big changes.",
  },
  {
    id: 3,
    from: 'user',
    text: 'That makes sense. What about my habits?',
  },
  {
    id: 4,
    from: 'assistant',
    text: "Your morning walk streak is at 12 days — impressive. On weeks when you walked at least 5 mornings, your mood averaged a point higher. Could you protect that habit on busy days too?",
  },
];

export const demoWeeklyTrend: WeeklyPoint[] = [
  { label: 'Mon', mood: 3, sleep: 68, habits: 60 },
  { label: 'Tue', mood: 4, sleep: 81, habits: 80 },
  { label: 'Wed', mood: 3, sleep: 72, habits: 60 },
  { label: 'Thu', mood: 2, sleep: 55, habits: 40 },
  { label: 'Fri', mood: 4, sleep: 78, habits: 80 },
  { label: 'Sat', mood: 5, sleep: 90, habits: 100 },
  { label: 'Sun', mood: 4, sleep: 75, habits: 80 },
];

export const demoUserName = 'Alex';
