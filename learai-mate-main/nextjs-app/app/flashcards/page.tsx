"use client";
import { useState, useEffect } from 'react';
import { useAuth } from '../../components/AuthContext';
import Navbar from '../../components/Navbar';
import { FlashcardType } from '../../components/types';
import FlashcardGrid from '../../components/FlashcardGrid';

export default function FlashcardsPage() {
  const { user } = useAuth();
  const [flashcards, setFlashcards] = useState<FlashcardType[]>(() => {
    if (typeof window !== 'undefined' && user) {
      const saved = localStorage.getItem(`flashcards-${user.id}`);
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user && typeof window !== 'undefined') {
      localStorage.setItem(`flashcards-${user.id}`, JSON.stringify(flashcards));
    }
  }, [flashcards, user]);

  const generateFlashcards = async () => {
    if (!notes.trim()) return;
    setLoading(true);
    try {
      const response = await fetch('/api/flashcards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ notes }),
      });
      const data = await response.json();
      if (data.flashcards) {
        setFlashcards(data.flashcards);
      }
    } catch (error) {
      console.error('Error generating flashcards:', error);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 animate-gradient-bg">
      <Navbar activeTab="flashcards" setActiveTab={() => {}} />
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
          <h2 className="text-2xl font-bold text-white mb-4">🃏 Flashcard Maker</h2>
          <div className="flex gap-2 mb-4">
            <button
              className="px-4 py-2 bg-green-500 text-white rounded-lg"
              onClick={() => {
                const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(flashcards));
                const dl = document.createElement('a');
                dl.setAttribute("href", dataStr);
                dl.setAttribute("download", "flashcards.json");
                dl.click();
              }}
              disabled={flashcards.length === 0}
            >
              Export Deck
            </button>
            <input
              type="file"
              accept="application/json"
              className="hidden"
              id="import-deck"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = (evt) => {
                  try {
                    const imported = JSON.parse(evt.target?.result as string);
                    if (Array.isArray(imported)) setFlashcards(imported);
                  } catch {}
                };
                reader.readAsText(file);
              }}
            />
            <label htmlFor="import-deck" className="px-4 py-2 bg-blue-500 text-white rounded-lg cursor-pointer">
              Import Deck
            </label>
          </div>
          {flashcards.length === 0 && (
            <div>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Paste your study notes here and I'll create flashcards for you..."
                className="w-full h-40 p-4 rounded-lg border-0 bg-white/20 text-white placeholder-white/60 focus:ring-2 focus:ring-white/30"
              />
              <button
                onClick={generateFlashcards}
                disabled={loading || !notes.trim()}
                className="mt-4 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Generating...' : 'Generate Flashcards'}
              </button>
            </div>
          )}
          {flashcards.length > 0 && (
            <FlashcardGrid flashcards={flashcards} setFlashcards={setFlashcards} />
          )}
        </div>
      </div>
    </div>
  );
}
