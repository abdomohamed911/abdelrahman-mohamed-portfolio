const certificates = [
  "GAIC Generative AI Certificate, Sprints (2025)",
  "Frontend Web Development Nanodegree, Udacity (2025)",
  "ICPC ECPC, Egypt (2024), placed competitively",
  "IBM Digital Professional Skills Certificate, IBM SkillsBuild (2023)",
];

export const Education = () => {
  return (
    <section id="education" className="px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="display text-[clamp(2.2rem,7vw,4.5rem)]">Education</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <div className="border-t border-white/10 pt-5">
            <h3 className="display text-xl text-white">Alamein International University</h3>
            <p className="mt-2 text-sm text-white/55">BSc in Computer Science</p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-white/40">
              Sep 2023 - Jul 2027 (expected) · Alexandria, Egypt
            </p>
          </div>
          <div className="border-t border-white/10 pt-5">
            <h3 className="display text-xl text-white">Certificates</h3>
            <ul className="mt-3 space-y-3 text-sm text-white/55">
              {certificates.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#ff5a1f]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
