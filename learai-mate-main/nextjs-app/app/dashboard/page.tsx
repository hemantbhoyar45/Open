"use client";
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../components/AuthContext';
import Navbar from '../../components/Navbar';
import Dashboard from '../../components/Dashboard';

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Redirect to login if not authenticated
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  // Show loading state while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-700 to-indigo-900">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-t-purple-500 border-white/30 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white/70 text-lg">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  // If not authenticated, don't render the dashboard (useEffect will redirect)
  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 animate-gradient-bg">
      <Navbar activeTab="dashboard" setActiveTab={() => {}} streak={5} />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-white mb-6 animate-fadeIn">
          Welcome, <span className="text-purple-100">{user.username}</span>!
        </h1>
        <Dashboard />
      </main>
    </div>
  );
}
