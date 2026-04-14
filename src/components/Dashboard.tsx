import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  AreaChart, Area, BarChart, Bar
} from 'recharts';
import { Activity, Brain, Flame, Trophy, AlertTriangle, Zap, Target, Users, BookOpen, Download, Share2, Sparkles, Plus, LogOut } from 'lucide-react';
import { User, Subject } from '../lib/store';
import { cn } from '../lib/utils';
import confetti from 'canvas-confetti';
import { StudyTimer } from './StudyTimer';

interface DashboardProps {
  user: User;
  onExportPDF: () => void;
  onShare: () => void;
  onLogout: () => void;
  onSessionComplete: (subjectId: string, durationMinutes: number) => void;
  onAddSubject: () => void;
}

const CircularProgress = ({ value, max = 100, color, label, icon: Icon }: any) => {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (value / max) * circumference;

  return (
    <div className="flex flex-col items-center justify-center p-4 glass-panel rounded-2xl relative overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      <div className="relative w-32 h-32 flex items-center justify-center">
        <svg className="transform -rotate-90 w-32 h-32">
          <circle
            cx="64"
            cy="64"
            r={radius}
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            className="text-white/10"
          />
          <motion.circle
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1, ease: "easeOut" }}
            cx="64"
            cy="64"
            r={radius}
            stroke={color}
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={circumference}
            strokeLinecap="round"
            className="drop-shadow-[0_0_8px_currentColor]"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <Icon className="w-6 h-6 mb-1" style={{ color }} />
          <span className="text-2xl font-bold font-mono">{Math.round(value)}</span>
        </div>
      </div>
      <span className="mt-4 text-sm font-medium text-gray-400 uppercase tracking-wider text-center">{label}</span>
    </div>
  );
};

