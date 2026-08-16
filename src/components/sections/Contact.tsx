'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Mail, Phone, MapPin, Github, ArrowUpRight } from 'lucide-react';

export function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="contact" className="py-24" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto"
      >
        <h2 className="section-heading mx-auto">Get In Touch</h2>
        <p className="text-gray-400 text-lg mb-8 leading-relaxed">
          I&apos;m currently open to new opportunities. Whether you have a project in mind,
          need a senior engineer for your team, or just want to connect — my inbox is always open.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <a
            href="mailto:Medatopg@gmail.com"
            className="flex items-center gap-2 px-6 py-3 bg-accent text-black font-medium rounded-lg hover:bg-accent-light transition-colors"
          >
            <Mail size={18} /> Say Hello
            <ArrowUpRight size={14} />
          </a>
          <a
            href="https://github.com/MedhaneG"
            target="_blank"
            rel="noopener"
            className="flex items-center gap-2 px-6 py-3 border border-dark-border text-gray-300 rounded-lg hover:border-accent hover:text-accent transition-colors"
          >
            <Github size={18} /> GitHub
          </a>
        </div>

        <div className="glass-card p-6 inline-flex flex-col sm:flex-row items-center gap-6 text-sm text-gray-500">
          <span className="flex items-center gap-2 hover:text-accent transition-colors">
            <Mail size={14} /> Medatopg@gmail.com
          </span>
          <span className="flex items-center gap-2 hover:text-accent transition-colors">
            <Phone size={14} /> +251 948 470 071
          </span>
          <span className="flex items-center gap-2 hover:text-accent transition-colors">
            <MapPin size={14} /> Addis Ababa, Ethiopia
          </span>
        </div>
      </motion.div>
    </section>
  );
}
