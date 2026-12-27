import { useEffect, useState } from "react";
import WaveBackground from "./components/WaveBackground";
import PageSkeleton from "./components/PageSkeleton";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Internships from "./components/Internships";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import heroArt from "./assets/hero-illustration.png";
import aboutPhoto from "./assets/about-photo.jpg";
import "./index.css";

const MIN_SKELETON_MS = 1100; // show the skeleton at least this long so it never just flashes
const MAX_SKELETON_MS = 4000; // never keep visitors waiting longer than this

const preloadImage = (src) =>
  new Promise((resolve) => {
    const img = new Image();
    img.onload = img.onerror = resolve;
    img.src = src;
  });

// make sure the fonts used by the page are downloaded before the real page appears
const preloadFonts = () =>
  Promise.all(
    ["400", "500", "600", "700", "800"].map((w) =>
      document.fonts ? document.fonts.load(`${w} 1em "Plus Jakarta Sans"`).catch(() => {}) : null
    )
  );

export default function App() {
  const [ready, setReady] = useState(false);        // real page can be shown
  const [skeleton, setSkeleton] = useState(true);   // skeleton is still on screen

  useEffect(() => {
    const started = performance.now();
    const loaded = Promise.all([preloadImage(heroArt), preloadImage(aboutPhoto), preloadFonts()]);
    const giveUp = new Promise((resolve) => setTimeout(resolve, MAX_SKELETON_MS));

    let timer;
    Promise.race([loaded, giveUp]).then(() => {
      const wait = Math.max(0, MIN_SKELETON_MS - (performance.now() - started));
      timer = setTimeout(() => setReady(true), wait);
    });
    return () => clearTimeout(timer);
  }, []);

  // fade the skeleton out, then remove it
  useEffect(() => {
    if (!ready) return;
    const timer = setTimeout(() => setSkeleton(false), 650);
    return () => clearTimeout(timer);
  }, [ready]);

  // no scrolling behind the skeleton
  useEffect(() => {
    document.body.style.overflow = skeleton ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [skeleton]);

  return (
    <>
      <WaveBackground />
      {ready && (
        <>
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Internships />
            <Certificates />
            <Contact />
          </main>
          <Footer />
        </>
      )}
      {skeleton && <PageSkeleton leaving={ready} />}
    </>
  );
}
