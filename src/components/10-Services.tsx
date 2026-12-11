import { Reveal } from "@/components/Reveal";

const services = [
  {
    title: "Web apps",
    body: "React and TypeScript interfaces that stay fast as they grow: dashboards, storefronts, editors. Tailwind for layout, small components that do one thing.",
  },
  {
    title: "Backend and APIs",
    body: "Node and Express services with REST endpoints, sessions, JWT and OAuth, and the validation and error handling that keeps them predictable.",
  },
  {
    title: "AI features",
    body: "RAG pipelines, prompt chains and tool calling with LangChain and the OpenAI or Anthropic APIs, wired into a product instead of a notebook.",
  },
  {
    title: "Data",
    body: "MongoDB and PostgreSQL schemas, Redis caching and Kafka streams, plus the queries and indexes that keep response times down.",
  },
  {
    title: "Ship and operate",
    body: "Docker images, GitHub Actions pipelines and deploys to AWS, Render or Vercel, with tests that run before anything goes out.",
  },
];

const Spark = () => (
  <svg className="svc__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
    <path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19" strokeLinecap="round" />
  </svg>
);

export const Services = () => (
  <section className="sheet services" id="services">
    <div className="sheet__band">
      <Reveal as="h2" className="display display--stroke-ink">
        Services
      </Reveal>
    </div>
    <div className="svc">
      {services.map((service, index) => (
        <Reveal key={service.title} className="svc__row" delay={index * 0.06}>
          <span className="svc__num">{String(index + 1).padStart(2, "0")}</span>
          <div className="svc__body">
            <h3 className="svc__title">{service.title}</h3>
            <p className="svc__copy">{service.body}</p>
          </div>
          <Spark />
        </Reveal>
      ))}
    </div>
  </section>
);
