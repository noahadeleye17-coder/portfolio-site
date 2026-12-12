import { ArrowUp } from "lucide-react";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import photo from "./Assets/noah.jpg";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
export default function App() {
  const [open, setOpen] = useState(false);
  return (
    <div
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          document.getElementById("menu")?.focus();
        }
      }}
    >
      <svg
        width="0"
        height="0"
        style={{ position: "absolute" }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <symbol id="out" viewBox="0 0 24 24">
            <path
              d="M5 19 19 5M5 5h14v14"
              stroke="currentColor"
              strokeWidth="2.5"
              fill="none"
            />
          </symbol>
          <symbol id="download" viewBox="0 0 24 24">
            <path
              d="M12 2v13m-6-6 6 6 6-6M3 15v6h18v-6"
              stroke="currentColor"
              strokeWidth="2.2"
              fill="none"
            />
          </symbol>
        </defs>
      </svg>
      <div className="top">
        <header>
          <a href="#top" className="flex brand">
            <b></b>Noah Adeleye
          </a>
          <nav
            id="nav"
            className={open ? "open" : ""}
            onClick={() => setOpen(false)}
          >
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="btn" href="mailto:noahadeleye17@gmail.com">
            Say hi{" "}
            <svg width="17" height="17">
              <use href="#out" />
            </svg>
          </a>
          <button
            id="menu"
            aria-label="Toggle navigation"
            onClick={() => {
              setOpen(!open);
              if (!open)
                requestAnimationFrame(() =>
                  document.querySelector<HTMLAnchorElement>("#nav a")?.focus(),
                );
            }}
            aria-expanded={open}
            aria-controls="nav"
          >
            <svg width="25" height="19">
              <path
                d="M1 3h23M1 10h23M1 17h23"
                stroke="currentColor"
                strokeWidth="2.5"
              />
            </svg>
          </button>
        </header>
        <div className="hero wrap">
          <div>
            <div className="status flex">
              <i></i>Available for internships & freelance
            </div>
            <div className="hello">
              Hey there, I’m
              <svg
                width="40"
                height="34"
                fill="none"
                stroke="#fa623b"
                strokeWidth="4"
                strokeLinecap="round"
              >
                <path d="M3 22 9 4m4 21L27 9M20 31l16-5" />
              </svg>
            </div>
            <h1>
              Noah
              <br />
              <span>
                Adeleye<b>.</b>
                <svg viewBox="0 0 500 35" preserveAspectRatio="none">
                  <path
                    d="M5 26Q166 -4 490 11Q499 18 489 23Q200 15 9 35Z"
                    fill="#ffcf38"
                  />
                </svg>
              </span>
            </h1>
            <p className="bio">
              <strong>Full-stack developer & product builder</strong> in Lagos,
              Nigeria. I build responsive interfaces and the APIs behind them.
            </p>
            <div className="actions">
              <a href="#work" className="btn black">
                See my work{" "}
                <svg
                  width="18"
                  height="18"
                  style={{ transform: "rotate(135deg)" }}
                >
                  <use href="#out" />
                </svg>
              </a>
              <a
                className="btn white"
                href="/Noah-Adeleye-CV.pdf?v=8a6bdc27"
                download="Noah-Adeleye-CV.pdf"
              >
                Download CV{" "}
                <svg width="18" height="18">
                  <use href="#download" />
                </svg>
              </a>
              <a className="text" href="https://github.com/noahadeleye17-coder">
                GitHub{" "}
                <svg width="16" height="16">
                  <use href="#out" />
                </svg>
              </a>
            </div>
          </div>
          <figure>
            <div className="paper">
              <img width="400" height="400" src={photo} alt="Noah Adeleye" />
              me, probably debugging
            </div>
            <div className="tape"></div>
            <svg className="smile" viewBox="0 0 120 120">
              <circle
                cx="60"
                cy="60"
                r="56"
                fill="#ffce35"
                stroke="#161410"
                strokeWidth="3"
              />
              <g fill="#161410">
                <ellipse cx="45" cy="45" rx="5" ry="12" />
                <ellipse cx="75" cy="45" rx="5" ry="12" />
              </g>
              <path
                d="M26 66Q58 119 94 66M20 71l12-10m56 0 12 10"
                fill="none"
                stroke="#161410"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
            <svg className="star" viewBox="0 0 100 100">
              <path
                d="M45 3 57 34 89 14 69 45 98 56 65 61 76 97 50 73 27 97 34 64 2 68 30 48 5 24 39 35Z"
                fill="#fa663f"
                stroke="#1c1a16"
                strokeWidth="3"
                strokeLinejoin="round"
              />
            </svg>
            <div className="note">
              Lagos, Nigeria{" "}
              <svg
                viewBox="0 0 80 75"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              >
                <path d="M3 68Q74 67 64 7M51 25 64 5 77 22" />
              </svg>
            </div>
          </figure>
        </div>
      </div>
      <Skills />
      <main>
        <Projects />
        <div className="lower">
          <section className="wrap split" id="about">
            <div>
              <span className="label">02 / a little context</span>
              <h2>About me.</h2>
            </div>
            <div className="story">
              <p>
                Finding a room near my university meant jumping between WhatsApp
                groups, chasing details and hoping the listing was still
                available. I built{" "}
                <a href="https://offcampushub.ng">Off-Campus Hub</a> to put
                listings and roommate matching in one place.
              </p>
              <p>
                That’s how I like to work. I start with a problem I know and
                build both sides of the product, from the database to the
                screen.
              </p>
              <p>
                I study Computer and Information Systems at the Federal
                University of Technology, Akure. Outside class, I co-lead
                workshops for our campus developer community. I also worked on
                backend services at Markelo.
              </p>
            </div>
          </section>
          <section className="wrap split" id="experience">
            <div>
              <span className="label">03 / the road so far</span>
              <h2>Experience.</h2>
            </div>
            <div className="timeline">
              <div className="job">
                <div className="between">
                  <strong>Markelo</strong>
                  <small>Oct 2026 — Dec 2026</small>
                </div>
                <b>Backend Engineer</b>
                <p>
                  I built and maintained REST APIs and worked with frontend and
                  product teams to ship features.
                </p>
              </div>
              <div className="job">
                <div className="between">
                  <strong>GDG on Campus, FUTA</strong>
                  <small>Jul 2026 — Present</small>
                </div>
                <b>Co-Technical Lead</b>
                <p>
                  I co-lead bootcamps and teach software development and
                  computer science fundamentals.
                </p>
              </div>
              <div className="job">
                <div className="between">
                  <strong>Off-Campus Hub</strong>
                  <small>Oct 2025 — Present</small>
                </div>
                <b>Founder & Solo Developer</b>
                <p>
                  I designed, built and deployed a housing platform for FUTA
                  students, including a tool that turns landlords’ WhatsApp
                  messages into listing data.
                </p>
              </div>
            </div>
          </section>
          <div>
            <section className="wrap end" id="contact">
              <span className="label">04 / get in touch</span>
              <h2>What are you building?</h2>
              <div className="actions">
                <a className="btn" href="mailto:noahadeleye17@gmail.com">
                  noahadeleye17@gmail.com{" "}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
                <a
                  className="text"
                  href="https://www.linkedin.com/in/noah-adeleye/"
                >
                  LinkedIn <ArrowUpRight size={18} aria-hidden="true" />
                </a>
                <a
                  className="text"
                  href="https://github.com/noahadeleye17-coder"
                >
                  GitHub <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </div>
            </section>
            <footer className="wrap between">
              <span>© 2026 Noah Adeleye</span>
              <a href="#top">
                Back to top <ArrowUp size={18} aria-hidden="true" />
              </a>
            </footer>
          </div>
        </div>
      </main>
    </div>
  );
}
