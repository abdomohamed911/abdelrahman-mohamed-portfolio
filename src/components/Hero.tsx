import { Github, Linkedin, Mail } from "lucide-react";

const links = [
  { label: "GitHub", href: "https://github.com/abdomohamed911", icon: Github },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/eng-abdelrahmanmohamed/",
    icon: Linkedin,
  },
  { label: "Email", href: "mailto:Abdelrahmanmohamed9112@gmail.com", icon: Mail },
];

export const Hero = () => {
  return (
    <section id="top" className="px-5 pb-16 pt-14 sm:pb-24 sm:pt-20">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-medium text-primary">
          Alexandria, Egypt · Open to SDE internships and junior AI roles
        </p>
        <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-6xl">
          Abdelrahman Mohamed
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
          Full-stack engineer building with LLMs and RAG. Fourth-year Computer Science student at
          Alamein International University, graduating 2027.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {links.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noreferrer" : undefined}
              className="inline-flex items-center gap-2 rounded-full border border-border/70 px-4 py-2 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
