import { useCallback, useEffect, useState } from 'react';
import { createStore, type DayLog, type Profile, type Store } from './lib/store';
import { toKey, type DateKey } from './lib/dates';
import Onboarding from './components/Onboarding';
import Today from './components/Today';
import CalendarView from './components/CalendarView';
import RoughMoment from './components/RoughMoment';

type Tab = 'today' | 'calendar';

export default function App() {
  const [store, setStore] = useState<Store | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [logs, setLogs] = useState<Record<DateKey, DayLog>>({});
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<Tab>('today');
  const [rough, setRough] = useState(false);
  const today = toKey(new Date());

  useEffect(() => {
    (async () => {
      const s = await createStore();
      const [p, l] = await Promise.all([s.loadProfile(), s.loadLogs()]);
      setStore(s);
      setProfile(p);
      setLogs(l);
      setLoading(false);
    })();
  }, []);

  const saveLog = useCallback(
    (log: DayLog) => {
      setLogs((prev) => ({ ...prev, [log.date]: log }));
      store?.saveLog(log).catch((e) => console.error('Could not save', e));
    },
    [store],
  );

  async function start(p: Profile) {
    await store?.saveProfile(p);
    setProfile(p);
  }

  async function restart() {
    if (!store) return;
    await store.reset();
    setProfile(null);
    setLogs({});
    setTab('today');
  }

  if (loading) return <div className="splash">Finding a quiet place…</div>;
  if (!profile) return <Onboarding today={today} onStart={start} />;

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark" aria-hidden>◐</span> MendMonk
        </div>
        <nav className="tabs" aria-label="Sections">
          <button className={tab === 'today' ? 'active' : ''} onClick={() => setTab('today')}>Today</button>
          <button className={tab === 'calendar' ? 'active' : ''} onClick={() => setTab('calendar')}>Calendar</button>
        </nav>
      </header>

      <main>
        {tab === 'today' ? (
          <Today profile={profile} today={today} logs={logs} onSave={saveLog} onRestart={restart} />
        ) : (
          <CalendarView profile={profile} today={today} logs={logs} />
        )}
      </main>

      <button className="rough-btn" onClick={() => setRough(true)}>Rough moment?</button>
      {rough && <RoughMoment onClose={() => setRough(false)} />}

      <footer className="foot">
        {store?.kind === 'cloud' ? 'Synced privately to your account.' : 'Saved in this browser only.'}
      </footer>
    </div>
  );
}
