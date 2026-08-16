'use client';
import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

const techGrid = [
  { name: 'JavaScript', icon: 'JS' },
  { name: 'TypeScript', icon: 'TS' },
  { name: 'React', icon: '⚛' },
  { name: 'C#', icon: 'C#' },
  { name: 'Python', icon: '🐍' },
  { name: 'Node.js', icon: '⬢' },
  { name: 'Next.js', icon: 'N' },
  { name: 'Angular', icon: 'A' },
  { name: 'Vue', icon: 'V' },
  { name: '.NET', icon: '.NET' },
  { name: 'AWS', icon: 'aws' },
  { name: 'Docker', icon: '🐳' },
  { name: 'NestJS', icon: '🔺' },
  { name: 'Kotlin', icon: 'K' },
  { name: 'GitHub', icon: '◉' },
  { name: 'MongoDB', icon: '🍃' },
  { name: 'PostgreSQL', icon: '🐘' },
  { name: 'Redis', icon: '◆' },
  { name: 'GraphQL', icon: '◈' },
  { name: 'MySQL', icon: 'SQL' },
  { name: 'Prisma', icon: '△' },
  { name: 'Firebase', icon: '🔥' },
  { name: 'Tailwind', icon: '🌊' },
  { name: 'Git', icon: '⎇' },
];

export function TechStack() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="glass-card p-8"
    >
      <div className="flex items-center gap-3 mb-6">
        <span className="section-heading mb-0">Tech Stack</span>
        {hoveredTech && (
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="px-3 py-1 text-xs font-mono text-accent border border-accent/30 rounded-full bg-accent/5"
          >
            {hoveredTech}
          </motion.span>
        )}
      </div>

      <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-2.5">
        {techGrid.map((tech, i) => (
          <motion.div
            key={tech.name}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.3, delay: i * 0.02 }}
            onMouseEnter={() => setHoveredTech(tech.name)}
            onMouseLeave={() => setHoveredTech(null)}
            className="tech-icon-btn group"
            title={tech.name}
          >
            <span className="text-sm font-bold text-gray-400 group-hover:text-white transition-colors select-none">
              {tech.icon}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
