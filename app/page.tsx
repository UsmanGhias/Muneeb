import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Education from '@/components/Education';
import Applications from '@/components/Applications';
import HowIWork from '@/components/HowIWork';
import Skills from '@/components/Skills';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import ParticlesBackground from '@/components/ParticlesBackground';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[var(--bg-primary)]">
      <ParticlesBackground />
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Education />
      <Applications />
      <HowIWork />
      <Skills />
      <Contact />
      <Footer />
    </main>
  );
}
