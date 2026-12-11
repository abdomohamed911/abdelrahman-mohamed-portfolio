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

export const Services = () => (
  <section id="services" className="relative bg-[#f2f0ec] px-4 py-16 text-[#0c0c0c] sm:px-8 sm:py-24">
    <div className="mx-auto max-w-[1400px]">
      <Reveal>
        <h2 className="display outline-type text-center text-[clamp(3rem,13vw,11rem)]">Services</h2>
      </Reveal>

      <div className="mt-10 sm:mt-16">
        {services.map((service, index) => (
          <Reveal key={service.title} delay={index * 0.07}>
            <div className="group grid gap-3 border-t border-black/15 py-7 transition-colors sm:grid-cols-[6.5rem_1fr_1.2fr] sm:items-center sm:gap-8 sm:py-9">
              <span className="display text-[clamp(2rem,4.4vw,3.4rem)] leading-none text-black/25">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="display text-[clamp(1.5rem,3.2vw,2.6rem)] text-[#0c0c0c]">{service.title}</h3>
              <p className="max-w-xl text-[14px] leading-relaxed text-black/55 sm:text-[15px]">{service.body}</p>
            </div>
          </Reveal>
        ))}
        <div className="border-t border-black/15" />
      </div>
    </div>
  </section>
);
