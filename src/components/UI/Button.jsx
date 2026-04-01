import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

export default function Button({ children, variant = 'primary', className, as = 'button', href, ...props }) {
  const baseStyles = "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-zinc-400 focus:ring-offset-2 focus:ring-offset-[#0d0d0d] disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-[#333333] text-white hover:bg-[#444] hover:shadow-lg hover:shadow-black/20",
    secondary: "bg-white/10 text-zinc-100 hover:bg-white/15 border border-white/5",
    outline: "border border-white/20 text-zinc-300 hover:bg-white/5 text-sm",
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
