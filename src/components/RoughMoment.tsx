import { useEffect } from 'react';
import { ROUGH_MOMENT_TOOLS } from '../data/program';

export default function RoughMoment({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-labelledby="rough-title" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <h2 id="rough-title">This feeling will pass.</h2>
        <p className="muted">Try one of these for the next few minutes.</p>
        <div className="tools">
          {ROUGH_MOMENT_TOOLS.map((t) => (
            <div key={t.title} className="tool">
              <strong>{t.title}</strong>
              <p>{t.body}</p>
            </div>
          ))}
        </div>
        <div className="help">
          <strong>If you are thinking about hurting yourself, please reach out now.</strong>
          <p>
            Find a free, confidential helpline in your country at{' '}
            <a href="https://findahelpline.com" target="_blank" rel="noreferrer">findahelpline.com</a>.
            In the US call or text <a href="tel:988">988</a>. In India call Tele-MANAS at <a href="tel:14416">14416</a>.
            In an emergency, call your local emergency number.
          </p>
        </div>
        <button className="primary" onClick={onClose}>I'm okay for now</button>
      </div>
    </div>
  );
}
