import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { CustomCursor } from "@/components/CustomCursor";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  return null;
};

export const Layout = () => (
  <div className="relative min-h-screen bg-[#080808]">
    <ScrollToTop />
    <CustomCursor />
    <Navigation />
    <main>
      <Outlet />
    </main>
    <Footer />
  </div>
);
