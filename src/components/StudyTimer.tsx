import React, { useState, useEffect } from 'react';
import { Play, Square, Clock, BookOpen } from 'lucide-react';
import { Subject } from '../lib/store';
import { cn } from '../lib/utils';

interface StudyTimerProps {
  subjects: Subject[];
  onSessionComplete: (subjectId: string, durationMinutes: number) => void;
}

export function StudyTimer({ subjects, onSessionComplete }: StudyTimerProps) {
  const [isActive, setIsActive] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState<string>('');
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    let interval: any = null;
    if (isActive) {
      interval = setInterval(() => {
        setSeconds(seconds => seconds + 1);
      }, 1000);
    } else if (!isActive && seconds !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, seconds]);

  const toggleTimer = () => {
    if (!selectedSubject) {
      alert("Please select a subject first!");
      return;
    }
    
    if (isActive) {
      // Stop timer
      setIsActive(false);
      const minutes = Math.floor(seconds / 60);
      if (minutes > 0) {
        onSessionComplete(selectedSubject, minutes);
      }
      setSeconds(0);
    } else {
      // Start timer
      setIsActive(true);
    }
  };

  const formatTime = (totalSeconds: number) => {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="glass-panel rounded-2xl p-6 flex flex-col items-center justify-center relative overflow-hidden">
      {isActive && (
        <div className="absolute inset-0 bg-neon-blue/5 animate-pulse pointer-events-none"></div>
      )}
      
      <h3 className="text-xl font-bold mb-6 flex items-center gap-2 w-full">
        <Clock className="w-5 h-5 text-neon-blue" />
        Focus Session
      </h3>

      <div className="w-full mb-6">
        <label className="block text-sm text-gray-400 mb-2">Select Subject</label>
        <select 
          value={selectedSubject}
          onChange={(e) => setSelectedSubject(e.target.value)}
          disabled={isActive}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-neon-blue/50 transition-colors appearance-none"
        >
          <option value="" disabled>Choose a subject...</option>
          {subjects.map(sub => (
            <option key={sub.id} value={sub.id} className="bg-cyber-dark">{sub.name}</option>
          ))}
        </select>
      </div>

      <div className="text-5xl font-mono font-bold mb-8 tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
        {formatTime(seconds)}
      </div>

      <button
        onClick={toggleTimer}
        className={cn(
          "w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all duration-300 shadow-lg",
          isActive 
            ? "bg-red-500/20 text-red-400 border border-red-500/50 hover:bg-red-500/30" 
            : "bg-neon-blue text-cyber-dark hover:bg-white shadow-[0_0_20px_rgba(0,240,255,0.3)]"
        )}
      >
        {isActive ? (
          <>
            <Square className="w-5 h-5 fill-current" /> Stop Session
          </>
        ) : (
          <>
            <Play className="w-5 h-5 fill-current" /> Start Studying
          </>
        )}
      </button>
    </div>
  );
}
