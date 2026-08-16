'use client';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import Image from 'next/image';

export function Hero() {
  return (
    <section className="pt-28 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6">
        {/* Main card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-card p-8 md:p-10"
        >
          <div className="flex items-start gap-6">
            <div className="shrink-0">
              <div className="w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden border-2 border-accent/50">
                <Image
                  src="/profile.jpg"
                  alt="Medhanye Gebremedhin"
                  width={112}
                  height={112}
                  className="object-cover w-full h-full"
                  priority
                />
              </div>
            </div>
            <div className="flex-1">
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                Medhanye Gebremedhin
              </h1>
              <p className="text-accent font-mono text-sm uppercase tracking-[0.15em] mb-4">
                Senior Full-Stack Software Engineer
              </p>
              <p className="text-gray-400 leading-relaxed text-sm md:text-base">
                Senior full-stack engineer with{' '}
                <span className="text-white font-semibold">5+ years</span> architecting
                scalable platforms that power thousands of users. I help organizations drive{' '}
                <span className="text-accent">critical missions</span> via technical initiatives and{' '}
                <span className="text-accent">deliver solutions</span> that drive business outcomes.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 mt-8">
            <a
              href="mailto:Medatopg@gmail.com"
              className="px-5 py-2.5 bg-accent text-black font-medium rounded-lg text-sm hover:bg-accent-light transition-colors"
            >
              Email Me
            </a>
            <a
              href="#experience"
              className="px-5 py-2.5 border border-dark-border text-gray-300 rounded-lg text-sm hover:border-accent hover:text-accent transition-colors"
            >
              See Experience
            </a>
          </div>
        </motion.div>

        {/* Stats + Contact card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass-card p-8 flex flex-col justify-between"
        >
          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 text-center mb-8">
            <div>
              <p className="text-3xl font-bold text-accent">5+</p>
              <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">Years</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-accent">4</p>
              <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">Companies</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-accent">50+</p>
              <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">Technologies</p>
            </div>
          </div>

          {/* Social icons */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <a
              href="https://github.com/MedhaneG"
              target="_blank"
              rel="noopener"
              className="w-10 h-10 rounded-full border border-dark-border flex items-center justify-center text-gray-400 hover:border-accent hover:text-accent transition-colors"
            >
              <Github size={18} />
            </a>
            <a
              href="mailto:Medatopg@gmail.com"
              className="w-10 h-10 rounded-full border border-dark-border flex items-center justify-center text-gray-400 hover:border-accent hover:text-accent transition-colors"
            >
              <Mail size={18} />
            </a>
          </div>

          {/* Location + Email */}
          <div className="text-center text-xs text-gray-500 space-y-1">
            <p className="flex items-center justify-center gap-1.5">
              <MapPin size={12} /> Addis Ababa, Ethiopia
            </p>
            <p className="font-mono">Medatopg@gmail.com</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
