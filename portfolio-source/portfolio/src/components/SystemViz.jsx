import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const nodeColors = {
  external: '#00d4ff',
  gateway: '#8b5cf6',
  service: '#06ffd8',
  core: '#f0abfc',
  queue: '#fbbf24',
  database: '#60a5fa',
  cache: '#f97316',
};

const nodeIcons = {
  external: '◉',
  gateway: '⬡',
  service: '◈',
  core: '⬢',
  queue: '▣',
  database: '⬟',
  cache: '◆',
};

// Hardcoded positions for clean layout (5 rows system visualization)
const PIPELINE_NODES = [
  { id: 'ingest', label: 'Event\nIngestion', sub: 'Kafka Topics', x: 5, y: 50, type: 'external' },
  { id: 'validate', label: 'Schema\nValidation', sub: 'Protobuf', x: 24, y: 50, type: 'service' },
  { id: 'transform', label: 'Stream\nProcessor', sub: 'Apache Spark', x: 43, y: 50, type: 'core' },
  { id: 'dlq', label: 'Dead Letter\nQueue', sub: 'Retry Logic', x: 43, y: 20, type: 'queue' },
  { id: 'warehouse', label: 'Data\nWarehouse', sub: 'Snowflake', x: 67, y: 50, type: 'database' },
  { id: 'cache2', label: 'Hot\nCache', sub: 'Redis', x: 67, y: 20, type: 'cache' },
  { id: 'api', label: 'Analytics\nAPI', sub: 'FastAPI', x: 86, y: 50, type: 'gateway' },
];

const PIPELINE_EDGES = [
  { from: 'ingest', to: 'validate', label: '5M/hr' },
  { from: 'validate', to: 'transform', label: 'valid' },
  { from: 'validate', to: 'dlq', label: 'invalid' },
  { from: 'transform', to: 'warehouse', label: 'batch' },
  { from: 'transform', to: 'cache2', label: 'hot' },
  { from: 'warehouse', to: 'api' },
  { from: 'cache2', to: 'api' },
];

const API_NODES = [
  { id: 'client', label: 'Client\nRequest', sub: 'HTTPS', x: 5, y: 50, type: 'external' },
  { id: 'lb', label: 'Load\nBalancer', sub: 'Nginx', x: 22, y: 50, type: 'gateway' },
  { id: 'auth', label: 'Auth\nService', sub: 'JWT/OIDC', x: 40, y: 25, type: 'service' },
  { id: 'processor', label: 'Core\nProcessor', sub: 'Django', x: 55, y: 50, type: 'core' },
  { id: 'queue2', label: 'Task\nQueue', sub: 'Celery', x: 72, y: 25, type: 'queue' },
  { id: 'db', label: 'Primary\nDB', sub: 'PostgreSQL', x: 86, y: 50, type: 'database' },
  { id: 'rediscache', label: 'Cache\nLayer', sub: 'Redis', x: 72, y: 72, type: 'cache' },
];

const API_EDGES = [
  { from: 'client', to: 'lb' },
  { from: 'lb', to: 'auth', label: 'verify' },
  { from: 'lb', to: 'processor' },
  { from: 'auth', to: 'processor', label: 'token' },
  { from: 'processor', to: 'queue2', label: 'async' },
  { from: 'processor', to: 'db', label: 'write' },
  { from: 'processor', to: 'rediscache', label: 'cache' },
];

