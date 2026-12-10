const groups = [
  ["Languages", "JavaScript", "TypeScript", "Python", "Java", "C++"],
  ["Frontend", "React", "Angular", "Next.js", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"],
  ["Backend", "Node.js", "Express", "REST APIs", "GraphQL", "OAuth/OIDC", "JWT"],
  ["AI and LLMs", "RAG", "LangChain", "OpenAI API", "Anthropic API", "Embeddings", "Chroma", "Pinecone", "Prompt chaining", "Function calling", "Agentic systems", "vLLM / Ollama"],
  ["Data and streaming", "MongoDB", "PostgreSQL", "Redis", "Kafka"],
  ["DevOps and cloud", "Docker", "Kubernetes / ECS", "GitHub Actions", "CI/CD", "AWS (EC2, S3, Lambda)", "Vercel", "Linux"],
  ["Testing", "Jest", "PyTest", "Unit testing", "Integration testing", "TDD"],
];

export const Skills = () => (
  <section id="skills" className="border-t border-border/40 px-5 py-16">
    <div className="mx-auto max-w-5xl">
      <h2 className="text-2xl font-bold sm:text-3xl">Skills</h2>
      <dl className="mt-8 grid gap-6 sm:grid-cols-2">
        {groups.map(([title, ...items]) => (
          <div key={title}>
            <dt className="text-sm font-semibold uppercase tracking-wide text-primary">{title}</dt>
            <dd>
              <ul className="mt-2 flex flex-wrap gap-2">
                {items.map((item) => (
                  <li key={item} className="rounded-full border border-border/60 px-2.5 py-1 text-sm text-muted-foreground">
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);
