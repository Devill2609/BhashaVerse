"use client";
import React, { useState } from 'react';
import { AppProvider, useAppContext } from '@/context/AppContext';
import AuthCover from '@/components/AuthCover';
import Sidebar from '@/components/Sidebar';
import TopHeader from '@/components/TopHeader';
import DashboardView from '@/components/DashboardView';
import LanguagesView from '@/components/LanguagesView';
import LearningPathView from '@/components/LearningPathView';
import AITutorView from '@/components/AITutorView';
import TranslatorView from '@/components/TranslatorView';

function AppContent() {
  const { currentView } = useAppContext();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <AuthCover />
      <div className="app-container">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="main-content">
          <TopHeader toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
          <div className="views-wrapper">
            {currentView === 'dashboard' && <DashboardView />}
            {currentView === 'languages' && <LanguagesView />}
            {currentView === 'learning' && <LearningPathView />}
            {currentView === 'ai-tutor' && <AITutorView />}
            {currentView === 'translator' && <TranslatorView />}
          </div>
        </main>
      </div>
    </>
  );
}

export default function Home() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
