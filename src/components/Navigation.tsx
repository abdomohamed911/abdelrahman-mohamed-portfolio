const navItems = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Toolkit", href: "#skills" },
];

export const Navigation = () => {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 sm:px-6">
      <nav className="mx-auto mt-4 flex max-w-6xl items-center justify-between gap-4 rounded-full border border-white/10 bg-black/70 px-4 py-2.5 backdrop-blur-md sm:px-5">
        <a href="#top" className="font-display text-[13px] uppercase tracking-tight text-foreground">
          Abdelrahman
        </a>
        <div className="hidden items-center gap-8 text-[10px] uppercase tracking-[0.24em] text-white/55 md:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="transition-colors hover:text-white">
              {item.label}
            </a>
          ))}
        </div>
        <a href="#contact" className="pill !px-4 !py-2 !text-[10px]">
          Hire me
        </a>
      </nav>
    </header>
  );
};
