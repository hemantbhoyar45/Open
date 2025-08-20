"use client";
import { useState } from 'react';
import { FlashcardType } from './types';
import { motion, AnimatePresence } from 'framer-motion';

interface FlashcardGridProps {
  flashcards: FlashcardType[];
  setFlashcards: React.Dispatch<React.SetStateAction<FlashcardType[]>>;
}

export default function FlashcardGrid({ flashcards, setFlashcards }: FlashcardGridProps) {
  const [flippedCards, setFlippedCards] = useState<Set<number>>(new Set());

  const handleFlip = (id: number) => {
    const newFlipped = new Set(flippedCards);
    if (newFlipped.has(id)) {
      newFlipped.delete(id);
    } else {
      newFlipped.add(id);
    }
    setFlippedCards(newFlipped);
  };

  const handleDelete = (id: number) => {
    setFlashcards(flashcards.filter(fc => fc.id !== id));
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <AnimatePresence>
        {flashcards.map((flashcard) => (
          <motion.div
            key={flashcard.id}
            layout
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.3 }}
            className="perspective-1000"
          >
            <motion.div
              className="relative w-full h-64 transform-style-3d transition-transform duration-500"
              animate={{ rotateY: flippedCards.has(flashcard.id) ? 180 : 0 }}
            >
              {/* Front of the card */}
              <div className="absolute w-full h-full backface-hidden bg-white/20 backdrop-blur-sm rounded-lg p-4 flex flex-col justify-between items-center text-white">
                <p className="text-lg font-semibold">{flashcard.question}</p>
                <button onClick={() => handleFlip(flashcard.id)} className="mt-2 px-4 py-2 bg-blue-500 rounded-lg">
                  Flip
                </button>
              </div>
              {/* Back of the card */}
              <div className="absolute w-full h-full backface-hidden bg-green-500/30 backdrop-blur-sm rounded-lg p-4 flex flex-col justify-between items-center text-white transform rotate-y-180">
                <p className="text-lg">{flashcard.answer}</p>
                <div className="flex gap-2">
                  <button onClick={() => handleFlip(flashcard.id)} className="mt-2 px-4 py-2 bg-blue-500 rounded-lg">
                    Flip Back
                  </button>
                  <button onClick={() => handleDelete(flashcard.id)} className="mt-2 px-4 py-2 bg-red-500 rounded-lg">
                    Delete
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
