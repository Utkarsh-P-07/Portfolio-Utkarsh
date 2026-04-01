import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

export default function Button({ children, variant = 'primary', className, as = 'button', href, ...props }) {
  const baseStyles = "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-[#0a0a0b] disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-indigo-600 text-white hover:bg-indigo-500 hover:shadow-lg hover:shadow-indigo-500/25",
    secondary: "bg-white/10 text-zinc-100 hover:bg-white/15 border border-white/5",
    outline: "border border-indigo-500/50 text-indigo-400 hover:bg-indigo-500/10",
    ghost: "text-zinc-400 hover:text-zinc-100 hover:bg-white/5"
  };

  const sizes = {
    sm: "text-sm px-4 py-2",
    md: "text-base px-6 py-2.5",
    lg: "text-lg px-8 py-3"
  };

  const classes = cn(baseStyles, variants[variant], sizes[props.size || 'md'], className);

  // Use motion.button or motion.a based on 'as' prop
  const MotionComponent = as === 'a' ? motion.a : motion.button;

  return (
    <MotionComponent
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={classes}
      href={href}
      {...props}
    >
      {children}
    </MotionComponent>
  );
}
