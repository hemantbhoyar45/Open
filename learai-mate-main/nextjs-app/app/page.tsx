"use client";
import { useState } from 'react';
import { useAuth } from '../components/AuthContext';
import Navbar from '../components/Navbar';
import Dashboard from '../components/Dashboard';
import Flashcards from '../components/Flashcards';
import Quizzes from '../components/Quizzes';
import StudyBuddy from '../components/StudyBuddy';

export default function LearnAI() {
  const { user, loading } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">Loading...</div>;
  }

  if (!user) {
    return <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">Please log in to use the app.</div>;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'flashcards':
        return <Flashcards />;
      case 'quizzes':
        return <Quizzes />;
      case 'study-buddy':
        return <StudyBuddy />;
      case 'dashboard':
      default:
        return <Dashboard />;
    }
  };

  return (
    <main className="flex min-h-screen flex-col">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-grow">
        {renderContent()}
      </div>
    </main>
  );
}
