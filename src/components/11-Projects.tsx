import { Reveal } from "@/components/Reveal";

const asset = (name: string) => `${import.meta.env.BASE_URL}${name}`;

type Project = {
  title: string;
  kind: string;
  href: string;
  media: [string, string, string];
};

const projects: Project[] = [
  {
    title: "Ironmonger",
    kind: "Storefront",
    href: "https://abdomohamed911.github.io/ironmonger/",
    media: ["1-ironmonger.webp", "16-9-ironmonger.webp", "1-ironmonger.webp"],
  },
  {
    title: "AI Code Review Assistant",
    kind: "Developer tool",
    href: "https://abdomohamed911.github.io/ai-code-review-assistant/",
    media: [
      "17-10-ai-code-review-assistant.webp",
      "2-ai-code-review-assistant.webp",
      "17-10-ai-code-review-assistant.webp",
    ],
  },
  {
    title: "Task Management API",
    kind: "Workspace app",
    href: "https://task-management-api-yc0p.onrender.com/app/",
    media: ["2-task-management-api.webp", "22-15-task-management-api.webp", "7-task-management-api.webp"],
  },
];

export const Projects = () => (
  <section className="sheet sheet--dark projects" id="projects">
    <div className="sheet__band">
      <Reveal as="h2" className="display">
        Projects
      </Reveal>
    </div>
    {projects.map((project, index) => (
      <Reveal as="article" className="card" key={project.title} delay={index * 0.05}>
        <div className="card__top">
          <span className="card__num">{String(index + 1).padStart(2, "0")}</span>
          <div className="card__meta">
            <span className="card__label">Type</span>
            <p className="card__client">{project.title} · {project.kind}</p>
          </div>
          <a className="card__live btn btn--outline" href={project.href} target="_blank" rel="noopener noreferrer">
            Live project
          </a>
        </div>
        <div className="card__media">
          <img src={asset(project.media[0])} alt={`${project.title} in a browser`} loading="lazy" decoding="async" />
          <div className="card__stack">
            <img src={asset(project.media[1])} alt="" aria-hidden="true" loading="lazy" decoding="async" />
            <img src={asset(project.media[2])} alt="" aria-hidden="true" loading="lazy" decoding="async" style={{ objectPosition: "center bottom" }} />
          </div>
        </div>
      </Reveal>
    ))}
  </section>
);
