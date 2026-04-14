import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Mic, X, Maximize2, Minimize2, Send, BrainCircuit, GraduationCap } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import { cn } from '../lib/utils';

import { User } from '../lib/store';

interface AISuiteProps {
  user: User;
  onUpdateMemory: (memory: string[]) => void;
}

export function AISuite({ user, onUpdateMemory }: AISuiteProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [mode, setMode] = useState<'assistant' | 'tutor'>('assistant');
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', content: string }[]>([
    { role: 'ai', content: "Hello! I'm NEURO, your adaptive learning AI. How can I optimize your growth today?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async (overrideText?: string) => {
    const textToSend = overrideText || input;
    if (!textToSend.trim()) return;

    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: textToSend }]);
    setIsTyping(true);

    try {
      if (process.env.GEMINI_API_KEY) {
        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
        const systemPrompt = mode === 'tutor' 
          ? `You are NEURO, an expert AI tutor for ${user.name}. Explain concepts clearly, ask guiding questions, and provide quizzes. If the user asks for a quiz, generate a short multiple-choice question based on their current learning topic. Present the question and options A, B, C, D. Wait for the user to answer before revealing the correct answer and explanation.
          
CRITICAL INSTRUCTION: Actively use the student context below to personalize your tutoring. If their burnout risk is high, suggest shorter study bursts. If they are falling behind in a specific subject, proactively offer targeted help for that subject. Tailor your examples to their course (${user.course}).

Student Context:
- Course: ${user.course}
- Subjects: ${user.subjects.map(s => `${s.name} (Progress: ${s.progress}%, Hours: ${s.hours}/${s.weeklyTargetHours})`).join(', ')}
- Health Score: ${user.healthScore}/100
- Focus Level: ${user.focusLevel}/100
- Burnout Risk: ${user.burnoutRisk}/100`
          : `You are NEURO, a supportive AI assistant focused on student wellbeing, focus, and academic planning for ${user.name}.
          
CRITICAL INSTRUCTION: Actively use the student context below to personalize your advice. Monitor their burnout risk and focus levels, and suggest breaks or schedule adjustments if they are studying too much or falling behind in specific subjects.

Student Context:
- Course: ${user.course}
- Subjects: ${user.subjects.map(s => `${s.name} (Progress: ${s.progress}%, Hours: ${s.hours}/${s.weeklyTargetHours})`).join(', ')}
- Health Score: ${user.healthScore}/100
- Focus Level: ${user.focusLevel}/100
- Burnout Risk: ${user.burnoutRisk}/100`;
        
        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: [
            { role: 'user', parts: [{ text: systemPrompt + "\n\nUser: " + textToSend }] }
          ]
        });
        
        setMessages(prev => [...prev, { role: 'ai', content: response.text || "I'm processing that..." }]);
        onUpdateMemory([...user.aiMemory, textToSend].slice(-10));
      } else {
        // Fallback logic
        setTimeout(() => {
          let reply = "I'm currently in offline mode. Please configure my API key for full intelligence.";
          if (mode === 'tutor') {
            if (textToSend.toLowerCase().includes('quiz')) {
              reply = "Here is a quick quiz:\n\nWhat is the primary benefit of spaced repetition?\nA) It reduces the time needed to study.\nB) It leverages the psychological spacing effect to improve long-term memory.\nC) It helps you cram before an exam.\nD) It prevents burnout.\n\nReply with your answer!";
            } else {
              reply = "As your tutor, I suggest reviewing the latest material on adaptive algorithms. Shall I generate a quick quiz?";
            }
          } else if (textToSend.toLowerCase().includes('stress') || textToSend.toLowerCase().includes('tired')) {
            reply = "I detect elevated stress levels. Let's take a 5-minute breathing break. Your wellbeing is priority one.";
          }
          setMessages(prev => [...prev, { role: 'ai', content: reply }]);
          setIsTyping(false);
        }, 1500);
        return;
      }
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'ai', content: "My neural pathways encountered an error. Please try again." }]);
    } finally {
      setIsTyping(false);
    }
  };

  const toggleListen = () => {
    setIsListening(!isListening);
    if (!isListening) {
      setTimeout(() => {
        setIsListening(false);
        setInput("I'm feeling a bit overwhelmed with my upcoming exams.");
      }, 3000);
    }
  };

  return (
    <>
      {/* Floating Orb */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-gradient-to-br from-neon-blue to-neon-purple p-0.5 shadow-[0_0_30px_rgba(176,38,255,0.5)] z-50 group"
          >
            <div className="w-full h-full bg-cyber-dark rounded-full flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 animate-pulse"></div>
              <BrainCircuit className="w-8 h-8 text-white relative z-10 group-hover:scale-110 transition-transform" />
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Interface */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className={cn(
              "fixed z-50 flex flex-col glass-panel border-white/20 shadow-2xl overflow-hidden transition-all duration-300",
              isFullscreen 
                ? "inset-4 md:inset-10 rounded-3xl" 
                : "bottom-6 right-6 w-[380px] h-[600px] rounded-2xl"
            )}
          >
            {/* Header */}
            <div className="p-4 border-b border-white/10 flex items-center justify-between bg-white/5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neon-blue to-neon-purple p-0.5">
                  <div className="w-full h-full bg-cyber-dark rounded-full flex items-center justify-center">
                    <BrainCircuit className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold font-display text-lg leading-tight">NEURO</h3>
                  <div className="flex items-center gap-2 text-xs text-neon-green">
                    <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse"></span>
                    Online
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setIsFullscreen(!isFullscreen)} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                  {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>
                <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Mode Switcher */}
            <div className="flex p-2 bg-black/20">
              <button 
                onClick={() => setMode('assistant')}
                className={cn(
                  "flex-1 py-2 text-sm font-medium rounded-lg flex items-center justify-center gap-2 transition-all",
                  mode === 'assistant' ? "bg-white/10 text-neon-blue shadow-inner" : "text-gray-400 hover:text-white"
                )}
              >
                <MessageSquare className="w-4 h-4" /> Assistant
              </button>
              <button 
                onClick={() => setMode('tutor')}
                className={cn(
                  "flex-1 py-2 text-sm font-medium rounded-lg flex items-center justify-center gap-2 transition-all",
                  mode === 'tutor' ? "bg-white/10 text-neon-purple shadow-inner" : "text-gray-400 hover:text-white"
                )}
              >
                <GraduationCap className="w-4 h-4" /> Tutor
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, i) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={i} 
                  className={cn(
                    "max-w-[85%] rounded-2xl p-3 text-sm",
                    msg.role === 'user' 
                      ? "bg-neon-blue/20 text-blue-50 ml-auto border border-neon-blue/30 rounded-tr-sm" 
                      : "bg-white/5 text-gray-200 border border-white/10 rounded-tl-sm"
                  )}
                >
                  {msg.content}
                </motion.div>
              ))}
              {isTyping && (
                <div className="bg-white/5 border border-white/10 rounded-2xl rounded-tl-sm p-4 w-16">
                  <div className="flex gap-1 justify-center">
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-white/10 bg-black/20 flex flex-col gap-3">
              {/* Quick Actions */}
              <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                {(mode === 'tutor' 
                  ? ['Generate a Quiz', 'Explain a concept', 'Summarize notes']
                  : ['How is my focus?', 'I feel stressed', 'Plan my study']
                ).map((action, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(action)}
                    className="whitespace-nowrap px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300 hover:bg-white/10 hover:text-white transition-colors"
                  >
                    {action}
                  </button>
                ))}
              </div>

              <div className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder={`Ask NEURO (${mode} mode)...`}
                  className="w-full bg-white/5 border border-white/10 rounded-full py-3 pl-4 pr-24 text-sm focus:outline-none focus:border-neon-blue/50 transition-colors"
                />
                <div className="absolute right-2 flex items-center gap-1">
                  <button 
                    onClick={toggleListen}
                    className={cn(
                      "p-2 rounded-full transition-colors",
                      isListening ? "bg-red-500/20 text-red-400 animate-pulse" : "hover:bg-white/10 text-gray-400 hover:text-white"
                    )}
                  >
                    <Mic className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleSend()}
                    disabled={!input.trim() || isTyping}
                    className="p-2 bg-neon-blue text-cyber-dark rounded-full hover:bg-white disabled:opacity-50 disabled:hover:bg-neon-blue transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
              {isListening && (
                <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex items-center gap-1">
                  {[1,2,3,4,5].map(i => (
                    <motion.div 
                      key={i}
                      animate={{ height: [10, Math.random() * 30 + 10, 10] }}
                      transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.1 }}
                      className="w-1 bg-neon-blue rounded-full"
                    />
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
