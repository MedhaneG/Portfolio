'use client';
import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { experiences } from '@/data/experience';
import { ExternalLink } from 'lucide-react';

export function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [active, setActive] = useState(0);
  const exp = experiences[active];

  return (
    <section id="experience" className="py-24" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center mb-10">
          <h2 className="section-heading mx-auto">Experience</h2>
          <p className="text-2xl md:text-3xl font-bold text-white mt-4">Building software that scales</p>
        </div>

        <div className="grid md:grid-cols-[220px_1fr] gap-8">
          {/* Company tabs */}
          <div className="flex md:flex-col gap-1 overflow-x-auto md:overflow-visible">
            {experiences.map((e, i) => (
              <button
                key={e.company}
                onClick={() => setActive(i)}
                className={`px-4 py-3 text-sm text-left whitespace-nowrap rounded-lg transition-all ${
                  active === i
                    ? 'text-accent bg-accent/5 border border-accent/30'
                    : 'text-gray-400 hover:text-white hover:bg-dark-card border border-transparent'
                }`}
              >
                {active === i && <span className="text-accent mr-1.5">●</span>}
                {e.company}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="glass-card p-8">
            <div className="flex items-start justify-between mb-1">
              <h3 className="text-xl text-white font-semibold">
                {exp.role}
              </h3>
              {exp.url && exp.url !== '#' && (
                <a href={exp.url} target="_blank" rel="noopener" className="text-gray-500 hover:text-accent transition-colors">
                  <ExternalLink size={16} />
                </a>
              )}
            </div>
            <p className="text-accent font-mono text-sm mb-1">{exp.company}</p>
            <p className="text-xs text-gray-500 font-mono mb-6">{exp.period}</p>

            <p className="text-gray-300 mb-6 text-sm leading-relaxed border-l-2 border-accent/30 pl-4 italic">
              {exp.highlight}
            </p>

            <ul className="space-y-3 mb-6">
              {exp.bullets.map((bullet, i) => (
                <li key={i} className="flex gap-3 text-sm text-gray-400">
                  <span className="text-accent mt-1 shrink-0 text-xs">▸</span>
                  <span className="leading-relaxed">{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2 pt-4 border-t border-dark-border">
              {exp.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 text-xs font-mono text-gray-400 bg-dark rounded-md border border-dark-border hover:border-accent/50 hover:text-accent transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
