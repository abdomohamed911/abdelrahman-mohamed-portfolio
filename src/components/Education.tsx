import { Reveal } from "@/components/Reveal";

const certificates = [
  "GAIC Generative AI Certificate, Sprints (2025)",
  "Frontend Web Development Nanodegree, Udacity (2025)",
  "ICPC ECPC, Egypt (2024), placed competitively",
  "IBM Digital Professional Skills Certificate, IBM SkillsBuild (2023)",
];

export const Education = () => (
  <section id="education" className="relative bg-[#f2f0ec] px-[calc(var(--unit)*1.4)] pb-[calc(var(--unit)*2)] text-[#0c0c0c] sm:px-[calc(var(--unit)*2)] sm:pb-[calc(var(--unit)*2.5)]">
    <div className="mx-auto max-w-[1400px]">
      <Reveal>
        <h2 className="display text-[clamp(2.4rem,10vw,8rem)]">Education</h2>
      </Reveal>
      <div className="mt-8 grid gap-8 sm:mt-12 md:grid-cols-2 md:gap-14">
        <Reveal>
          <div className="border-t border-black/15 pt-5">
            <h3 className="display text-[clamp(1.3rem,2.4vw,1.9rem)]">Alamein International University</h3>
            <p className="mt-2 text-[14px] text-black/55">BSc in Computer Science</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-black/40">
              Sep 2023 – Jul 2027 (expected) · Alexandria, Egypt
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="border-t border-black/15 pt-5">
            <h3 className="display text-[clamp(1.3rem,2.4vw,1.9rem)]">Certificates</h3>
            <ul className="mt-3 space-y-3 text-[13px] text-black/55 sm:text-[14px]">
              {certificates.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#ff5a1f]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);
