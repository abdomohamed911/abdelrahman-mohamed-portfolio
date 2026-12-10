export const About = () => {
  return (
    <section id="about" className="border-t border-border/40 px-5 py-16">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-2xl font-bold sm:text-3xl">About</h2>
        <div className="mt-6 max-w-3xl space-y-4 text-base leading-relaxed text-muted-foreground">
          <p>
            I'm a full-stack engineer and GenAI developer. At
            Sprints I built a retrieval pipeline for an e-learning platform with LangChain, OpenAI
            embeddings and Chroma, and measured it against a GPT-4 zero-shot baseline with a custom
            PyTest harness across about 40 domain-specific test cases.
          </p>
          <p>
            I use React, TypeScript and Node.js for web development and Python for AI projects. My work
            includes an AI code review assistant that routes each changed file across the OpenAI and
            Anthropic APIs and runs inside GitHub Actions, and a storefront with an Express API,
            MongoDB, Redis caching and Docker Compose for the whole stack.
          </p>
          <p>
            I'm in my fourth year of Computer Science at Alamein International University,
            with an expected graduation in 2027. As an IBM SkillsBuild student ambassador, I ran
            workshops on Git, OOP and code review, and I placed competitively at ECPC 2024.
          </p>
        </div>
      </div>
    </section>
  );
};
