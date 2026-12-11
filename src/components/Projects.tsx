import { ArrowUpRight } from "lucide-react";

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
    summary: "Searches Sherlock Holmes stories using embeddings and keyword matching. The demo shows matching passages with scores and answers by quoting the text rather than calling a language model.",
    stack: ["Python", "Embeddings", "TF-IDF"],
    live: "https://document-rag-1bw9.onrender.com",
  },
  {
    title: "Census Income Model",
    image: "20-13-census-income-model",
    summary: "Compares classifiers on the UCI Adult dataset using pandas and scikit-learn. The demo runs a prediction, and the repo records results on held-out data.",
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
    summary: "A Notion-style workspace where pages live in a sidebar and the block editor handles headings, bullets and to-dos that save as you type. You can sign up, give a task a priority colour and a due date, drag pages and blocks around, run a 25 minute focus timer, and see tasks on a calendar on the day they are due.",
    stack: ["JavaScript", "Node.js", "Express"],
    live: "https://task-management-api-yc0p.onrender.com/app/",
  },
];

const base = import.meta.env.BASE_URL;

export const Projects = () => {
  return (
    <section id="projects" className="px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="display text-[clamp(2.2rem,7vw,4.5rem)]">Selected work</h2>
        <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/50">
          Seven things I built and shipped. Every card opens the live demo.
        </p>

        <div className="mt-12">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="grid gap-6 border-t border-white/10 py-10 md:grid-cols-[1fr_1.1fr] md:items-center md:gap-12"
            >
              <div>
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-sm text-white/25">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="display text-[clamp(1.5rem,3.6vw,2.4rem)] text-white">
                    {project.title}
                  </h3>
                </div>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-white/55">
                  {project.summary}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-white/15 px-2.5 py-1 text-[11px] uppercase tracking-[0.08em] text-white/50"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="pill"
                    aria-label={`Open the ${project.title} live demo`}
                  >
                    Live demo
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  {project.api ? (
                    <a
                      href={project.api}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[11px] uppercase tracking-[0.18em] text-white/55 transition-colors hover:text-white"
                    >
                      Catalog API
                    </a>
                  ) : null}
                </div>
              </div>

              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="group block overflow-hidden rounded-[1.35rem] border border-white/10"
                tabIndex={-1}
                aria-hidden="true"
              >
                <img
                  src={`${base}${project.image}.webp`}
                  alt=""
                  width={1280}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[8/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
