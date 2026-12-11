import { useState } from 'react';
import type { DayLog, Profile } from '../lib/store';
import { fromKey, monthGrid, programDay, type DateKey } from '../lib/dates';
import { currentStreak, isCheckedIn, totalCheckIns } from '../lib/progress';
import { MOODS, PROGRAM_LENGTH, planForDay } from '../data/program';

interface Props {
  profile: Profile;
  today: DateKey;
  logs: Record<DateKey, DayLog>;
}

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function CalendarView({ profile, today, logs }: Props) {
  const now = fromKey(today);
  const [cursor, setCursor] = useState({ y: now.getFullYear(), m: now.getMonth() });
  const [selected, setSelected] = useState<DateKey>(today);
  const weeks = monthGrid(cursor.y, cursor.m);
  const monthName = new Date(cursor.y, cursor.m, 1).toLocaleString(undefined, { month: 'long', year: 'numeric' });

  function shift(n: number) {
    const d = new Date(cursor.y, cursor.m + n, 1);
    setCursor({ y: d.getFullYear(), m: d.getMonth() });
  }

  const sel = logs[selected];
  const selDay = programDay(profile.startDate, selected);
  const inProgram = selDay >= 1 && selDay <= PROGRAM_LENGTH;

  return (
    <div className="calendar-page">
      <section className="stats-row">
        <div className="card stat"><strong>{currentStreak(logs, today)}</strong><span>current streak</span></div>
        <div className="card stat"><strong>{totalCheckIns(logs)}</strong><span>days checked in</span></div>
        <div className="card stat"><strong>{Math.min(Math.max(programDay(profile.startDate, today), 0), PROGRAM_LENGTH)}</strong><span>of {PROGRAM_LENGTH} days</span></div>
      </section>

      <section className="card">
        <div className="cal-head">
          <button className="ghost" onClick={() => shift(-1)} aria-label="Previous month">‹</button>
          <h2>{monthName}</h2>
          <button className="ghost" onClick={() => shift(1)} aria-label="Next month">›</button>
        </div>
        <div className="cal-grid" role="grid">
          {WEEKDAYS.map((w) => <div key={w} className="cal-wd">{w}</div>)}
          {weeks.flat().map((key, i) => {
            if (!key) return <div key={`pad-${i}`} />;
            const log = logs[key];
            const mood = MOODS.find((m) => m.value === log?.mood);
            const pd = programDay(profile.startDate, key);
            const classes = [
              'cal-day',
              isCheckedIn(log) && 'checked',
              key === today && 'today',
              key === selected && 'selected',
              key > today && 'future',
              pd >= 1 && pd <= PROGRAM_LENGTH && 'in-program',
            ].filter(Boolean).join(' ');
            return (
              <button key={key} className={classes} onClick={() => setSelected(key)} disabled={key > today}>
                <span className="num">{fromKey(key).getDate()}</span>
                <span className="mark">{mood ? mood.emoji : isCheckedIn(log) ? '•' : ''}</span>
              </button>
            );
          })}
        </div>
        <p className="legend"><span className="sw checked" /> checked in <span className="sw in-program" /> on your 30-day path</p>
      </section>

      <section className="card">
        <h2>{fromKey(selected).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</h2>
        {inProgram && <p className="eyebrow">Day {selDay} · {planForDay(selDay).theme}</p>}
        {isCheckedIn(sel) ? (
          <>
            {sel!.mood && <p>Mood: {MOODS.find((m) => m.value === sel!.mood)?.emoji} {MOODS.find((m) => m.value === sel!.mood)?.label}</p>}
            {inProgram && <p>Steps done: {sel!.completed.length} of {planForDay(selDay).tasks.length}</p>}
            {sel!.note && <blockquote>{sel!.note}</blockquote>}
          </>
        ) : (
          <p className="muted">{selected === today ? "You haven't checked in yet today." : 'No check-in this day. That is okay.'}</p>
        )}
      </section>
    </div>
  );
}
