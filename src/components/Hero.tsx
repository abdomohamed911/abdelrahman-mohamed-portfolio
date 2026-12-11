import { ArrowDownRight } from "lucide-react";

const stack = [
  "React",
  "TypeScript",
  "Node.js",
  "Python",
  "LangChain",
  "RAG",
  "MongoDB",
  "Redis",
  "Docker",
  "AWS",
  "GitHub Actions",
  "Tailwind",
];

const gallery = [
  { image: "1-ironmonger", label: "Ironmonger storefront" },
  { image: "18-11-revquiz-platform", label: "ReviQuiz revision app" },
  { image: "19-12-document-rag", label: "Document RAG search" },
  { image: "2-task-management-api", label: "Task workspace" },
];

const base = import.meta.env.BASE_URL;

export const Hero = () => {
  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-32">
      <div className="mx-auto max-w-6xl px-5">
        <p className="flex items-center gap-2.5 text-[10px] uppercase tracking-[0.26em] text-white/50">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff5a1f]" aria-hidden="true" />
          Alexandria, Egypt · Open to work
        </p>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <h1 className="display text-[clamp(2.5rem,6.4vw,5.3rem)]">
              <span className="block text-white/95">Hi, I&apos;m</span>
              <span className="text-gradient block">Abdelrahman</span>
            </h1>
            <p className="mt-7 max-w-md text-[15px] leading-relaxed text-white/60 sm:text-base">
              Full-stack engineer working mostly in React, TypeScript, Node and Python. I build AI
              features that hold up outside a notebook, and I ship them as products you can open and
              click.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className="pill">
                See the work
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href="#contact" className="pill-ghost">
                Get in touch
              </a>
            </div>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-full opacity-40 blur-3xl"
              style={{ background: "radial-gradient(circle at 60% 40%, #ff2e93 0%, #ff5a1f 45%, transparent 70%)" }}
            />
            <img
              src={`${base}1-ironmonger.webp`}
              alt="Ironmonger storefront running in a browser"
              width={1280}
              height={800}
              className="relative aspect-[8/5] w-full rotate-[-2.5deg] rounded-[1.5rem] border border-white/12 object-cover shadow-[0_45px_90px_-30px_rgba(0,0,0,0.95)]"
            />
          </div>
        </div>
      </div>

      <div className="marquee mt-16 overflow-hidden border-y border-white/10 py-4">
        <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
          {[...stack, ...stack].map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="flex items-center gap-10 text-[11px] uppercase tracking-[0.28em] text-white/45"
            >
              {item}
              <span className="h-1 w-1 rounded-full bg-[#ff5a1f]" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>

      <div className="mt-10 flex gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {gallery.map((item) => (
          <img
            key={item.image}
            src={`${base}${item.image}.webp`}
            alt={item.label}
            width={1280}
            height={800}
            loading="lazy"
            decoding="async"
            className="aspect-[8/5] w-[280px] shrink-0 rounded-[1.25rem] border border-white/10 object-cover sm:w-[400px]"
          />
        ))}
      </div>
    </section>
  );
};
