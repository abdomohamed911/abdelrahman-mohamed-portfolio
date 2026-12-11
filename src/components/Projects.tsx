import { useEffect, useRef, type ReactNode } from "react";
import { FloatingObjectsProjects } from "@/components/FloatingObjects";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { MaskedLines } from "@/components/MaskedLines";

type Project = {
  title: string;
  image: string;
  summary: string;
  stack: string[];
  live: string;
  api?: string;
  kind: string;
};

const projects: Project[] = [
  {
    title: "Ironmonger",
    kind: "Storefront",
    image: "1-ironmonger",
    summary:
      "A React and TypeScript storefront with working accounts, carts and orders, backed by Express and MongoDB. The repository includes Redis caching, Docker Compose and a k6 load test.",
    stack: ["React", "TypeScript", "Express", "MongoDB", "Redis", "Docker"],
    live: "https://abdomohamed911.github.io/ironmonger/",
    api: "https://ironmonger-api.onrender.com/api/products",
  },
  {
    title: "AI Code Review Assistant",
    kind: "Developer tool",
    image: "17-10-ai-code-review-assistant",
    summary:
      "Reviews pull request diffs with OpenAI or Anthropic and returns structured findings per file. The browser demo runs rule-based checks and shows an example of model output; it does not call either API.",
    stack: ["Python", "OpenAI API", "Anthropic API", "GitHub Actions", "PyTest"],
    live: "https://abdomohamed911.github.io/ai-code-review-assistant/",
  },
  {
    title: "ReviQuiz",
    kind: "Course app",
    image: "18-11-revquiz-platform",
    summary: "A course revision app with timed quizzes, question navigation and score tracking.",
    stack: ["React", "TypeScript", "Express", "MongoDB"],
    live: "https://revquiz-client.onrender.com",
  },
  {
    title: "Document RAG",
    kind: "Search demo",
    image: "19-12-document-rag",
    summary:
      "Searches Sherlock Holmes stories using embeddings and keyword matching. The demo shows matching passages with scores and answers by quoting the text rather than calling a language model.",
    stack: ["Python", "Embeddings", "TF-IDF"],
    live: "https://document-rag-1bw9.onrender.com",
  },
  {
    title: "Census Income Model",
    kind: "Model demo",
    image: "20-13-census-income-model",
    summary:
      "Compares classifiers on the UCI Adult dataset using pandas and scikit-learn. The demo runs a prediction, and the repo records results on held-out data.",
    stack: ["Python", "pandas", "scikit-learn"],
    live: "https://census-income-model.onrender.com",
  },
  {
    title: "Code Quality Analyzer",
    kind: "Browser tool",
    image: "21-14-code-quality-analyzer",
    summary: "A browser demo for reviewing code quality, including complexity and maintainability.",
    stack: ["JavaScript"],
    live: "https://abdomohamed911.github.io/code-quality-analyzer/",
  },
  {
    title: "Task Management API",
    kind: "Workspace app",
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
  <section id="projects" className="shell relative bg-[#080808] pb-[calc(var(--unit)*2)] pt-[calc(var(--unit)*2)] sm:pb-[calc(var(--unit)*2.5)] sm:pt-[var(--unit)]">
      <FloatingObjectsProjects />
    <div className="mx-auto max-w-[1400px]">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <Reveal>
          <h2 className="display outline-display text-[clamp(2.6rem,11vw,8.6rem)]">
            <MaskedLines lines={["Projects"]} />
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="max-w-xs text-[13px] leading-relaxed text-white/45">
            Seven things I built and shipped. Every card opens the live demo.
          </p>
        </Reveal>
      </div>

      <div className="mt-[calc(var(--unit)*1.2)] flex flex-col gap-[calc(var(--unit)*0.85)] sm:mt-[calc(var(--unit)*1.54)] sm:gap-[calc(var(--unit)*3.5)]">
        {projects.map((project, index) => (
          <Reveal key={project.title} delay={index * 0.05}>
            <Tilt>
              <article className="group overflow-hidden rounded-[1.8rem] border border-white/10 bg-[#0f0f0f] p-[calc(var(--unit)*0.7)] transition-colors hover:border-white/25 sm:rounded-[2.2rem] sm:p-[calc(var(--unit)*0.6)]">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4 sm:gap-7">
                    <span className="display text-[clamp(2.1rem,5vw,3.4rem)] leading-none text-white/90">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.24em] text-white/35">Type</p>
                      <p className="mt-1 text-[13px] text-white/70">{project.kind}</p>
                    </div>
                  </div>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 rounded-full border border-white/25 px-4 py-2 text-[9px] uppercase tracking-[0.2em] text-white/70 transition-colors hover:border-white/60 hover:text-white sm:px-5 sm:py-2.5"
                  >
                    Live project
                  </a>
                </div>

                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 grid gap-2 sm:h-[clamp(13rem,27vw,23rem)] sm:grid-cols-[1.35fr_1fr]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[1.1rem] bg-[#151515] sm:aspect-auto sm:h-full">
                    <img
                      src={`${base}${project.image}.webp`}
                      alt={`${project.title} running in a browser`}
                      width={1280}
                      height={800}
                      loading="lazy"
                      decoding="async"
                      style={{ objectPosition: "0% 0%" }}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="grid gap-2 sm:h-full sm:grid-rows-2">
                    <div className="relative aspect-[16/9] overflow-hidden rounded-[1.1rem] bg-[#151515] sm:aspect-auto sm:h-full sm:min-h-0">
                      <img
                        src={`${base}${project.image}.webp`}
                        alt=""
                        aria-hidden="true"
                        width={1280}
                        height={800}
                        loading="lazy"
                        decoding="async"
                        style={{ objectPosition: "100% 45%" }}
                        className="absolute inset-0 h-full w-full scale-[1.12] object-cover transition-transform duration-700 group-hover:scale-[1.16]"
                      />
                    </div>
                    <div className="relative aspect-[16/9] overflow-hidden rounded-[1.1rem] bg-[#151515] sm:aspect-auto sm:h-full sm:min-h-0">
                      <img
                        src={`${base}${project.image}.webp`}
                        alt=""
                        aria-hidden="true"
                        width={1280}
                        height={800}
                        loading="lazy"
                        decoding="async"
                        style={{ objectPosition: "0% 100%" }}
                        className="absolute inset-0 h-full w-full scale-[1.12] object-cover transition-transform duration-700 group-hover:scale-[1.16]"
                      />
                    </div>
                  </div>
                </a>

                <div className="mt-5 flex flex-wrap items-end justify-between gap-5">
                  <div className="max-w-2xl">
                    <h3 className="display text-[clamp(1.5rem,3vw,2.4rem)] text-white">{project.title}</h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-white/50 sm:text-[14px]">
                      {project.summary}
                    </p>
                  </div>
                  <ul className="flex flex-wrap gap-1.5">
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

                <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-white/8 pt-3">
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
