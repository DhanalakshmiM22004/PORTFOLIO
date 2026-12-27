import { useEffect, useState } from "react";
import { FaChevronLeft, FaChevronRight, FaAward, FaTimes, FaSearchPlus } from "react-icons/fa";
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

// Your certificate list. To add one more: import it above, then add a line here.
const CERTIFICATES = [
  { title: "Certificate 1", image: cert1 },
  { title: "Certificate 2", image: cert2 },
  { title: "Certificate 3", image: cert3 },
  { title: "Certificate 4", image: cert4 },
  { title: "Certificate 5", image: cert5 },
  { title: "Certificate 6", image: cert6 },
];

const GAP = 24;
// bigger cards: 3 on desktop, 2 on tablet, 1 on phones
const perViewNow = () => (window.innerWidth >= 1000 ? 3 : window.innerWidth >= 640 ? 2 : 1);

export default function Certificates() {
  const [ref, shown] = useInView(0.25);
  const [perView, setPerView] = useState(perViewNow);
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(null); // index of the certificate shown full-size

  useEffect(() => {
    const onResize = () => setPerView(perViewNow());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // full-size viewer: Esc closes, arrow keys move, page scroll is locked
  useEffect(() => {
    if (open === null) return;
    const total = CERTIFICATES.length;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i + 1) % total);
      if (e.key === "ArrowLeft") setOpen((i) => (i - 1 + total) % total);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const maxIndex = Math.max(CERTIFICATES.length - perView, 0);
  const current = Math.min(index, maxIndex);
  const go = (i) => setIndex(i > maxIndex ? 0 : i < 0 ? maxIndex : i); // wraps around
  const step = (d) => setOpen((i) => (i + d + CERTIFICATES.length) % CERTIFICATES.length);

  const cardWidth = `calc((100% - ${GAP * (perView - 1)}px) / ${perView})`;
  const shift = `calc(${current} * -1 * (${cardWidth} + ${GAP}px))`;
  const active = open !== null ? CERTIFICATES[open] : null;

  return (
    <section id="certificate" ref={ref} className={`certs ${shown ? "in-view" : ""}`}>
      <SectionHeading
        title="CERTIFICATION"
        subtitle="Verified achievements demonstrating expertise across development technologies and tools."
      />

      <div className="certs__row">
        <button className="certs__arrow" aria-label="Previous certificates" onClick={() => go(current - 1)}>
          <FaChevronLeft />
        </button>

        <div className="certs__viewport">
          <ul className="certs__track" style={{ transform: `translateX(${shift})` }}>
            {CERTIFICATES.map(({ title, image }, i) => (
              <li key={title} className="certs__slot" style={{ flexBasis: cardWidth }}>
                {/* cards slide in from the right, one after another */}
                <div className="certs__reveal rv-right" style={{ "--i": Math.min(i, 5) + 2 }}>
                  {image ? (
                    <button className="certs__card" onClick={() => setOpen(i)} aria-label={`View ${title} full size`}>
                      <SkeletonImage src={image} alt={title} />
                      <span className="certs__zoom" aria-hidden="true"><FaSearchPlus /></span>
                    </button>
                  ) : (
                    <div className="certs__card certs__card--empty">
                      <FaAward aria-hidden="true" />
                      <span>{title}</span>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <button className="certs__arrow" aria-label="Next certificates" onClick={() => go(current + 1)}>
          <FaChevronRight />
        </button>
      </div>

      <div className="certs__dots" role="tablist" aria-label="Certificate pages">
        {Array.from({ length: maxIndex + 1 }, (_, i) => (
          <button
            key={i}
            role="tab"
            aria-selected={i === current}
            aria-label={`Go to position ${i + 1}`}
            className={i === current ? "is-active" : ""}
            onClick={() => go(i)}
          />
        ))}
      </div>

      {active && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={active.title} onClick={() => setOpen(null)}>
          <button className="lightbox__close" aria-label="Close" onClick={() => setOpen(null)}><FaTimes /></button>
          <button className="lightbox__nav" aria-label="Previous certificate" onClick={(e) => { e.stopPropagation(); step(-1); }}>
            <FaChevronLeft />
          </button>
          <figure onClick={(e) => e.stopPropagation()}>
            {active.image ? <img src={active.image} alt={active.title} /> : <div className="lightbox__empty">{active.title}</div>}
            <figcaption>{active.title}</figcaption>
          </figure>
          <button className="lightbox__nav" aria-label="Next certificate" onClick={(e) => { e.stopPropagation(); step(1); }}>
            <FaChevronRight />
          </button>
        </div>
      )}
    </section>
  );
}
