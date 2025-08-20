"use client";
import { useEffect } from 'react';
import { useAuth } from '../../components/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function HomePage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.push('/dashboard');
    }
  }, [user, loading, router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 animate-gradient-bg flex flex-col">
      <header className="w-full bg-white/10 backdrop-blur-md p-4 flex items-center justify-between">
        <div className="text-2xl font-bold text-white">LearnMate AI</div>
        <div className="flex items-center space-x-4">
          <Link 
            href="/login" 
            className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white font-medium transition-all"
          >
            Login
          </Link>
          <Link 
            href="/signup" 
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-medium transition-all"
          >
            Sign Up
          </Link>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-6 md:p-12 text-white">
        <div className="max-w-4xl text-center animate-fadeIn">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Supercharge Your Learning with AI
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Create flashcards, take quizzes, and get AI-powered study help - all in one place
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/signup" 
              className="px-8 py-4 text-lg rounded-lg bg-white text-purple-600 hover:bg-gray-100 font-bold transition-all transform hover:scale-105 shadow-lg"
            >
              Get Started
            </Link>
            <Link 
              href="/login" 
              className="px-8 py-4 text-lg rounded-lg bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white font-bold transition-all transform hover:scale-105 shadow-lg"
            >
              Login
            </Link>
          </div>
        </div>
      </main>

      <footer className="w-full bg-white/10 backdrop-blur-md p-6 text-center text-white">
        <p>© 2023 LearnMate AI. All rights reserved.</p>
      </footer>
    </div>
  );
}
