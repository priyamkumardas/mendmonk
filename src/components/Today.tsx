import { useEffect, useState } from 'react';
import type { DayLog, Profile } from '../lib/store';
import { programDay, type DateKey } from '../lib/dates';
import { currentStreak } from '../lib/progress';
import { MOODS, PROGRAM_LENGTH, planForDay, stageForDay, taskId } from '../data/program';

interface Props {
  profile: Profile;
  today: DateKey;
  logs: Record<DateKey, DayLog>;
  onSave: (log: DayLog) => void;
  onRestart: () => void;
}

export default function Today({ profile, today, logs, onSave, onRestart }: Props) {
  const day = programDay(profile.startDate, today);
  const log: DayLog = logs[today] ?? { date: today, completed: [] };
  const [note, setNote] = useState(log.note ?? '');
  const streak = currentStreak(logs, today);

  useEffect(() => setNote(logs[today]?.note ?? ''), [today, logs]);

  if (day > PROGRAM_LENGTH) {
    return (
      <section className="card finished">
        <h2>You finished all {PROGRAM_LENGTH} days.</h2>
        <p>That took real courage. Look back at your calendar to see the whole journey, or start a fresh 30 days.</p>
        <button className="primary" onClick={onRestart}>Start a new 30 days</button>
      </section>
    );
  }

  const plan = planForDay(day);
  const stage = stageForDay(day);
  const done = plan.tasks.filter((_, i) => log.completed.includes(taskId(day, i))).length;

  function toggle(i: number) {
    const id = taskId(day, i);
    const completed = log.completed.includes(id)
      ? log.completed.filter((t) => t !== id)
      : [...log.completed, id];
    onSave({ ...log, completed });
  }

  return (
    <div className="today">
      <section className="hero">
        <p className="eyebrow">Day {day} of {PROGRAM_LENGTH} · {stage.name}</p>
        <h1>{profile.name ? `${greeting()}, ${profile.name}.` : `${greeting()}.`}</h1>
        <p className="theme">“{plan.theme}”</p>
        <div className="stats">
          <div><strong>{streak}</strong><span>day streak</span></div>
          <div><strong>{done}/{plan.tasks.length}</strong><span>done today</span></div>
        </div>
        <div className="progress" aria-hidden><span style={{ width: `${(day / PROGRAM_LENGTH) * 100}%` }} /></div>
      </section>

      <section className="card">
        <h2>Today's steps</h2>
        <ul className="tasks">
          {plan.tasks.map((t, i) => {
            const checked = log.completed.includes(taskId(day, i));
            return (
              <li key={i} className={checked ? 'done' : ''}>
                <label>
                  <input type="checkbox" checked={checked} onChange={() => toggle(i)} />
                  <span className="check" aria-hidden />
                  <span>{t}</span>
                </label>
              </li>
            );
          })}
        </ul>
        {done === plan.tasks.length && <p className="cheer">All done. Be proud of today. 🌱</p>}
      </section>

      <section className="card">
        <h2>Check in</h2>
        <p className="muted">How are you feeling right now?</p>
        <div className="moods" role="radiogroup" aria-label="Mood">
          {MOODS.map((m) => (
            <button
              key={m.value}
              role="radio"
              aria-checked={log.mood === m.value}
              className={log.mood === m.value ? 'mood selected' : 'mood'}
              onClick={() => onSave({ ...log, mood: m.value })}
            >
              <span className="emoji">{m.emoji}</span>
              <span>{m.label}</span>
            </button>
          ))}
        </div>
        <textarea
          value={note}
          placeholder="Anything on your mind? Only you can see this."
          onChange={(e) => setNote(e.target.value)}
          onBlur={() => note !== (log.note ?? '') && onSave({ ...log, note })}
          rows={3}
        />
      </section>
    </div>
  );
}

function greeting(): string {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
}
