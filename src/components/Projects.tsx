import { useEffect, useRef, type ReactNode } from "react";
import { FloatingObjectsProjects } from "@/components/FloatingObjects";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

type Project = {
  title: string;
  image: string;
  summary: string;
  stack: string[];
  live: string;
  api?: string;
};

const projects: Project[] = [
  {
    title: "Ironmonger",
    image: "1-ironmonger",
    summary:
      "A React and TypeScript storefront with working accounts, carts and orders, backed by Express and MongoDB. The repository includes Redis caching, Docker Compose and a k6 load test.",
    stack: ["React", "TypeScript", "Express", "MongoDB", "Redis", "Docker"],
    live: "https://abdomohamed911.github.io/ironmonger/",
    api: "https://ironmonger-api.onrender.com/api/products",
  },
  {
    title: "AI Code Review Assistant",
    image: "17-10-ai-code-review-assistant",
    summary:
      "Reviews pull request diffs with OpenAI or Anthropic and returns structured findings per file. The browser demo runs rule-based checks and shows an example of model output; it does not call either API.",
    stack: ["Python", "OpenAI API", "Anthropic API", "GitHub Actions", "PyTest"],
    live: "https://abdomohamed911.github.io/ai-code-review-assistant/",
  },
  {
    title: "ReviQuiz",
    image: "18-11-revquiz-platform",
    summary: "A course revision app with timed quizzes, question navigation and score tracking.",
    stack: ["React", "TypeScript", "Express", "MongoDB"],
    live: "https://revquiz-client.onrender.com",
  },
  {
    title: "Document RAG",
    image: "19-12-document-rag",
    summary:
      "Searches Sherlock Holmes stories using embeddings and keyword matching. The demo shows matching passages with scores and answers by quoting the text rather than calling a language model.",
    stack: ["Python", "Embeddings", "TF-IDF"],
    live: "https://document-rag-1bw9.onrender.com",
  },
  {
    title: "Census Income Model",
    image: "20-13-census-income-model",
    summary:
      "Compares classifiers on the UCI Adult dataset using pandas and scikit-learn. The demo runs a prediction, and the repo records results on held-out data.",
    stack: ["Python", "pandas", "scikit-learn"],
    live: "https://census-income-model.onrender.com",
  },
  {
    title: "Code Quality Analyzer",
    image: "21-14-code-quality-analyzer",
    summary: "A browser demo for reviewing code quality, including complexity and maintainability.",
    stack: ["JavaScript"],
    live: "https://abdomohamed911.github.io/code-quality-analyzer/",
  },
  {
    title: "Task Management API",
    image: "2-task-management-api",
    summary:
      "A Notion-style workspace where pages live in a sidebar and the block editor handles headings, bullets and to-dos that save as you type. You can sign up, give a task a priority colour and a due date, drag pages and blocks around, run a 25 minute focus timer, and see tasks on a calendar on the day they are due.",
    stack: ["JavaScript", "Node.js", "Express"],
    live: "https://task-management-api-yc0p.onrender.com/app/",
  },
];

const cropFrames = [
  { position: "0% 0%", scale: "" },
  { position: "100% 45%", scale: "scale-[1.12]" },
  { position: "0% 100%", scale: "scale-[1.12]" },
];

const ProjectMedia = ({ src, title, wide }: { src: string; title: string; wide?: boolean }) => (
  <div
    className={`grid w-full grid-cols-2 grid-rows-3 gap-1 overflow-hidden rounded-[1.1rem] bg-[#151515] ${
      wide ? "aspect-[16/10]" : "aspect-[16/10]"
    }`}
  >
    {cropFrames.map((frame, i) => (
      <div
        key={i}
        className={`overflow-hidden rounded-[0.6rem] ${
          i === 0 ? "col-span-2 row-span-2" : ""
        }`}
      >
        <img
          src={src}
          alt={i === 0 ? `${title} running in a browser` : ""}
          aria-hidden={i === 0 ? undefined : "true"}
          width={1280}
          height={800}
          loading="lazy"
          decoding="async"
          style={{ objectPosition: frame.position }}
          className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05] ${frame.scale}`}
        />
      </div>
    ))}
  </div>
);

const Tilt = ({ children }: { children: ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || still.matches) return;

    let rect: DOMRect | null = null;
    let frame = 0;
    let tiltX = 0;
    let tiltY = 0;

    const paint = () => {
      frame = 0;
      el.style.setProperty("--tilt-x", `${tiltX.toFixed(2)}deg`);
      el.style.setProperty("--tilt-y", `${tiltY.toFixed(2)}deg`);
    };

    const onEnter = () => {
      rect = el.getBoundingClientRect();
      el.style.transitionDuration = "90ms";
    };

    const onMove = (event: PointerEvent) => {
      if (!rect) rect = el.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      tiltX = -py * 7;
      tiltY = px * 9;
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const onLeave = () => {
      rect = null;
      if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
      el.style.transitionDuration = "520ms";
      el.style.setProperty("--tilt-x", "0deg");
      el.style.setProperty("--tilt-y", "0deg");
    };

    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);

    return () => {
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="h-full [transform:perspective(900px)_rotateX(var(--tilt-x,0deg))_rotateY(var(--tilt-y,0deg))] transition-transform duration-500 will-change-transform"
    >
      {children}
    </div>
  );
};

const base = import.meta.env.BASE_URL;

export const Projects = () => (
  <section id="projects" className="relative bg-[#080808] px-4 py-16 sm:px-8 sm:py-24">
      <FloatingObjectsProjects />
    <div className="mx-auto max-w-[1400px]">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <Reveal>
          <h2 className="display outline-display text-[clamp(2.4rem,9vw,7rem)]">Projects</h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="max-w-xs text-[13px] leading-relaxed text-white/45">
            Seven things I built and shipped. Every card opens the live demo.
          </p>
        </Reveal>
      </div>

      <div className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5">
        {projects.map((project, index) => (
          <Reveal
            key={project.title}
            delay={index * 0.06}
            className={index === 0 ? "sm:col-span-2" : undefined}
          >
            <Tilt>
            <article className="group h-full overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#0f0f0f] p-4 transition-colors hover:border-white/25 sm:p-5">
              <div className="flex items-center justify-between">
                <span className="font-display text-[12px] tracking-[0.2em] text-white/30">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="rounded-full border border-white/15 px-3 py-1.5 text-[9px] uppercase tracking-[0.2em] text-white/55">
                  Live project
                </span>
              </div>

              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className={index === 0 ? "mt-4 block sm:grid sm:grid-cols-[1.35fr_1fr] sm:gap-6" : "mt-4 block"}
              >
                <ProjectMedia
                  src={`${base}${project.image}.webp`}
                  title={project.title}
                  wide={index === 0}
                />
                <div className={index === 0 ? "mt-4 sm:mt-0 sm:self-center" : "mt-4"}>
                  <h3 className="display text-[clamp(1.3rem,2.4vw,2rem)] text-white">{project.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-white/50 sm:text-[14px]">
                    {project.summary}
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {project.stack.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-white/12 px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] text-white/45"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </a>

              <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-white/8 pt-3">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#ff8a4c] hover:text-[#ffb03a]"
                >
                  Open live site
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                {project.api ? (
                  <a
                    href={project.api}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-white/40 hover:text-white/70"
                  >
                    Catalog API
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </article>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
