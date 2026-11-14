import React from 'react';
import { Project } from '../types';

interface ProjectsProps {
  projects: Project[];
}

const byId = (projects: Project[], id: string) => projects.find((p) => p.id === id);

export const Projects: React.FC<ProjectsProps> = ({ projects }) => {
  const och = byId(projects, 'off-campus-hub');
  const news = byId(projects, 'news-classification');
  const commitment = byId(projects, 'commitment-issues');
  const jobBoard = byId(projects, 'codealpha-job-board');

  return (
    <section id="work">
      <div className="section-head">
        <span className="label">selected work</span>
        <h2>Things I&apos;ve shipped.</h2>
      </div>
      <p className="section-sub">Real products with real users — built end to end, mostly solo.</p>

      <div className="cards">
        {och && (
          <article className="card">
            <div className="tab" style={{ background: 'var(--yellow)' }}>
              <span>full stack · live ↗</span>
              <span className="dots" aria-hidden="true">
                <i></i>
                <i></i>
                <i></i>
              </span>
            </div>
            <div className="body">
              <h3>
                <a href={och.liveUrl} target="_blank" rel="noopener noreferrer">
                  {och.title}
                </a>
              </h3>
              <p>
                Housing &amp; roommate-matching for FUTA students. Replaces scattered WhatsApp groups
                with verified listings, AI-scored roommate matching, and a landlord dashboard.
              </p>
              <ul className="stacklines">
                <li>
                  ← the api <span>· Node.js + Express</span>
                </li>
                <li>
                  ← the data <span>· MongoDB Atlas</span>
                </li>
                <li>
                  ← the magic <span>· Gemini API (parses landlord WhatsApp msgs)</span>
                </li>
              </ul>
              <div className="foot">
                <a className="badge mint" href={och.liveUrl} target="_blank" rel="noopener noreferrer">
                  live in production
                </a>
                <span className="spacer"></span>
                <a
                  className="btn"
                  style={{ padding: '9px 15px', fontSize: '13.5px' }}
                  href={och.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  offcampushub.ng ↗
                </a>
              </div>
            </div>
          </article>
        )}

        {news && (
          <article className="card">
            <div className="tab" style={{ background: 'var(--peri)' }}>
              <span>ai &amp; ml · research</span>
              <span className="dots" aria-hidden="true">
                <i></i>
                <i></i>
                <i></i>
              </span>
            </div>
            <div className="body">
              <h3>{news.title}</h3>
              <p>
                mT5 fine-tuned with LoRA for topic classification &amp; headline generation on Hausa,
                Igbo, Yoruba, and Nigerian Pidgin news — built at the DSN AI Bootcamp.
              </p>
              <ul className="stacklines">
                <li>
                  ← the model <span>· mT5-small + LoRA adapters</span>
                </li>
                <li>
                  ← the constraint <span>· sub-1B params, single GPU</span>
                </li>
                <li>
                  ← the save <span>· fixed a multi-task collapse by splitting models</span>
                </li>
              </ul>
              <div className="foot">
                <span className="badge" style={{ background: 'var(--yellow)' }}>
                  74.86% accuracy
                </span>
                <span className="spacer"></span>
                <span className="badge">4 Nigerian languages</span>
              </div>
            </div>
          </article>
        )}
      </div>

      <div className="minis">
        {commitment && (
          <article className="mini">
            <h4>
              <a href={commitment.liveUrl} target="_blank" rel="noopener noreferrer">
                {commitment.title}
              </a>
            </h4>
            <p>
              Connect GitHub, get a shareable personality readout of your commit history — streaks,
              peak hours, your developer archetype.
            </p>
            <a
              className="badge"
              style={{ background: 'var(--coral)', color: '#1A1410' }}
              href={commitment.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              judges your commits ↗
            </a>
          </article>
        )}
        {jobBoard && (
          <article className="mini">
            <h4>{jobBoard.title}</h4>
            <p>Backend internship task at CodeAlpha — postings, applications &amp; admin, end to end.</p>
            <span className="badge" style={{ background: 'var(--pink)', color: '#1A1410' }}>
              Node · Express · MongoDB
            </span>
          </article>
        )}
      </div>
    </section>
  );
};
