import { useState } from "react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const email = "Abdelrahmanmohamed9112@gmail.com";

export const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name || "someone"}`);
    const body = encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}\n${form.phone}`.trim());
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  const field =
    "w-full border-b border-black/20 bg-transparent py-3 text-[14px] text-[#0c0c0c] outline-none transition-colors placeholder:text-black/35 focus:border-[#ff5a1f]";

  return (
    <section id="contact" className="relative bg-[#f2f0ec] px-4 pb-24 pt-6 text-[#0c0c0c] sm:px-8 sm:pb-32">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <h2 className="display text-center text-[clamp(2rem,7.5vw,6rem)] leading-[0.9]">
            Let&apos;s get in touch
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-12 sm:mt-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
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
              <label className="flex flex-col gap-1">
                <span className="text-[10px] uppercase tracking-[0.2em] text-black/40">Full name</span>
                <input
                  required
                  className={field}
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                  placeholder="Your name"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-[10px] uppercase tracking-[0.2em] text-black/40">Email</span>
                <input
                  required
                  type="email"
                  className={field}
                  value={form.email}
                  onChange={(event) => setForm({ ...form, email: event.target.value })}
                  placeholder="you@company.com"
                />
              </label>
              <label className="flex flex-col gap-1 sm:col-span-2">
                <span className="text-[10px] uppercase tracking-[0.2em] text-black/40">Phone</span>
                <input
                  className={field}
                  value={form.phone}
                  onChange={(event) => setForm({ ...form, phone: event.target.value })}
                  placeholder="Optional"
                />
              </label>
              <label className="flex flex-col gap-1 sm:col-span-2">
                <span className="text-[10px] uppercase tracking-[0.2em] text-black/40">Message</span>
                <textarea
                  required
                  rows={4}
                  className={`${field} resize-none`}
                  value={form.message}
                  onChange={(event) => setForm({ ...form, message: event.target.value })}
                  placeholder="What are you building?"
                />
              </label>
              <div className="sm:col-span-2">
                <button type="submit" className="pill-dark">
                  Send
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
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
