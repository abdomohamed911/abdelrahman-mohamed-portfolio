import { FitText } from "@/components/FitText";

const marks = [
  { color: "#ff33b2", radius: "50%" },
  { color: "#d6ff55", radius: "34%" },
  { color: "#ffffff", radius: "6%" },
  { color: "#ad36ff", radius: "50%" },
  { color: "#f38d55", radius: "50% 6% 50% 6%" },
  { color: "#d6ff55", radius: "50% 50% 6% 6%" },
  { color: "#ffffff", radius: "50%" },
  { color: "#ad36ff", radius: "6%" },
  { color: "#ff33b2", radius: "50% 6% 50% 6%" },
  { color: "#f38d55", radius: "6% 50% 6% 50%" },
  { color: "#d6ff55", radius: "50%" },
  { color: "#ffffff", radius: "34%" },
];

export const Footer = () => (
  <footer className="footer">
    <FitText text="Abdelrahman Mohamed" className="footer__name display display--stroke" />
    <div className="footer__cols">
      <div className="footer__col">
        <p className="footer__label">Social</p>
        <a href="https://www.linkedin.com/in/eng-abdelrahmanmohamed" target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a href="https://github.com/abdomohamed911" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
      </div>
      <div className="footer__col">
        <p className="footer__label">Contact</p>
        <a href="mailto:abdelrahmanmohamed9112@gmail.com">abdelrahmanmohamed9112@gmail.com</a>
        <a href="tel:+201276195882">+20 127 619 5882</a>
        <p>Alexandria, Egypt</p>
      </div>
    </div>
    <div className="footer__marks" aria-hidden="true">
      {marks.map((mark, index) => (
        <span key={index} className="mark" style={{ background: mark.color, borderRadius: mark.radius }} />
      ))}
    </div>
  </footer>
);
