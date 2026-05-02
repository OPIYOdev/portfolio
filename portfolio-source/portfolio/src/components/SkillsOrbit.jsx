import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skills, projects } from '../data/portfolioData';

const categoryColors = {
  Language: '#00d4ff',
  Framework: '#8b5cf6',
  Database: '#06ffd8',
  Data: '#f0abfc',
  Infrastructure: '#fbbf24',
  Cloud: '#60a5fa',
  Observability: '#34d399',
  Orchestration: '#f97316',
  Search: '#e879f9',
};

export default function SkillsOrbit() {
  const [activeSkill, setActiveSkill] = useState(null);
  const [relatedProjects, setRelatedProjects] = useState([]);
  const [hoveredCategory, setHoveredCategory] = useState(null);

  const categories = [...new Set(skills.map(s => s.category))];

  const handleSkillClick = (skill) => {
    if (activeSkill?.name === skill.name) {
      setActiveSkill(null);
      setRelatedProjects([]);
    } else {
      setActiveSkill(skill);
      const related = projects.filter(p =>
        p.tech.some(t => t.toLowerCase().includes(skill.name.toLowerCase()) ||
          skill.name.toLowerCase().includes(t.toLowerCase()))
      );
      setRelatedProjects(related);
    }
  };

  return (
    <section id="skills" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(6,255,216,0.01)] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-[var(--neon-cyan)]" />
            <span className="font-mono text-xs text-[var(--neon-cyan)] tracking-widest">TECHNICAL STACK</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-black mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
            Skills &{' '}
            <span className="text-transparent bg-clip-text"
              style={{ backgroundImage: 'linear-gradient(135deg, #06ffd8, #00d4ff)' }}
            >
              Tools
            </span>
          </h2>
          <p className="text-[var(--text-secondary)] max-w-xl">
            Click any skill to see which production projects use it.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Skills grid by category */}
          <div className="lg:col-span-2 space-y-6">
            {categories.map((category, ci) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: ci * 0.07 }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: categoryColors[category] || '#00d4ff' }} />
                  <span className="font-mono text-xs tracking-widest" style={{ color: categoryColors[category] || '#00d4ff' }}>
                    {category.toUpperCase()}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skills.filter(s => s.category === category).map((skill, i) => (
                    <SkillPill
                      key={skill.name}
                      skill={skill}
                      color={categoryColors[category] || '#00d4ff'}
                      isActive={activeSkill?.name === skill.name}
                      onClick={() => handleSkillClick(skill)}
                      index={i}
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right panel: active skill info + related projects */}
          <div className="sticky top-24 space-y-4">
            <AnimatePresence mode="wait">
              {activeSkill ? (
                <motion.div
                  key={activeSkill.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className="glass p-5 rounded-lg border border-[rgba(0,212,255,0.15)]"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl">{activeSkill.icon}</span>
                    <div>
                      <div className="font-bold" style={{ fontFamily: 'Syne, sans-serif' }}>{activeSkill.name}</div>
                      <div className="font-mono text-xs text-[var(--text-secondary)]">{activeSkill.category}</div>
                    </div>
                  </div>

                  {/* Proficiency bar */}
                  <div className="mb-4">
                    <div className="flex justify-between mb-1">
                      <span className="font-mono text-xs text-[var(--text-secondary)]">Proficiency</span>
                      <span className="font-mono text-xs text-[var(--neon-blue)]">{activeSkill.level}%</span>
                    </div>
                    <div className="h-1.5 bg-[rgba(255,255,255,0.05)] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${activeSkill.level}%` }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className="h-full rounded-full"
                        style={{ background: `linear-gradient(90deg, var(--neon-blue), ${categoryColors[activeSkill.category] || '#8b5cf6'})` }}
                      />
                    </div>
                  </div>

                  {/* Related projects */}
                  <div>
                    <div className="font-mono text-xs text-[var(--text-secondary)] mb-2 tracking-widest">
                      USED IN {relatedProjects.length} PROJECT{relatedProjects.length !== 1 ? 'S' : ''}
                    </div>
                    {relatedProjects.length > 0 ? (
                      <div className="space-y-2">
                        {relatedProjects.map(p => (
                          <div
                            key={p.id}
                            className="p-2 rounded border border-[rgba(255,255,255,0.05)] text-xs font-mono text-[var(--text-secondary)]"
                            style={{ borderLeft: `2px solid ${p.color}` }}
                          >
                            {p.title}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="font-mono text-xs text-[rgba(255,255,255,0.2)]">
                        No featured projects use this skill directly
                      </div>
                    )}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="glass p-5 rounded-lg border border-dashed border-[rgba(255,255,255,0.08)] text-center"
                >
                  <div className="font-mono text-xs text-[rgba(255,255,255,0.2)] leading-relaxed">
                    ← Click any skill<br />to see related projects
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Summary stats */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="glass p-5 rounded-lg"
            >
              <div className="font-mono text-xs text-[var(--text-secondary)] tracking-widest mb-3">STACK OVERVIEW</div>
              {categories.slice(0, 5).map(cat => {
                const catSkills = skills.filter(s => s.category === cat);
                const avg = Math.round(catSkills.reduce((a, s) => a + s.level, 0) / catSkills.length);
                return (
                  <div key={cat} className="mb-2">
                    <div className="flex justify-between mb-0.5">
                      <span className="font-mono text-xs" style={{ color: categoryColors[cat] || '#00d4ff' }}>{cat}</span>
                      <span className="font-mono text-xs text-[var(--text-secondary)]">{avg}%</span>
                    </div>
                    <div className="h-0.5 bg-[rgba(255,255,255,0.05)] rounded-full">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${avg}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="h-full rounded-full"
                        style={{ background: categoryColors[cat] || '#00d4ff' }}
                      />
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillPill({ skill, color, isActive, onClick, index }) {
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.04 }}
      onClick={onClick}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded border font-mono text-xs transition-all duration-200 hover:scale-105"
      style={{
        borderColor: isActive ? color : 'rgba(255,255,255,0.08)',
        background: isActive ? `${color}15` : 'rgba(255,255,255,0.02)',
        color: isActive ? color : 'var(--text-secondary)',
        boxShadow: isActive ? `0 0 15px ${color}30` : 'none',
      }}
      data-cursor="pointer"
    >
      <span>{skill.icon}</span>
      <span>{skill.name}</span>
    </motion.button>
  );
}
