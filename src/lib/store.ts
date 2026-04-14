import { useState, useEffect, useCallback } from 'react';

export interface Subject {
  id: string;
  name: string;
  progress: number;
  hours: number;
  difficulty: 'easy' | 'medium' | 'hard';
  weeklyTargetHours: number;
  lastStudied?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  course: string;
  healthScore: number;
  focusLevel: number;
  burnoutRisk: number;
  studyHoursToday: number;
  averageMarks: number;
  currentMood: 'excellent' | 'good' | 'okay' | 'stressed' | 'exhausted';
  weeklyData: { day: string; focus: number; burnout: number; health: number }[];
  subjects: Subject[];
  aiMemory: string[];
  alerts: { id: string; message: string; type: 'info' | 'warning' | 'critical'; time: string }[];
  achievements: string[];
  themeMode: 'dark' | 'light' | 'cyber';
  xp: number;
  level: number;
  streak: number;
  lastLogin: string;
}

export interface AppState {
  currentUser: User | null;
  users: Record<string, User>;
  simulationActive: boolean;
}

const defaultUserTemplate: Omit<User, 'id' | 'name' | 'email' | 'course' | 'lastLogin'> = {
  healthScore: 85,
  focusLevel: 75,
  burnoutRisk: 20,
  studyHoursToday: 0,
  averageMarks: 80,
  currentMood: 'good',
  weeklyData: [
    { day: 'Mon', focus: 60, burnout: 30, health: 80 },
    { day: 'Tue', focus: 65, burnout: 35, health: 78 },
    { day: 'Wed', focus: 70, burnout: 40, health: 75 },
    { day: 'Thu', focus: 55, burnout: 45, health: 72 },
    { day: 'Fri', focus: 80, burnout: 30, health: 85 },
    { day: 'Sat', focus: 90, burnout: 20, health: 90 },
    { day: 'Sun', focus: 85, burnout: 25, health: 88 },
  ],
  subjects: [
    { id: '1', name: 'Math', progress: 70, hours: 5, difficulty: 'hard', weeklyTargetHours: 10 },
    { id: '2', name: 'Physics', progress: 50, hours: 3, difficulty: 'medium', weeklyTargetHours: 8 }
  ],
  aiMemory: [],
  alerts: [
    { id: '1', message: 'Welcome to NeuroLearn AI', type: 'info', time: new Date().toISOString() }
  ],
  achievements: ['First Login'],
  themeMode: 'cyber',
  xp: 0,
  level: 1,
  streak: 1,
};

const getInitialState = (): AppState => {
  const saved = localStorage.getItem('neurolearn-state-v7');
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to parse saved state', e);
    }
  }
  
  return {
    currentUser: null,
    users: {},
    simulationActive: true,
  };
};

export function useAppState() {
  const [state, setState] = useState<AppState>(getInitialState);

  useEffect(() => {
    localStorage.setItem('neurolearn-state-v7', JSON.stringify(state));
  }, [state]);

  const updateCurrentUser = useCallback((updates: Partial<User>) => {
    setState(prev => {
      if (!prev.currentUser) return prev;
      const updatedUser = { ...prev.currentUser, ...updates };
      return {
        ...prev,
        currentUser: updatedUser,
        users: {
          ...prev.users,
          [updatedUser.id]: updatedUser
        }
      };
    });
  }, []);

  const login = useCallback((email: string, name: string, course: string) => {
    setState(prev => {
      const existingUser = (Object.values(prev.users) as User[]).find(u => u.email === email);
      if (existingUser) {
        const updatedUser = { ...existingUser, lastLogin: new Date().toISOString() };
        return {
          ...prev,
          currentUser: updatedUser,
          users: { ...prev.users, [updatedUser.id]: updatedUser }
        };
      } else {
        const newUser: User = {
          ...defaultUserTemplate,
          id: Date.now().toString(),
          name,
          email,
          course,
          lastLogin: new Date().toISOString()
        };
        return {
          ...prev,
          currentUser: newUser,
          users: { ...prev.users, [newUser.id]: newUser }
        };
      }
    });
  }, []);

  const logout = useCallback(() => {
    setState(prev => ({ ...prev, currentUser: null }));
  }, []);

  // AI Live Simulation Engine
  useEffect(() => {
    if (!state.simulationActive || !state.currentUser) return;

    const interval = setInterval(() => {
      updateCurrentUser({
        focusLevel: Math.max(0, Math.min(100, state.currentUser!.focusLevel + (Math.random() * 4 - 2))),
        burnoutRisk: Math.max(0, Math.min(100, state.currentUser!.burnoutRisk + (Math.random() * 4 - 2))),
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [state.simulationActive, state.currentUser, updateCurrentUser]);

  return { state, updateCurrentUser, login, logout };
}
