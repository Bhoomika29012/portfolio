import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Achievements from "@/components/Achievements";
import Books from "../components/Books";
import Blogs from "@/components/Blogs";

import Contact from "@/components/Contact";


export default function Home() {
  return (
    <main className="bg-[var(--bg-primary)] min-h-screen transition-colors duration-300">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Achievements />
      <Blogs />
      <Books /> 
      <Contact />

      
    </main>
  );
}