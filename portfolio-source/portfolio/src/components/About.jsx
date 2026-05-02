import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';
import { MapPin, Mail, GitBranch, Link } from 'lucide-react';

export default function About() {
  const links = [
    { icon: GitBranch, label: 'GitHub', href: personalInfo.github },
    { icon: Link, label: 'LinkedIn', href: personalInfo.linkedin },
    { icon: Mail, label: 'Email', href: `mailto:${personalInfo.email}` },
  ];

  return (
    <section id="about" className="relative py-32 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(0,212,255,0.02)] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-[var(--neon-blue)]" />
              <span className="font-mono text-xs text-[var(--neon-blue)] tracking-widest">ABOUT</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-black mb-6" style={{ fontFamily: 'Syne, sans-serif' }}>
              Building systems<br />
              <span className="text-transparent bg-clip-text"
                style={{ backgroundImage: 'linear-gradient(135deg, #00d4ff, #06ffd8)' }}
              >
                that scale.
              </span>
            </h2>

            {personalInfo.bio.split('\n\n').map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-[var(--text-secondary)] leading-relaxed mb-4 text-sm"
              >
                {para.trim()}
              </motion.p>
            ))}

            <div className="flex items-center gap-2 mt-6 text-[var(--text-secondary)] text-sm">
              <MapPin size={14} className="text-[var(--neon-blue)]" />
              <span className="font-mono text-xs">{personalInfo.location}</span>
            </div>

            {/* Links */}
            <div className="flex gap-3 mt-6">
              {links.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 border border-[rgba(255,255,255,0.1)] rounded font-mono text-xs text-[var(--text-secondary)] hover:border-[rgba(0,212,255,0.4)] hover:text-[var(--neon-blue)] transition-all duration-200"
                >
                  <Icon size={13} />
                  {label}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right: Terminal-style card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="glass rounded-xl overflow-hidden">
              {/* Terminal header */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-[rgba(255,255,255,0.05)] bg-[rgba(255,255,255,0.02)]">
                <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#28ca41]" />
                <span className="ml-2 font-mono text-xs text-[var(--text-secondary)]">bradley@prod:~</span>
              </div>

              {/* Terminal content */}
              <div className="p-5 font-mono text-xs space-y-3">
                <TermLine prompt="$ " command="whoami" delay={0.4} />
                <TermLine output={personalInfo.name} color="var(--neon-blue)" delay={0.6} />

                <TermLine prompt="$ " command="cat role.txt" delay={0.9} />
                <TermLine output={personalInfo.title} color="var(--neon-cyan)" delay={1.1} />

                <TermLine prompt="$ " command="uptime --systems" delay={1.4} />
                <TermLine output={`Systems: ${personalInfo.systemsBuilt} | API calls/day: ${personalInfo.apiCallsPerDay} | Uptime: ${personalInfo.uptime}`} delay={1.6} />

                <TermLine prompt="$ " command="cat stack.txt | head -5" delay={1.9} />
                <TermLine output="Django, Python, Go, PostgreSQL, Redis, Kafka" color="#f0abfc" delay={2.1} />

                <TermLine prompt="$ " command="echo $STATUS" delay={2.4} />
                <TermLine
                  output={`✓ ${personalInfo.availability}`}
                  color="var(--neon-cyan)"
                  delay={2.6}
                />

                <div className="flex items-center gap-1 pt-1 text-[var(--text-secondary)]">
                  <span className="text-[var(--neon-blue)]">$</span>
                  <span className="cursor-blink">_</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function TermLine({ prompt, command, output, color, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -5 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.3 }}
    >
      {command && (
        <div className="flex items-center gap-1">
          {prompt && <span className="text-[var(--neon-blue)]">{prompt}</span>}
          <span className="text-[var(--text-primary)]">{command}</span>
        </div>
      )}
      {output && (
        <div style={{ color: color || 'var(--text-secondary)' }} className="pl-1 leading-relaxed">
          {output}
        </div>
      )}
    </motion.div>
  );
}
