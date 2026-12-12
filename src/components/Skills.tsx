import { useState } from "react";
import { Pause, Play } from "lucide-react";
const skills = [
  "Node.js",
  "React",
  "TypeScript",
  "MongoDB",
  "Python",
  "Express",
  "JavaScript",
  "Next.js",
  "Go",
  "PostgreSQL",
  "Tailwind CSS",
  "Rust",
  "Dart",
  "Flutter",
  "C",
  "HTML",
  "CSS",
  "Git",
];
export default function Skills() {
  const [paused, pause] = useState(false);
  return (
    <div className="skills" aria-label="Languages and tools" role="region">
      <div className={"belt" + (paused ? " paused" : "")}>
        {[0, 1, 2].map((copy) => (
          <ul key={copy} aria-hidden={copy !== 0}>
            {skills.map((skill) => (
              <li key={skill}>
                {skill}
                <span aria-hidden="true">✳︎</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
      <button
        aria-label={paused ? "Resume scrolling" : "Pause scrolling"}
        onClick={() => pause(!paused)}
      >
        {paused ? <Play size={18} /> : <Pause size={18} />}
      </button>
    </div>
  );
}
