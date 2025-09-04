import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Brain, Trophy, Clock } from 'lucide-react';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const highScore = localStorage.getItem('quizHighScore');

  const startQuiz = () => {
    navigate('/quiz');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-teal-600 flex items-center justify-center p-4">
      <div className="max-w-2xl mx-auto text-center">
        {/* Hero Section */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-12 shadow-2xl mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-6">
            <Brain className="w-10 h-10 text-white" />
          </div>
          
          <h1 className="text-5xl font-bold text-white mb-4">
            Quiz Challenge
          </h1>
          
          <p className="text-xl text-white/80 mb-8 leading-relaxed">
            Test your knowledge with 10 trivia questions from various categories. 
            You have 30 seconds per question. Are you ready for the challenge?
          </p>
          
          <button
            onClick={startQuiz}
            className="inline-flex items-center px-10 py-5 bg-white text-purple-600 font-bold text-xl rounded-xl hover:bg-white/90 transform hover:scale-105 transition-all duration-200 shadow-lg"
          >
            <Play className="w-6 h-6 mr-3 fill-current" />
            Start Quiz
          </button>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 shadow-xl">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-500/20 rounded-lg mb-4">
              <Brain className="w-6 h-6 text-blue-300" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">10 Questions</h3>
            <p className="text-white/70 text-sm">
              Trivia questions from multiple categories and difficulty levels
            </p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 shadow-xl">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-orange-500/20 rounded-lg mb-4">
              <Clock className="w-6 h-6 text-orange-300" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Timed Challenge</h3>
            <p className="text-white/70 text-sm">
              30 seconds per question to keep you on your toes
            </p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 shadow-xl">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-green-500/20 rounded-lg mb-4">
              <Trophy className="w-6 h-6 text-green-300" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Track Progress</h3>
            <p className="text-white/70 text-sm">
              See detailed results and track your high scores
            </p>
          </div>
        </div>

        {/* High Score */}
        {highScore && (
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 shadow-xl">
            <div className="flex items-center justify-center text-white/80">
              <Trophy className="w-5 h-5 mr-2 text-yellow-400" />
              <span className="font-medium">Your High Score: {highScore}/10</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;