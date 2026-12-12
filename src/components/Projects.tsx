import { ArrowRight } from "lucide-react";
import { ArrowUpRight } from "lucide-react";
import { useState, useRef } from "react";
import { projects } from "../data/projects";
const filters = ["All", ...new Set(projects.map((p) => p.category))];
export default function Projects() {
  const [category, filter] = useState("All");
  const [active, select] = useState(projects[0]);
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <section className="wrap" id="work">
      <span className="label">01 / portfolio</span>
      <div className="between">
        <h2>Selected work.</h2>
        <div className="filters" role="group" aria-label="Project filters">
          {filters.map((c) => (
            <button
              key={c}
              aria-pressed={category === c}
              onClick={() => filter(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      <div className="grid" aria-live="polite">
        {projects
          .filter((p) => category === "All" || p.category === category)
          .map((p) => (
            <button
              className="card"
              key={p.name}
              aria-haspopup="dialog"
              onClick={() => {
                select(p);
                dialog.current?.showModal();
                dialog.current?.scrollTo(0, 0);
              }}
            >
              <span
                className={
                  "cover " +
                  (p.image && !p.image.includes("offcampushub") ? "wide" : "")
                }
                style={{ background: p.color }}
              >
                {p.image ? (
                  <img loading="lazy" src={p.image} alt="" />
                ) : (
                  <span className="words">
                    <span>Hausa</span>
                    <span>Igbo</span>
                    <br />
                    <span>Yoruba</span>
                    <span>Pidgin</span>
                  </span>
                )}
              </span>
              <span className="inside">
                <span className="flex">
                  {p.tags.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </span>
                <span className="projectName">{p.name}</span>
                <span>{p.description}</span>
                <span className="text">
                  Read case study <ArrowRight size={18} aria-hidden="true" />
                </span>
              </span>
            </button>
          ))}
      </div>
      <dialog ref={dialog} aria-labelledby="title">
        <div className="between">
          <span className="label">Project notes</span>
          <button className="btn white" onClick={() => dialog.current?.close()}>
            Close ×
          </button>
        </div>
        <h3 id="title">{active.name}</h3>
        <p>
          <b>{active.tags.join(" · ")}</b>
        </p>
        <b>The challenge</b>
        <p>{active.problem}</p>
        <b>How it works</b>
        <p>{active.solution}</p>
        <div className="actions">
          {active.live && (
            <a className="btn" href={active.live}>
              Live site <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          )}
          {active.github && (
            <a className="btn white" href={active.github}>
              GitHub <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          )}
        </div>
      </dialog>
    </section>
  );
}
