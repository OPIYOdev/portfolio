import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';
import { GitBranch, Link, Mail } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative py-16 px-6 border-t border-[rgba(0,212,255,0.08)]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left: brand */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="font-black text-xl mb-1" style={{ fontFamily: 'Syne, sans-serif' }}>
              {personalInfo.name}
            </div>
            <div className="font-mono text-xs text-[var(--text-secondary)]">
              Backend-focused. Django/Python specialist.
            </div>
          </motion.div>

          {/* Center: links */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex items-center gap-4"
          >
            {[
              { icon: GitBranch, href: personalInfo.github, label: 'GitHub' },
              { icon: Link, href: personalInfo.linkedin, label: 'LinkedIn' },
              { icon: Mail, href: `mailto:${personalInfo.email}`, label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 border border-[rgba(255,255,255,0.08)] rounded hover:border-[rgba(0,212,255,0.4)] hover:text-[var(--neon-blue)] text-[var(--text-secondary)] transition-all duration-200"
                aria-label={label}
              >
                <Icon size={16} />
              </a>
            ))}
          </motion.div>

          {/* Right: copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-mono text-xs text-[rgba(255,255,255,0.2)]"
          >
            © {year} — Built with precision.
          </motion.div>
        </div>

        {/* Bottom scanline decoration */}
        <div className="mt-10 h-px w-full bg-gradient-to-r from-transparent via-[rgba(0,212,255,0.2)] to-transparent" />
        <div className="mt-4 text-center font-mono text-xs text-[rgba(255,255,255,0.08)]">
          {personalInfo.location} · {personalInfo.email}
        </div>
      </div>
    </footer>
  );
}
