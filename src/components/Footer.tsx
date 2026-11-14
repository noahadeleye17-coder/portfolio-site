import React, { useState } from 'react';
import { Sparkles, Stamp as StampIcon, Star, Heart, Zap, Flame } from 'lucide-react';

interface StampMark {
  id: number;
  icon: number;
  left: number;
  top: number;
  rotate: number;
}

const STAMP_ICONS = [
  { color: 'var(--yellow)', Icon: Star },
  { color: 'var(--pink)', Icon: Heart },
  { color: 'var(--peri)', Icon: Zap },
  { color: 'var(--coral)', Icon: Flame },
  { color: 'var(--mint)', Icon: Sparkles },
];

export const Footer: React.FC = () => {
  const [stamps, setStamps] = useState<StampMark[]>([]);

  const addStamp = () => {
    setStamps((prev) => {
      const next = prev.length > 40 ? prev.slice(1) : prev;
      return [
        ...next,
        {
          id: Date.now() + Math.random(),
          icon: Math.floor(Math.random() * STAMP_ICONS.length),
          left: 5 + Math.random() * 90,
          top: 8 + Math.random() * 78,
          rotate: Math.random() * 50 - 25,
        },
      ];
    });
  };

  return (
    <footer className="endzone" id="main-footer">
      <div className="stampzone" aria-hidden="true">
        {stamps.map((s) => {
          const { color, Icon } = STAMP_ICONS[s.icon];
          return (
            <span
              key={s.id}
              className="stamp"
              style={{ left: `${s.left}%`, top: `${s.top}%`, rotate: `${s.rotate}deg`, color }}
            >
              <Icon fill="currentColor" stroke="var(--ink)" strokeWidth={1.8} width="100%" height="100%" />
            </span>
          );
        })}
      </div>
      <p className="bighand">
        you made it to the end <Sparkles className="ic" style={{ color: 'var(--coral)' }} aria-hidden="true" />
      </p>
      <p className="subhand">that deserves a stamp — go on, vandalize my footer:</p>
      <button className="btn primary" type="button" onClick={addStamp}>
        <StampIcon className="ic" aria-hidden="true" /> stamp this page
      </button>
      <div className="legal">
        <span>© {new Date().getFullYear()} Noah Adeleye · Lagos, Nigeria</span>
        <span className="hand">built by hand, no templates harmed</span>
      </div>
    </footer>
  );
};
