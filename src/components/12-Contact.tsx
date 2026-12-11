import { useState } from "react";
import { Reveal } from "@/components/Reveal";

const email = "abdelrahmanmohamed9112@gmail.com";

export const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const update = (key: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((current) => ({ ...current, [key]: event.target.value }));

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name || "someone"}`);
    const body = encodeURIComponent(
      [form.message, form.name, form.email, form.phone].filter(Boolean).join("\n"),
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="sheet contact" id="contact">
      <div className="contact__grid">
        <Reveal>
          <h2 className="contact__title">
            Let&apos;s
            <br />
            get in
            <br />
            touch
          </h2>
          <a className="contact__mail" href={`mailto:${email}`}>
            {email}
          </a>
        </Reveal>
        <Reveal delay={0.1}>
          <form className="form" onSubmit={submit}>
            <input
              className="field"
              placeholder="Full Name*"
              value={form.name}
              onChange={update("name")}
              required
              aria-label="Full name"
            />
            <div className="form__row">
              <input
                className="field"
                type="email"
                placeholder="Email*"
                value={form.email}
                onChange={update("email")}
                required
                aria-label="Email"
              />
              <input
                className="field"
                type="tel"
                placeholder="Phone"
                value={form.phone}
                onChange={update("phone")}
                aria-label="Phone"
              />
            </div>
            <textarea
              className="field"
              placeholder="Message"
              value={form.message}
              onChange={update("message")}
              aria-label="Message"
            />
            <button className="form__submit" type="submit">
              Send
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
};
