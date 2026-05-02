import { lazy, Suspense } from 'react';
import Hero from '../components/Hero';
import Nav from '../components/Nav';
import Projects from '../components/Projects';
import Footer from '../components/Footer';

// Lazy-loaded sections for performance
const SkillsOrbit = lazy(() => import('../components/SkillsOrbit'));
const SystemViz = lazy(() => import('../components/SystemViz'));
const About = lazy(() => import('../components/About'));

function SectionLoader() {
  return (
    <div className="flex items-center justify-center py-32">
      <div className="flex gap-1">
        {[0, 1, 2].map(i => (
          <div
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-[var(--neon-blue)] animate-pulse"
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <Nav />
      <Hero />
      <Projects />
      <Suspense fallback={<SectionLoader />}>
        <SkillsOrbit />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <SystemViz />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <About />
      </Suspense>
      <Footer />
    </div>
  );
}
