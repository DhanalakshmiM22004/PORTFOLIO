import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { FaLinkedinIn, FaGithub, FaInstagram, FaPinterestP, FaRegUser, FaRegCommentDots, FaPaperPlane, FaCheck } from "react-icons/fa";
import { MdOutlineMail } from "react-icons/md";
import useInView from "../hooks/useInView";
import "../styles/reveal.css";
import "./SectionHeading.css";
import "./Contact.css";

// EmailJS settings (same ones your old portfolio used).
// Messages go to the inbox connected to this service in your EmailJS dashboard.
const EMAILJS_PUBLIC_KEY = "bY-dvoqF5GZYi2fkO";
const EMAILJS_SERVICE_ID = "service_2elyjhl";
const EMAILJS_TEMPLATE_ID = "template_58gapqe";

// Shows the technical reason under the button when sending fails.
// Handy while testing; set to false once everything works.
const SHOW_ERROR_REASON = true;

// Used only for the email icon link. Set it to your real email address.
const CONTACT_EMAIL = "dhanalakshmi@gmail.com";

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/DhanalakshmiM22004", Icon: FaGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/dhanalakshmi-maran-011332292", Icon: FaLinkedinIn },
  { label: "Instagram", href: "https://www.instagram.com/dhanalakshmi_m_71022", Icon: FaInstagram },
  { label: "Email", href: `mailto:${CONTACT_EMAIL}`, Icon: MdOutlineMail },
  { label: "Pinterest", href: "https://pin.it/2SMiLJ3ip", Icon: FaPinterestP },
];

const LABELS = { idle: "Send", sending: "Sending...", sent: "Message Sent", error: "Try Again" };
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export default function Contact() {
  const [ref, shown] = useInView(0.3);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [note, setNote] = useState("");
  const [detail, setDetail] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const resetTimer = useRef(null);

  useEffect(() => {
    emailjs.init(EMAILJS_PUBLIC_KEY);
    return () => clearTimeout(resetTimer.current);
  }, []);

  // Esc closes the success pop-up
  useEffect(() => {
    if (!showSuccess) return;
    const onKey = (e) => e.key === "Escape" && setShowSuccess(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showSuccess]);

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const backToIdle = (ms) => {
    clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setStatus("idle"), ms);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    clearTimeout(resetTimer.current);
    setStatus("sending");
    setNote("");
    setDetail("");

    // the names on the left must match the {{variables}} in your EmailJS template
    const templateParams = {
      name: form.name,
      email: form.email,
      comment: form.message,
      // your template also uses these two greeting lines
      to_name: "Dhanalakshmi",
      from_name: form.name,
    };

    try {
      // the short wait keeps the "plane flying" animation visible on a fast connection
      await Promise.all([
        emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams),
        wait(1200),
      ]);
      setStatus("sent");
      setShowSuccess(true); // pop-up confirmation
      setForm({ name: "", email: "", message: "" });
      backToIdle(5000);
    } catch (err) {
      console.error("EmailJS Error:", err);
      setStatus("error");
      setDetail(err?.text || err?.message || "");
      setNote("Sorry, the message could not be sent. Please try again.");
      backToIdle(10000);
    }
  };

  return (
    <section id="contact" ref={ref} className={`contact ${shown ? "in-view" : ""}`}>
      <div className="contact__inner">
        <div className="contact__intro">
          <h2 className="sh__title rv" style={{ "--i": 0 }}>CONTACT ME</h2>
          <p className="rv" style={{ "--i": 1 }}>
            Always open to new ideas, feedback, and meaningful connections — I&apos;m here to connect!
          </p>
          <ul className="contact__socials rv" style={{ "--i": 2 }}>
            {SOCIALS.map(({ label, href, Icon }) => (
              <li key={label}>
                <a href={href} aria-label={label} target="_blank" rel="noreferrer">
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* the form fades in, then the Send button glows */}
        <form className="contact__form rv-fade" style={{ "--i": 2 }} onSubmit={handleSubmit}>
          <label className="field">
            <FaRegUser aria-hidden="true" />
            <input name="name" type="text" placeholder="Enter Name" aria-label="Your name" required readOnly={status === "sending"} value={form.name} onChange={update} />
          </label>
          <label className="field">
            <MdOutlineMail aria-hidden="true" />
            <input name="email" type="email" placeholder="Enter Email ID" aria-label="Your email" required readOnly={status === "sending"} value={form.email} onChange={update} />
          </label>
          <label className="field field--area">
            <FaRegCommentDots aria-hidden="true" />
            <textarea name="message" placeholder="Enter your message" aria-label="Your message" rows={4} required readOnly={status === "sending"} value={form.message} onChange={update} />
          </label>

          <button type="submit" className={`contact__send is-${status}`} disabled={status === "sending"}>
            <span className="send__label">{LABELS[status]}</span>
            <span className="send__icon">
              {status === "sent" ? <FaCheck className="send__check" aria-hidden="true" /> : <FaPaperPlane className="send__plane" aria-hidden="true" />}
            </span>
          </button>

          <p className={`contact__status is-${status}`} role="status" aria-live="polite">
            {note}
            {status === "error" && SHOW_ERROR_REASON && detail && <span className="contact__detail">Reason: {detail}</span>}
          </p>
        </form>
      </div>

      {/* success pop-up */}
      {showSuccess && (
        <div className="notice" role="dialog" aria-modal="true" aria-labelledby="notice-title" onClick={() => setShowSuccess(false)}>
          <div className="notice__box" onClick={(e) => e.stopPropagation()}>
            <span className="notice__check"><FaCheck aria-hidden="true" /></span>
            <h3 id="notice-title">Message sent!</h3>
            <p>Your message has been sent successfully. I&apos;ll get back to you soon.</p>
            <button type="button" className="notice__btn" onClick={() => setShowSuccess(false)} autoFocus>Okay</button>
          </div>
        </div>
      )}
    </section>
  );
}
