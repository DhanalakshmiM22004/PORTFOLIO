import { useEffect, useRef } from "react";
import "./WaveBackground.css";

// A few large, smooth silk ribbons (like the reference design).
// speed: how fast the ribbon travels left -> right (radians/second, very slow).
// bob: gentle up/down drift in px.
const WAVES = [
  { y: 0.10, amp: 60, len: 2400, speed: 0.11, bob: 0,  bobSpeed: 0,    thick: 120, alpha: 0.9 },
  { y: 0.58, amp: 84, len: 2200, speed: 0.13, bob: 26, bobSpeed: 0.22, thick: 150, alpha: 0.95 },
  { y: 0.77, amp: 66, len: 1900, speed: 0.16, bob: 0,  bobSpeed: 0,    thick: 170, alpha: 0.9 },
  { y: 0.93, amp: 54, len: 2500, speed: 0.12, bob: 20, bobSpeed: 0.3,  thick: 120, alpha: 0.85 },
];

// thin parallel "strands" inside each ribbon, as fractions of its thickness
const STRANDS = [0.2, 0.4, 0.62, 0.84];

export default function WaveBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0, height = 0, frame = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (t) => {
      ctx.clearRect(0, 0, width, height);
      const scale = Math.max(height / 900, 0.6);
      // shorter wavelengths on narrow screens so the curves stay visible
      const lenScale = Math.max(Math.min(width / 1400, 1), 0.45);
      // phones: dimmer lines and fewer strands so text stays easy to read
      const small = width < 700;
      const dim = small ? 0.45 : 1;
      const strands = small ? STRANDS.slice(0, 2) : STRANDS;

      // bright edge all the way across (including the left side)
      const edge = ctx.createLinearGradient(0, 0, width, 0);
      edge.addColorStop(0, "rgba(255,255,255,0.9)");
      edge.addColorStop(0.5, "rgba(240,242,250,1)");
      edge.addColorStop(1, "rgba(255,255,255,0.9)");

      WAVES.forEach((w, n) => {
        const phase = n * 1.9;
        const amp = w.amp * scale;
        const k = (2 * Math.PI) / (w.len * lenScale);
        const baseY = w.y * height + w.bob * scale * Math.sin(t * w.bobSpeed + phase);
        const top = [];
        const thicks = [];

        for (let x = -20; x <= width + 20; x += 14) {
          // (x*k - t*speed): the curve slides from left to right
          const y =
            baseY +
            amp * Math.sin(x * k - t * w.speed + phase) +
            amp * 0.18 * Math.sin(x * k * 1.35 - t * w.speed * 0.8 + phase * 2);
          top.push([x, y]);
          thicks.push(w.thick * scale * (0.7 + 0.3 * Math.sin(x * k * 0.7 - t * w.speed * 0.6 + phase)));
        }
        const at = (f) => top.map(([x, y], i) => [x, y + thicks[i] * f]);

        // silky fill that fades downward
        const fill = ctx.createLinearGradient(0, baseY - amp, 0, baseY + (w.thick + 60) * scale + amp);
        fill.addColorStop(0, `rgba(255,255,255,${0.1 * dim})`);
        fill.addColorStop(1, "rgba(255,255,255,0)");
        const bottom = at(1);
        ctx.beginPath();
        top.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        for (let i = bottom.length - 1; i >= 0; i--) ctx.lineTo(bottom[i][0], bottom[i][1]);
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();

        const line = (pts, lw, a, style = edge) => {
          ctx.beginPath();
          pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
          ctx.lineWidth = lw;
          ctx.globalAlpha = Math.min(a * dim, 1);
          ctx.strokeStyle = style;
          ctx.stroke();
        };
        // thin parallel strands first (softer), then the glowing top edge
        strands.forEach((f, i) => line(at(f), 1, w.alpha * (0.42 - i * 0.07)));
        line(bottom, 1.2, w.alpha * 0.4);
        line(top, 14, w.alpha * 0.07);
        line(top, 6, w.alpha * 0.16);
        line(top, 1.8, w.alpha);
        ctx.globalAlpha = 1;
      });
    };

    const loop = (now) => {
      draw(now / 1000);
      frame = requestAnimationFrame(loop);
    };

    resize();
    window.addEventListener("resize", resize);
    if (reduceMotion) draw(0);
    else frame = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="wave-bg" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
