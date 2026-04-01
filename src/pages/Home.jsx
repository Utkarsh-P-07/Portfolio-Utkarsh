import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Download, ExternalLink, Code2, Database, Cloud, Mail } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import Button from '../components/UI/Button';
import Card from '../components/UI/Card';
import projectData from '../data/projects.json';
import skillsData from '../data/skills.json';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function Home() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section id="hero" className="min-h-[90vh] flex items-center justify-center relative px-6 overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-4xl mx-auto text-center z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              Available for new opportunities
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-zinc-100 to-zinc-500 mb-6">
              Engineering digital <br className="hidden md:block"/> experiences that scale.
            </h1>
            
            <p className="text-lg md:text-xl text-zinc-400 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
              I'm a senior full-stack developer specializing in building exceptional digital experiences, focusing on robust architecture and human-centric design.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button as="a" href="#projects" className="w-full sm:w-auto">
                View My Work <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button as={Link} to="/blog" variant="secondary" className="w-full sm:w-auto">
                Read The Blog
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 bg-[#0a0a0b]">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn}
          className="max-w-4xl mx-auto"
        >
          <div className="flex flex-col md:flex-row gap-12 items-start">
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-6 text-zinc-100 flex items-center gap-3">
                <span className="text-indigo-500">01.</span> About Me
              </h2>
              <div className="space-y-4 text-zinc-400 leading-relaxed">
                <p>
                  I didn't start my career writing perfect code. I started by breaking things, reading error logs at 2 AM, and slowly realizing that software is less about syntax and more about solving human problems.
                </p>
                <p>
                  Today, I build systems that are resilient, scalable, and intuitive. Whether it's architecting a microservice backend that handles thousands of requests per second or crafting a subtle Framer Motion animation that delights a user, I sweat the details.
                </p>
                <p>
                  When I'm not configuring CI/CD pipelines or debating state management patterns, I write about my findings on my blog, aiming to make complex engineering concepts accessible to everyone.
                </p>
              </div>
            </div>
            <div className="w-full md:w-1/3 aspect-square relative group">
              <div className="absolute inset-0 bg-indigo-500/20 rounded-2xl -rotate-6 transition-transform group-hover:-rotate-3" />
              <div className="absolute inset-0 bg-[#18181b] border border-white/10 rounded-2xl flex items-center justify-center overflow-hidden">
                <Code2 className="w-24 h-24 text-zinc-700" />
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6 bg-[#121214]">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn}
          className="max-w-6xl mx-auto"
        >
          <h2 className="text-3xl font-bold mb-12 text-zinc-100 flex items-center gap-3">
            <span className="text-indigo-500">02.</span> Selected Work
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectData.map((project, idx) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="h-full p-6 flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-indigo-500/10 rounded-lg text-indigo-400">
                      <Terminal className="w-6 h-6" />
                    </div>
                    <div className="flex gap-3">
                      <a href={project.github} className="text-zinc-500 hover:text-white transition-colors">
                        <FaGithub className="w-5 h-5" />
                      </a>
                      {project.demo && (
                        <a href={project.demo} className="text-zinc-500 hover:text-white transition-colors">
                          <ExternalLink className="w-5 h-5" />
                        </a>
                      )}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-zinc-100 mb-3 group-hover:text-indigo-400 transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-zinc-400 text-sm mb-6 flex-grow leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-xs font-mono text-indigo-400 bg-indigo-500/10 px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Resume Section */}
      <section id="resume" className="py-24 px-6 bg-[#0a0a0b]">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn}
          className="max-w-4xl mx-auto"
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
            <h2 className="text-3xl font-bold text-zinc-100 flex items-center gap-3">
              <span className="text-indigo-500">03.</span> Skills & Experience
            </h2>
            <Button variant="outline" className="flex-shrink-0">
              <Download className="w-4 h-4 ml-0 mr-2" /> Download Resume
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {skillsData.map((category, idx) => (
              <Card key={category.category} hover={false} className="p-6 bg-transparent border-white/5">
                <div className="flex items-center gap-3 mb-6 relative">
                  {idx === 0 && <Code2 className="w-5 h-5 text-indigo-400" />}
                  {idx === 1 && <Database className="w-5 h-5 text-indigo-400" />}
                  {idx === 2 && <Cloud className="w-5 h-5 text-indigo-400" />}
                  <h3 className="font-semibold text-zinc-100">{category.category}</h3>
                </div>
                <ul className="space-y-3">
                  {category.skills.map(skill => (
                    <li key={skill} className="flex items-center gap-2 text-zinc-400 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-indigo-500/50" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-[#121214]">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn}
          className="max-w-2xl mx-auto text-center"
        >
          <h2 className="text-3xl font-bold mb-4 text-zinc-100 flex items-center justify-center gap-3">
            <span className="text-indigo-500">04.</span> Get In Touch
          </h2>
          <p className="text-zinc-400 mb-10 max-w-lg mx-auto">
            Whether you have a question about my work, a potential project, or just want to discuss the latest tech trends, my inbox is always open.
          </p>
          
          <Card className="p-8 text-left max-w-xl mx-auto">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">Name</label>
                <input 
                  type="text" 
                  className="w-full bg-[#0a0a0b] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">Email</label>
                <input 
                  type="email" 
                  className="w-full bg-[#0a0a0b] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">Message</label>
                <textarea 
                  rows={4}
                  className="w-full bg-[#0a0a0b] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors resize-none"
                  placeholder="Hello!"
                />
              </div>
              <Button className="w-full">
                <Mail className="w-4 h-4 mr-2" /> Send Message
              </Button>
            </form>
          </Card>
        </motion.div>
      </section>
    </div>
  );
}
