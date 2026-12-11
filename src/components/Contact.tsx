import { useState } from "react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { MaskedLines } from "@/components/MaskedLines";

const email = "Abdelrahmanmohamed9112@gmail.com";

const fieldClass =
  "peer w-full border-b border-black/20 bg-transparent py-3 text-[14px] text-[#0c0c0c] outline-none transition-colors placeholder:text-black/35 focus:border-transparent";

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <label className="group flex flex-col gap-1">
    <span className="text-[10px] uppercase tracking-[0.2em] text-black/40 transition-colors duration-300 group-focus-within:text-[#ff5a1f]">
      {label}
    </span>
    <div className="relative">
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-[#ff5a1f] transition-transform duration-300 ease-out peer-focus:scale-x-100"
      />
    </div>
  </label>
);

export const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [opening, setOpening] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setOpening(true);
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name || "someone"}`);
    const body = encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}\n${form.phone}`.trim());
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  const field = fieldClass;

  return (
    <section id="contact" className="shell relative bg-[#f2f0ec] pb-[calc(var(--unit)*2)] pt-[calc(var(--unit)*0.5)] text-[#0c0c0c] sm:pb-[calc(var(--unit)*2)] sm:pt-[var(--unit)]">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <h2 className="display max-w-[calc(var(--unit)*6)] text-[clamp(2.8rem,9vw,7rem)] uppercase leading-[0.82] tracking-[-0.02em]">
            <MaskedLines lines={["Let's", "Get in", "Touch"]} stagger={0.11} />
          </h2>
        </Reveal>

        <div className="mt-[calc(var(--unit)*1.2)] grid gap-12 sm:mt-[calc(var(--unit)*1.5)] lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <div className="space-y-6">
              <p className="max-w-sm text-[14px] leading-relaxed text-black/55 sm:text-[15px]">
                I&apos;m open to internships, junior full-stack roles and freelance work. If you have
                something in mind, send a note and I&apos;ll reply with what I can do and how long it
                would take.
              </p>
              <ul className="space-y-4 text-[13px] sm:text-[14px]">
                <li>
                  <a href={`mailto:${email}`} className="group inline-flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-black/15">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="border-b border-transparent group-hover:border-black/40">{email}</span>
                  </a>
                </li>
                <li className="inline-flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-black/15">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <a href="tel:+201276195882" className="hover:underline">
                    +20 127 619 5882
                  </a>
                </li>
                <li className="inline-flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-black/15">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>Alexandria, Egypt</span>
                </li>
              </ul>
              <div className="flex flex-wrap gap-3 pt-2 text-[11px] uppercase tracking-[0.18em]">
                <a
                  href="https://www.linkedin.com/in/eng-abdelrahmanmohamed"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/15 px-4 py-2.5 hover:border-black/45"
                >
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href="https://github.com/abdomohamed911"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/15 px-4 py-2.5 hover:border-black/45"
                >
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <form onSubmit={handleSubmit} className="grid gap-6 sm:grid-cols-2">
              <Field label="Full name">
                <input
                  required
                  className={field}
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                  placeholder="Your name"
                />
              </Field>
              <Field label="Email">
                <input
                  required
                  type="email"
                  className={field}
                  value={form.email}
                  onChange={(event) => setForm({ ...form, email: event.target.value })}
                  placeholder="you@company.com"
                />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Phone">
                  <input
                    className={field}
                    value={form.phone}
                    onChange={(event) => setForm({ ...form, phone: event.target.value })}
                    placeholder="Optional"
                  />
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Field label="Message">
                  <textarea
                    required
                    rows={4}
                    className={`${field} resize-none`}
                    value={form.message}
                    onChange={(event) => setForm({ ...form, message: event.target.value })}
                    placeholder="What are you building?"
                  />
                </Field>
              </div>
              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={opening}
                  className="pill-dark group/btn relative overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70"
                >
                  <span className="relative z-10 inline-flex items-center gap-2">
                    {opening ? "Opening your mail app" : "Send"}
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 z-0 origin-left scale-x-0 bg-[#ff8a4c] transition-transform duration-300 ease-out group-hover/btn:scale-x-100 group-focus-visible/btn:scale-x-100"
                  />
                </button>
                <p className="mt-3 text-[11px] text-black/40">
                  This opens your mail app with the message ready to send.
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
