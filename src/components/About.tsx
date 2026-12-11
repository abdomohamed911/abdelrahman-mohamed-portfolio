import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { FloatingObjects } from "@/components/FloatingObjects";
import { Reveal } from "@/components/Reveal";

export const About = () => (
  <section id="about" className="relative overflow-hidden bg-[#080808] px-4 py-20 sm:px-8 sm:py-28">
    <FloatingObjects />
    <div className="relative mx-auto max-w-4xl text-center">
      <Reveal>
        <h2 className="display outline-display text-[clamp(2.6rem,11vw,8.5rem)]">About me</h2>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="mx-auto mt-8 max-w-2xl text-[15px] leading-[1.75] text-white/60 sm:text-lg">
          I&apos;m a computer science student at Alamein International University and a full-stack
          engineer. Most of my work sits where a product meets a model: retrieval pipelines, prompt
          chains and the plain web app around them that people actually use. I&apos;ve built a
          storefront with carts and orders, a document search that answers by quoting the text, and a
          workspace that saves as you type. I like the part where something half-working becomes
          something someone can use.
        </p>
      </Reveal>
      <Reveal delay={0.16}>
        <div className="mt-10 flex justify-center">
          <Link to="/contact" className="pill">
            Let&apos;s talk
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Reveal>
    </div>
  </section>
);
