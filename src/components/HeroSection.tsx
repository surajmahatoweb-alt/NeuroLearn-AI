import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Play, Sparkles } from 'lucide-react';

const headlines = [
  "Adaptive Learning & Student Wellbeing System",
  "NeuroLearn AI — AI That Learns You",
  "Your Mind. Your Growth. Optimized."
];

export function HeroSection({ onScrollToDashboard }: { onScrollToDashboard: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const [studentsOnline, setStudentsOnline] = useState(1245);

  useEffect(() => {
    const interval = setInterval(() => {
      setHeadlineIndex((prev) => (prev + 1) % headlines.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setStudentsOnline(prev => prev + Math.floor(Math.random() * 11) - 5);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: { x: number; y: number; radius: number; vx: number; vy: number; alpha: number }[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    for (let i = 0; i < 150; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2 + 0.5,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        alpha: Math.random() * 0.5 + 0.1
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw nebula gradient
      const gradient = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 0,
        canvas.width / 2, canvas.height / 2, canvas.width
      );
      gradient.addColorStop(0, 'rgba(10, 10, 25, 0.8)');
      gradient.addColorStop(1, 'rgba(5, 5, 10, 1)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 240, 255, ${p.alpha})`;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />
      
      {/* 3D Campus Pulse Globe (CSS 3D) */}
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-30 pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full border border-neon-blue/20 animate-[spin_60s_linear_infinite] relative [transform-style:preserve-3d]">
          <div className="absolute inset-0 rounded-full border border-neon-purple/20 [transform:rotateX(60deg)]"></div>
          <div className="absolute inset-0 rounded-full border border-neon-green/20 [transform:rotateY(60deg)]"></div>
          {/* Mood dots */}
          <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-green-400 rounded-full shadow-[0_0_10px_#4ade80]"></div>
          <div className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-yellow-400 rounded-full shadow-[0_0_10px_#facc15]"></div>
          <div className="absolute top-1/2 right-1/3 w-3 h-3 bg-red-400 rounded-full shadow-[0_0_10px_#f87171]"></div>
        </div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-sm text-neon-blue font-mono"
        >
          <Sparkles className="w-4 h-4" />
          <span>NeuroLearn AI v6.0</span>
        </motion.div>

        <div className="h-32 md:h-40 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.h1
              key={headlineIndex}
              initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
              transition={{ duration: 0.5 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-200 to-neon-purple text-center"
            >
              {headlines[headlineIndex]}
            </motion.h1>
          </AnimatePresence>
        </div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-6 text-lg md:text-xl text-gray-400 max-w-2xl mx-auto"
        >
          The ultimate intelligent system combining academic rigor with emotional intelligence.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button className="px-8 py-4 rounded-full bg-neon-blue text-cyber-dark font-bold text-lg hover:bg-white transition-all duration-300 shadow-[0_0_20px_rgba(0,240,255,0.5)] hover:shadow-[0_0_30px_rgba(0,240,255,0.8)] flex items-center gap-2 relative overflow-hidden group">
            <span className="relative z-10">Start Free Trial</span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </button>
          
          <button 
            onClick={onScrollToDashboard}
            className="px-8 py-4 rounded-full glass-panel text-white font-medium text-lg hover:bg-white/10 transition-all duration-300 flex items-center gap-2"
          >
            <Play className="w-5 h-5" />
            Launch Live Demo
          </button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="mt-16 flex gap-8 justify-center items-center glass-panel px-8 py-4 rounded-2xl"
        >
          <div className="text-center">
            <div className="text-2xl font-mono font-bold text-neon-blue">{studentsOnline.toLocaleString()}</div>
            <div className="text-xs text-gray-400 uppercase tracking-wider">Students Online</div>
          </div>
          <div className="w-px h-10 bg-white/10"></div>
          <div className="text-center">
            <div className="text-2xl font-mono font-bold text-neon-green">84%</div>
            <div className="text-xs text-gray-400 uppercase tracking-wider">Avg Wellbeing</div>
          </div>
          <div className="w-px h-10 bg-white/10"></div>
          <div className="text-center flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-neon-purple/20 flex items-center justify-center animate-pulse">
              <div className="w-4 h-4 rounded-full bg-neon-purple"></div>
            </div>
            <div className="text-xs text-gray-400 uppercase tracking-wider mt-1">Focus Pulse</div>
          </div>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 cursor-pointer hover:text-white"
        onClick={onScrollToDashboard}
      >
        <ChevronDown className="w-8 h-8" />
      </motion.div>
    </section>
  );
}