function SystemDiagram({ nodes, edges, title, description }) {
  const [activeNode, setActiveNode] = useState(null);
  const [animStep, setAnimStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimStep(s => (s + 1) % edges.length);
    }, 1200);
    return () => clearInterval(interval);
  }, [edges.length]);

  const getNodePos = (id) => nodes.find(n => n.id === id);

  return (
    <div className="glass rounded-xl p-6 overflow-hidden">
      <div className="mb-4">
        <div className="font-mono text-xs text-[var(--text-secondary)] tracking-widest mb-1">{description}</div>
        <div className="font-bold text-lg" style={{ fontFamily: 'Syne, sans-serif' }}>{title}</div>
      </div>

      {/* SVG Diagram */}
      <div className="relative w-full" style={{ paddingBottom: '52%' }}>
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 100 80"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Grid lines */}
          {[20, 40, 60, 80].map(x => (
            <line key={x} x1={x} y1="0" x2={x} y2="80" stroke="rgba(255,255,255,0.02)" strokeWidth="0.3" />
          ))}

          {/* Edges */}
          {edges.map((edge, i) => {
            const fromNode = getNodePos(edge.from);
            const toNode = getNodePos(edge.to);
            if (!fromNode || !toNode) return null;
            const isActive = animStep === i;
            const color = nodeColors[fromNode.type];

            return (
              <g key={`${edge.from}-${edge.to}`}>
                <line
                  x1={fromNode.x + 4} y1={fromNode.y}
                  x2={toNode.x - 4} y2={toNode.y}
                  stroke={isActive ? color : 'rgba(255,255,255,0.08)'}
                  strokeWidth={isActive ? 0.6 : 0.3}
                  strokeDasharray={isActive ? "none" : "1,1"}
                  style={{ transition: 'all 0.3s ease' }}
                />
                {/* Animated packet */}
                {isActive && (
                  <motion.circle
                    r="0.8"
                    fill={color}
                    initial={{ cx: fromNode.x + 4, cy: fromNode.y, opacity: 0 }}
                    animate={{ cx: toNode.x - 4, cy: toNode.y, opacity: [0, 1, 1, 0] }}
                    transition={{ duration: 0.8, ease: 'linear' }}
                  />
                )}
                {/* Edge label */}
                {edge.label && (
                  <text
                    x={(fromNode.x + toNode.x) / 2}
                    y={Math.min(fromNode.y, toNode.y) - 1.5}
                    fontSize="2"
                    fill="rgba(255,255,255,0.3)"
                    textAnchor="middle"
                    style={{ fontFamily: 'JetBrains Mono, monospace' }}
                  >
                    {edge.label}
                  </text>
                )}
              </g>
            );
          })}

          {/* Nodes */}
          {nodes.map((node) => {
            const color = nodeColors[node.type];
            const icon = nodeIcons[node.type];
            const isActive = edges[animStep]?.from === node.id || edges[animStep]?.to === node.id;
            const isHovered = activeNode === node.id;

            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => setActiveNode(node.id)}
                onMouseLeave={() => setActiveNode(null)}
              >
                {/* Glow */}
                {(isActive || isHovered) && (
                  <circle r="5" fill={color} opacity="0.08" />
                )}
                {/* Main circle */}
                <circle
                  r="3.5"
                  fill={`${color}15`}
                  stroke={isActive ? color : `${color}50`}
                  strokeWidth={isActive ? 0.6 : 0.4}
                  style={{ transition: 'all 0.3s ease' }}
                />
                {/* Icon */}
                <text
                  fontSize="2.5"
                  fill={isActive ? color : `${color}90`}
                  textAnchor="middle"
                  dominantBaseline="central"
                  style={{ transition: 'fill 0.3s ease' }}
                >
                  {icon}
                </text>
                {/* Label */}
                {node.label.split('\n').map((line, li) => (
                  <text
                    key={li}
                    y={6 + li * 2.5}
                    fontSize="2"
                    fill={isActive ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.5)'}
                    textAnchor="middle"
                    style={{ fontFamily: 'Syne, sans-serif', transition: 'fill 0.3s ease' }}
                  >
                    {line}
                  </text>
                ))}
                {/* Sub label */}
                <text
                  y={6 + node.label.split('\n').length * 2.5 + 0.5}
                  fontSize="1.6"
                  fill={color}
                  textAnchor="middle"
                  opacity="0.7"
                  style={{ fontFamily: 'JetBrains Mono, monospace' }}
                >
                  {node.sub}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-3 mt-3 pt-3 border-t border-[rgba(255,255,255,0.05)]">
        {Object.entries(nodeColors).map(([type, color]) => (
          <div key={type} className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
            <span className="font-mono text-xs text-[rgba(255,255,255,0.3)] capitalize">{type}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SystemViz() {
  return (
    <section id="systems" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-[var(--neon-purple)]" />
            <span className="font-mono text-xs text-[var(--neon-purple)] tracking-widest">ARCHITECTURE</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-black mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
            System{' '}
            <span className="text-transparent bg-clip-text"
              style={{ backgroundImage: 'linear-gradient(135deg, #8b5cf6, #f0abfc)' }}
            >
              Design
            </span>
          </h2>
          <p className="text-[var(--text-secondary)] max-w-xl">
            Live-animated diagrams showing real architectural patterns from production systems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <SystemDiagram
              nodes={API_NODES}
              edges={API_EDGES}
              title="Payment API Flow"
              description="ARCHITECTURE PATTERN → REQUEST LIFECYCLE"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <SystemDiagram
              nodes={PIPELINE_NODES}
              edges={PIPELINE_EDGES}
              title="Data Pipeline Architecture"
              description="ARCHITECTURE PATTERN → EVENT STREAM"
            />
          </motion.div>
        </div>

        {/* Microservices pattern */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-6 glass rounded-xl p-6"
        >
          <div className="font-mono text-xs text-[var(--text-secondary)] tracking-widest mb-4">ARCHITECTURE PRINCIPLES</div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { title: "Fault Tolerance", desc: "Circuit breakers, bulkheads, and graceful degradation by default", icon: "⚡", color: "#00d4ff" },
              { title: "Event-Driven", desc: "Loose coupling via async messaging and event sourcing patterns", icon: "📡", color: "#8b5cf6" },
              { title: "Observability", desc: "Distributed tracing, structured logging, and SLO monitoring", icon: "📊", color: "#06ffd8" },
              { title: "Zero-Downtime", desc: "Blue-green deployments with automated rollback capabilities", icon: "🔄", color: "#fbbf24" },
            ].map(({ title, desc, icon, color }) => (
              <div key={title} className="p-4 rounded-lg border border-[rgba(255,255,255,0.05)] hover:border-[rgba(255,255,255,0.1)] transition-colors">
                <div className="text-2xl mb-2">{icon}</div>
                <div className="font-bold text-sm mb-1" style={{ color, fontFamily: 'Syne, sans-serif' }}>{title}</div>
                <div className="font-mono text-xs text-[rgba(255,255,255,0.35)] leading-relaxed">{desc}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
