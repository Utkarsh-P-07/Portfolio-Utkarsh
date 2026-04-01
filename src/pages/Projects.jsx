import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, ExternalLink, Code2 } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import Card from '../components/UI/Card';
import projectData from '../data/projects.json';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function Projects() {
  return (
    <div className="w-full min-h-[85vh] pt-32 pb-16 px-8 md:px-16 flex flex-col items-center justify-center">
      <motion.div 
        initial="hidden" animate="visible" variants={fadeIn}
        className="max-w-6xl mx-auto flex flex-col items-center text-center w-full"
      >
        <span className="text-[10px] md:text-xs font-bold tracking-[0.3em] text-zinc-500 uppercase mb-4">
          PORTFOLIO
        </span>
        <h2 style={{fontFamily: "'Space Mono', monospace"}} className="text-3xl md:text-5xl font-bold text-zinc-100 mb-6 font-mono">
          Featured Projects
        </h2>
        <p className="text-zinc-400 max-w-2xl mb-16 text-sm md:text-base leading-relaxed font-light">
          A showcase of systems and applications I've conceptualized and built, utilizing the full stack.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left w-full mt-4">
          {projectData.map((project, idx) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="group"
            >
              <Card className="h-full p-6 lg:p-8 flex flex-col bg-transparent border-white/10 hover:border-white/20 transition-all">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-[#222] border border-white/5 rounded-[12px] text-zinc-300 shadow-xl group-hover:scale-105 transition-transform">
                    <Code2 className="w-6 h-6" />
                  </div>
                  <div className="flex gap-4">
                    {project.github && (
                      <a href={project.github} className="text-zinc-500 hover:text-white transition-colors" title="View Source">
                        <FaGithub className="w-6 h-6" />
                      </a>
                    )}
                    {project.demo && (
                      <a href={project.demo} className="text-zinc-500 hover:text-white transition-colors" title="View Live">
                        <ExternalLink className="w-6 h-6" />
                      </a>
                    )}
                  </div>
                </div>
                
                <h3 className="text-xl md:text-2xl font-bold text-zinc-100 mb-3 group-hover:text-white transition-colors tracking-tight">
                  {project.title}
                </h3>
                
                <p className="text-zinc-400 text-sm md:text-base mb-8 flex-grow leading-relaxed font-light">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[11px] uppercase font-bold tracking-wider text-zinc-400 bg-white/5 border border-white/5 px-2.5 py-1 rounded-[6px]">
                      {tag}
                    </span>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
