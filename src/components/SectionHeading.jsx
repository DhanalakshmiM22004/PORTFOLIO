import "./SectionHeading.css";

export default function SectionHeading({ title, subtitle }) {
  return (
    <header className="sh">
      <h2 className="sh__title rv" style={{ "--i": 0 }}>{title}</h2>
      {subtitle && <p className="sh__sub rv" style={{ "--i": 1 }}>{subtitle}</p>}
    </header>
  );
}
