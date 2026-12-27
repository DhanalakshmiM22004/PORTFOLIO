import { FaBriefcase, FaCheck } from "react-icons/fa";
import useInView from "../hooks/useInView";
import SectionHeading from "./SectionHeading";
import "../styles/reveal.css";
import "./Experience.css";

// Edit your experience here
const EXPERIENCE = {
  role: "Office Executive",
  company: "Arudra Engineers Pvt Ltd",
  period: "April 2026 – June 2026",
  points: [
    "Managed email correspondence",
    "Reviewed and processed incoming offers",
    "Prepared quotation / offer documents",
    "Maintained Excel-based records for tracking and reporting",
  ],
};

export default function Experience() {
  const [ref, shown] = useInView(0.3);

  return (
    <section id="experience" ref={ref} className={`experience ${shown ? "in-view" : ""}`}>
      {/* everything rises up from the bottom */}
      <div className="rv-up" style={{ "--i": 0 }}>
        <SectionHeading title="WORK EXPERIENCE" subtitle="Office Executive / 3 Months Experience" />
      </div>

      <div className="experience__card rv-up" style={{ "--i": 2 }}>
        <span className="experience__icon"><FaBriefcase aria-hidden="true" /></span>
        <div className="experience__info">
          <h3>{EXPERIENCE.role}</h3>
          <p>{EXPERIENCE.company}</p>
          <p>{EXPERIENCE.period}</p>
        </div>
        <ul className="experience__points">
          {EXPERIENCE.points.map((point) => (
            <li key={point}>
              <FaCheck aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
