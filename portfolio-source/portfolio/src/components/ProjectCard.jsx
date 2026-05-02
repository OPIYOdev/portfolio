import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function ProjectCard({ project, index, onClick, isFiltered }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({ x: (y - 0.5) * 20, y: (x - 0.5) * -20 });
    setGlowPos({ x: x * 100, y: y * 100 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: index * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        filter: isFiltered ? 'brightness(0.3)' : 'brightness(1)',
        opacity: isFiltered ? 0.4 : 1,
        transition: isFiltered ? 'all 0.3s ease' : undefined,
      }}
      className="relative rounded-lg overflow-hidden cursor-pointer group"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      data-cursor="pointer"
    >
      {/* Card background */}
      <div className="glass p-6 h-full relative overflow-hidden">
        {/* Glow follow effect */}
        {hovered && (
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-300"
            style={{
              background: `radial-gradient(circle at ${glowPos.x}% ${glowPos.y}%, ${project.color}15 0%, transparent 60%)`,
            }}
          />
        )}

        {/* Top border glow */}
        <div
          className="absolute top-0 left-0 right-0 h-px transition-all duration-300"
          style={{ background: hovered ? `linear-gradient(90deg, transparent, ${project.color}, transparent)` : 'transparent' }}
        />

        {/* Category + index */}
        <div className="flex items-center justify-between mb-4">
          <span
            className="font-mono text-xs px-2 py-0.5 rounded border"
            style={{ color: project.color, borderColor: `${project.color}40`, background: `${project.color}10` }}
          >
            {project.category.toUpperCase()}
          </span>
          <span className="font-mono text-xs text-[rgba(255,255,255,0.15)]">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        {/* Title */}
        <h3
          className="text-xl font-bold mb-2 transition-colors duration-300 group-hover:text-[var(--neon-blue)]"
          style={{ fontFamily: 'Syne, sans-serif' }}
        >
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-4 line-clamp-2">
          {project.shortDescription}
        </p>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.slice(0, 4).map((t) => (
            <span key={t} className="tech-badge">{t}</span>
          ))}
          {project.tech.length > 4 && (
            <span className="tech-badge opacity-50">+{project.tech.length - 4}</span>
          )}
        </div>

        {/* Metrics preview */}
        <div className="border-t border-[rgba(255,255,255,0.05)] pt-4 mt-auto">
          <p className="font-mono text-xs text-[var(--text-secondary)] flex items-center gap-2">
            <span style={{ color: project.color }}>◆</span>
            {project.metrics[0]}
          </p>
        </div>

        {/* Hover expand hint */}
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={hovered ? { opacity: 1, x: 0 } : { opacity: 0, x: 10 }}
          className="absolute bottom-6 right-6 font-mono text-xs"
          style={{ color: project.color }}
        >
          View details →
        </motion.div>
      </div>
    </motion.div>
  );
}
