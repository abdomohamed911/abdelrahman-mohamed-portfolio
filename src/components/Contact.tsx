import { Github, Linkedin, Mail, MapPin } from "lucide-react";

const channels = [
  {
    label: "Abdelrahmanmohamed9112@gmail.com",
    href: "mailto:Abdelrahmanmohamed9112@gmail.com",
    icon: Mail,
  },
  {
    label: "linkedin.com/in/eng-abdelrahmanmohamed",
    href: "https://www.linkedin.com/in/eng-abdelrahmanmohamed/",
    icon: Linkedin,
  },
  {
    label: "github.com/abdomohamed911",
    href: "https://github.com/abdomohamed911",
    icon: Github,
  },
  { label: "Alexandria, Egypt", href: null, icon: MapPin },
];

export const Contact = () => {
  return (
    <section id="contact" className="border-t border-border/40 px-5 py-16">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-2xl font-bold sm:text-3xl">Contact</h2>
        <p className="mt-4 max-w-2xl text-base text-muted-foreground">
          Open to SDE internships and junior AI engineering roles, remote or in Alexandria.
        </p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {channels.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              {href ? (
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  className="flex items-center gap-3 rounded-xl border border-border/60 px-4 py-3 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="break-all">{label}</span>
                </a>
              ) : (
                <div className="flex items-center gap-3 rounded-xl border border-border/60 px-4 py-3 text-sm text-muted-foreground">
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{label}</span>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
