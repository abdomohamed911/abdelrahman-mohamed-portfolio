import { ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react";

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
    <section id="contact" className="relative overflow-hidden px-5 pb-16 pt-20 sm:pb-24 sm:pt-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(circle, #ff2e93 0%, #ff5a1f 50%, transparent 72%)" }}
      />
      <div className="relative mx-auto max-w-6xl">
        <h2 className="display text-[clamp(2.4rem,9vw,6.4rem)]">
          <span className="block text-white/95">Let&apos;s build</span>
          <span className="text-gradient block">something</span>
        </h2>
        <div className="mt-8 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-md text-[15px] leading-relaxed text-white/60">
            Open to SDE internships and junior AI roles, remote or in Alexandria. Send a line about
            what you&apos;re building and I&apos;ll reply.
          </p>
          <a href="mailto:Abdelrahmanmohamed9112@gmail.com" className="pill">
            Email me
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <ul className="mt-14 grid gap-px overflow-hidden rounded-[1.25rem] border border-white/10 bg-white/10 sm:grid-cols-2">
          {channels.map(({ label, href, icon: Icon }) => {
            const content = (
              <>
                <Icon className="h-4 w-4 shrink-0 text-[#ff8a4c]" aria-hidden="true" />
                <span className="break-all text-sm text-white/70">{label}</span>
              </>
            );
            return (
              <li key={label} className="bg-[#050505]">
                {href ? (
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noreferrer" : undefined}
                    className="flex items-center gap-3 px-5 py-5 transition-colors hover:bg-white/[0.04]"
                  >
                    {content}
                  </a>
                ) : (
                  <div className="flex items-center gap-3 px-5 py-5">{content}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
