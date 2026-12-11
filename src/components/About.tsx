const services = [
  {
    number: "01",
    title: "Full-stack web",
    body: "React and TypeScript on the front, Node and Express behind it, MongoDB or Postgres underneath. I build the whole path, from sign-in and cart to the admin view and the deploy.",
  },
  {
    number: "02",
    title: "AI and retrieval",
    body: "RAG pipelines with LangChain and embeddings, prompt chains and tool calling across the OpenAI and Anthropic APIs, plus the test harness that shows whether retrieval actually beat a plain model.",
  },
  {
    number: "03",
    title: "Ship and keep it up",
    body: "Docker, GitHub Actions, CI/CD, Redis caching and load tests. I set the pipeline up early, because finding a broken deploy at midnight is a bad way to learn.",
  },
];

export const About = () => {
  return (
    <section id="about" className="px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="display text-[clamp(2.2rem,7vw,4.5rem)]">About me</h2>
        <p className="mx-auto mt-8 max-w-2xl text-[15px] leading-relaxed text-white/60 sm:text-base">
          I&apos;m a fourth-year Computer Science student at Alamein International University,
          graduating in 2027. I got into AI work at Sprints, where I built the retrieval pipeline for
          an e-learning platform and tested it against a plain GPT-4 baseline. Since then I&apos;ve
          built an AI code review assistant that runs inside GitHub Actions, a storefront with a real
          checkout, and a few smaller apps I made to learn the stack properly. When something breaks
          I read the logs before I rewrite anything.
        </p>
        <a href="#contact" className="pill mt-9">
          Contact me
        </a>
      </div>

      <div className="mx-auto mt-20 max-w-6xl">
        <h3 className="display text-[clamp(1.8rem,5.5vw,3.4rem)]">What I do</h3>
        <div className="mt-8">
          {services.map((service) => (
            <div
              key={service.number}
              className="grid gap-3 border-t border-white/10 py-7 sm:grid-cols-[5rem_1fr_1.4fr] sm:items-baseline sm:gap-6"
            >
              <span className="font-display text-lg text-white/25">{service.number}</span>
              <h4 className="display text-xl text-white sm:text-2xl">{service.title}</h4>
              <p className="text-sm leading-relaxed text-white/55">{service.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
