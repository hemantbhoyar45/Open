"use client";
import { useState, useEffect, useRef } from "react";
import { useAuth } from "./AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";

const tabs = [
  { id: "dashboard", label: "Dashboard" },
  { id: "flashcards", label: "Flashcards" },
    { id: "quizzes", label: "Quizzes" },
  { id: "study-buddy", label: "Study Buddy" },
];

export default function Navbar({ 
  activeTab = 'dashboard', 
  setActiveTab, 
  streak = 0 
}: { 
  activeTab: string; 
  setActiveTab: (tab: string) => void; 
  streak?: number 
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false); // State for profile menu
  const menuRef = useRef<HTMLDivElement>(null); // Reference for the profile menu

  const handleTabClick = (tabId: string) => {
    console.log(`[Navbar] Tab clicked: ${tabId}`);
    if (setActiveTab) {
      setActiveTab(tabId);
    }
    setSidebarOpen(false);
  };

  // Add click outside handler for the profile menu
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }
    
    // Add event listener only when menu is open
    if (menuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuOpen]);
  
  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <>
      {/* Mobile Sidebar */}
      <div className={`fixed inset-0 z-40 bg-black/40 transition-opacity lg:hidden ${sidebarOpen ? "block" : "hidden"}`} onClick={() => setSidebarOpen(false)} />
      <aside className={`fixed top-0 left-0 z-50 h-full w-64 bg-white dark:bg-gray-900 shadow-lg transform transition-transform lg:hidden ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800">
          <span className="font-bold text-lg">LearnAI</span>
          <button onClick={() => setSidebarOpen(false)} aria-label="Close sidebar" className="text-2xl">×</button>
        </div>
        <nav className="flex flex-col gap-2 p-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id)}
              className={`text-left px-4 py-2 rounded-lg font-medium transition-all duration-300 w-full ${activeTab === tab.id 
                ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md" 
                : "hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-200 hover:shadow-sm"}`}
            >
              {tab.label}
            </button>
          ))}
          
          {user && (
            <button
              onClick={handleLogout}
              className="text-left px-4 py-2 rounded-lg font-medium transition-all duration-300 w-full text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 mt-4"
            >
              Logout
            </button>
          )}
        </nav>
        <div className="mt-auto p-4 border-t border-gray-200 dark:border-gray-800 flex items-center justify-between">
          <span className="font-medium">🔥 Streak</span>
          <span className="font-bold text-orange-500">{streak}</span>
        </div>
      </aside>

      {/* Top Navbar */}
      <header className="sticky top-0 z-30 w-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 shadow-sm flex items-center justify-between px-4 py-3 lg:px-8">
        <div className="flex items-center gap-2 lg:hidden">
          <button onClick={() => setSidebarOpen(true)} aria-label="Open sidebar" className="text-2xl focus:outline-none transition-transform hover:scale-110">☰</button>
        </div>
        <div className="flex items-center gap-8">
          <Link href="/" className="font-bold text-xl hidden lg:block bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
            LearnAI
          </Link>
          <nav className="hidden lg:flex gap-3">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${activeTab === tab.id 
                  ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md" 
                  : "hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-200 hover:shadow-sm"}`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          {/* Theme Toggle */}
          <div className="hidden md:block">
            <ThemeToggle />
          </div>
          
          {/* Profile menu */}
          <div className="relative" ref={menuRef}>
            {user ? (
              <>
                <button 
                  onClick={toggleMenu} 
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 font-medium focus:outline-none"
                >
                  <span className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center text-white font-bold">
                    {user.username.charAt(0).toUpperCase()}
                  </span>
                  <span className="hidden md:inline">{user.username}</span>
                </button>
                {menuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg shadow-lg z-50">
                    <div className="p-4 flex flex-col gap-2">
                      <div className="border-b border-gray-200 dark:border-gray-800 pb-2 mb-2">
                        <p className="font-medium text-gray-900 dark:text-white">{user.username}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-medium">🔥 Streak</span>
                        <span className="font-bold text-orange-500 text-lg">{streak}</span>
                      </div>
                      <button 
                        onClick={handleLogout}
                        className="mt-2 w-full px-3 py-2 rounded bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/40 transition flex items-center justify-center gap-2"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/login" className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white font-medium">
                  Login
                </Link>
                <Link href="/signup" className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-medium">
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>
    </>
  );
}
