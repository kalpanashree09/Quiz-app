import { Question } from '../types/quiz';

const API_BASE_URL = 'https://opentdb.com/api.php';

interface TriviaResponse {
  response_code: number;
  results: Array<{
    category: string;
    type: string;
    difficulty: string;
    question: string;
    correct_answer: string;
    incorrect_answers: string[];
  }>;
}

export const fetchTriviaQuestions = async (amount = 10): Promise<Question[]> => {
  try {
    const response = await fetch(
      `${API_BASE_URL}?amount=${amount}&type=multiple&encode=url3986`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch questions');
    }
    
    const data: TriviaResponse = await response.json();
    
    if (data.response_code !== 0) {
      throw new Error('API returned an error');
    }
    
    return data.results.map((item) => {
      // Decode URL-encoded strings
      const question = decodeURIComponent(item.question);
      const correctAnswer = decodeURIComponent(item.correct_answer);
      const incorrectAnswers = item.incorrect_answers.map(decodeURIComponent);
      
      // Shuffle options
      const options = [...incorrectAnswers, correctAnswer].sort(() => Math.random() - 0.5);
      
      return {
        question,
        correct_answer: correctAnswer,
        incorrect_answers: incorrectAnswers,
        options,
        difficulty: item.difficulty,
        category: decodeURIComponent(item.category),
      };
    });
  } catch (error) {
    console.error('Error fetching trivia questions:', error);
    throw error;
  }
};