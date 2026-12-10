import { ExternalLink } from "lucide-react";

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
    image: "16-9-ironmonger",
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

export const Projects = () => {
  return (
    <section id="projects" className="border-t border-border/40 px-5 py-16">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-2xl font-bold sm:text-3xl">Projects</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className="flex flex-col rounded-2xl border border-border/60 bg-card/40 p-6"
            >
              <img
                src={`${import.meta.env.BASE_URL}${project.image}.webp`}
                alt={`${project.title} live demo screenshot`}
                width={1280}
                height={800}
                loading="lazy"
                decoding="async"
                className="mb-5 aspect-[8/5] w-full rounded-lg border border-border/60 object-cover"
              />
              <h3 className="text-lg font-semibold">{project.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {project.summary}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-border/60 px-2.5 py-1 text-xs text-muted-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap items-center gap-4 text-sm font-medium">
                {project.live ? (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-primary hover:underline"
                  aria-label={`Open ${project.title} demo`}
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    Live
                  </a>
                ) : null}
                {project.api && (
                  <a href={project.api} target="_blank" rel="noreferrer" className="text-primary hover:underline">
                    Catalog API
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