export function Dashboard({ user, onExportPDF, onShare, onLogout, onSessionComplete, onAddSubject }: DashboardProps) {
  
  useEffect(() => {
    if (user.healthScore > 95) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#00f0ff', '#b026ff', '#39ff14']
      });
    }
  }, [user.healthScore]);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-12" id="dashboard">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-bold font-display flex items-center gap-3">
            <Brain className="w-8 h-8 text-neon-purple" />
            Welcome, {user.name}
          </h2>
          <p className="text-gray-400 mt-1">Course: {user.course} | Level {user.level}</p>
        </div>
        
        <div className="flex items-center gap-4">
          <button onClick={onExportPDF} className="p-2 glass-panel rounded-xl hover:bg-white/10 transition-colors tooltip-trigger" title="Export PDF">
            <Download className="w-5 h-5 text-neon-blue" />
          </button>
          <button onClick={onShare} className="p-2 glass-panel rounded-xl hover:bg-white/10 transition-colors tooltip-trigger" title="Share PWA">
            <Share2 className="w-5 h-5 text-neon-purple" />
          </button>
          <button onClick={onLogout} className="p-2 glass-panel rounded-xl hover:bg-red-500/20 text-red-400 transition-colors tooltip-trigger" title="Logout">
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <CircularProgress 
          value={user.healthScore} 
          color="#39ff14" 
          label="Health Score" 
          icon={Activity} 
        />
        <CircularProgress 
          value={user.focusLevel} 
          color="#00f0ff" 
          label="Focus Meter" 
          icon={Target} 
        />
        <CircularProgress 
          value={user.burnoutRisk} 
          color="#ff007f" 
          label="Burnout Gauge" 
          icon={Flame} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 glass-panel rounded-2xl p-6">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Activity className="w-5 h-5 text-neon-blue" />
            Weekly Cognitive Trends
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={user.weeklyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorFocus" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00f0ff" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#00f0ff" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorBurnout" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ff007f" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ff007f" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                <XAxis dataKey="day" stroke="rgba(255,255,255,0.5)" tick={{fill: 'rgba(255,255,255,0.5)'}} />
                <YAxis stroke="rgba(255,255,255,0.5)" tick={{fill: 'rgba(255,255,255,0.5)'}} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'rgba(10,10,15,0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="focus" stroke="#00f0ff" strokeWidth={3} fillOpacity={1} fill="url(#colorFocus)" />
                <Area type="monotone" dataKey="burnout" stroke="#ff007f" strokeWidth={3} fillOpacity={1} fill="url(#colorBurnout)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Study Timer */}
        <StudyTimer subjects={user.subjects} onSessionComplete={onSessionComplete} />
      </div>

      {/* Subjects Section */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold font-display flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-neon-purple" />
            Subject Management
          </h3>
          <button onClick={onAddSubject} className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors flex items-center gap-2 text-sm">
            <Plus className="w-4 h-4" /> Add Subject
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {user.subjects.map(subject => (
            <div key={subject.id} className="glass-panel rounded-2xl p-6 relative overflow-hidden group">
              <div className={cn(
                "absolute top-0 left-0 w-1 h-full",
                subject.difficulty === 'hard' ? 'bg-red-500' :
                subject.difficulty === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
              )}></div>
              
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-xl font-bold">{subject.name}</h4>
                <span className="text-xs px-2 py-1 rounded-full bg-white/10 text-gray-300 capitalize">
                  {subject.difficulty}
                </span>
              </div>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-400">Progress</span>
                    <span className="font-bold text-neon-blue">{subject.progress}%</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div className="bg-neon-blue h-2 rounded-full" style={{ width: `${subject.progress}%` }}></div>
                  </div>
                </div>
                
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-400">Hours Studied</span>
                  <span className="font-mono">{subject.hours} / {subject.weeklyTargetHours}h</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Alerts Feed */}
        <div className="glass-panel rounded-2xl p-6">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-yellow-400" />
            System Alerts
          </h3>
          <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 scrollbar-hide">
            {user.alerts.map((alert) => (
              <motion.div 
                key={alert.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={cn(
                  "p-3 rounded-xl border flex items-start gap-3",
                  alert.type === 'critical' ? 'bg-red-500/10 border-red-500/30 text-red-200' :
                  alert.type === 'warning' ? 'bg-yellow-500/10 border-yellow-500/30 text-yellow-200' :
                  'bg-blue-500/10 border-blue-500/30 text-blue-200'
                )}
              >
                <div className="mt-0.5">
                  {alert.type === 'critical' ? <AlertTriangle className="w-4 h-4" /> :
                   alert.type === 'warning' ? <AlertTriangle className="w-4 h-4" /> :
                   <Activity className="w-4 h-4" />}
                </div>
                <div>
                  <p className="text-sm">{alert.message}</p>
                  <span className="text-xs opacity-50 mt-1 block">
                    {new Date(alert.time).toLocaleTimeString()}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Gamification & Stats */}
        <div className="glass-panel rounded-2xl p-6 flex flex-col gap-6">
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-400" />
              Neural Profile
            </h3>
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-400">Level {user.level}</span>
              <span className="font-mono text-neon-blue">{user.xp} XP</span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-2 mb-4">
              <motion.div 
                className="bg-gradient-to-r from-neon-blue to-neon-purple h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${(user.xp % 1000) / 10}%` }}
              />
            </div>
            <div className="flex items-center gap-4">
              <div className="flex-1 bg-white/5 rounded-xl p-3 text-center border border-white/5">
                <Flame className="w-6 h-6 text-orange-500 mx-auto mb-1" />
                <div className="text-xl font-bold">{user.streak}</div>
                <div className="text-xs text-gray-400">Day Streak</div>
              </div>
              <div className="flex-1 bg-white/5 rounded-xl p-3 text-center border border-white/5">
                <BookOpen className="w-6 h-6 text-neon-green mx-auto mb-1" />
                <div className="text-xl font-bold">{user.studyHoursToday.toFixed(1)}h</div>
                <div className="text-xs text-gray-400">Studied Today</div>
              </div>
            </div>
          </div>

          <div className="flex-1">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Achievements</h3>
            <div className="flex flex-wrap gap-2">
              {user.achievements.map((ach, i) => (
                <span key={i} className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-sm flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-yellow-400" />
                  {ach}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
