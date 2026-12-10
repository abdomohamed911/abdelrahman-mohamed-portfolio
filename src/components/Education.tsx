const certificates = [
  "GAIC Generative AI Certificate, Sprints (2025)",
  "Frontend Web Development Nanodegree, Udacity (2025)",
  "ICPC ECPC, Egypt (2024), placed competitively",
  "IBM Digital Professional Skills Certificate, IBM SkillsBuild (2023)",
];

export const Education = () => {
  return (
    <section id="education" className="border-t border-border/40 px-5 py-16">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-2xl font-bold sm:text-3xl">Education and certificates</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="text-base font-semibold">Alamein International University</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              BSc in Computer Science, Sep 2023 - Jul 2027 (expected)
            </p>
            <p className="mt-1 text-sm text-muted-foreground">Alexandria, Egypt</p>
          </div>
          <div>
            <h3 className="text-base font-semibold">Certificates</h3>
            <ul className="mt-2 space-y-2 text-sm text-muted-foreground">
              {certificates.map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden="true" className="text-primary">
                    &bull;
                  </span>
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
