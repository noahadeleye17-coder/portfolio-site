import React, { useState } from 'react';
import { Webhook, Brain, KeyRound, LucideIcon } from 'lucide-react';

type ToolCategory = 'frontend' | 'backend' | 'ai' | 'ship';

interface Tool {
  name: string;
  cat: ToolCategory;
  note: string;
  /** Sticker color key; undefined = plain card */
  c?: 'y' | 'm' | 'p' | 'b' | 'c';
  /** Simple Icons slug for the real brand mark */
  slug?: string;
  /** Lucide fallback for tools without a brand icon */
  Icon?: LucideIcon;
}

const TOOLS: Tool[] = [
  { name: 'JavaScript', cat: 'frontend', c: 'y', note: 'everything starts here', slug: 'javascript' },
  { name: 'TypeScript', cat: 'frontend', note: 'Commitment Issues', slug: 'typescript' },
  { name: 'React', cat: 'frontend', c: 'm', note: 'this very site', slug: 'react' },
  { name: 'Next.js', cat: 'frontend', note: 'Commitment Issues', slug: 'nextdotjs' },
  { name: 'HTML & CSS', cat: 'frontend', note: 'Off-Campus Hub', slug: 'html5' },
  { name: 'Tailwind CSS', cat: 'frontend', c: 'p', note: 'this very site', slug: 'tailwindcss' },
  { name: 'Leaflet', cat: 'frontend', note: 'Off-Campus Hub maps', slug: 'leaflet' },
  { name: 'Node.js', cat: 'backend', c: 'b', note: 'Off-Campus Hub api', slug: 'nodedotjs' },
  { name: 'Express', cat: 'backend', note: 'Off-Campus Hub api', slug: 'express' },
  { name: 'MongoDB', cat: 'backend', c: 'y', note: 'Off-Campus Hub data', slug: 'mongodb' },
  { name: 'Mongoose', cat: 'backend', note: 'schemas that behave', slug: 'mongoose' },
  { name: 'REST APIs', cat: 'backend', c: 'm', note: 'Markelo, daily', Icon: Webhook },
  { name: 'JWT & OAuth', cat: 'backend', note: 'Off-Campus Hub auth', Icon: KeyRound },
  { name: 'Cloudinary', cat: 'backend', note: 'Off-Campus Hub media', slug: 'cloudinary' },
  { name: 'Python', cat: 'ai', c: 'c', note: 'the news classifier', slug: 'python' },
  { name: 'mT5 + LoRA', cat: 'ai', note: '74.86% accuracy', Icon: Brain },
  { name: 'Gemini API', cat: 'ai', c: 'b', note: 'Off-Campus Hub admin tools', slug: 'googlegemini' },
  { name: 'Kaggle GPUs', cat: 'ai', note: 'where the models trained', slug: 'kaggle' },
  { name: 'Git & GitHub', cat: 'ship', c: 'p', note: 'every single day', slug: 'github' },
  { name: 'Render', cat: 'ship', note: 'Off-Campus Hub lives here', slug: 'render' },
  { name: 'Vercel', cat: 'ship', note: 'Commitment Issues lives here', slug: 'vercel' },
  { name: 'Capacitor', cat: 'ship', c: 'm', note: 'Off-Campus Hub → Play Store', slug: 'capacitor' },
  { name: 'Sharp', cat: 'ship', note: 'image pipeline', slug: 'sharp' },
];

const TABS: { cat: ToolCategory | 'all'; label: string }[] = [
  { cat: 'all', label: 'everything' },
  { cat: 'frontend', label: 'frontend' },
  { cat: 'backend', label: 'backend & data' },
  { cat: 'ai', label: 'ai & ml' },
  { cat: 'ship', label: 'shipping' },
];

/** Brand marks come from Simple Icons, tinted to the site's ink color. */
const ToolIcon: React.FC<{ tool: Tool }> = ({ tool }) => {
  if (tool.slug) {
    return (
      <img
        className="tool-ic"
        src={`https://cdn.simpleicons.org/${tool.slug}/1A1410`}
        alt=""
        width={17}
        height={17}
        loading="lazy"
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
      />
    );
  }
  if (tool.Icon) {
    const Icon = tool.Icon;
    return <Icon className="ic" aria-hidden="true" />;
  }
  return null;
};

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
            <ToolIcon tool={tool} />
            {tool.name}
          </button>
        ))}
      </div>
    </section>
  );
};
