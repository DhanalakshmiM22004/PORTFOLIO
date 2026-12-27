import { FaUniversity, FaRegCalendarAlt, FaCheck, FaCode, FaCog } from "react-icons/fa";
import { SiMongodb, SiExpress, SiReact, SiNodedotjs } from "react-icons/si";
import useInView from "../hooks/useInView";
import SectionHeading from "./SectionHeading";
import "../styles/reveal.css";
import "./Internships.css";

// icon: "mern" shows the four MERN logos, "web" shows a monitor with code
// >>> Edit your internships here <<<
const INTERNSHIPS = [
  {
    title: "MERN Stack Development Internship",
    org: "EduSkills",
    period: "Jun 2025 – Jul 2025 (1 Month)",
    description:
      "Gained hands-on experience in building full-stack web applications using MongoDB, Express.js, React.js and Node.js.",
    icon: "mern",
  },
  {
    title: "Web Development Internship",
    org: "Tech Solution Pvt Ltd",
    period: "Jun 2025 – Aug 2025 (3 Months)",
    description:
      "Worked on developing responsive websites and enhancing user experience with modern web technologies.",
    icon: "web",
  },
];

function Tile({ kind }) {
  if (kind === "mern") {
    return (
      <div className="intern__tile intern__tile--mern" aria-hidden="true">
        <SiMongodb style={{ color: "#47a248" }} />
        <SiExpress />
        <SiReact style={{ color: "#61dafb" }} />
        <SiNodedotjs style={{ color: "#68a063" }} />
      </div>
    );
  }
  return (
    <div className="intern__tile" aria-hidden="true">
      <span className="intern__monitor">
        <FaCode />
        <FaCog className="intern__gear" />
      </span>
    </div>
  );
}

export default function Internships() {
  const [ref, shown] = useInView(0.2);

  return (
    <section id="internships" ref={ref} className={`interns ${shown ? "in-view" : ""}`}>
      <SectionHeading
        title="INTERNSHIPS"
        subtitle="Hands-on experience in real-world projects and technologies"
      />

      <ul className="interns__list">
        {INTERNSHIPS.map(({ title, org, period, description, icon }, i) => (
          <li key={title} className="rv-up" style={{ "--i": i + 2 }}>
            <article className="intern">
              <Tile kind={icon} />

              <div className="intern__body">
                <h3>{title}</h3>
                <p className="intern__meta"><FaUniversity aria-hidden="true" /> {org}</p>
                <p className="intern__meta"><FaRegCalendarAlt aria-hidden="true" /> {period}</p>
                <p className="intern__desc">{description}</p>
                <span className="intern__status">
                  <span className="intern__tick"><FaCheck aria-hidden="true" /></span>
                  Completed
                </span>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
