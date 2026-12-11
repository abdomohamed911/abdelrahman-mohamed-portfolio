import { useEffect, useRef } from "react";
import { Reveal } from "@/components/Reveal";
import { MaskedLines } from "@/components/MaskedLines";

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

export const Services = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(min-width: 640px)").matches) return;

    let frame = 0;

    const paint = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const travel = Math.max(rect.height - window.innerHeight, 1);
      const progress = Math.min(Math.max(-rect.top / travel, 0), 1);
      section.style.setProperty("--pin-progress", progress.toFixed(4));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
  <section
    ref={sectionRef}
    id="services"
    className="relative bg-[#f2f0ec] text-[#0c0c0c] sm:min-h-[175vh]"
  >
    <div className="px-[calc(var(--unit)*1.4)] py-[calc(var(--unit)*2)] sm:sticky sm:top-0 sm:flex sm:min-h-[100svh] sm:items-center sm:overflow-hidden sm:px-[calc(var(--unit)*2)] sm:py-[var(--unit)]">
    <div
      className="mx-auto w-full max-w-[1400px] [transform:translate3d(0,calc(var(--pin-progress,0)*-3rem),0)]"
    >
      <Reveal>
        <h2 className="display outline-type text-center text-[clamp(3rem,13vw,11rem)]">
          <MaskedLines lines={["Services"]} lineClassName="text-center" />
        </h2>
      </Reveal>

      <div className="mt-[calc(var(--unit)*1.5)] sm:mt-[calc(var(--unit)*1.03)]">
        {services.map((service, index) => (
          <Reveal key={service.title} delay={index * 0.07}>
            <div className="group grid gap-3 border-t border-black/15 py-[calc(var(--unit)*0.8)] transition-colors sm:grid-cols-[calc(var(--unit)*1.85)_1fr] sm:items-start sm:gap-8 sm:py-[calc(var(--unit)*0.65)]">
              <span className="display text-[clamp(2rem,4.4vw,3.4rem)] leading-none text-black/25">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="display text-[clamp(1.5rem,3.2vw,2.6rem)] text-[#0c0c0c]">{service.title}</h3>
                <p className="mt-3 max-w-[calc(var(--unit)*10)] text-[14px] leading-relaxed text-black/55 sm:text-[15px]">
                  {service.body}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
        <div className="border-t border-black/15" />
      </div>
    </div>
    </div>
  </section>
  );
};
