import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const navLinks = [
  { name: 'About', href: '/' },
  { name: 'Experience', href: '/experience' },
  { name: 'Projects', href: '/projects' },
  { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  const isActive = (href) => {
    if (href === '/' && location.pathname !== '/') return false;
    if (href !== '/' && location.pathname.startsWith(href)) return true;
    if (href === '/' && location.pathname === '/') return true;
    return false;
  };

  return (
    <header className="absolute top-0 w-full z-50 pt-8 px-8 md:px-12 flex items-center justify-between">
      <Link to="/" className="flex items-center gap-3 group">
        <img src="/avatar.png" alt="Logo" className="w-8 h-8 rounded-full border border-white/20 object-cover grayscale opacity-90 group-hover:opacity-100 transition-opacity" />
        <span style={{fontFamily: "'Caveat', cursive"}} className="text-xl sm:text-2xl text-zinc-100 tracking-wide mt-1">Alicia Smith</span>
      </Link>

      {/* Desktop Centered Links */}
      <nav className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
        {navLinks.map((link) => (
          <Link
            key={link.name}
            to={link.href}
            className={`text-sm font-semibold transition-colors ${
              isActive(link.href) ? 'text-white' : 'text-zinc-500 hover:text-white'
            }`}
          >
            {link.name}
          </Link>
        ))}
      </nav>

      {/* Right Button Desktop */}
      <div className="hidden md:flex">
        <Link to="/contact" className="px-5 py-2 text-sm font-semibold text-zinc-900 bg-white hover:bg-zinc-200 rounded-lg transition-colors shadow-lg">
          Hire Me
        </Link>
      </div>

      {/* Mobile Toggle */}
      <button 
        className="md:hidden p-2 text-zinc-400 hover:text-white z-50 relative"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden fixed inset-0 bg-[#0a0a0b]/98 backdrop-blur-xl z-40 flex flex-col items-center justify-center space-y-8"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={handleNavClick}
                className={`text-2xl font-medium transition-colors ${
                  isActive(link.href) ? 'text-white' : 'text-zinc-500 hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
