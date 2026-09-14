import Navbar from "@/src/components/Navbar";
import Hero from "@/src/components/Hero";
import About from "@/src/components/About";
import Skills from "@/src/components/Skills";
import Projects from "@/src/components/Projects";
import Experience from "@/src/sections/Experience";
import Certificates from "@/src/sections/Certificates";
import Contact from "@/src/components/Contact";
import Footer from "@/src/components/Footer";
import AIChatbot from "@/src/components/AIChatbot";
import BackgroundNetwork from "@/src/components/BackgroundNetwork";

export default function Home() {
  return (

    
    <main className="relative min-h-screen bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300">
      {/* Animated AI/Data background */}
      <BackgroundNetwork />

      {/* Website content */}
      <div className="relative z-10">
        
        <Navbar />

        <Hero />

        <About />

        <Skills />

        <Projects />

        <Experience />

        <Certificates />

        <Contact />

        <Footer />
      </div>

      {/* Chatbot stays above everything */}
      <AIChatbot />
    </main>
  );
}