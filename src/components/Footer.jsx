import React from 'react';
import { Mail } from 'lucide-react';
import { FaGithub, FaTwitter, FaLinkedin } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0b] py-12 border-t border-white/10 mt-20">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span style={{fontFamily: "'Caveat', cursive"}} className="text-2xl text-zinc-100 tracking-wide mt-1">Alicia Smith</span>
          <p className="text-zinc-500 text-sm">Crafting premium digital experiences.</p>
        </div>
        
        <div className="flex gap-4">
          <a href="#" className="p-2 text-zinc-400 hover:text-indigo-400 transition-colors bg-white/5 rounded-full hover:bg-white/10">
            <FaGithub className="w-5 h-5" />
          </a>
          <a href="#" className="p-2 text-zinc-400 hover:text-indigo-400 transition-colors bg-white/5 rounded-full hover:bg-white/10">
            <FaTwitter className="w-5 h-5" />
          </a>
          <a href="#" className="p-2 text-zinc-400 hover:text-indigo-400 transition-colors bg-white/5 rounded-full hover:bg-white/10">
            <FaLinkedin className="w-5 h-5" />
          </a>
          <a href="#" className="p-2 text-zinc-400 hover:text-indigo-400 transition-colors bg-white/5 rounded-full hover:bg-white/10">
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
