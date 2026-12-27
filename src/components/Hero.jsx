import { useEffect, useState } from "react";
import { FaGithub, FaLinkedinIn, FaInstagram, FaPinterestP, FaChevronDown } from "react-icons/fa";
import { MdOutlineMail } from "react-icons/md";
import useInView from "../hooks/useInView";
import heroArt from "../assets/hero-illustration.png";
import "../styles/reveal.css";
import "./Hero.css";

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/DhanalakshmiM22004", Icon: FaGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/dhanalakshmi-maran-011332292", Icon: FaLinkedinIn },
  { label: "Instagram", href: "https://www.instagram.com/dhanalakshmi_m_71022", Icon: FaInstagram },
  { label: "Email", href: "mailto:dhanalakshmi@gmail.com", Icon: MdOutlineMail },
  { label: "Pinterest", href: "https://pin.it/2SMiLJ3ip", Icon: FaPinterestP },
];

const ROLES = ["Developer", "Designer"];

// Only this word changes: the old one slides out to the left,
// the new one slides in from the right.
function RotatingRole() {
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    let swap;
    const timer = setInterval(() => {
      setLeaving(true);
      swap = setTimeout(() => {
        setIndex((i) => (i + 1) % ROLES.length);
        setLeaving(false);
      }, 450);
    }, 2800);
    return () => {
      clearInterval(timer);
      clearTimeout(swap);
    };
  }, []);

  return (
    <span className="role-slot">
      {/* invisible copies hold the space of the widest word */}
      {ROLES.map((word) => (
        <span key={word} className="role-sizer" aria-hidden="true">{word}</span>
      ))}
      <span key={index} className={`role silver ${leaving ? "is-leaving" : "is-entering"}`}>
        {ROLES[index]}
      </span>
    </span>
  );
}

export default function Hero() {
  const [ref, shown] = useInView(0.2);

  return (
    <section id="home" ref={ref} className={`hero ${shown ? "in-view" : ""}`}>
      <div className="hero__content">
        <p className="hero__hi rv-left" style={{ "--i": 0 }}>Hi, I AM</p>
        <h1 className="hero__title rv-left" style={{ "--i": 1 }}>
          Dhanalakshmi Maran
          <br />
          <span className="hero__role-line">
            &amp; I AM{" "}
            <span className="web-role">
              <span className="silver web">Web</span>
              <RotatingRole />
            </span>
          </span>
        </h1>
        <p className="hero__text rv-left" style={{ "--i": 2 }}>
          Driven by a passion for web development and emerging technologies, I am
          committed to applying my skills to impactful projects and advancing my
          career in the tech industry.
        </p>

        <div className="hero__actions rv-left" style={{ "--i": 3 }}>
          <a href="#projects" className="btn btn--primary">View My Projects <span aria-hidden="true">&rarr;</span></a>
          <a href="#contact" className="btn btn--outline">Contact Me</a>
        </div>

        <ul className="hero__socials rv-left" style={{ "--i": 4 }}>
          {SOCIALS.map(({ label, href, Icon }) => (
            <li key={label}>
              <a href={href} aria-label={label} target="_blank" rel="noreferrer">
                <Icon />
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* the picture fades in (and out when you scroll away); no sideways movement */}
      <div className="hero__art">
        <div className="hero__art-inner rv-zoom" style={{ "--i": 3 }}>
          <img
            src={heroArt}
            alt="Laptop showing a code symbol next to a small plant"
            width="1308"
            height="840"
          />
        </div>
      </div>

      <a href="#about" className="hero__scroll" aria-label="Scroll to About">
        <FaChevronDown />
      </a>
    </section>
  );
}
