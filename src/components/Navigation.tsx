import { useEffect, useState } from "react";

const links = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`mx-auto flex max-w-[1500px] items-center justify-between px-4 py-4 transition-colors duration-500 sm:px-8 ${
          scrolled ? "backdrop-blur-md" : ""
        }`}
      >
        <a href="#top" className="display text-[13px] tracking-[0.14em] text-white mix-blend-difference">
          A.M.
        </a>

        <nav className="hidden items-center gap-9 text-[10px] uppercase tracking-[0.24em] text-white mix-blend-difference sm:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="opacity-70 transition-opacity hover:opacity-100">
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="pill !px-5 !py-3 text-[10px]">
          Contact me
        </a>
      </div>
    </header>
  );
};
