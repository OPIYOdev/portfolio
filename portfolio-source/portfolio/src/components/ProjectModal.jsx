import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, GitBranch, ExternalLink, Zap, CheckCircle } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 modal-overlay flex items-center justify-center p-4"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 30 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto glass rounded-xl"
        >
          {/* Animated top border */}
          <div
            className="absolute top-0 left-0 right-0 h-0.5 rounded-t-xl"
            style={{ background: `linear-gradient(90deg, transparent, ${project.color}, transparent)` }}
          />

          {/* Header */}
          <div className="sticky top-0 glass border-b border-[rgba(255,255,255,0.05)] px-6 py-4 flex items-center justify-between z-10">
            <div className="flex items-center gap-3">
              <span
                className="font-mono text-xs px-2 py-0.5 rounded border"
                style={{ color: project.color, borderColor: `${project.color}40`, background: `${project.color}10` }}
              >
                {project.category.toUpperCase()}
              </span>
              <h2 className="text-xl font-bold" style={{ fontFamily: 'Syne, sans-serif' }}>
                {project.title}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-[rgba(255,255,255,0.05)] rounded transition-colors"
              data-cursor="pointer"
            >
              <X size={18} className="text-[var(--text-secondary)]" />
            </button>
          </div>

          <div className="p-6 space-y-6">
            {/* Description */}
            <div>
              <h3 className="font-mono text-xs text-[var(--text-secondary)] tracking-widest mb-3">OVERVIEW</h3>
              <p className="text-[var(--text-secondary)] leading-relaxed text-sm">
                {project.description}
              </p>
            </div>

            {/* Metrics */}
            <div>
              <h3 className="font-mono text-xs text-[var(--text-secondary)] tracking-widest mb-3 flex items-center gap-2">
                <Zap size={12} style={{ color: project.color }} />
                PERFORMANCE METRICS
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {project.metrics.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="flex items-start gap-2 p-3 rounded border"
                    style={{ borderColor: `${project.color}20`, background: `${project.color}06` }}
                  >
                    <span className="mt-0.5 text-xs" style={{ color: project.color }}>◆</span>
                    <span className="font-mono text-xs text-[var(--text-primary)]">{m}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Features */}
            <div>
              <h3 className="font-mono text-xs text-[var(--text-secondary)] tracking-widest mb-3 flex items-center gap-2">
                <CheckCircle size={12} style={{ color: project.color }} />
                TECHNICAL FEATURES
              </h3>
              <ul className="space-y-2">
                {project.features.map((f, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-start gap-3 text-sm text-[var(--text-secondary)]"
                  >
                    <span className="mt-1 text-xs" style={{ color: project.color }}>→</span>
                    {f}
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div>
              <h3 className="font-mono text-xs text-[var(--text-secondary)] tracking-widest mb-3">TECH STACK</h3>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="tech-badge">{t}</span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="flex gap-3 pt-2 border-t border-[rgba(255,255,255,0.05)]">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 border border-[rgba(255,255,255,0.1)] text-[var(--text-secondary)] font-mono text-xs rounded hover:border-[rgba(255,255,255,0.3)] hover:text-[var(--text-primary)] transition-all duration-200"
                >
                  <GitBranch size={14} />
                  View Source
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 border font-mono text-xs rounded transition-all duration-200"
                  style={{
                    borderColor: project.color,
                    color: project.color,
                    background: `${project.color}10`,
                  }}
                >
                  <ExternalLink size={14} />
                  Live Demo
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
