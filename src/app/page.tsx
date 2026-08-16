import { Hero } from '@/components/sections/Hero';
import { AISection } from '@/components/sections/AISection';
import { TechStack } from '@/components/sections/TechStack';
import { TechMarquee } from '@/components/sections/TechMarquee';
import { Experience } from '@/components/sections/Experience';
import { Skills } from '@/components/sections/Skills';
import { Contact } from '@/components/sections/Contact';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-accent focus:text-black focus:rounded-md">
        Skip to content
      </a>
      <Navigation />
      <main id="main-content" className="max-w-6xl mx-auto px-4 md:px-6">
        <Hero />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 py-12">
          <AISection />
          <TechStack />
        </div>
        <TechMarquee />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
