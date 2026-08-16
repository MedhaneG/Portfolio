'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const aiTools = ['Cursor', 'Claude Code', 'Codex', 'OpenAI API', 'n8n', 'LangChain'];

export function AISection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className="glass-card p-8 border-t-2 border-t-accent"
    >
      <span className="section-heading">
        <span className="text-accent mr-1.5">&#9733;</span> AI-Enabled Engineering
      </span>

      <h3 className="text-xl md:text-2xl font-bold text-white mt-6 mb-4">
        Building intelligent software, not just features.
      </h3>

      <p className="text-gray-400 text-sm leading-relaxed mb-6">
        AI is not replacing engineers, it is expanding what we can build. Since{' '}
        <span className="text-accent">2022</span>, I have integrated LLMs into development
        workflows, built AI-powered features, automated complex processes, and coordinated
        intelligent agents while maintaining reliable architecture, clear context, and human control.
      </p>

      <div className="flex flex-wrap gap-2">
        {aiTools.map((tool) => (
          <span
            key={tool}
            className="px-3 py-1.5 text-xs font-mono text-accent border border-accent/30 rounded-full hover:bg-accent/10 transition-colors cursor-default"
          >
            {tool}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
