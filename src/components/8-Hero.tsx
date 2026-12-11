import { FitText } from "@/components/FitText";

const asset = (name: string) => `${import.meta.env.BASE_URL}${name}`;

const employers = [
  "Sprints",
  "Udacity",
  "IBM SkillsBuild",
  "Castle at Raya",
  "Alamein International University",
];

const shots = [
  "1-ironmonger.webp",
  "16-9-ironmonger.webp",
  "17-10-ai-code-review-assistant.webp",
  "18-11-revquiz-platform.webp",
  "19-12-document-rag.webp",
  "20-13-census-income-model.webp",
  "21-14-code-quality-analyzer.webp",
  "2-task-management-api.webp",
  "8-revquiz-platform.webp",
];

const row = (items: string[], keyPrefix: string) =>
  items.map((item, index) => <span key={`${keyPrefix}-${index}`} className="logo">{item}</span>);

const tiles = (keyPrefix: string) =>
  shots.map((shot, index) => (
    <div className="tile" key={`${keyPrefix}-${index}`}>
      <img src={asset(shot)} alt="" aria-hidden="true" loading={index < 3 ? "eager" : "lazy"} decoding="async" />
    </div>
  ));

export const Hero = () => (
  <>
    <section className="hero" id="top">
      <FitText text="Hi, I’m Abdelrahman" className="hero__title display display--grad" />
      <img className="hero__figure" src={asset("2-portrait.png")} alt="Abdelrahman Mohamed" width={682} height={579} />
      <p className="hero__blurb">
        A full-stack engineer building AI features that hold up outside a notebook :)
      </p>
      <a className="hero__cta btn" href="#contact">
        Contact me
      </a>
    </section>

    <section className="strip strip--logos" aria-label="Where I have worked and studied">
      <div className="marquee marquee--slow">
        <div className="marquee__track">
          {row(employers, "a")}
          {row(employers, "b")}
          {row(employers, "c")}
          {row(employers, "d")}
        </div>
      </div>
    </section>

    <section className="strip strip--tiles" aria-label="Screens from recent projects">
      <div className="marquee">
        <div className="marquee__track">
          {tiles("a")}
          {tiles("b")}
        </div>
      </div>
      <div className="marquee">
        <div className="marquee__track marquee__track--rev">
          {tiles("c")}
          {tiles("d")}
        </div>
      </div>
    </section>
  </>
);
