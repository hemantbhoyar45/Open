"use client";
import { useEffect } from 'react';
import { useAuth } from '../components/AuthContext';
import { useRouter } from 'next/navigation';

export default function IndexPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (user) {
        // Redirect to dashboard if authenticated
        router.push('/dashboard');
      } else {
        // Redirect to login if not authenticated
        router.push('/login');
      }
    }
  }, [user, loading, router]);

  // Show a loading state while authentication status is being determined
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-t-white border-white/30 rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-white text-lg">Loading LearnMate AI...</p>
      </div>
    </div>
  );
}
