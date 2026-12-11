import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { FloatingObjects } from "@/components/FloatingObjects";
import { Reveal } from "@/components/Reveal";

export const About = () => (
  <section id="about" className="shell relative overflow-hidden bg-[#080808] pb-[calc(var(--unit)*1.4)] pt-[calc(var(--unit)*2)] sm:pb-[calc(var(--unit)*1.75)] sm:pt-[calc(var(--unit)*3.07)]">
    <FloatingObjects />
    <div className="relative mx-auto max-w-4xl text-center">
      <Reveal>
        <h2 className="display outline-display text-[clamp(2.8rem,10.5vw,8.6rem)]">About me</h2>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="mx-auto mt-6 max-w-2xl sm:mt-[calc(var(--unit)*0.72)] text-[15px] leading-[1.75] text-white/60 sm:text-lg">
          I&apos;m a computer science student at Alamein International University and a full-stack
          engineer. Most of my work sits where a product meets a model: retrieval pipelines, prompt
          chains and the plain web app around them that people actually use. I&apos;ve built a
          storefront with carts and orders, a document search that answers by quoting the text, and a
          workspace that saves as you type. I like the part where something half-working becomes
          something someone can use.
        </p>
      </Reveal>
      <Reveal delay={0.16}>
        <div className="mt-[calc(var(--unit)*1.21)] flex justify-center">
          <Link to="/contact" className="pill">
            Let&apos;s talk
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Reveal>
    </div>
  </section>
);
