import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

export default function Card({ children, className, hover = true, ...props }) {
  return (
    <motion.div
      whileHover={hover ? { y: -5 } : {}}
      className={cn(
        "bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden shadow-xl transition-colors duration-300",
        hover && "hover:border-indigo-500/30 hover:bg-white/[0.07]",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
