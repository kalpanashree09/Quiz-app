export interface Question {
  question: string;
  correct_answer: string;
  incorrect_answers: string[];
  options: string[];
  difficulty: string;
  category: string;
}

export interface UserAnswer {
  questionIndex: number;
  selectedAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
  timeSpent: number;
}

export interface QuizState {
  questions: Question[];
  currentQuestionIndex: number;
  score: number;
  userAnswers: UserAnswer[];
  isCompleted: boolean;
  timeRemaining: number;
}