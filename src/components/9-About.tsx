import { Reveal } from "@/components/Reveal";

export const About = () => (
  <section className="about" id="about">
    <span className="orb orb--1" aria-hidden="true" />
    <span className="orb orb--2" aria-hidden="true" />
    <span className="orb orb--3" aria-hidden="true" />
    <span className="orb orb--4" aria-hidden="true" />
    <div className="about__inner">
      <Reveal as="h2" className="display display--stroke">
        About me
      </Reveal>
      <Reveal as="p" className="about__lead" delay={0.08}>
        I&apos;m a computer science student at Alamein International University and a full-stack engineer.
        Most of my work sits where a product meets a model. I&apos;ve shipped a storefront with carts and
        orders, a document search that answers by quoting the text, and a workspace that saves as you
        type. Let&apos;s build something worth using.
      </Reveal>
      <Reveal className="about__cta" delay={0.16}>
        <a className="btn" href="#contact">
          Contact me
        </a>
      </Reveal>
    </div>
  </section>
);
