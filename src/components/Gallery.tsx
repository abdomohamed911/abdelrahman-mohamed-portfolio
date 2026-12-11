const base = import.meta.env.BASE_URL;

const rowOne = [
  { image: "1-ironmonger", label: "Ironmonger storefront" },
  { image: "18-11-revquiz-platform", label: "ReviQuiz revision app" },
  { image: "19-12-document-rag", label: "Document RAG search" },
  { image: "2-task-management-api", label: "Task workspace" },
  { image: "17-10-ai-code-review-assistant", label: "AI code review assistant" },
];

const rowTwo = [
  { image: "20-13-census-income-model", label: "Census income model" },
  { image: "21-14-code-quality-analyzer", label: "Code quality analyzer" },
  { image: "2-task-management-api", label: "Task workspace calendar" },
  { image: "1-ironmonger", label: "Ironmonger product grid" },
  { image: "19-12-document-rag", label: "Document RAG results" },
];

const orgs = ["Sprints", "Udacity", "IBM SkillsBuild", "Castle at Raya"];

const LogoWall = () => (
  <div className="marquee edge-fade overflow-hidden border-b border-white/10 py-[calc(var(--unit)*0.5)] sm:py-[calc(var(--unit)*0.77)]">
    <div className="marquee-track flex w-max items-center gap-8 whitespace-nowrap sm:gap-[var(--unit)]">
      {[...orgs, ...orgs, ...orgs, ...orgs].map((org, index) => (
        <span
          key={`${org}-${index}`}
          className="display text-[clamp(1.05rem,2.1vw,1.75rem)] uppercase tracking-[0.16em] text-white/35"
        >
          {org}
        </span>
      ))}
    </div>
  </div>
);

const Row = ({ items, reverse }: { items: typeof rowOne; reverse?: boolean }) => (
  <div className="marquee overflow-hidden py-1">
    <div
      className={`flex w-max gap-1 ${reverse ? "marquee-track-reverse" : "marquee-track"}`}
    >
      {[...items, ...items, ...items, ...items].map((item, index) => (
        <figure
          key={`${item.image}-${index}`}
          className="w-[clamp(230px,26vw,400px)] shrink-0"
          style={{ transform: `rotate(${index % 2 === 0 ? -1.4 : 1.6}deg)` }}
        >
          <img
            src={`${base}${item.image}.webp`}
            alt={item.label}
            width={1280}
            height={800}
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full rounded-[1.4rem] border border-white/10 object-cover"
          />
        </figure>
      ))}
    </div>
  </div>
);

export const Gallery = () => (
  <section className="relative overflow-hidden bg-[#080808] pb-[var(--unit)] pt-4" aria-label="Selected work preview">
    <LogoWall />
    <Row items={rowOne} />
    <Row items={rowTwo} reverse />
  </section>
);
