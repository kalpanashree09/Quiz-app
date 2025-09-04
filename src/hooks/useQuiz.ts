import { useState, useEffect, useCallback } from 'react';
import { Question, UserAnswer, QuizState } from '../types/quiz';
import { fetchTriviaQuestions } from '../services/triviaAPI';

const QUESTION_TIME_LIMIT = 30; // seconds

export const useQuiz = () => {
  const [quizState, setQuizState] = useState<QuizState>({
    questions: [],
    currentQuestionIndex: 0,
    score: 0,
    userAnswers: [],
    isCompleted: false,
    timeRemaining: QUESTION_TIME_LIMIT,
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [questionStartTime, setQuestionStartTime] = useState<number>(Date.now());

  const loadQuestions = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const questions = await fetchTriviaQuestions(10);
      setQuizState(prev => ({
        ...prev,
        questions,
        currentQuestionIndex: 0,
        score: 0,
        userAnswers: [],
        isCompleted: false,
        timeRemaining: QUESTION_TIME_LIMIT,
      }));
      setQuestionStartTime(Date.now());
    } catch (err) {
      setError('Failed to load questions. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const submitAnswer = useCallback((answer: string) => {
    const currentQuestion = quizState.questions[quizState.currentQuestionIndex];
    const isCorrect = answer === currentQuestion.correct_answer;
    const timeSpent = Math.round((Date.now() - questionStartTime) / 1000);
    
    const userAnswer: UserAnswer = {
      questionIndex: quizState.currentQuestionIndex,
      selectedAnswer: answer,
      correctAnswer: currentQuestion.correct_answer,
      isCorrect,
      timeSpent,
    };

    setQuizState(prev => ({
      ...prev,
      score: isCorrect ? prev.score + 1 : prev.score,
      userAnswers: [...prev.userAnswers, userAnswer],
    }));
    
    setSelectedAnswer(answer);
  }, [quizState.currentQuestionIndex, quizState.questions, questionStartTime]);

  const nextQuestion = useCallback(() => {
    if (quizState.currentQuestionIndex < quizState.questions.length - 1) {
      setQuizState(prev => ({
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex + 1,
        timeRemaining: QUESTION_TIME_LIMIT,
      }));
      setSelectedAnswer('');
      setQuestionStartTime(Date.now());
    } else {
      setQuizState(prev => ({ ...prev, isCompleted: true }));
      
      // Save high score to localStorage
      const highScore = localStorage.getItem('quizHighScore');
      if (!highScore || quizState.score > parseInt(highScore)) {
        localStorage.setItem('quizHighScore', quizState.score.toString());
      }
    }
  }, [quizState.currentQuestionIndex, quizState.questions.length, quizState.score]);

  const resetQuiz = useCallback(() => {
    setQuizState(prev => ({
      ...prev,
      currentQuestionIndex: 0,
      score: 0,
      userAnswers: [],
      isCompleted: false,
      timeRemaining: QUESTION_TIME_LIMIT,
    }));
    setSelectedAnswer('');
    setError(null);
    setQuestionStartTime(Date.now());
  }, []);

  // Timer effect
  useEffect(() => {
    if (quizState.isCompleted || selectedAnswer || quizState.questions.length === 0) {
      return;
    }

    const timer = setInterval(() => {
      setQuizState(prev => {
        if (prev.timeRemaining <= 1) {
          // Time's up - auto-submit with no answer
          if (!selectedAnswer) {
            submitAnswer('');
          }
          return { ...prev, timeRemaining: 0 };
        }
        return { ...prev, timeRemaining: prev.timeRemaining - 1 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [quizState.isCompleted, selectedAnswer, quizState.questions.length, submitAnswer]);

  // Auto-advance after time runs out
  useEffect(() => {
    if (quizState.timeRemaining === 0 && !selectedAnswer && !quizState.isCompleted) {
      const timeout = setTimeout(() => {
        nextQuestion();
      }, 1000);
      return () => clearTimeout(timeout);
    }
  }, [quizState.timeRemaining, selectedAnswer, quizState.isCompleted, nextQuestion]);

  return {
    quizState,
    isLoading,
    error,
    selectedAnswer,
    loadQuestions,
    submitAnswer,
    nextQuestion,
    resetQuiz,
    setSelectedAnswer,
  };
};