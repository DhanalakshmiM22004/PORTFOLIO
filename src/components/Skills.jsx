import { useEffect, useState } from "react";
import { FaStar, FaRegLightbulb, FaRegCommentDots, FaUsers, FaSyncAlt, FaRegClock } from "react-icons/fa";
import useInView from "../hooks/useInView";
import SectionHeading from "./SectionHeading";
import "../styles/reveal.css";
import "./Skills.css";

const SKILLS = [
  { name: "UI / UX", level: 70 },
  { name: "HTML", level: 90 },
  { name: "CSS", level: 80 },
  { name: "Bootstrap", level: 75 },
  { name: "JavaScript", level: 60 },
  { name: "React", level: 55 },
  { name: "Node.js", level: 35 },
  { name: "MongoDB", level: 40 },
];

const SOFT_SKILLS = [
  { name: "Problem Solving", Icon: FaRegLightbulb },
  { name: "Communication", Icon: FaRegCommentDots },
  { name: "Team Collaboration", Icon: FaUsers },
  { name: "Adaptability", Icon: FaSyncAlt },
  { name: "Time Management", Icon: FaRegClock },
];

// radar geometry (SVG units)
const CX = 240;
const CY = 230;
const R = 150;
const LABEL_R = 178;
const N = SKILLS.length;
const angle = (i) => -Math.PI / 2 + (i * 2 * Math.PI) / N;
const point = (i, r) => [CX + r * Math.cos(angle(i)), CY + r * Math.sin(angle(i))];
const toPoints = (pts) => pts.map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" ");
const ringPoints = (pct) => toPoints(SKILLS.map((_, i) => point(i, (R * pct) / 100)));

export default function Skills() {
  const [ref, shown] = useInView(0.25);
  const [progress, setProgress] = useState(0); // 0 -> 1 drives the radar and the bars
  const [active, setActive] = useState(null);

  // Radar grows and bars fill each time the section scrolls into view
  useEffect(() => {
    if (!shown) {
      setProgress(0);
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }
    let frame;
    const start = performance.now() + 350;
    const duration = 1500;
    const tick = (now) => {
      const t = Math.min(Math.max((now - start) / duration, 0), 1);
      setProgress(1 - Math.pow(1 - t, 3));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [shown]);

  const dataPoints = SKILLS.map((s, i) => point(i, (R * s.level * progress) / 100));

  return (
    <section id="skills" ref={ref} className={`skills ${shown ? "in-view" : ""}`}>
      <SectionHeading
        title="SKILLS"
        subtitle="Combining creativity and logic to transform ideas into functional and aesthetic web interfaces."
      />

      <div className="skills__layout">
        {/* technical skills: radar + bars */}
        <div className="skills__panel rv" style={{ "--i": 2 }}>
          <svg className="radar" viewBox="0 0 480 460" role="img" aria-label="Radar chart of my skill levels">
            {[25, 50, 75, 100].map((pct) => (
              <polygon key={pct} className="radar__ring" points={ringPoints(pct)} />
            ))}
            {SKILLS.map((_, i) => {
              const [x, y] = point(i, R);
              return <line key={i} className="radar__axis" x1={CX} y1={CY} x2={x} y2={y} />;
            })}
            <polygon className="radar__shape" points={toPoints(dataPoints)} />
            {dataPoints.map(([x, y], i) => (
              <circle
                key={SKILLS[i].name}
                className={`radar__dot ${active === i ? "is-active" : ""}`}
                cx={x}
                cy={y}
                r={active === i ? 7 : 4.5}
              />
            ))}
            {SKILLS.map((s, i) => {
              const [x, y] = point(i, LABEL_R);
              const anchor = x < CX - 4 ? "end" : x > CX + 4 ? "start" : "middle";
              const dy = y < CY - 4 ? -2 : y > CY + 4 ? 12 : 5;
              return (
                <text
                  key={s.name}
                  className={`radar__label ${active === i ? "is-active" : ""}`}
                  x={x}
                  y={y + dy}
                  textAnchor={anchor}
                >
                  {s.name}
                </text>
              );
            })}
          </svg>

          <ul className="levels">
            {SKILLS.map(({ name, level }, i) => (
              <li
                key={name}
                className={`levels__row ${active === i ? "is-active" : ""}`}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
              >
                <span className="levels__name">{name}</span>
                <span className="levels__track">
                  <span className="levels__fill" style={{ width: `${level * progress}%` }} />
                </span>
                <span className="levels__num">{Math.round(level * progress)}%</span>
              </li>
            ))}
          </ul>
        </div>

        {/* soft skills: icons pop in one after another */}
        <aside className="soft rv" style={{ "--i": 3 }}>
          <h3 className="soft__title"><FaStar aria-hidden="true" /> Soft Skills</h3>
          <ul className="soft__list">
            {SOFT_SKILLS.map(({ name, Icon }, i) => (
              <li key={name} className="soft__item" style={{ "--n": i }}>
                <span className="soft__icon"><Icon aria-hidden="true" /></span>
                <span className="soft__name">{name}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
