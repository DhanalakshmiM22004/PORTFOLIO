import { FaGraduationCap, FaMapMarkerAlt, FaCode } from "react-icons/fa";
import useInView from "../hooks/useInView";
import aboutPhoto from "../assets/about-photo.jpg";
import "../styles/reveal.css";
import "./About.css";

const FACTS = [
  { Icon: FaGraduationCap, text: "B.Sc. Computer Science" },
  { Icon: FaCode, text: "MERN Stack & Web Development" },
  { Icon: FaMapMarkerAlt, text: "Chennai, India" },
];

export default function About() {
  const [ref, shown] = useInView(0.3);

  return (
    <section id="about" ref={ref} className={`about ${shown ? "in-view" : ""}`}>
      {/* the card slides in from the left, then its contents rise one by one */}
      <div className="about__card rv-left" style={{ "--i": 0 }}>
        <div className="about__photo rv" style={{ "--i": 2 }}>
          <img src={aboutPhoto} alt="Laptop on a desk next to a small plant" width="369" height="255" />
          <span className="about__badge"><FaCode aria-hidden="true" /> Web Developer</span>
        </div>

        <div className="about__main">
          <p className="about__label rv" style={{ "--i": 2 }}>
            <span className="about__bar" aria-hidden="true" />
            ABOUT ME
          </p>
          <h2 className="about__title rv" style={{ "--i": 3 }}>
            Beyond Code, <span className="silver">Into Creativity</span>
          </h2>
          <div className="about__text rv" style={{ "--i": 4 }}>
            <p>
              Computer Science graduate from Dr. M.G.R. Janaki College with MERN
              Stack internship experience. I enjoy building responsive,
              user-friendly web applications that turn ideas into clean,
              interactive interfaces. I love learning new technologies and
              improving my skills to create modern, efficient and scalable
              solutions.
            </p>
          </div>

          <ul className="about__facts rv" style={{ "--i": 5 }}>
            {FACTS.map(({ Icon, text }) => (
              <li key={text}>
                <Icon aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>

          <div className="about__actions rv" style={{ "--i": 6 }}>
            <a href="#skills" className="about__btn about__btn--solid">
              Learn More <span aria-hidden="true">&rarr;</span>
            </a>
            <a href="#contact" className="about__btn">Contact Me</a>
          </div>
        </div>
      </div>
    </section>
  );
}
