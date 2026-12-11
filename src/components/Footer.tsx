const shapes = [
  { color: "#ff5a1f", shape: "rounded-full" },
  { color: "#a45df5", shape: "rounded-[30%]" },
  { color: "#f5c542", shape: "rounded-full" },
  { color: "#2ec4b6", shape: "rounded-[40%_10%_40%_10%]" },
  { color: "#ff2e93", shape: "rounded-[20%]" },
  { color: "#8b6cff", shape: "rounded-full" },
  { color: "#ff8a4c", shape: "rounded-[45%_45%_10%_10%]" },
  { color: "#4cc9f0", shape: "rounded-[10%_45%_10%_45%]" },
];

export const Footer = () => (
  <footer className="shell relative overflow-hidden bg-[#080808] pb-[calc(var(--unit)*1.4)] pt-[calc(var(--unit)*2)] sm:pb-[calc(var(--unit)*0.42)] sm:pt-[calc(var(--unit)*0.73)]">
    <div className="mx-auto max-w-[1400px]">
      <h2 className="display outline-type-light whitespace-nowrap text-center text-[clamp(1.9rem,9vw,7.5rem)] leading-[0.9]">
        Abdelrahman Mohamed
      </h2>

      <div className="mt-12 grid gap-8 border-t border-white/10 pt-8 text-[12px] text-white/45 sm:grid-cols-3">
        <div>
          <p className="text-[10px] uppercase tracking-[0.24em] text-white/30">Contact</p>
          <a href="mailto:Abdelrahmanmohamed9112@gmail.com" className="mt-3 block hover:text-white">
            Abdelrahmanmohamed9112@gmail.com
          </a>
          <a href="tel:+201276195882" className="mt-1 block hover:text-white">
            +20 127 619 5882
          </a>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-[0.24em] text-white/30">Elsewhere</p>
          <a
            href="https://www.linkedin.com/in/eng-abdelrahmanmohamed"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 block hover:text-white"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/abdomohamed911"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 block hover:text-white"
          >
            GitHub
          </a>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-[0.24em] text-white/30">Based in</p>
          <p className="mt-3">Alexandria, Egypt</p>
          <p className="mt-1">Open to remote</p>
        </div>
      </div>

      <div className="mt-10 flex items-center justify-between gap-3 overflow-hidden">
        {shapes.map((item, index) => (
          <span
            key={index}
            aria-hidden="true"
            className={`h-[clamp(28px,5vw,64px)] w-[clamp(28px,5vw,64px)] shrink-0 ${item.shape}`}
            style={{
              background: `radial-gradient(circle at 32% 28%, rgba(255,255,255,0.55), ${item.color} 55%)`,
              boxShadow: `0 18px 30px -14px ${item.color}`,
            }}
          />
        ))}
      </div>

      <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-[10px] uppercase tracking-[0.2em] text-white/25 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Abdelrahman Mohamed</p>
        <p>Built with React, TypeScript and Tailwind</p>
      </div>
    </div>
  </footer>
);
