"use client";
import { useEffect, useState } from "react";
import { useAuth } from './AuthContext';

// Dummy data for demonstration
const defaultStats = {
  accuracy: 87,
  streak: 5,
  flashcardsReviewed: 120,
  quizzesCompleted: 8,
  accuracyHistory: [80, 82, 85, 87, 90, 88, 87],
  flashcardsPerDay: [10, 15, 20, 18, 22, 17, 18],
  weakTopics: ["Photosynthesis", "Linear Algebra", "World War II"]
};

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(defaultStats);

  // Load stats from localStorage if available
  useEffect(() => {
    const storageKey = user ? `learnai-dashboard-stats-${user.id}` : "learnai-dashboard-stats-guest";
    const saved = localStorage.getItem(storageKey);
    if (saved) setStats(JSON.parse(saved));
    // Listen for storage events to update stats in real time
    const onStorage = () => {
      const updated = localStorage.getItem(storageKey);
      if (updated) setStats(JSON.parse(updated));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [user]);

  // Save stats to localStorage on change (if changed locally)
  useEffect(() => {
    if (user) {
      const storageKey = `learnai-dashboard-stats-${user.id}`;
      localStorage.setItem(storageKey, JSON.stringify(stats));
    }
  }, [stats, user]);

  return (
    <div className="space-y-8 p-2">
      {/* Welcome Message */}
      <div className="bg-white/20 dark:bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-white/10 dark:border-gray-700/30 mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2 bg-gradient-to-r from-white to-purple-100 bg-clip-text text-transparent">
          Welcome back, {user ? user.username : 'Guest'}!
        </h2>
        <p className="text-white/80">Track your progress, review flashcards, take quizzes, and get AI-powered study help.</p>
      </div>
      
      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Accuracy" value={stats.accuracy + "%"} icon="🎯" />
        <StatCard label="Study Streak" value={stats.streak} icon="🔥" />
        <StatCard label="Flashcards Reviewed" value={stats.flashcardsReviewed} icon="🃏" />
        <StatCard label="Quizzes Completed" value={stats.quizzesCompleted} icon="📝" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white/20 dark:bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-white/10 dark:border-gray-700/30">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <span className="w-2 h-8 bg-gradient-to-b from-purple-400 to-pink-500 rounded-full"></span>
            Accuracy over time
          </h3>
          <LineChart data={stats.accuracyHistory} />
        </div>
        <div className="bg-white/20 dark:bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-white/10 dark:border-gray-700/30">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <span className="w-2 h-8 bg-gradient-to-b from-blue-400 to-green-500 rounded-full"></span>
            Flashcards reviewed per day
          </h3>
          <BarChart data={stats.flashcardsPerDay} />
        </div>
      </div>

      {/* Weak Topics */}
      <div className="bg-white/20 dark:bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-white/10 dark:border-gray-700/30">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <span className="w-2 h-8 bg-gradient-to-b from-red-400 to-orange-500 rounded-full"></span>
          Topics to Focus On
        </h3>
        <div className="bg-white/10 dark:bg-gray-900/20 rounded-xl p-4">
          <ul className="list-disc pl-6 text-white/90 space-y-2">
            {stats.weakTopics.length === 0 ? (
              <li>No weak topics detected. Keep up the good work!</li>
            ) : (
              stats.weakTopics.map((topic, i) => (
                <li key={i} className="pb-2 border-b border-white/10 dark:border-gray-700/30 last:border-b-0">{topic}</li>
              ))
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, icon }: { label: string; value: string | number; icon: string }) {
  return (
    <div className="bg-white/20 dark:bg-gray-800/30 backdrop-blur-sm rounded-xl p-4 flex flex-col items-center justify-center text-white shadow-lg border border-white/10 dark:border-gray-700/30 transform transition-all hover:scale-105 hover:shadow-xl">
      <div className="mb-3 w-12 h-12 flex items-center justify-center bg-gradient-to-br from-purple-400 to-pink-500 rounded-full shadow-inner">
        <span className="text-2xl">{icon}</span>
      </div>
      <span className="text-2xl font-bold bg-gradient-to-r from-white to-gray-100 bg-clip-text text-transparent dark:from-white dark:to-gray-300">{value}</span>
      <span className="text-sm mt-1 opacity-80">{label}</span>
    </div>
  );
}

function LineChart({ data }: { data: number[] }) {
  // Enhanced SVG line chart with gradient and animation
  const max = Math.max(...data, 100);
  const min = Math.min(...data, 0);
  const points = data.map((v, i) => `${(i / (data.length - 1)) * 100},${100 - ((v - min) / (max - min || 1)) * 100}`).join(" ");
  
  return (
    <svg viewBox="0 0 100 100" className="w-full h-40">
      <defs>
        <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="lineStroke" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#a78bfa" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>
      </defs>
      
      {/* Background grid */}
      <g className="grid">
        {[0, 25, 50, 75, 100].map(y => (
          <line 
            key={y} 
            x1="0" 
            y1={y} 
            x2="100" 
            y2={y} 
            stroke="rgba(255, 255, 255, 0.1)" 
            strokeDasharray="2,2" 
          />
        ))}
      </g>
      
      {/* Area under the line */}
      <path 
        d={`M0,100 L${points} L100,100 Z`} 
        fill="url(#lineGradient)" 
        opacity="0.5"
      />
      
      {/* The line itself with gradient stroke */}
      <polyline 
        fill="none" 
        stroke="url(#lineStroke)" 
        strokeWidth="3" 
        strokeLinecap="round" 
        strokeLinejoin="round"
        points={points} 
      />
      
      {/* Data points */}
      {data.map((v, i) => (
        <circle
          key={i}
          cx={(i / (data.length - 1)) * 100}
          cy={100 - ((v - min) / (max - min || 1)) * 100}
          r="3"
          fill="white"
          stroke="#a78bfa"
          strokeWidth="2"
          className="animate-pulse-animation"
        />
      ))}
    </svg>
  );
}

function BarChart({ data }: { data: number[] }) {
  const max = Math.max(...data, 1);
  const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  
  return (
    <svg viewBox="0 0 100 100" className="w-full h-40">
      <defs>
        <linearGradient id="barGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#10b981" />
        </linearGradient>
      </defs>
      
      {/* Background grid */}
      <g className="grid">
        {[25, 50, 75].map(y => (
          <line 
            key={y} 
            x1="0" 
            y1={100 - y} 
            x2="100" 
            y2={100 - y} 
            stroke="rgba(255, 255, 255, 0.1)" 
            strokeDasharray="2,2" 
          />
        ))}
      </g>
      
      {/* Bars with hover effect */}
      {data.map((v, i) => (
        <g key={i} className="bar-group">
          <rect
            x={(i * 100) / data.length + 2}
            y={100 - (v / max) * 80}  // Leave space for day labels
            width={100 / data.length - 4}
            height={(v / max) * 80}
            fill="url(#barGradient)"
            rx="4"
            className="transform hover:translate-y-1 transition-transform duration-300 hover:shadow-lg"
          />
          <text
            x={(i * 100) / data.length + (100 / data.length) / 2}
            y="98"
            textAnchor="middle"
            fontSize="6"
            fill="white"
            opacity="0.8"
          >
            {days[i % 7]}
          </text>
        </g>
      ))}
    </svg>
  );
}
