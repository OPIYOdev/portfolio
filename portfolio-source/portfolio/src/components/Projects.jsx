import { useState } from 'react';
import { motion } from 'framer-motion';
import { projects } from '../data/portfolioData';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';

const categories = ['All', ...new Set(projects.map(p => p.category))];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All' ? projects : projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="relative py-32 px-6">
      {/* Section background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(139,92,246,0.02)] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-[var(--neon-blue)]" />
            <span className="font-mono text-xs text-[var(--neon-blue)] tracking-widest">SELECTED WORK</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-black text-[var(--text-primary)] mb-4"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Production
            <br />
            <span className="text-transparent bg-clip-text"
              style={{ backgroundImage: 'linear-gradient(135deg, #00d4ff, #8b5cf6)' }}
            >
              Systems
            </span>
          </h2>
          <p className="text-[var(--text-secondary)] max-w-xl">
            Backend systems and APIs built for scale. Each project includes metrics from production deployment.
          </p>
        </motion.div>

        {/* Category filter */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 font-mono text-xs rounded border transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-[rgba(0,212,255,0.15)] border-[var(--neon-blue)] text-[var(--neon-blue)]'
                  : 'border-[rgba(255,255,255,0.1)] text-[var(--text-secondary)] hover:border-[rgba(255,255,255,0.3)]'
              }`}
            >
              {cat}
            </button>
          ))}
          <span className="ml-auto font-mono text-xs text-[var(--text-secondary)] self-center">
            {filtered.length} projects
          </span>
        </motion.div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onClick={() => setSelectedProject(project)}
              isFiltered={activeCategory !== 'All' && project.category !== activeCategory}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="font-mono text-xs text-[var(--text-secondary)] mb-4">
            + More projects available on GitHub
          </p>
          <a
            href="https://github.com/bradleyopiyo"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 border border-[rgba(255,255,255,0.1)] text-[var(--text-secondary)] font-mono text-xs rounded hover:border-[rgba(255,255,255,0.3)] hover:text-[var(--text-primary)] transition-all"
          >
            View All Repos ↗
          </a>
        </motion.div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  );
}
