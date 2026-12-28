import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FaChevronLeft, FaChevronRight, FaTimes, FaArrowRight } from "react-icons/fa";
import useInView from "../hooks/useInView";
import SectionHeading from "./SectionHeading";
import SkeletonImage from "./SkeletonImage";
import "../styles/reveal.css";
import "./Certificates.css";
import cert1 from "../assets/certificates/Certificate 1.jpg";
import cert2 from "../assets/certificates/Certificate 2.jpg";
import cert3 from "../assets/certificates/Certificate 3.jpg";
import cert4 from "../assets/certificates/Certificate 4.jpg";
import cert5 from "../assets/certificates/Certificate 5.jpg";
import cert6 from "../assets/certificates/Certificate 6.jpg";

// Title and short line shown on each card (in the same order as the pictures).
const CERTIFICATES = [
  {
    title: "Building Modern Web Applications with MERN Stack",
    text: "Completed full-stack web development training under the EY, AICTE & Edunet Foundation Next Gen Employability Program (2024–25).",
    image: cert1,
  },
  {
    title: "MongoDB Database Admin Path (Self-Managed)",
    text: "Earned certification in managing and maintaining self-hosted MongoDB databases through SmartBridge in March 2025.",
    image: cert2,
  },
  {
    title: "Web Development Internship",
    text: "Completed an intensive web development internship at ISO-certified DLK Career Development in July 2024.",
    image: cert3,
  },
  {
    title: "Front End Development – HTML",
    text: "Learned core front-end web structure and HTML fundamentals from Great Learning Academy in August 2024.",
    image: cert4,
  },
  {
    title: "MongoDB Node.js Developer Path",
    text: "Built practical skills integrating MongoDB with Node.js applications through SmartBridge in September 2024.",
    image: cert5,
  },
  {
    title: "Dreams of Skill Development",
    text: "Completed a skill development course conducted by the Department of Computer Science at Dr. MGR – Janaki College (2023–24).",
    image: cert6,
  },
];

const perViewNow = () => (window.innerWidth >= 900 ? 3 : window.innerWidth >= 600 ? 2 : 1);

export default function Certificates() {
  const [perView, setPerView] = useState(perViewNow);
  const [page, setPage] = useState(0);
  const [ref, shown] = useInView(0.2);
  const [open, setOpen] = useState(null); // index of the certificate shown full-size
  const touchStart = useRef(null);
  const total = CERTIFICATES.length;
  const step = (d) => setOpen((i) => (i + d + total) % total);
  const active = open !== null ? CERTIFICATES[open] : null;

  useEffect(() => {
    const onResize = () => setPerView(perViewNow());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const pages = Math.ceil(total / perView);
  const current = Math.min(page, pages - 1);
  const goPage = (p) => setPage((p + pages) % pages); // wraps around

  // viewer: Esc closes, arrow keys move, page scroll is locked
  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // swipe left / right on phones
  const onTouchStart = (e) => { touchStart.current = e.touches[0].clientX; };
  const swipeEnd = (e, move) => {
    if (touchStart.current === null) return;
    const moved = e.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(moved) > 40) move(moved < 0 ? 1 : -1);
    touchStart.current = null;
  };

  return (
    <section id="certificate" ref={ref} className={`certs ${shown ? "in-view" : ""}`}>
      <SectionHeading
        title="CERTIFICATION"
        subtitle="Verified achievements demonstrating expertise across development technologies and tools."
      />

      <div className="certs__viewport" onTouchStart={onTouchStart} onTouchEnd={(e) => swipeEnd(e, (d) => goPage(current + d))}>
        {/* one page = the row width plus one gap */}
        <ul className="certs__track" style={{ transform: `translateX(calc(${current} * -1 * (100% + 22px)))` }}>
          {CERTIFICATES.map(({ title, text, image }, i) => {
            const onPage = Math.floor(i / perView) === current;
            return (
              <li key={title} className="certs__slot" aria-hidden={!onPage}>
                <div className="certs__reveal rv-up" style={{ "--i": (i % perView) + 2 }}>
                  <button type="button" className="ccard" tabIndex={onPage ? 0 : -1} onClick={() => setOpen(i)}>
                    <span className="ccard__media">
                      <span className="ccard__image"><SkeletonImage src={image} alt={title} /></span>
                    </span>
                    <span className="ccard__body">
                      <span className="ccard__title">{title}</span>
                      <span className="ccard__text">{text}</span>
                      <span className="ccard__link">View Certificate <FaArrowRight aria-hidden="true" /></span>
                    </span>
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="certs__nav">
        <div className="certs__dots">
          {Array.from({ length: pages }, (_, p) => (
            <button
              type="button"
              key={p}
              aria-label={`Show page ${p + 1}`}
              aria-current={p === current}
              className={p === current ? "is-active" : ""}
              onClick={() => goPage(p)}
            />
          ))}
        </div>
      </div>

      {/* rendered on <body> so the navbar can never cover the buttons */}
      {active && createPortal(
        <div className="viewer" role="dialog" aria-modal="true" aria-label={active.title} onClick={() => setOpen(null)}>
          <button type="button" className="viewer__close" onClick={() => setOpen(null)}>
            <FaTimes aria-hidden="true" /> Close
          </button>

          <img
            className="viewer__img"
            src={active.image}
            alt={active.title}
            onClick={(e) => e.stopPropagation()}
            onTouchStart={onTouchStart}
            onTouchEnd={(e) => swipeEnd(e, step)}
          />

          <div className="viewer__bar" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="viewer__btn" onClick={() => step(-1)}>
              <FaChevronLeft aria-hidden="true" /> Previous
            </button>
            <span className="viewer__count">{open + 1} / {total}</span>
            <button type="button" className="viewer__btn viewer__btn--next" onClick={() => step(1)}>
              Next <FaChevronRight aria-hidden="true" />
            </button>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}
