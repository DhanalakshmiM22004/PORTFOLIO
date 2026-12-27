import "./PageSkeleton.css";

// Grey placeholder shapes that mimic the real page while it loads.
export default function PageSkeleton({ leaving }) {
  return (
    <div className={`pskel ${leaving ? "is-leaving" : ""}`} role="status" aria-label="Loading portfolio">
      <div className="pskel__nav">
        <span className="sk pskel__logo" />
        <div className="pskel__links">
          {Array.from({ length: 6 }, (_, i) => <span key={i} className="sk pskel__link" />)}
        </div>
        <span className="sk pskel__burger" />
      </div>

      <div className="pskel__hero">
        <div className="pskel__text">
          <span className="sk" style={{ width: 110, height: 22 }} />
          <span className="sk" style={{ width: "78%", height: 46, marginTop: 6 }} />
          <span className="sk" style={{ width: "92%", height: 46 }} />
          <span className="sk" style={{ width: "100%", height: 14, marginTop: 18 }} />
          <span className="sk" style={{ width: "94%", height: 14 }} />
          <span className="sk" style={{ width: "58%", height: 14 }} />
          <div className="pskel__row">
            <span className="sk" style={{ width: 168, height: 46, borderRadius: 999 }} />
            <span className="sk" style={{ width: 128, height: 46, borderRadius: 999 }} />
          </div>
          <div className="pskel__row">
            {Array.from({ length: 5 }, (_, i) => (
              <span key={i} className="sk" style={{ width: 44, height: 44, borderRadius: "50%" }} />
            ))}
          </div>
        </div>
        <span className="sk pskel__art" />
      </div>

      <span className="sk pskel__card" />
      <span className="pskel__sr">Loading…</span>
    </div>
  );
}
