import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

const links = [
  { label: "About", to: "/" },
  { label: "Customers", to: "/customers" },
  { label: "Projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
];

export const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const onLight = pathname.startsWith("/contact");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const previousPath = useRef(pathname);
  useEffect(() => {
    if (previousPath.current !== pathname) {
      previousPath.current = pathname;
      setOpen(false);
    }
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          className={`mx-auto flex max-w-[1500px] items-center justify-between px-4 py-4 transition-colors duration-500 sm:px-8 ${
            scrolled ? (onLight ? "bg-[#f2f0ec]/85 backdrop-blur-md" : "backdrop-blur-md") : ""
          }`}
        >
          <Link
            to="/"
            className={`display text-[13px] tracking-[0.14em] ${onLight ? "text-[#0c0c0c]" : "text-white mix-blend-difference"}`}
          >
            A.M.
          </Link>

          <nav
            className={`hidden items-center gap-9 text-[10px] uppercase tracking-[0.24em] sm:flex ${
              onLight ? "text-[#0c0c0c]" : "text-white mix-blend-difference"
            }`}
          >
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `transition-opacity ${isActive ? "opacity-100" : "opacity-60 hover:opacity-100"}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden sm:block">
              <Link to="/contact" className="pill !px-5 !py-3 text-[10px]">
                Contact me
              </Link>
            </span>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className={`flex h-10 items-center gap-2 rounded-full border px-4 text-[10px] uppercase tracking-[0.2em] sm:hidden ${
                onLight ? "border-black/25 text-[#0c0c0c]" : "border-white/25 text-white"
              }`}
            >
              <span className="flex flex-col gap-[3px]" aria-hidden="true">
                <span className={`block h-px w-4 ${onLight ? "bg-[#0c0c0c]" : "bg-white"}`} />
                <span className={`block h-px w-4 ${onLight ? "bg-[#0c0c0c]" : "bg-white"}`} />
              </span>
              Menu
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div className="fixed inset-0 z-[60] flex flex-col bg-[#080808] px-6 pb-10 pt-6 text-white">
          <div className="flex items-center justify-between">
            <Link to="/" className="display text-[13px] tracking-[0.14em] text-white">
              A.M.
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="flex h-10 items-center rounded-full border border-white/25 px-4 text-[10px] uppercase tracking-[0.2em] text-white"
            >
              Close
            </button>
          </div>

          <nav className="mt-16 flex flex-col gap-2">
            {links.map((link, index) => {
              const active = link.to === "/" ? pathname === "/" : pathname.startsWith(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className={`flex items-baseline justify-between border-b border-white/10 py-4 ${
                    active ? "text-white" : "text-white/55"
                  }`}
                >
                  <span className="display text-[clamp(2.2rem,11vw,3.4rem)] leading-none">{link.label}</span>
                  <span className="font-display text-[11px] tracking-[0.2em] text-white/30">
                    {active ? "●" : String(index + 1).padStart(2, "0")}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto space-y-1 text-[12px] text-white/45">
            <a href="mailto:Abdelrahmanmohamed9112@gmail.com" className="block">
              Abdelrahmanmohamed9112@gmail.com
            </a>
            <a href="tel:+201276195882" className="block">
              +20 127 619 5882
            </a>
            <p className="pt-2 text-[10px] uppercase tracking-[0.2em] text-white/30">Alexandria, Egypt</p>
          </div>
        </div>
      ) : null}
    </>
  );
};
