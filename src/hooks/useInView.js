import { useEffect, useRef, useState } from "react";

// Returns [ref, shown]. `shown` is true while the element is on screen,
// and goes back to false when it leaves, so the entrance replays on return.
//
// `threshold` is the share of the element that must be visible. For very tall
// elements (a long section on a phone) that share can never be reached, so the
// element also counts as visible once 30% of the screen height shows part of it.
export default function useInView(threshold = 0.3) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const steps = Array.from({ length: 21 }, (_, i) => i / 20);
    const observer = new IntersectionObserver(
      ([entry]) => {
        const tallEnough = entry.intersectionRect.height >= window.innerHeight * 0.3;
        setShown(entry.isIntersecting && (entry.intersectionRatio >= threshold || tallEnough));
      },
      { threshold: steps }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, shown];
}
