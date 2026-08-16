'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { skillCategories } from '@/data/skills';

/* ─── Reusable sub-components ─── */

function CardHeading({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-2.5 mb-5">
      <span className="w-[3px] h-[14px] rounded-full bg-accent" aria-hidden="true" />
      <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-white font-mono">
        {title}
      </h3>
    </div>
  );
}

function SkillBadge({ name }: { name: string }) {
  return (
    <span className="skill-badge">
      {name}
    </span>
  );
}

function SkillCard({ title, skills, delay = 0, inView }: { title: string; skills: string[]; delay?: number; inView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay }}
      className="portfolio-card"
    >
      <CardHeading title={title} />
      <div className="flex flex-wrap gap-[7px]">
        {skills.map((skill) => (
          <SkillBadge key={skill} name={skill} />
        ))}
      </div>
    </motion.div>
  );
}

function EducationCard({ inView }: { inView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: 0.3 }}
      className="portfolio-card"
    >
      <CardHeading title="Education" />
      <div className="relative pl-5 border-l-2 border-accent/20 ml-1">
        <span className="absolute left-[-5px] top-1 w-2 h-2 rounded-full bg-accent" />
        <p className="text-[11px] text-gray-500 font-mono mb-1">2019 — 2024</p>
        <h4 className="text-[15px] font-semibold text-white">Addis Ababa University</h4>
        <p className="text-accent text-[12px] font-mono mt-0.5">Software Engineering</p>
        <p className="text-gray-500 text-[11px] mt-2 leading-relaxed">
          Bachelor&apos;s degree in Software Engineering. Focused on algorithms, data structures,
          software architecture, distributed systems, and AI/ML foundations.
        </p>
      </div>
    </motion.div>
  );
}

function ContactCard({ inView }: { inView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: 0.3 }}
      className="portfolio-card contact-cta-card text-center py-10"
    >
      <h3 className="text-[17px] font-bold text-white mb-5">Let&apos;s work together</h3>
      <a
        href="mailto:Medatopg@gmail.com"
        className="contact-cta-button"
      >
        Email Me
      </a>
    </motion.div>
  );
}

/* ─── Main Section ─── */

export function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  // Map category titles to their data
  const getSkills = (title: string) =>
    skillCategories.find((c) => c.title === title)?.skills ?? [];

  return (
    <section id="skills" className="py-16 md:py-20" ref={ref}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5 }}
        className="section-container"
      >
        <h2 className="section-pill">Skills &amp; Capabilities</h2>

        {/* 3-column masonry grid */}
        <div className="portfolio-grid">
          {/* Column 1 */}
          <div className="portfolio-column">
            <SkillCard title="Frontend" skills={getSkills('Frontend')} delay={0} inView={inView} />
            <SkillCard title="Testing" skills={getSkills('Testing')} delay={0.15} inView={inView} />
            <ContactCard inView={inView} />
          </div>

          {/* Column 2 */}
          <div className="portfolio-column">
            <SkillCard title="Backend" skills={getSkills('Backend')} delay={0.05} inView={inView} />
            <SkillCard title="AI & Automation" skills={getSkills('AI & Automation')} delay={0.2} inView={inView} />
            <EducationCard inView={inView} />
          </div>

          {/* Column 3 */}
          <div className="portfolio-column">
            <SkillCard title="Data & Databases" skills={getSkills('Data & Databases')} delay={0.1} inView={inView} />
            <SkillCard title="DevOps & Cloud" skills={getSkills('DevOps & Cloud')} delay={0.2} inView={inView} />
            <SkillCard title="Tools & Methods" skills={getSkills('Tools & Methods')} delay={0.25} inView={inView} />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
