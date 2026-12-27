import { FaHeart } from "react-icons/fa";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <p>
        <strong>PORTFOLIO</strong>
        <span>© {new Date().getFullYear()}. All rights reserved.</span>
      </p>
      <p>
        Built with <FaHeart className="footer__heart" aria-label="love" /> using React
      </p>
    </footer>
  );
}
