/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useAppState } from './lib/store';
import { HeroSection } from './components/HeroSection';
import { Dashboard } from './components/Dashboard';
import { AISuite } from './components/AISuite';
import { Navigation } from './components/Navigation';
import { ContentSections } from './components/ContentSections';
import { Auth } from './components/Auth';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export default function App() {
  const { state, updateCurrentUser, login, logout } = useAppState();

  const handleScrollToDashboard = () => {
    document.getElementById('dashboard')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleExportPDF = async () => {
    const dashboardElement = document.getElementById('dashboard');
    if (!dashboardElement) return;

    try {
      const canvas = await html2canvas(dashboardElement, {
        backgroundColor: '#0a0a0f',
        scale: 2,
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'px',
        format: [canvas.width, canvas.height]
      });
      
      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
      pdf.save(`NeuroLearn-Report-${state.currentUser?.name || 'Student'}.pdf`);
    } catch (error) {
      console.error('Failed to export PDF', error);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'NeuroLearn AI',
        text: `Check out ${state.currentUser?.name}'s cognitive profile on NeuroLearn AI!`,
        url: window.location.href,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const handleSessionComplete = (subjectId: string, durationMinutes: number) => {
    if (!state.currentUser) return;
    
    const hours = durationMinutes / 60;
    const updatedSubjects = state.currentUser.subjects.map(sub => {
      if (sub.id === subjectId) {
        const newHours = sub.hours + hours;
        const newProgress = Math.min(100, sub.progress + (hours / sub.weeklyTargetHours) * 100);
        return { ...sub, hours: Number(newHours.toFixed(1)), progress: Number(newProgress.toFixed(1)) };
      }
      return sub;
    });

    const newStudyHours = state.currentUser.studyHoursToday + hours;
    const newXp = state.currentUser.xp + Math.floor(durationMinutes * 1.5);
    const newLevel = Math.floor(newXp / 1000) + 1;

    // AI Behavior Engine Logic
    const alerts = [...state.currentUser.alerts];
    const subject = updatedSubjects.find(s => s.id === subjectId);
    
    if (subject) {
      if (subject.progress < 40) {
        alerts.unshift({ id: Date.now().toString(), message: `You are falling behind in ${subject.name}. Consider focusing more on it.`, type: 'warning', time: new Date().toISOString() });
      } else if (subject.progress >= 100 && !state.currentUser.achievements.includes(`${subject.name} Master`)) {
        alerts.unshift({ id: Date.now().toString(), message: `Congratulations! You hit your weekly target for ${subject.name}.`, type: 'info', time: new Date().toISOString() });
      }
    }

    if (newStudyHours > 8) {
      alerts.unshift({ id: Date.now().toString(), message: `High burnout risk detected. You've studied for over 8 hours today. Please take a break.`, type: 'critical', time: new Date().toISOString() });
    }

    updateCurrentUser({
      subjects: updatedSubjects,
      studyHoursToday: Number(newStudyHours.toFixed(1)),
      xp: newXp,
      level: newLevel,
      alerts: alerts.slice(0, 10)
    });
  };

  const handleAddSubject = () => {
    if (!state.currentUser) return;
    const name = prompt("Enter subject name:");
    if (!name) return;
    const target = prompt("Enter weekly target hours (e.g., 5):");
    const targetHours = Number(target) || 5;

    const newSubject = {
      id: Date.now().toString(),
      name,
      progress: 0,
      hours: 0,
      difficulty: 'medium' as const,
      weeklyTargetHours: targetHours
    };

    updateCurrentUser({
      subjects: [...state.currentUser.subjects, newSubject]
    });
  };

  if (!state.currentUser) {
    return <Auth onLogin={login} />;
  }

  return (
    <div className="min-h-screen bg-cyber-dark text-white font-sans selection:bg-neon-blue/30">
      <Navigation />
      
      <main>
        <HeroSection onScrollToDashboard={handleScrollToDashboard} />
        
        <Dashboard 
          user={state.currentUser} 
          onExportPDF={handleExportPDF}
          onShare={handleShare}
          onLogout={logout}
          onSessionComplete={handleSessionComplete}
          onAddSubject={handleAddSubject}
        />
        
        <ContentSections />
      </main>

      <AISuite 
        user={state.currentUser} 
        onUpdateMemory={(memory) => updateCurrentUser({ aiMemory: memory })} 
      />

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 mt-20 text-center text-gray-500 text-sm">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>&copy; 2024 NeuroLearn AI. Hackathon Project.</div>
          <div className="flex gap-4">
            <span>Team: Hackathon hacker</span>
            <span>Leader: Dhruva Sharma</span>
            <span>College: Shree L.R. Tiwari College of Engineering</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
