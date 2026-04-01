import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, Award } from 'lucide-react';
import Card from '../components/UI/Card';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function About() {
  return (
    <div className="w-full min-h-[85vh] pt-32 pb-16 px-8 md:px-16 flex flex-col justify-center">
      
      {/* Introduction Section */}
      <motion.div 
        initial="hidden" animate="visible" variants={fadeIn}
        className="max-w-4xl mx-auto w-full mb-20"
      >
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1 text-center md:text-left">
            <span className="text-[10px] md:text-xs font-bold tracking-[0.3em] text-zinc-500 uppercase mb-4 block">
              INTRODUCTION
            </span>
            <h2 style={{fontFamily: "'Space Mono', monospace"}} className="text-3xl md:text-5xl font-bold text-zinc-100 mb-8 font-mono">
              Hi, I'm Alicia.
            </h2>
            <div className="space-y-4 text-zinc-400 leading-relaxed font-light text-base md:text-lg">
              <p>
                I'm a software engineer passionate about building reliable, highly-performant web applications. My journey into tech started with building small Python scripts to automate daily tasks, which eventually evolved into a deep fascination with full-stack web architecture.
              </p>
              <p>
                I specialize in the highly reactive modern JavaScript ecosystem—specifically React, Next.js, and Node.js. Beyond just writing syntax, my focus is always on the end-user experience: ensuring accessibility, reducing load times, and maintaining clean, maintainable codebases for my team. 
              </p>
              <p>
                When I'm not studying new backend scaling patterns or debugging, you can usually find me reading up on systems design or contributing to open-source libraries.
              </p>
            </div>
          </div>
          <div className="w-full md:w-1/3 aspect-[4/5] relative group hidden md:block">
            <div className="absolute inset-0 bg-[#222] rounded-[24px] rotate-3 transition-transform group-hover:rotate-6 border border-white/5" />
            <div className="absolute inset-0 bg-[#0a0a0b] border border-white/10 rounded-[24px] overflow-hidden shadow-2xl relative">
              <img 
                src="/avatar.png" 
                alt="Portrait" 
                className="w-full h-full object-cover contrast-125 grayscale scale-110 object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-transparent to-transparent opacity-80 pointer-events-none" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Academic Details Section */}
      <motion.div 
        initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn}
        className="max-w-4xl mx-auto w-full"
      >
        <div className="flex flex-col items-center md:items-start text-center md:text-left mb-12 w-full">
          <span className="text-[10px] md:text-xs font-bold tracking-[0.3em] text-zinc-500 uppercase mb-4">
            EDUCATION
          </span>
          <h2 style={{fontFamily: "'Space Mono', monospace"}} className="text-3xl md:text-4xl font-bold text-zinc-100 font-mono">
            Academic Background
          </h2>
        </div>
        
        <div className="grid grid-cols-1 gap-6">
          <Card hover={false} className="p-8 bg-transparent border-white/10 text-left">
            <div className="flex flex-col md:flex-row gap-6 items-start justify-between">
              <div>
                <div className="flex items-center gap-3 mb-2 text-zinc-200">
                  <GraduationCap className="w-6 h-6 text-zinc-400" />
                  <h3 className="text-xl font-bold">University of Washington</h3>
                </div>
                <h4 className="text-zinc-400 font-medium text-lg mb-4">Bachelor of Science in Computer Science</h4>
                
                <div className="space-y-4">
                  <div>
                    <span className="text-xs font-bold tracking-[0.1em] text-zinc-500 uppercase block mb-1">Focus Areas</span>
                    <p className="text-zinc-300 text-sm font-light">
                      Algorithms & Data Structures, Web Architecture, distributed systems, and Human-Computer Interaction.
                    </p>
                  </div>
                  <div>
                    <span className="text-xs font-bold tracking-[0.1em] text-zinc-500 uppercase block mb-1">Key Achievements</span>
                    <ul className="text-zinc-300 text-sm font-light space-y-1 list-disc list-inside">
                      <li>Dean's List Honoree (3.8 GPA)</li>
                      <li>Lead Developer for the University Tech Club capstone project</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="md:text-right shrink-0">
                <span className="inline-block px-3 py-1 bg-[#222] border border-white/10 rounded-full text-zinc-300 text-sm font-semibold whitespace-nowrap">
                  Class of 2024
                </span>
              </div>
            </div>
          </Card>
        </div>
      </motion.div>
    </div>
  );
}
