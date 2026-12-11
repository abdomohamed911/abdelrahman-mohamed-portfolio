import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Character } from "@/components/Character";
import { FloatingObjectsHero } from "@/components/FloatingObjects";

const stack = [
  "React",
  "TypeScript",
  "Node.js",
  "Python",
  "LangChain",
  "RAG",
  "MongoDB",
  "PostgreSQL",
  "Redis",
  "Docker",
  "AWS",
  "GitHub Actions",
];

export const Hero = () => {
  return (
    <section id="top" className="relative overflow-hidden bg-[#080808] pb-[calc(var(--unit)*0.6)] pt-[calc(var(--unit)*4)] sm:pt-[calc(var(--unit)*1.2)]">
      <FloatingObjectsHero />
      <div className="shell">
        <p className="flex items-center gap-2.5 text-[10px] uppercase tracking-[0.26em] text-white/45">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff5a1f]" aria-hidden="true" />
          Alexandria, Egypt · Open to work
        </p>

        <div className="relative mt-5 flex flex-col items-center sm:mt-8">
          <h1 className="relative z-0 w-full text-center">
            <span className="display block text-[clamp(1.8rem,5vw,4rem)] text-white/80">Hi, I&apos;m</span>
            <span className="display block whitespace-nowrap text-[clamp(2.9rem,13.2vw,13.5rem)] leading-[0.82] text-white">
              Abdelrahman
            </span>
          </h1>

          <div className="relative z-10 -mt-[clamp(0px,5vw,64px)]">
            <Character />
          </div>

          <div className="relative z-20 mt-4 grid w-full gap-6 sm:mt-0 sm:grid-cols-[1.15fr_0.85fr] sm:items-end">
            <p className="max-w-[92%] sm:max-w-[calc(var(--unit)*3.6)] text-[14px] leading-relaxed text-white/60 sm:text-[15px]">
              Full-stack engineer working mostly in React, TypeScript, Node and Python. I build AI
              features that hold up outside a notebook, and I ship them as products you can open and
              click.
            </p>
            <div className="flex sm:justify-end">
              <Link to="/contact" className="pill">
                Contact me
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="marquee edge-fade mt-10 overflow-hidden border-y border-white/10 py-4">
        <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
          {[...stack, ...stack, ...stack, ...stack].map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="flex items-center gap-10 text-[11px] uppercase tracking-[0.3em] text-white/40"
            >
              {item}
              <span className="h-1 w-1 rounded-full bg-[#ff5a1f]" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
