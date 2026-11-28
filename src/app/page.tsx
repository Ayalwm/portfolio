import About from "@/components/About";
import Contact from "@/components/Contact";
import Curious from "@/components/Curious";
import Experience from "@/components/Experience";
import Experiments from "@/components/Experiments";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import RevealObserver from "@/components/RevealObserver";
import Skills from "@/components/Skills";
import Work from "@/components/Work";

export default function Home() {
  return (
    <>
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-ink focus:px-4 focus:py-2 focus:text-ivory">
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <Work />
        <Experiments />
        <About />
        <Experience />
        <Skills />
        <Curious />
        <Contact />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
