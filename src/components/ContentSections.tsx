import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Cpu, Zap, Shield, Globe, Database, Code, Server, Flame, Heart, Trophy, Activity, Brain } from 'lucide-react';

export function ContentSections() {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-24 space-y-32">
      
      {/* Proposed Solution */}
      <section id="solution" className="scroll-mt-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold font-display mb-4">Proposed Solution</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">A holistic approach to student success combining academic rigor with emotional intelligence monitoring.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: "Predictive Burnout Modeling", desc: "Analyzes study patterns and mood logs to predict and prevent burnout before it happens.", icon: Flame },
            { title: "Adaptive Learning Paths", desc: "Dynamically adjusts difficulty and topics based on real-time focus and comprehension metrics.", icon: Brain },
            { title: "Emotional Intelligence AI", desc: "NEURO chatbot provides empathetic support and wellness interventions.", icon: Heart },
            { title: "Gamified Engagement", desc: "XP, streaks, and achievements to maintain motivation and build healthy habits.", icon: Trophy },
            { title: "Actionable Analytics", desc: "Comprehensive dashboards for students and educators to track holistic progress.", icon: Activity }
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-panel p-8 rounded-2xl hover:border-neon-blue/50 transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6 text-neon-blue" />
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* Technical Approach */}
      <section id="tech" className="scroll-mt-24">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <div className="flex-1">
            <h2 className="text-3xl md:text-5xl font-bold font-display mb-6">Technical Approach</h2>
            <p className="text-gray-400 mb-8 text-lg">Built on a modern, scalable stack designed for real-time inference and high availability.</p>
            
            <div className="space-y-6">
              {[
                { title: "Frontend", desc: "React 18, Tailwind CSS, Framer Motion, Recharts", icon: Code },
                { title: "AI Engine", desc: "Google Gemini Pro API for NLP & predictive modeling", icon: Cpu },
                { title: "State Management", desc: "Custom React Hooks with LocalStorage persistence", icon: Database },
                { title: "Architecture", desc: "Single-page application (SPA) with PWA capabilities", icon: Server }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-lg bg-neon-purple/10 flex items-center justify-center shrink-0 mt-1">
                    <item.icon className="w-5 h-5 text-neon-purple" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{item.title}</h4>
                    <p className="text-gray-400 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 w-full">
            <div className="glass-panel rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-neon-purple/20 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-neon-blue/20 rounded-full blur-3xl"></div>
              
              <pre className="text-xs font-mono text-gray-300 overflow-x-auto p-4 bg-black/40 rounded-xl border border-white/5">
                <code>{`// AI Prediction Engine
async function predictBurnout(userData) {
  const { studyHours, mood, focus } = userData;
  
  // Weights based on behavioral modeling
  const w1 = 0.4, w2 = 0.35, w3 = 0.25;
  
  const riskScore = 
    (studyHours / 12) * w1 + 
    (1 - moodScore(mood)) * w2 + 
    (1 - focus / 100) * w3;
    
  return {
    riskLevel: riskScore > 0.7 ? 'CRITICAL' : 
               riskScore > 0.4 ? 'WARNING' : 'SAFE',
    confidence: 0.92,
    recommendedAction: getIntervention(riskScore)
  };
}`}</code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Impact */}
      <section id="impact" className="scroll-mt-24 pb-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold font-display mb-4">Projected Impact</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Transforming the educational landscape through proactive wellbeing management.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { stat: "40%", label: "Reduction in Burnout", desc: "Early intervention prevents severe academic fatigue." },
            { stat: "2.5x", label: "Increase in Engagement", desc: "Gamification and adaptive paths keep students motivated." },
            { stat: "15%", label: "Grade Improvement", desc: "Optimized study schedules lead to better retention." }
          ].map((item, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="glass-panel p-8 rounded-2xl text-center border-t-4 border-t-neon-blue"
            >
              <div className="text-5xl font-bold font-display text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple mb-2">
                {item.stat}
              </div>
              <h4 className="text-xl font-bold mb-2">{item.label}</h4>
              <p className="text-gray-400 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
