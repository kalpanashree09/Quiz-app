import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuiz } from '../hooks/useQuiz';
import Question from './Question';
import ProgressBar from './ProgressBar';
import LoadingSpinner from './LoadingSpinner';
import { ChevronRight, RotateCcw } from 'lucide-react';

const Quiz: React.FC = () => {
  const navigate = useNavigate();
  const {
    quizState,
    isLoading,
    error,
    selectedAnswer,
    loadQuestions,
    submitAnswer,
    nextQuestion,
    resetQuiz,
    setSelectedAnswer,
  } = useQuiz();

  useEffect(() => {
    if (quizState.questions.length === 0) {
      loadQuestions();
    }
  }, [loadQuestions, quizState.questions.length]);

  useEffect(() => {
    if (quizState.isCompleted) {
      navigate('/results', { 
        state: { 
          score: quizState.score, 
          total: quizState.questions.length,
          userAnswers: quizState.userAnswers,
          questions: quizState.questions,
        }
      });
    }
  }, [quizState.isCompleted, navigate, quizState.score, quizState.questions.length, quizState.userAnswers, quizState.questions]);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-teal-600 flex items-center justify-center p-4">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl text-center max-w-md">
          <div className="text-red-300 text-xl font-bold mb-4">Oops! Something went wrong</div>
          <p className="text-white/80 mb-6">{error}</p>
          <button
            onClick={loadQuestions}
            className="inline-flex items-center px-6 py-3 bg-white/20 hover:bg-white/30 rounded-xl text-white font-medium transition-all duration-200 hover:scale-105"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (quizState.questions.length === 0) {
    return <LoadingSpinner />;
  }

  const currentQuestion = quizState.questions[quizState.currentQuestionIndex];
  const isLastQuestion = quizState.currentQuestionIndex === quizState.questions.length - 1;
  const canProceed = selectedAnswer !== '' || quizState.timeRemaining === 0;

  const handleAnswerSelect = (answer: string) => {
    if (selectedAnswer) return; // Already answered
    setSelectedAnswer(answer);
    submitAnswer(answer);
  };

  const handleNext = () => {
    nextQuestion();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-teal-600 p-4 flex items-center justify-center">
      <div className="w-full max-w-4xl mx-auto">
        {/* Header with Progress */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-6 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-white">Quiz Challenge</h1>
            <div className="text-white/80 text-sm">
              Question {quizState.currentQuestionIndex + 1} of {quizState.questions.length}
            </div>
          </div>
          <ProgressBar 
            current={quizState.currentQuestionIndex + 1}
            total={quizState.questions.length}
            timeRemaining={quizState.timeRemaining}
            maxTime={30}
          />
        </div>

        {/* Question Card */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-xl">
          <Question
            question={currentQuestion}
            questionNumber={quizState.currentQuestionIndex + 1}
            selectedAnswer={selectedAnswer}
            onAnswerSelect={handleAnswerSelect}
            disabled={!!selectedAnswer || quizState.timeRemaining === 0}
          />

          {/* Next Button */}
          <div className="mt-8 flex justify-center">
            {canProceed && (
              <button
                onClick={handleNext}
                className="inline-flex items-center px-8 py-4 bg-white text-purple-600 font-bold rounded-xl hover:bg-white/90 transform hover:scale-105 transition-all duration-200 shadow-lg"
              >
                {isLastQuestion ? 'View Results' : 'Next Question'}
                <ChevronRight className="w-5 h-5 ml-2" />
              </button>
            )}
          </div>

          {/* Time's Up Message */}
          {quizState.timeRemaining === 0 && !selectedAnswer && (
            <div className="mt-6 text-center">
              <p className="text-red-300 font-medium animate-pulse">
                Time's up! Moving to next question...
              </p>
            </div>
          )}
        </div>

        {/* Current Score */}
        <div className="text-center mt-6">
          <div className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-lg rounded-full text-white font-medium">
            Current Score: {quizState.score}/{quizState.currentQuestionIndex + (selectedAnswer ? 1 : 0)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz;