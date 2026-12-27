import { useEffect, useRef, useState } from "react";
import "./PageSkeleton.css"; // shared shimmer style (.sk)
import "./SkeletonImage.css";

// An <img> that shows a shimmering placeholder until it has finished loading.
export default function SkeletonImage({ src, alt }) {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef(null);

  // the image may already be in the browser cache
  useEffect(() => {
    if (imgRef.current?.complete) setLoaded(true);
  }, [src]);

  return (
    <span className={`skel-img sk ${loaded ? "is-loaded" : ""}`}>
      <img ref={imgRef} src={src} alt={alt} loading="lazy" onLoad={() => setLoaded(true)} onError={() => setLoaded(true)} />
    </span>
  );
}
