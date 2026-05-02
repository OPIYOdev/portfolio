import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { navLinks, personalInfo } from '../data/portfolioData';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 px-6 py-4 transition-all duration-500 ${
          scrolled ? 'glass border-b border-[rgba(0,212,255,0.1)]' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded border border-[var(--neon-blue)] flex items-center justify-center relative overflow-hidden">
              <motion.div
                className="absolute inset-0 bg-[var(--neon-blue)]"
                initial={{ scaleY: 0 }}
                whileHover={{ scaleY: 1 }}
                style={{ originY: 1 }}
                transition={{ duration: 0.3 }}
              />
              <span className="relative z-10 font-mono text-xs font-bold text-[var(--neon-blue)] group-hover:text-black transition-colors duration-300">BO</span>
            </div>
            <span className="font-mono text-sm text-[var(--text-secondary)] hidden sm:block group-hover:text-[var(--neon-blue)] transition-colors">
              bradley.opiyo
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative font-mono text-sm text-[var(--text-secondary)] hover:text-[var(--neon-blue)] transition-colors group"
              >
                <span className="text-[var(--neon-blue)] mr-1 opacity-60">./</span>
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[var(--neon-blue)] group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-1.5 border border-[rgba(0,212,255,0.3)] text-[var(--neon-blue)] font-mono text-xs rounded hover:bg-[rgba(0,212,255,0.1)] hover:border-[var(--neon-blue)] transition-all duration-200"
            >
              GitHub ↗
            </a>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-[var(--neon-cyan)] animate-pulse" />
              <span className="font-mono text-xs text-[var(--neon-cyan)]">Available</span>
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-1"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {[0, 1, 2].map(i => (
              <motion.span
                key={i}
                className="block h-px w-6 bg-[var(--neon-blue)]"
                animate={menuOpen ? {
                  rotate: i === 0 ? 45 : i === 2 ? -45 : 0,
                  y: i === 0 ? 8 : i === 2 ? -8 : 0,
                  opacity: i === 1 ? 0 : 1,
                } : { rotate: 0, y: 0, opacity: 1 }}
              />
            ))}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-16 inset-x-0 z-40 glass border-b border-[rgba(0,212,255,0.1)] p-6 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-mono text-sm text-[var(--text-secondary)] hover:text-[var(--neon-blue)] transition-colors py-2 border-b border-[rgba(0,212,255,0.05)]"
                  onClick={() => setMenuOpen(false)}
                >
                  <span className="text-[var(--neon-blue)] mr-2">→</span>
                  {link.label}
                </a>
              ))}
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-center px-4 py-2 border border-[rgba(0,212,255,0.3)] text-[var(--neon-blue)] font-mono text-xs rounded mt-2"
              >
                GitHub ↗
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
