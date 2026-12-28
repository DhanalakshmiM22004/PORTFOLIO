import { FaGithub, FaExternalLinkAlt, FaTicketAlt, FaRobot, FaLeaf, FaBolt } from "react-icons/fa";
import useInView from "../hooks/useInView";
import SectionHeading from "./SectionHeading";
import SkeletonImage from "./SkeletonImage";
import "../styles/reveal.css";
import "./Projects.css";

// Screenshots: put your images in  src/assets/projects/  and name each one after its
// "shot" below (png, jpg, jpeg or webp), for example:  elyvora.png  ai-chatbot.jpg
// They are picked up automatically; a project without an image shows its icon instead.
const shots = import.meta.glob("../assets/projects/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}", { eager: true });
const shotFor = (name) => {
  const key = Object.keys(shots).find(
    (k) => k.split("/").pop().replace(/\.[^.]+$/, "").toLowerCase() === name.toLowerCase()
  );
  return key ? shots[key].default ?? shots[key] : null;
};

// >>> Your projects <<<
// shot: image file name (without extension).   github / live: paste a link, or "" to hide the button.
// The Live button is shown for every project that has a link.
const PROJECTS = [
  {
    title: "ELYVORAQ – Event Management System",
    subtitle: "Smart Event Management & Online Ticket Booking System",
    description:
      "Developed ELYVORAQ, a smart event management website that allows users to explore events, book tickets, and make secure online payments. Integrated features like QR ticket generation, AI event recommendations, and automated event reminders to improve the overall booking experience.",
    tech: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Razorpay API", "JWT Authentication"],
    type: "",
    Icon: FaTicketAlt,
    shot: "elyvora",
    github: "https://github.com/DhanalakshmiM22004/ELYVORA_EVENT",
    live: "https://elyvora-kcb4.onrender.com/",
  },
  {
    title: "MAD AI Chatbot – Conversational Intelligence",
    subtitle: "",
    description:
      "Collaborated with a college team to build an AI-powered chatbot featuring secure authentication, intelligent conversations, interactive mini-games, and engaging user experiences.",
    tech: ["HTML", "CSS", "JavaScript", "Python", "Node.js", "MongoDB", "Ollama (Llama 3.2)"],
    type: "College Team Project",
    Icon: FaRobot,
    shot: "ai-chatbot",
    github: "https://github.com/DhanalakshmiM22004/MAD_Chatbot_AI",
    live: "",
  },
  {
    title: "LiveNature E-Commerce Plant Store",
    subtitle: "",
    description:
      "Developed a full-stack plant shopping platform during my MERN Stack internship at Edunet Foundation. Provides a user-friendly experience for exploring plants and eco-friendly products.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    type: "Internship Project",
    Icon: FaLeaf,
    shot: "plant-store",
    github: "https://github.com/DhanalakshmiM22004/LiveNature",
    live: "https://livenature-plants.onrender.com/",
  },
  {
    title: "Voltix – Renewable Energy Website",
    subtitle: "",
    description:
      "Developed a responsive renewable energy website showcasing sustainable solutions, including solar plants, wind farms, battery storage, and green office projects. Focused on clean UI design and a user-friendly experience.",
    tech: ["React.js", "Tailwind CSS", "JavaScript", "Framer Motion", "Lucide React", "HTML5", "CSS3"],
    type: "",
    Icon: FaBolt,
    shot: "voltix",
    github: "https://github.com/DhanalakshmiM22004/Voltix_project-",
    live: "https://voltixproject-nine.vercel.app",
  },
];

// each card reveals by itself when it scrolls into view (works on phones too)
function ProjectCard({ project, index }) {
  const [ref, shown] = useInView(0.15);
  const { title, subtitle, description, tech, type, Icon, shot, github, live } = project;
  const image = shotFor(shot);

  return (
    <li ref={ref} className={`projects__item ${shown ? "in-view" : ""}`}>
      <div className="rv-up" style={{ "--i": index % 3 }}>
        <article className="project">
          <div className="project__media">
            {image ? (
              <SkeletonImage src={image} alt={`${title} screenshot`} />
            ) : (
              <div className="project__placeholder"><Icon aria-hidden="true" /></div>
            )}
          </div>

          <div className="project__body">
            {type && <span className="project__type">{type}</span>}
            <h3>{title}</h3>
            {subtitle && <p className="project__subtitle">{subtitle}</p>}
            <p>{description}</p>
            {tech.length > 0 && (
              <ul className="project__tech">
                {tech.map((t) => <li key={t}>{t}</li>)}
              </ul>
            )}
            {(live || github) && (
              <div className="project__links">
                {live && (
                  <a href={live} target="_blank" rel="noreferrer" className="project__btn project__btn--solid">
                    Live <FaExternalLinkAlt aria-hidden="true" />
                  </a>
                )}
                {github && (
                  <a href={github} target="_blank" rel="noreferrer" className="project__btn">
                    <FaGithub aria-hidden="true" /> GitHub
                  </a>
                )}
              </div>
            )}
          </div>
        </article>
      </div>
    </li>
  );
}

export default function Projects() {
  const [ref, shown] = useInView(0.2);

  return (
    <section id="projects" ref={ref} className={`projects ${shown ? "in-view" : ""}`}>
      <SectionHeading
        title="PROJECTS"
        subtitle="A selection of things I have built, from idea to working web application."
      />

      <ul className="projects__list">
        {PROJECTS.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </ul>
    </section>
  );
}
