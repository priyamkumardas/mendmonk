export interface Stage {
  name: string;
  days: [number, number];
  blurb: string;
}

export interface DayPlan {
  day: number;
  theme: string;
  tasks: string[];
}

export const STAGES: Stage[] = [
  {
    name: 'Survive',
    days: [1, 7],
    blurb: 'Take care of your body. Sleep, eat, breathe. Small wins count most right now.',
  },
  {
    name: 'Rebuild',
    days: [8, 21],
    blurb: 'Reconnect with people, routines and the parts of you that got quiet.',
  },
  {
    name: 'Grow',
    days: [22, 30],
    blurb: 'Look forward. Set small goals and make room for who you are becoming.',
  },
];

export const PROGRAM: DayPlan[] = [
  { day: 1, theme: 'Just get through today', tasks: ['Drink 3 full glasses of water', 'Eat one proper meal, even a small one', 'Tell one person you trust what happened', 'Go to bed before midnight'] },
  { day: 2, theme: 'Create some space', tasks: ['Mute or archive their chat so it is not the first thing you see', 'Take a 10 minute walk outside', 'Write down 3 things you feel, without judging them', 'Shower and put on clean clothes'] },
  { day: 3, theme: 'Let it out', tasks: ['Write a letter to them that you will not send', 'Cry, shout into a pillow, or move your body hard for 5 minutes', 'Eat something with a vegetable in it', 'Put your phone in another room for the first 30 minutes after waking'] },
  { day: 4, theme: 'Clear your space', tasks: ['Put their things in a box, out of sight', 'Change your phone wallpaper if it reminds you of them', 'Open a window and tidy one surface', 'Call or voice-note a friend'] },
  { day: 5, theme: 'Body first', tasks: ['Get 20 minutes of sunlight', 'Do 5 minutes of slow breathing (4 in, 6 out)', 'Make a simple meal for yourself', 'No scrolling their social media today'] },
  { day: 6, theme: 'Name the pattern', tasks: ['List 3 reasons the relationship was not right for you', 'Notice one trigger today and write it down', 'Drink water before coffee', 'Do one thing that used to make you laugh'] },
  { day: 7, theme: 'You made it a week', tasks: ['Look back at your check-ins from this week', 'Treat yourself to something small', 'Sleep 7 or more hours', 'Write one sentence about how you are different from day 1'] },
  { day: 8, theme: 'Reach out', tasks: ['Make a plan to see a friend this week', 'Reply to a message you have been ignoring', 'Take a 20 minute walk', 'Journal: what do I miss, and what do I not miss?'] },
  { day: 9, theme: 'Routine is a railing', tasks: ['Wake up at the same time as yesterday', 'Make your bed', 'Plan tomorrow in 3 bullet points', 'Eat breakfast'] },
  { day: 10, theme: 'Move your body', tasks: ['Exercise for 20 minutes, any kind', 'Stretch for 5 minutes before bed', 'Drink 6 glasses of water', 'Write down one thing your body did well today'] },
  { day: 11, theme: 'Rediscover something', tasks: ['Listen to an album you loved before the relationship', 'Spend 30 minutes on an old hobby', 'Unfollow accounts that keep pulling you back', 'Text a family member'] },
  { day: 12, theme: 'Be honest with yourself', tasks: ['Write about your part in what went wrong, kindly', 'Write about what you would do differently next time', 'Go outside without your phone for 15 minutes', 'Cook something new'] },
  { day: 13, theme: 'Say yes to people', tasks: ['Accept an invitation, or make one', 'Have a conversation that is not about the breakup', 'Do one kind thing for someone else', 'Sleep before midnight'] },
  { day: 14, theme: 'Two weeks', tasks: ['Look at your calendar and count your check-ins', 'Write a thank-you note to yourself', 'Get out of the house for at least an hour', 'Rate how you feel compared to day 1'] },
  { day: 15, theme: 'Learn something', tasks: ['Watch or read 20 minutes on something you are curious about', 'Write down 3 things you want to learn this year', 'Take a walk somewhere new', 'Drink water with every meal'] },
  { day: 16, theme: 'Tidy your inner world', tasks: ['Journal: what story am I telling myself about this?', 'Rewrite that story in a kinder way', 'Do 10 minutes of guided meditation or breathing', 'Clean one room'] },
  { day: 17, theme: 'Social energy', tasks: ['Spend time with someone in person', 'Ask a friend how they are really doing', 'Put your phone away during one meal', 'Exercise for 20 minutes'] },
  { day: 18, theme: 'Money and life admin', tasks: ['Sort any shared accounts or subscriptions', 'Do one admin task you have been avoiding', 'Plan one thing to look forward to this month', 'Go to bed at a regular time'] },
  { day: 19, theme: 'Creative day', tasks: ['Make something: draw, write, cook, build, play', 'Take 5 photos of things you find beautiful', 'Share one of them with a friend', 'Journal for 5 minutes'] },
  { day: 20, theme: 'Rest without guilt', tasks: ['Take a nap or a long bath', 'Do nothing productive for 1 hour and allow it', 'Eat a meal you really enjoy', 'Write down what rest feels like for you'] },
  { day: 21, theme: 'Three weeks', tasks: ['Read your day 3 letter and notice what changed', 'Celebrate with a friend', 'Exercise for 30 minutes', 'Write 3 things you are proud of'] },
  { day: 22, theme: 'What do I want?', tasks: ['Write down what you want your life to look like in 1 year', 'Pick one area to focus on: health, work, friends or fun', 'Take a 30 minute walk', 'Sleep 7 or more hours'] },
  { day: 23, theme: 'Small goal', tasks: ['Set one small goal for this week', 'Take the first step toward it today', 'Tell someone about your goal', 'Drink 6 glasses of water'] },
  { day: 24, theme: 'Values check', tasks: ['List your top 5 values', 'Write which ones you lost in the relationship', 'Do one thing today that matches a value', 'Stretch for 10 minutes'] },
  { day: 25, theme: 'New experiences', tasks: ['Try a place, class or activity you have never tried', 'Say hello to someone new', 'Eat something you have never eaten', 'Journal about how it felt'] },
  { day: 26, theme: 'Boundaries', tasks: ['Write 3 boundaries you want in future relationships', 'Practice saying no to one small thing', 'Spend 1 hour alone, on purpose', 'Get some sunlight'] },
  { day: 27, theme: 'Gratitude', tasks: ['Write 5 things you are grateful for', 'Thank someone who helped you this month', 'Exercise for 30 minutes', 'Plan a nice weekend for yourself'] },
  { day: 28, theme: 'Forgive (a little)', tasks: ['Write what you forgive yourself for', 'Write what you are ready to let go of', 'Do something kind for your body', 'Talk with a friend about the future, not the past'] },
  { day: 29, theme: 'Look how far you came', tasks: ['Scroll through your calendar and moods', 'Write a letter to someone going through a breakup today', 'Do your favourite thing from this month again', 'Sleep early'] },
  { day: 30, theme: 'A new beginning', tasks: ['Write who you are now in 5 sentences', 'Choose 3 habits from this month to keep', 'Celebrate. You did this.', 'Decide what your next 30 days look like'] },
];

