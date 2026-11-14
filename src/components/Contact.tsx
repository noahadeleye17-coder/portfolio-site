import React from 'react';
import { Hand, Zap, MapPin, Cpu, Mail } from 'lucide-react';
import { ProfileData } from '../types';

interface ContactProps {
  profile: ProfileData;
  onOpenResume: () => void;
}

export const Contact: React.FC<ContactProps> = ({ profile, onOpenResume }) => {
  const github = profile.socialLinks.find((s) => s.platform === 'github');
  const linkedin = profile.socialLinks.find((s) => s.platform === 'linkedin');

  return (
    <section id="contact">
      <div className="contact">
        <span className="c-tape tl" aria-hidden="true"></span>
        <span className="c-tape tr" aria-hidden="true"></span>
        <span className="c-stick s1">
          <Hand className="ic" aria-hidden="true" /> say hi
        </span>
        <span className="c-stick s2">
          <Zap className="ic" aria-hidden="true" /> replies fast
        </span>
        <span className="c-stick s3">
          <MapPin className="ic" aria-hidden="true" /> built in Lagos
        </span>
        <span className="c-stick s4">
          <Cpu className="ic" aria-hidden="true" /> AI engineer
        </span>
        <h2>
          Got a local problem?
          <br />
          Let&apos;s build the fix.
        </h2>
        <svg className="squig" width="190" height="14" viewBox="0 0 190 14" aria-hidden="true">
          <path
            d="M3 9 Q 15 2, 27 9 T 51 9 T 75 9 T 99 9 T 123 9 T 147 9 T 171 9 T 187 9"
            fill="none"
            stroke="var(--coral)"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
        <p className="hand-sub">straight to my inbox — no forms, no middlemen</p>
        <span className="copy-hint">tap to open your mail app ↓</span>
        <a className="email-chip" href={`mailto:${profile.email}`}>
          <Mail className="ic" aria-hidden="true" /> {profile.email}
        </a>
        <div className="socials">
          {github && (
            <a className="btn ink sm" href={github.url} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
          )}
          {linkedin && (
            <a className="btn peri sm" href={linkedin.url} target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
          )}
          <button className="btn primary sm" type="button" onClick={onOpenResume}>
            Download CV
          </button>
        </div>
      </div>
    </section>
  );
};
