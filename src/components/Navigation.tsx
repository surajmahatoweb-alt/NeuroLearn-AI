import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { Brain } from 'lucide-react';

const sections = [
  { id: 'hero', label: 'Home' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'solution', label: 'Proposed Solution' },
  { id: 'tech', label: 'Technical Approach' },
  { id: 'impact', label: 'Impact' },
];

export function Navigation() {
  const [activeSection, setActiveSection] = useState('hero');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const current = sections.find(section => {
        const el = document.getElementById(section.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      
      if (current) {
        setActiveSection(current.id);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
        scrolled ? "bg-cyber-dark/80 backdrop-blur-md border-b border-white/10 py-3" : "bg-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-2 font-display font-bold text-xl cursor-pointer" onClick={() => scrollTo('hero')}>
          <Brain className="w-6 h-6 text-neon-blue" />
          <span>NeuroLearn <span className="text-neon-blue">AI</span></span>
        </div>
        
        <div className="hidden md:flex items-center gap-1 glass-panel px-2 py-1 rounded-full">
          {sections.map(section => (
            <button
              key={section.id}
              onClick={() => scrollTo(section.id)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all",
                activeSection === section.id 
                  ? "bg-white/10 text-white shadow-[0_0_10px_rgba(255,255,255,0.1)]" 
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              )}
            >
              {section.label}
            </button>
          ))}
        </div>
        
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-neon-green bg-neon-green/10 px-3 py-1.5 rounded-full border border-neon-green/20">
            <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse"></span>
            System Online
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
