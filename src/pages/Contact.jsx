import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Download, FileText } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import Button from '../components/UI/Button';
import Card from '../components/UI/Card';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  return (
    <div className="w-full min-h-[85vh] pt-32 pb-16 px-8 md:px-16 flex flex-col items-center justify-center">
      <motion.div 
        initial="hidden" animate="visible" variants={fadeIn}
        className="max-w-4xl mx-auto w-full"
      >
        <div className="text-center mb-16">
          <span className="text-[10px] md:text-xs font-bold tracking-[0.3em] text-zinc-500 uppercase mb-4 block">
            CONTACT DIRECTLY
          </span>
          <h2 style={{fontFamily: "'Space Mono', monospace"}} className="text-3xl md:text-5xl font-bold text-zinc-100 mb-6 font-mono">
            Get In Touch
          </h2>
          <p className="text-zinc-400 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            I'm currently open to new opportunities. Whether you have an explicit project, a technical question, or just want to connect—my inbox is fully open.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 w-full items-start">
          
          {/* Left Column: Details & Resume */}
          <div className="space-y-8">
            <Card hover={false} className="p-8 bg-[#0a0a0b]/50 border-white/5">
              <h3 className="text-xl font-bold text-zinc-100 mb-6 font-mono tracking-tight">Connect</h3>
              <div className="space-y-6">
                <a href="mailto:alicia.smith@example.com" className="flex items-center gap-4 text-zinc-400 hover:text-white transition-colors group">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors border border-white/5">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-sm font-semibold text-zinc-300">Email</span>
                    <span className="text-sm font-light">alicia.smith@example.com</span>
                  </div>
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-zinc-400 hover:text-white transition-colors group">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors border border-white/5">
                    <FaLinkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-sm font-semibold text-zinc-300">LinkedIn</span>
                    <span className="text-sm font-light">linkedin.com/in/aliciasmith</span>
                  </div>
                </a>
                <a href="https://github.com" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-zinc-400 hover:text-white transition-colors group">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors border border-white/5">
                    <FaGithub className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-sm font-semibold text-zinc-300">GitHub</span>
                    <span className="text-sm font-light">github.com/aliciasmith</span>
                  </div>
                </a>
              </div>
            </Card>

            <div className="p-8 bg-[#222] border border-white/10 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl" />
              <div>
                <h3 className="text-lg font-bold text-zinc-100 mb-1">Resume File</h3>
                <p className="text-sm text-zinc-400 font-light">Grab my full structured CV in PDF format.</p>
              </div>
              <Button className="shrink-0 relative z-10 w-full md:w-auto">
                <Download className="w-4 h-4 mr-2" /> Download Resume
              </Button>
            </div>
          </div>

          {/* Right Column: Form */}
          <Card className="p-8 lg:p-10 border-white/5 bg-[#0a0a0b]/80">
            <h3 className="text-xl font-bold text-zinc-100 mb-8 font-mono tracking-tight">Send a Message</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-xs font-bold tracking-wider text-zinc-500 uppercase mb-2">Name</label>
                <input 
                  type="text" 
                  className="w-full bg-[#111] border border-white/10 rounded-lg px-4 py-3.5 text-white focus:outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 transition-colors font-light text-sm"
                  placeholder="John Doe"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold tracking-wider text-zinc-500 uppercase mb-2">Email</label>
                <input 
                  type="email" 
                  className="w-full bg-[#111] border border-white/10 rounded-lg px-4 py-3.5 text-white focus:outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 transition-colors font-light text-sm"
                  placeholder="john@example.com"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold tracking-wider text-zinc-500 uppercase mb-2">Message</label>
                <textarea 
                  rows={5}
                  className="w-full bg-[#111] border border-white/10 rounded-lg px-4 py-3.5 text-white focus:outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 transition-colors resize-none font-light text-sm"
                  placeholder="Hello Alicia, I'd like to discuss..."
                  required
                />
              </div>
              <Button className="w-full h-12 bg-white text-black hover:bg-zinc-200 mt-2 font-bold tracking-wide">
                Submit Message
              </Button>
            </form>
          </Card>

        </div>
      </motion.div>
    </div>
  );
}
