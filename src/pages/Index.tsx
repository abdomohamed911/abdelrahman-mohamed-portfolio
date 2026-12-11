import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { Gallery } from "@/components/Gallery";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Education } from "@/components/Education";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="relative min-h-screen bg-[#080808]">
      <Navigation />
      <main>
        <Hero />
        <Gallery />
        <About />
        <div className="mx-1 rounded-[2rem] bg-[#f2f0ec] sm:mx-2 sm:rounded-[2.5rem]">
          <Services />
          <Experience />
          <Education />
          <Contact />
        </div>
        <Projects />
        <Footer />
      </main>
    </div>
  );
};

export default Index;