export const PROGRAM_LENGTH = PROGRAM.length;

export function stageForDay(day: number): Stage {
  return STAGES.find((s) => day >= s.days[0] && day <= s.days[1]) ?? STAGES[STAGES.length - 1];
}

export function planForDay(day: number): DayPlan {
  const clamped = Math.min(Math.max(day, 1), PROGRAM_LENGTH);
  return PROGRAM[clamped - 1];
}

export function taskId(day: number, index: number): string {
  return `d${day}-${index}`;
}

export const MOODS = [
  { value: 1, emoji: '🌧️', label: 'Heavy' },
  { value: 2, emoji: '🌥️', label: 'Low' },
  { value: 3, emoji: '⛅', label: 'Okay' },
  { value: 4, emoji: '🌤️', label: 'Lighter' },
  { value: 5, emoji: '☀️', label: 'Good' },
] as const;

export const ROUGH_MOMENT_TOOLS = [
  { title: 'Breathe 4-7-8', body: 'Breathe in for 4 seconds, hold for 7, out slowly for 8. Repeat 4 times.' },
  { title: '5-4-3-2-1 grounding', body: 'Name 5 things you see, 4 you can touch, 3 you hear, 2 you smell, 1 you taste.' },
  { title: 'Wait 20 minutes', body: 'Want to text them? Set a 20 minute timer. If you still want to after, write it here instead.' },
  { title: 'Cold water', body: 'Splash cold water on your face or hold something cold. It slows your heart rate.' },
];
