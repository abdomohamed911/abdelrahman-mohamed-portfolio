import { Link } from "react-router-dom";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Education } from "@/components/Education";
import { Contact } from "@/components/Contact";
import { Reveal } from "@/components/Reveal";

const base = import.meta.env.BASE_URL;
const partners = [
  {
    name: "Sprints",
    role: "Generative AI Engineer",
    period: "Jan 2025 - Mar 2025",
    body: "Built the RAG pipeline for an e-learning platform: LangChain, OpenAI embeddings and Chroma, with a PyTest harness across about 40 domain test cases to check retrieval quality against a zero-shot baseline.",
  },
  {
    name: "Udacity",
    role: "Full-Stack Developer Intern",
    period: "Sep 2024 - Jan 2025",
    body: "Two internal Angular and TypeScript applications, Jest tests on the reducer and service logic, and a run of Lighthouse fixes including three LCP regressions.",
  },
  {
    name: "IBM SkillsBuild",
    role: "Student Ambassador",
    period: "Sep 2023 - Apr 2026",
    body: "Workshops on Git, OOP and code review for computer science students, plus study groups through the AI, cloud and cybersecurity tracks.",
  },
  {
    name: "Castle at Raya",
    role: "Sales Promoter",
    period: "Sep 2026 - Present",
    body: "Retail floor work alongside study: meeting people, matching them to what they came in for, and learning how a store actually runs.",
  },
];


export const Customers = () => (
  <section className="shell bg-[#080808] pb-[calc(var(--unit)*2)] pt-[calc(var(--unit)*3)] sm:pb-[calc(var(--unit)*2.5)] sm:pt-[calc(var(--unit)*3.2)]">
    <div className="mx-auto max-w-[1400px]">
      <Reveal>
        <p className="flex items-center gap-2.5 text-[10px] uppercase tracking-[0.26em] text-white/45">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff5a1f]" aria-hidden="true" />
          Customers
        </p>
      </Reveal>
      <Reveal delay={0.05}>
        <h1 className="display mt-5 text-[clamp(2.6rem,11vw,9rem)] text-white">Who I&apos;ve worked with</h1>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="mt-6 max-w-xl text-[14px] leading-relaxed text-white/55 sm:text-[15px]">
          Teams and programs I&apos;ve worked inside, and what I actually did there. No logo wall, just
          the work.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-5">
        {partners.map((partner, index) => (
          <Reveal key={partner.name} delay={index * 0.04}>
            <article className="group h-full overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#0f0f0f] p-6 transition-colors hover:border-white/25 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="font-display text-[12px] tracking-[0.2em] text-white/30">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="rounded-full border border-white/15 px-3 py-1.5 text-[9px] uppercase tracking-[0.2em] text-white/55">
                  {partner.period}
                </span>
              </div>
              <h2 className="display mt-6 text-[clamp(1.6rem,3.4vw,2.6rem)] text-white">{partner.name}</h2>
              <p className="mt-2 text-[12px] uppercase tracking-[0.16em] text-[#ff8a4c]">{partner.role}</p>
              <p className="mt-4 text-[13px] leading-relaxed text-white/50 sm:text-[14px]">{partner.body}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export const ProjectsPage = () => (
  <>
    <div className="h-16 sm:h-20" />
    <Projects />
    <div className="mx-1 rounded-[2rem] bg-[#f2f0ec] sm:mx-2 sm:rounded-[2.5rem]">
      <Experience />
      <Education />
    </div>
  </>
);

export const ContactPage = () => (
  <div className="bg-[#f2f0ec] pt-20 text-[#0c0c0c] sm:pt-24">
    <div className="shell">
      <Reveal>
        <p className="text-[10px] uppercase tracking-[0.26em] text-black/40">Contact</p>
      </Reveal>
    </div>
    <Contact />
  </div>
);



export const Fullscreen = () => (
  <div className="relative min-h-screen overflow-hidden bg-[#080808]">
    <div
      aria-hidden="true"
      className="absolute inset-0"
      style={{
        background:
          "radial-gradient(circle at 50% 40%, rgba(255,90,31,0.35), rgba(255,46,147,0.18) 42%, transparent 72%)",
      }}
    />
    <div className="absolute inset-0 flex items-end justify-center">
      <img
        src={`${base}2-portrait.png`}
        alt="Abdelrahman Mohamed"
        className="max-h-[88vh] w-auto max-w-[94vw] object-contain"
      />
    </div>
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-1/2"
      style={{ background: "linear-gradient(to top, #080808 0%, rgba(8,8,8,0.72) 38%, transparent 100%)" }}
    />
    <div className="relative z-10 flex min-h-screen flex-col justify-between p-6 sm:p-10">
      <div className="flex items-center justify-between">
        <Link to="/" className="display text-[13px] tracking-[0.14em] text-white">
          A.M.
        </Link>
        <Link
          to="/"
          className="rounded-full border border-white/25 px-5 py-3 text-[10px] uppercase tracking-[0.2em] text-white/80 hover:border-white/60"
        >
          Back
        </Link>
      </div>
      <div>
        <h1 className="display text-[clamp(2.4rem,10vw,8rem)] leading-[0.85] text-white">
          Abdelrahman
          <br />
          Mohamed
        </h1>
        <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-white/55">
          Full-stack engineer in Alexandria, Egypt. React, TypeScript, Node and Python, with a focus
          on LLM and RAG work.
        </p>
      </div>
    </div>
  </div>
);
