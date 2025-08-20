"use client";
import { useState } from 'react';
import { useAuth } from '../../components/AuthContext';
import Navbar from '../../components/Navbar';
import { QuizQuestion } from '../../components/types';
import ReactMarkdown from 'react-markdown';

export default function QuizPage() {
  const { user } = useAuth();
  const [topic, setTopic] = useState('');
  const [quiz, setQuiz] = useState<QuizQuestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<string[]>([]);
  const [showResults, setShowResults] = useState(false);

  const generateQuiz = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    setQuiz([]);
    setUserAnswers([]);
    setShowResults(false);
    setCurrentQuestionIndex(0);
    try {
      const response = await fetch('/api/quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic }),
      });
      const data = await response.json();
      if (data.quiz) {
        setQuiz(data.quiz);
      }
    } catch (error) {
      console.error('Error generating quiz:', error);
    }
    setLoading(false);
  };

  const handleAnswer = (answer: string) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = answer;
    setUserAnswers(newAnswers);
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < quiz.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setShowResults(true);
    }
  };
  
  const calculateScore = () => {
    return quiz.reduce((score, question, index) => {
        return score + (question.correctAnswer === userAnswers[index] ? 1 : 0);
    }, 0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-teal-500 to-green-500 animate-gradient-bg">
      <Navbar activeTab="quizzes" setActiveTab={() => {}} />
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
          <h2 className="text-2xl font-bold text-white mb-4">🧠 Quiz Maker</h2>
          {!quiz.length && !loading && (
            <div>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Enter a topic for your quiz..."
                className="w-full p-4 rounded-lg border-0 bg-white/20 text-white placeholder-white/60 focus:ring-2 focus:ring-white/30"
              />
              <button
                onClick={generateQuiz}
                disabled={loading || !topic.trim()}
                className="mt-4 px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Generating...' : 'Generate Quiz'}
              </button>
            </div>
          )}
          {loading && <p className="text-white">Generating your quiz...</p>}
          
          {quiz.length > 0 && !showResults && (
            <div>
                <h3 className="text-xl text-white font-semibold mb-4">Question {currentQuestionIndex + 1} of {quiz.length}</h3>
                <div className="text-white prose prose-invert">
                    <ReactMarkdown>{quiz[currentQuestionIndex].question}</ReactMarkdown>
                </div>
                <div className="mt-4 space-y-2">
                    {quiz[currentQuestionIndex].options.map((option, i) => (
                        <button
                            key={i}
                            onClick={() => handleAnswer(option)}
                            className={`block w-full text-left p-3 rounded-lg ${userAnswers[currentQuestionIndex] === option ? 'bg-blue-400' : 'bg-white/20'} hover:bg-blue-400/80`}
                        >
                            {option}
                        </button>
                    ))}
                </div>
                <button onClick={nextQuestion} className="mt-6 px-6 py-3 bg-green-500 text-white rounded-lg">
                    {currentQuestionIndex < quiz.length - 1 ? 'Next Question' : 'Show Results'}
                </button>
            </div>
          )}

          {showResults && (
            <div>
                <h3 className="text-2xl text-white font-bold mb-4">Quiz Results</h3>
                <p className="text-xl text-white mb-6">You scored {calculateScore()} out of {quiz.length}!</p>
                <button onClick={generateQuiz} className="px-6 py-3 bg-purple-500 text-white rounded-lg">
                    Create a new quiz
                </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
