import { useState } from 'react';
import { addDays, type DateKey } from '../lib/dates';
import type { Profile } from '../lib/store';
import { STAGES } from '../data/program';

interface Props {
  today: DateKey;
  onStart: (p: Profile) => void;
}

export default function Onboarding({ today, onStart }: Props) {
  const [name, setName] = useState('');
  const [when, setWhen] = useState<'today' | 'week' | 'older'>('today');

  function submit(e: React.FormEvent) {
    e.preventDefault();
    // Someone already a week in starts on day 8 so the early "survive" tasks are skipped.
    const offset = when === 'week' ? -7 : when === 'older' ? -21 : 0;
    onStart({ name: name.trim(), startDate: addDays(today, offset) });
  }

  return (
    <div className="onboard">
      <div className="onboard-card">
        <p className="eyebrow">MendMonk</p>
        <h1>Heartbreak is heavy.<br />You don't have to carry it without a plan.</h1>
        <p className="lede">
          A 30-day path of small daily steps, and a calendar that shows how far you've come.
        </p>

        <ol className="stages">
          {STAGES.map((s) => (
            <li key={s.name}>
              <strong>{s.name}</strong> <span>Days {s.days[0]}–{s.days[1]}</span>
              <p>{s.blurb}</p>
            </li>
          ))}
        </ol>

        <form onSubmit={submit} className="onboard-form">
          <label>
            What should we call you?
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your first name (optional)" />
          </label>
          <fieldset>
            <legend>When did it end?</legend>
            <label className="radio"><input type="radio" checked={when === 'today'} onChange={() => setWhen('today')} /> In the last few days</label>
            <label className="radio"><input type="radio" checked={when === 'week'} onChange={() => setWhen('week')} /> About a week or two ago</label>
            <label className="radio"><input type="radio" checked={when === 'older'} onChange={() => setWhen('older')} /> A while ago, I'm ready to grow</label>
          </fieldset>
          <button className="primary" type="submit">Begin day one</button>
        </form>
      </div>
    </div>
  );
}
