import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, Building2 } from 'lucide-react';
import Card from '../components/UI/Card';
import experienceData from '../data/experience.json';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } }
};

export default function Experience() {
  return (
    <div className="w-full min-h-[85vh] pt-32 pb-16 px-8 md:px-16 flex flex-col items-center justify-start">
      <motion.div 
        initial={{ opacity: 0, y: -20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto w-full mb-16 text-center"
      >
        <span className="text-[10px] md:text-xs font-bold tracking-[0.3em] text-zinc-500 uppercase mb-4 block">
          CAREER
        </span>
        <h2 style={{fontFamily: "'Space Mono', monospace"}} className="text-3xl md:text-5xl font-bold text-zinc-100 font-mono">
          Professional Experience
        </h2>
        <p className="mt-6 text-zinc-400 font-light max-w-2xl mx-auto">
          A track record of leveraging modern frameworks and clean architecture to build impactful user-centered digital products.
        </p>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl mx-auto w-full space-y-8 relative"
      >
        {/* Subtle timeline line for desktop */}
        <div className="hidden md:block absolute left-8 top-8 bottom-8 w-px bg-white/10" />

        {experienceData.map((job) => (
          <motion.div key={job.id} variants={itemVariants} className="relative z-10 w-full md:pl-20">
            {/* Timeline node */}
            <div className="hidden md:flex absolute left-[1.15rem] top-8 w-6 h-6 rounded-full bg-[#0d0d0d] border border-zinc-600 items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-zinc-400" />
            </div>

            <Card hover={false} className="p-6 md:p-8 bg-transparent border-white/5 transition-colors hover:bg-white/[0.02]">
              <div className="flex flex-col lg:flex-row justify-between items-start gap-4 mb-6">
                
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-zinc-100 mb-2 flex items-center gap-2">
                    {job.role}
                  </h3>
                  <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-zinc-400">
                    <span className="flex items-center gap-1.5 shrink-0">
                      <Building2 className="w-4 h-4 text-zinc-500" />
                      {job.organization}
                    </span>
                  </div>
                </div>
                
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-mono text-zinc-300 whitespace-nowrap lg:shrink-0">
                  <Calendar className="w-3.5 h-3.5" />
                  {job.duration}
                </span>

              </div>
              
              <ul className="space-y-3 mt-4 text-zinc-400 leading-relaxed font-light text-sm md:text-base">
                {job.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="shrink-0 w-1.5 h-1.5 mt-2 rounded-full bg-zinc-600" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
