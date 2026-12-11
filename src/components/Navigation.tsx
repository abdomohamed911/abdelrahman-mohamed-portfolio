import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

const links = [
  { label: "About", to: "/" },
  { label: "Customers", to: "/customers" },
  { label: "Projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
];

export const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const onLight = pathname.startsWith("/contact");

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
          scrolled ? (onLight ? "bg-[#f2f0ec]/85 backdrop-blur-md" : "backdrop-blur-md") : ""
        }`}
      >
        <Link to="/" className={`display text-[13px] tracking-[0.14em] ${onLight ? "text-[#0c0c0c]" : "text-white mix-blend-difference"}`}>
          A.M.
        </Link>

        <nav className={`hidden items-center gap-9 text-[10px] uppercase tracking-[0.24em] sm:flex ${onLight ? "text-[#0c0c0c]" : "text-white mix-blend-difference"}`}>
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

        <Link to="/contact" className="pill !px-5 !py-3 text-[10px]">
          Contact me
        </Link>
      </div>
    </header>
  );
};
