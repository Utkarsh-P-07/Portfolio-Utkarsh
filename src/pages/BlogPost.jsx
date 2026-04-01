import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock } from 'lucide-react';
import blogsData from '../data/blogs.json';

export default function BlogPost() {
  const { slug } = useParams();
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const blogMeta = blogsData.find(b => b.slug === slug);

  useEffect(() => {
    const fetchPost = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(`/blog/${slug}.md`);
        if (response.ok) {
          const text = await response.text();
          setContent(text);
        } else {
          setContent('# 404\n\nBlog post not found.');
        }
      } catch (err) {
        setContent('# Error\n\nFailed to load post.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchPost();
  }, [slug]);

  if (!blogMeta && !isLoading) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        <h1 className="text-4xl text-white font-bold mb-4">Post not found</h1>
        <Link to="/blog" className="text-indigo-400 hover:underline inline-flex items-center">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to blog
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto px-6 py-24">
      <Link to="/blog" className="inline-flex items-center text-sm font-medium text-zinc-500 hover:text-white transition-colors mb-12">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to components
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-4 text-sm text-zinc-500 mb-6 font-mono">
          <span className="flex items-center">
            <Clock className="w-4 h-4 mr-2" />
            {blogMeta ? new Date(blogMeta.date).toLocaleDateString() : 'N/A'}
          </span>
          {blogMeta && blogMeta.tags.map(tag => (
            <span key={tag} className="bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded">
              {tag}
            </span>
          ))}
        </div>

        {/* Markdown rendering with custom components */}
        <div className="prose prose-invert prose-indigo prose-lg max-w-none 
          prose-headings:text-zinc-100 prose-headings:font-bold prose-headings:tracking-tight
          prose-p:text-zinc-400 prose-p:leading-relaxed prose-a:text-indigo-400 prose-a:no-underline hover:prose-a:underline
          prose-strong:text-zinc-100 prose-strong:font-semibold
          prose-code:bg-white/5 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-lg prose-code:text-indigo-300 prose-code:font-mono prose-code:text-sm
          prose-pre:bg-[#0a0a0b] prose-pre:border prose-pre:border-white/10 prose-pre:rounded-xl prose-pre:shadow-2xl">
          <ReactMarkdown
            components={{
              // Custom renderer for code blocks if needed, but tailwind typography handles it nicely.
              code({ node, inline, className, children, ...props }) {
                const match = /language-(\w+)/.exec(className || '');
                return !inline ? (
                  <pre className="!bg-[#0a0a0b] !border !border-white/10 !p-4 !rounded-xl !overflow-x-auto my-6">
                    <code className={className} {...props}>
                      {children}
                    </code>
                  </pre>
                ) : (
                  <code className="bg-white/5 px-1.5 py-0.5 rounded-lg text-indigo-300 font-mono text-sm before:content-hidden after:content-hidden" {...props}>
                    {children}
                  </code>
                );
              }
            }}
          >
            {content || "Loading..."}
          </ReactMarkdown>
        </div>
      </motion.div>
    </article>
  );
}
