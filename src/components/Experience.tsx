import { Reveal } from "@/components/Reveal";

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

export const Experience = () => (
  <section id="experience" className="relative bg-[#f2f0ec] px-[calc(var(--unit)*1.4)] py-[calc(var(--unit)*2)] text-[#0c0c0c] sm:px-[calc(var(--unit)*2)] sm:py-[var(--unit)]">
    <div className="mx-auto max-w-[1400px]">
      <Reveal>
        <h2 className="display text-[clamp(2.4rem,10vw,8rem)]">Experience</h2>
      </Reveal>

      <div className="mt-[calc(var(--unit)*1.5)] sm:mt-[calc(var(--unit)*1.03)]">
        {jobs.map((job, index) => (
          <Reveal key={`${job.role}-${job.org}`} delay={index * 0.04}>
            <div className="grid gap-4 border-t border-black/15 py-[calc(var(--unit)*0.65)] sm:grid-cols-[calc(var(--unit)*1.85)_1fr_1.25fr] sm:gap-8">
              <span className="font-display text-[13px] tracking-[0.18em] text-black/35">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="display text-[clamp(1.35rem,2.6vw,2rem)]">{job.role}</h3>
                <p className="mt-2 text-[13px] text-[#b8460f]">{job.org}</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-black/40">
                  {job.period}
                  {job.place ? ` · ${job.place}` : ""}
                </p>
              </div>
              {job.points.length > 0 ? (
                <ul className="space-y-3 text-[13px] leading-relaxed text-black/55 sm:text-[14px]">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#ff5a1f]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-[13px] leading-relaxed text-black/45">
                  Retail floor work alongside study, mostly helping people find what they came in for.
                </p>
              )}
            </div>
          </Reveal>
        ))}
        <div className="border-t border-black/15" />
      </div>
    </div>
  </section>
);
