import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';

// Particle System Canvas
function ParticleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;
    let particles = [];
    let mouse = { x: canvas.width / 2, y: canvas.height / 2 };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.5 + 0.3;
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.speedY = (Math.random() - 0.5) * 0.4;
        this.opacity = Math.random() * 0.5 + 0.1;
        this.hue = Math.random() > 0.7 ? 180 : 270;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          this.x -= dx * 0.008;
          this.y -= dy * 0.008;
        }
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${this.hue}, 100%, 70%, ${this.opacity})`;
        ctx.fill();
      }
    }

    for (let i = 0; i < 180; i++) particles.push(new Particle());

    const drawConnections = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0, 212, 255, ${0.08 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
    };

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => { p.update(); p.draw(); });
      drawConnections();
      animId = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />;
}

// Typing animation
function TypedText({ text, delay = 0 }) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        if (i < text.length) {
          setDisplayed(text.slice(0, ++i));
        } else {
          setDone(true);
          clearInterval(interval);
        }
      }, 32);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timeout);
  }, [text, delay]);

  return (
    <span>
      {displayed}
      {!done && <span className="cursor-blink text-[var(--neon-blue)]">|</span>}
    </span>
  );
}

export default function Hero() {
  const stats = [
    { label: "Years Exp", value: personalInfo.yearsExp },
    { label: "Systems Built", value: personalInfo.systemsBuilt },
    { label: "API Calls/Day", value: personalInfo.apiCallsPerDay },
    { label: "Uptime", value: personalInfo.uptime },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg">
      {/* Particle background */}
      <ParticleCanvas />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-radial from-[rgba(0,212,255,0.04)] via-transparent to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[var(--bg-void)] to-transparent pointer-events-none" />

      {/* Corner decorations */}
      <div className="absolute top-24 left-8 w-24 h-24 border-l border-t border-[rgba(0,212,255,0.2)]" />
      <div className="absolute bottom-20 right-8 w-24 h-24 border-r border-b border-[rgba(0,212,255,0.2)]" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">

        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[rgba(0,212,255,0.2)] bg-[rgba(0,212,255,0.05)] mb-8"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-[var(--neon-cyan)] animate-pulse" />
          <span className="font-mono text-xs text-[var(--text-secondary)] tracking-wider">
            SYSTEMS ONLINE — {personalInfo.availability.toUpperCase()}
          </span>
        </motion.div>

        {/* Name */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mb-4"
        >
          <h1 className="text-[clamp(3rem,10vw,8rem)] font-black leading-none tracking-tight text-[var(--text-primary)]"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            <span className="block">{personalInfo.name.split(' ')[0]}</span>
            <span className="block text-transparent bg-clip-text"
              style={{ backgroundImage: 'linear-gradient(135deg, #00d4ff 0%, #8b5cf6 50%, #06ffd8 100%)' }}
            >
              {personalInfo.name.split(' ')[1]}
            </span>
          </h1>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mb-6"
        >
          <p className="font-mono text-[var(--neon-blue)] text-sm sm:text-base tracking-widest uppercase">
            <TypedText text={personalInfo.title} delay={900} />
          </p>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="max-w-2xl mx-auto text-[var(--text-secondary)] text-base sm:text-lg leading-relaxed mb-12"
          style={{ fontFamily: 'Syne, sans-serif' }}
        >
          {personalInfo.tagline}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
        >
          <a
            href="#projects"
            className="group relative px-8 py-3.5 overflow-hidden border border-[var(--neon-blue)] text-[var(--neon-blue)] font-mono text-sm rounded transition-all duration-300 hover:text-black"
          >
            <span className="absolute inset-0 bg-[var(--neon-blue)] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
            <span className="relative z-10">View Projects →</span>
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] text-[var(--text-secondary)] font-mono text-sm rounded hover:border-[rgba(255,255,255,0.3)] hover:text-[var(--text-primary)] transition-all duration-300"
          >
            GitHub ↗
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-px border border-[rgba(0,212,255,0.1)] rounded overflow-hidden max-w-3xl mx-auto"
        >
          {stats.map((stat, i) => (
            <div key={i} className="glass px-6 py-4 text-center">
              <div className="font-mono text-xl sm:text-2xl font-bold text-[var(--neon-blue)] neon-text">
                {stat.value}
              </div>
              <div className="font-mono text-xs text-[var(--text-secondary)] mt-1 tracking-wider">
                {stat.label.toUpperCase()}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="font-mono text-xs text-[var(--text-secondary)] tracking-widest">SCROLL</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            className="w-px h-8 bg-gradient-to-b from-[var(--neon-blue)] to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
