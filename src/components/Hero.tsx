import React from 'react';
import { Hand } from 'lucide-react';
import noahPortrait from '../Assets/noah.jpg';

interface HeroProps {
  onOpenResume: () => void;
}

/** Splits text into per-letter spans (grouped per word so words never break). */
const Chars: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(\s+)/).map((word, i) => {
      if (!word.trim()) return ' ';
      return (
        <span key={i} className="wd">
          {word.split('').map((ch, j) => (
            <span key={j} className="ch">
              {ch}
            </span>
          ))}
        </span>
      );
    })}
  </>
);

const STACK_STICKERS = ['Node.js', 'MongoDB', 'React', 'TypeScript', 'Python', 'Express'];

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => (
  <header className="hero" id="top">
    <div>
      <p className="hi">
        hey, I&apos;m Noah <Hand className="ic" style={{ color: 'var(--coral)' }} aria-hidden="true" />
      </p>
      <h1>
        <Chars text="I build " />
        <span className="hl">
          <Chars text="useful products" />
        </span>
        <Chars text=" from local problems." />
      </h1>
      <p className="lede">
        Full-stack developer in Lagos, Nigeria — founder of{' '}
        <a className="inklink" href="https://offcampushub.ng" target="_blank" rel="noopener noreferrer">
          <strong>Off-Campus Hub</strong>
        </a>
        , backend engineer at <strong>Markelo</strong>, and CS student at FUTA. I ship things end to
        end: the backend that runs them and the frontend people actually use.
      </p>
      <div className="avail">
        <span className="pulse" aria-hidden="true"></span>
        <span>open to internships &amp; freelance</span>
      </div>
      <div className="cta">
        <a className="btn ink" href="#work">
          see my work ↓
        </a>
        <button className="btn" type="button" onClick={onOpenResume}>
          download CV
        </button>
      </div>
      <div className="sticker-row" aria-label="Core stack">
        {STACK_STICKERS.map((name) => (
          <span key={name} className="sticker">
            {name}
          </span>
        ))}
      </div>
      <div className="hero-note">
        <span className="arrow" aria-hidden="true">
          ↳
        </span>{' '}
        <span>
          currently shipping Off-Campus Hub — live at{' '}
          <a href="https://offcampushub.ng" target="_blank" rel="noopener noreferrer">
            offcampushub.ng
          </a>
        </span>
      </div>
    </div>

    <div className="hangspot">
      <span className="nail" aria-hidden="true"></span>
      <svg className="strings" viewBox="0 0 180 54" aria-hidden="true">
        <line x1="90" y1="2" x2="18" y2="54" />
        <line x1="90" y1="2" x2="162" y2="54" />
      </svg>
      <figure className="polaroid">
        <span className="tape" aria-hidden="true"></span>
        <img src={noahPortrait} alt="Noah Adeleye" width={400} height={400} />
        <figcaption className="caption">me — probably debugging</figcaption>
      </figure>
    </div>
  </header>
);
