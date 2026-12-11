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
  <section id="skills" className="px-5 py-20 sm:py-28">
    <div className="mx-auto max-w-6xl">
      <h2 className="display text-[clamp(2.2rem,7vw,4.5rem)]">Toolkit</h2>
      <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
        {groups.map(([title, ...items]) => (
          <div key={title} className="border-t border-white/10 pt-4">
            <dt className="text-[10px] uppercase tracking-[0.24em] text-white/40">{title}</dt>
            <dd className="mt-3 flex flex-wrap gap-2">
              {items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/12 px-3 py-1.5 text-[12px] text-white/60"
                >
                  {item}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);
