import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight, BookOpen } from 'lucide-react';
import Card from '../components/UI/Card';
import blogsData from '../data/blogs.json';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function BlogList() {
  return (
    <div className="w-full min-h-screen pt-12 pb-24 px-6 relative max-w-4xl mx-auto">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-indigo-500/10 blur-[100px] rounded-full pointer-events-none" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-4 mb-4 text-indigo-500">
          <BookOpen className="w-8 h-8" />
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-100">The Blog</h1>
        </div>
        <p className="text-xl text-zinc-400 mb-16 font-light">
          Deep dives into modern engineering, machine learning, and architectural patterns.
        </p>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
        {blogsData.map((blog) => (
          <motion.div key={blog.slug} variants={itemVariants}>
            <Link to={`/blog/${blog.slug}`} className="block group">
              <Card className="p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start transition-colors hover:bg-white/[0.08]">
                <div className="flex-1">
                  <div className="flex flex-wrap gap-2 mb-4 text-xs font-mono text-indigo-400">
                    <span className="flex items-center gap-1.5 text-zinc-500 mr-2 bg-transparent text-xs py-0 px-0">
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(blog.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </span>
                    {blog.tags.map(tag => (
                      <span key={tag} className="bg-indigo-500/10 px-2 py-0.5 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h2 className="text-2xl font-bold text-zinc-100 mb-3 group-hover:text-indigo-400 transition-colors">
                    {blog.title}
                  </h2>
                  <p className="text-zinc-400 leading-relaxed mb-6">
                    {blog.description}
                  </p>
                  <div className="text-indigo-400 text-sm font-medium flex items-center group-hover:translate-x-1 transition-transform">
                    Read article <ArrowRight className="w-4 h-4 ml-2" />
                  </div>
                </div>
              </Card>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
