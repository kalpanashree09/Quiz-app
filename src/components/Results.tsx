import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Trophy, RefreshCw, Award, Clock } from 'lucide-react';
import { UserAnswer, Question } from '../types/quiz';

interface ResultsState {
  score: number;
  total: number;
  userAnswers: UserAnswer[];
  questions: Question[];
}

const Results: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as ResultsState;

  if (!state) {
    navigate('/');
    return null;
  }

  const { score, total, userAnswers, questions } = state;
  const percentage = Math.round((score / total) * 100);
  const highScore = localStorage.getItem('quizHighScore');
  const isNewHighScore = highScore ? score > parseInt(highScore) : true;

  const getScoreMessage = () => {
    if (percentage >= 80) return "Outstanding! 🎉";
    if (percentage >= 60) return "Great job! 👏";
    if (percentage >= 40) return "Good effort! 👍";
    return "Keep practicing! 💪";
  };

  const getScoreColor = () => {
    if (percentage >= 80) return "from-green-400 to-emerald-500";
    if (percentage >= 60) return "from-blue-400 to-cyan-500";
    if (percentage >= 40) return "from-yellow-400 to-orange-500";
    return "from-red-400 to-pink-500";
  };

  const totalTimeSpent = userAnswers.reduce((sum, answer) => sum + answer.timeSpent, 0);

  const restartQuiz = () => {
    navigate('/', { replace: true });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-teal-600 p-4">
      <div className="max-w-4xl mx-auto py-8">
        {/* Score Card */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl mb-8 text-center">
          <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-r ${getScoreColor()} mb-6 shadow-lg`}>
            {isNewHighScore ? <Trophy className="w-12 h-12 text-white" /> : <Award className="w-12 h-12 text-white" />}
          </div>
          
          <h1 className="text-4xl font-bold text-white mb-2">
            Quiz Complete!
          </h1>
          
          <p className="text-2xl text-white/90 mb-4">
            {getScoreMessage()}
          </p>
          
          <div className="space-y-4">
            <div className="text-6xl font-bold text-white">
              {score}<span className="text-3xl text-white/70">/{total}</span>
            </div>
            <div className="text-xl text-white/80">
              {percentage}% Correct
            </div>
            
            {isNewHighScore && (
              <div className="inline-flex items-center px-4 py-2 bg-yellow-500/20 rounded-full text-yellow-300 font-medium animate-pulse">
                🎉 New High Score!
              </div>
            )}
            
            <div className="flex items-center justify-center space-x-6 text-white/70">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>Total time: {Math.floor(totalTimeSpent / 60)}m {totalTimeSpent % 60}s</span>
              </div>
            </div>
          </div>

          <button
            onClick={restartQuiz}
            className="inline-flex items-center px-8 py-4 bg-white text-purple-600 font-bold rounded-xl hover:bg-white/90 transform hover:scale-105 transition-all duration-200 shadow-lg mt-8"
          >
            <RefreshCw className="w-5 h-5 mr-2" />
            Take Quiz Again
          </button>
        </div>

        {/* Answer Review */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
            <Award className="w-6 h-6 mr-3" />
            Answer Review
          </h2>
          
          <div className="space-y-6">
            {questions.map((question, index) => {
              const userAnswer = userAnswers.find(a => a.questionIndex === index);
              const isCorrect = userAnswer?.isCorrect ?? false;
              
              return (
                <div 
                  key={index}
                  className={`p-6 rounded-xl border-2 transition-all duration-200 ${
                    isCorrect 
                      ? 'bg-green-500/10 border-green-400/40' 
                      : 'bg-red-500/10 border-red-400/40'
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-lg font-semibold text-white pr-4">
                      {index + 1}. {question.question}
                    </h3>
                    <div className={`flex-shrink-0 px-3 py-1 rounded-full text-sm font-medium ${
                      isCorrect ? 'bg-green-400/20 text-green-300' : 'bg-red-400/20 text-red-300'
                    }`}>
                      {isCorrect ? 'Correct' : 'Incorrect'}
                    </div>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex flex-wrap gap-x-6 gap-y-2">
                      <div className="text-white/70">
                        <span className="font-medium">Your answer:</span>{' '}
                        <span className={isCorrect ? 'text-green-300' : 'text-red-300'}>
                          {userAnswer?.selectedAnswer || 'No answer'}
                        </span>
                      </div>
                      {!isCorrect && (
                        <div className="text-white/70">
                          <span className="font-medium">Correct answer:</span>{' '}
                          <span className="text-green-300">{question.correct_answer}</span>
                        </div>
                      )}
                      <div className="text-white/50">
                        <span className="font-medium">Time:</span> {userAnswer?.timeSpent || 0}s
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;