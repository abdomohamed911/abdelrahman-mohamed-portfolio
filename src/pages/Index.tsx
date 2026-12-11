import { Hero } from "@/components/Hero";
import { Gallery } from "@/components/Gallery";
import { About } from "@/components/About";
import { Services } from "@/components/Services";

const Index = () => {
  return (
    <>
      <Hero />
      <Gallery />
      <About />
      <div className="mx-1 rounded-[2rem] bg-[#f2f0ec] sm:mx-2 sm:rounded-[2.5rem]">
        <Services />
      </div>
    </>
  );
};

export default Index;
