import React, { useState } from 'react';

type ToolCategory = 'frontend' | 'backend' | 'ai' | 'ship';

interface Tool {
  name: string;
  cat: ToolCategory;
  note: string;
  /** Sticker color key; undefined = plain card */
  c?: 'y' | 'm' | 'p' | 'b' | 'c';
}

const TOOLS: Tool[] = [
  { name: 'JavaScript', cat: 'frontend', c: 'y', note: 'everything starts here' },
  { name: 'TypeScript', cat: 'frontend', note: 'Commitment Issues' },
  { name: 'React', cat: 'frontend', c: 'm', note: 'this very site' },
  { name: 'Next.js', cat: 'frontend', note: 'Commitment Issues' },
  { name: 'HTML & CSS', cat: 'frontend', note: 'Off-Campus Hub' },
  { name: 'Tailwind CSS', cat: 'frontend', c: 'p', note: 'this very site' },
  { name: 'Leaflet', cat: 'frontend', note: 'Off-Campus Hub maps' },
  { name: 'Node.js', cat: 'backend', c: 'b', note: 'Off-Campus Hub api' },
  { name: 'Express', cat: 'backend', note: 'Off-Campus Hub api' },
  { name: 'MongoDB', cat: 'backend', c: 'y', note: 'Off-Campus Hub data' },
  { name: 'Mongoose', cat: 'backend', note: 'schemas that behave' },
  { name: 'REST APIs', cat: 'backend', c: 'm', note: 'Markelo, daily' },
  { name: 'JWT & OAuth', cat: 'backend', note: 'Off-Campus Hub auth' },
  { name: 'Cloudinary', cat: 'backend', note: 'Off-Campus Hub media' },
  { name: 'Python', cat: 'ai', c: 'c', note: 'the news classifier' },
  { name: 'mT5 + LoRA', cat: 'ai', note: '74.86% accuracy' },
  { name: 'Gemini API', cat: 'ai', c: 'b', note: 'Off-Campus Hub admin tools' },
  { name: 'Kaggle GPUs', cat: 'ai', note: 'where the models trained' },
  { name: 'Git & GitHub', cat: 'ship', c: 'p', note: 'every single day' },
  { name: 'Render', cat: 'ship', note: 'Off-Campus Hub lives here' },
  { name: 'Vercel', cat: 'ship', note: 'Commitment Issues lives here' },
  { name: 'Capacitor', cat: 'ship', c: 'm', note: 'Off-Campus Hub → Play Store' },
  { name: 'Sharp', cat: 'ship', note: 'image pipeline' },
];

const TABS: { cat: ToolCategory | 'all'; label: string }[] = [
  { cat: 'all', label: 'everything' },
  { cat: 'frontend', label: 'frontend' },
  { cat: 'backend', label: 'backend & data' },
  { cat: 'ai', label: 'ai & ml' },
  { cat: 'ship', label: 'shipping' },
];

export const Toolbox: React.FC = () => {
  const [activeCat, setActiveCat] = useState<ToolCategory | 'all'>('all');

  const visible = activeCat === 'all' ? TOOLS : TOOLS.filter((t) => t.cat === activeCat);

  const poke = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = e.currentTarget;
    el.classList.remove('pop');
    // Force a reflow so the animation restarts
    void el.offsetWidth;
    el.classList.add('pop');
  };

  return (
    <section id="toolbox">
      <div className="section-head">
        <span className="label">the toolbox</span>
        <h2>What I build with.</h2>
      </div>
      <p className="section-sub">Hover a sticker to see where I&apos;ve used it. Poke one if you must.</p>
      <div className="tabsrow" role="tablist" aria-label="Filter tools">
        {TABS.map((tab) => (
          <button
            key={tab.cat}
            type="button"
            role="tab"
            aria-selected={activeCat === tab.cat}
            className={`tab-btn${activeCat === tab.cat ? ' active' : ''}`}
            onClick={() => setActiveCat(tab.cat)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {/* key remounts the grid on tab change so the stickers pop back in */}
      <div className="toolgrid" key={activeCat}>
        {visible.map((tool) => (
          <button
            key={tool.name}
            type="button"
            className="tool"
            data-c={tool.c}
            data-note={tool.note}
            onClick={poke}
          >
            {tool.name}
          </button>
        ))}
      </div>
    </section>
  );
};
