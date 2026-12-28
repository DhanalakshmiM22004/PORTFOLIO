import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FaChevronLeft, FaChevronRight, FaTimes, FaExpand } from "react-icons/fa";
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

// Change "title" to the real certificate name if you like.
const CERTIFICATES = [
  { title: "Certificate 1", image: cert1 },
  { title: "Certificate 2", image: cert2 },
  { title: "Certificate 3", image: cert3 },
  { title: "Certificate 4", image: cert4 },
  { title: "Certificate 5", image: cert5 },
  { title: "Certificate 6", image: cert6 },
];

export default function Certificates() {
  const [ref, shown] = useInView(0.2);
  const [open, setOpen] = useState(null); // index of the certificate shown full-size
  const touchStart = useRef(null);
  const total = CERTIFICATES.length;
  const step = (d) => setOpen((i) => (i + d + total) % total);
  const active = open !== null ? CERTIFICATES[open] : null;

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
  const onTouchEnd = (e) => {
    if (touchStart.current === null) return;
    const moved = e.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(moved) > 40) step(moved < 0 ? 1 : -1);
    touchStart.current = null;
  };

  return (
    <section id="certificate" ref={ref} className={`certs ${shown ? "in-view" : ""}`}>
      <SectionHeading
        title="CERTIFICATION"
        subtitle="Verified achievements demonstrating expertise across development technologies and tools."
      />

      <ul className="certs__grid">
        {CERTIFICATES.map(({ title, image }, i) => (
          <li key={title} className="rv-up" style={{ "--i": (i % 3) + 2 }}>
            <button type="button" className="cert" onClick={() => setOpen(i)} aria-label={`View ${title} full size`}>
              <span className="cert__image"><SkeletonImage src={image} alt={title} /></span>
              <span className="cert__bar">
                <span>{title}</span>
                <span className="cert__view"><FaExpand aria-hidden="true" /><span>View</span></span>
              </span>
            </button>
          </li>
        ))}
      </ul>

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
            onTouchEnd={onTouchEnd}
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
