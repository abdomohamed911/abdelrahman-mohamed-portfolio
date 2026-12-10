type Job = {
  role: string;
  org: string;
  period: string;
  place: string;
  points: string[];
};

const jobs: Job[] = [
  {
    role: "Sales Promoter",
    org: "Castle at Raya",
    period: "Sep 2026 – Present",
    place: "",
    points: [],
  },
  {
    role: "Sales Promoter",
    org: "IQ Egypt (B.TECH)",
    period: "2026",
    place: "",
    points: [],
  },
  {
    role: "Generative AI Engineer",
    org: "Sprints",
    period: "Jan 2025 – Mar 2025",
    place: "Alexandria, Egypt",
    points: [
      "Built a RAG pipeline for an e-learning platform with LangChain, OpenAI text-embedding-3-small and Chroma; retrieval accuracy improved measurably over a vanilla GPT-4 zero-shot baseline, validated by a custom PyTest harness across about 40 domain-specific test cases.",
      "Designed prompt chaining and agentic workflows to process educational content end to end, and cut mean response latency by reworking context window usage and chunking rather than adding model calls.",
    ],
  },
  {
    role: "Full-Stack Developer Intern",
    org: "Udacity",
    period: "Sep 2024 – Jan 2025",
    place: "Remote",
    points: [
      "Delivered 2 internal web applications in Angular and TypeScript, with Jest unit tests on critical reducer and service logic reaching 82% line coverage on owned modules.",
      "Fixed 30+ UI/UX bugs with Chrome DevTools and Lighthouse, including three LCP regressions checked with before and after performance scores, and took part in 20+ Agile code reviews.",
    ],
  },
  {
    role: "IBM SkillsBuild Student Ambassador",
    org: "IBM SkillsBuild",
    period: "Sep 2023 – Apr 2026",
    place: "Egypt",
    points: [
      "Led workshops on Git, OOP fundamentals and code-review practices for CS students, with 30 to 80 attendees across sessions.",
      "Completed IBM learning tracks in AI, cloud computing and cybersecurity, and supported peers through certification prep and study groups.",
    ],
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="border-t border-border/40 px-5 py-16">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-2xl font-bold sm:text-3xl">Experience</h2>
        <ol className="mt-8 space-y-8">
          {jobs.map((job) => (
            <li key={job.role + job.org} className="border-l border-border/60 pl-5">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-base font-semibold">
                  {job.role}, <span className="text-primary">{job.org}</span>
                </h3>
                <p className="text-sm text-muted-foreground">{job.period}</p>
              </div>
              {job.place && <p className="mt-1 text-sm text-muted-foreground">{job.place}</p>}
              {job.points.length > 0 && <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                {job.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span aria-hidden="true" className="text-primary">
                      •
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
