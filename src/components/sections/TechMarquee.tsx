'use client';

/**
 * Infinite Tech-Stack Marquee
 * A full-width, continuously scrolling horizontal belt of technology logos and names.
 * Moves right-to-left, loops seamlessly, pauses nothing on hover (individual items highlight).
 */

const technologies = [
  { name: 'JavaScript', icon: 'JS' },
  { name: 'Tailwind', icon: '🌊' },
  { name: 'Angular', icon: 'A' },
  { name: 'Vue', icon: 'V' },
  { name: 'React Native', icon: '⚛' },
  { name: 'Node.js', icon: '⬢' },
  { name: 'Python', icon: '🐍' },
  { name: 'TypeScript', icon: 'TS' },
  { name: 'React', icon: '⚛' },
  { name: 'Next.js', icon: 'N' },
  { name: 'Express', icon: 'Ex' },
  { name: 'PostgreSQL', icon: '🐘' },
  { name: 'MongoDB', icon: '🍃' },
  { name: 'Redis', icon: '◆' },
  { name: 'Docker', icon: '🐳' },
  { name: 'AWS', icon: '☁' },
  { name: 'Vercel', icon: '▲' },
  { name: 'GitHub', icon: '◉' },
  { name: 'Prisma', icon: '△' },
  { name: 'GraphQL', icon: '◈' },
  { name: 'Firebase', icon: '🔥' },
  { name: 'Nest.js', icon: '🔺' },
  { name: 'FastAPI', icon: '⚡' },
  { name: 'n8n', icon: '⟳' },
  { name: 'OpenAI', icon: '◎' },
  { name: 'Kubernetes', icon: '⎈' },
  { name: 'Nginx', icon: '▣' },
  { name: 'Linux', icon: '🐧' },
];

export function TechMarquee() {
  return (
    <section className="tech-marquee" aria-label="Technologies I work with">
      <div className="tech-marquee-track" aria-hidden="false">
        {technologies.map((tech) => (
          <div key={tech.name} className="tech-item">
            <span className="tech-item-icon">{tech.icon}</span>
            <span className="tech-item-name">{tech.name}</span>
          </div>
        ))}
      </div>
      {/* Duplicate for seamless loop — hidden from screen readers */}
      <div className="tech-marquee-track" aria-hidden="true">
        {technologies.map((tech) => (
          <div key={`dup-${tech.name}`} className="tech-item">
            <span className="tech-item-icon">{tech.icon}</span>
            <span className="tech-item-name">{tech.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
