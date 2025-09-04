import React from 'react';
import { Question as QuestionType } from '../types/quiz';

interface QuestionProps {
  question: QuestionType;
  questionNumber: number;
  selectedAnswer: string;
  onAnswerSelect: (answer: string) => void;
  disabled: boolean;
}

const Question: React.FC<QuestionProps> = ({
  question,
  questionNumber,
  selectedAnswer,
  onAnswerSelect,
  disabled,
}) => {
  return (
    <div className="space-y-6">
      {/* Question Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/20 text-white/80 text-sm font-medium">
          {question.category} • {question.difficulty}
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-white leading-relaxed">
          {question.question}
        </h2>
      </div>

      {/* Answer Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {question.options.map((option, index) => {
          const isSelected = selectedAnswer === option;
          const optionLetter = String.fromCharCode(65 + index); // A, B, C, D
          
          return (
            <button
              key={index}
              onClick={() => !disabled && onAnswerSelect(option)}
              disabled={disabled}
              className={`
                group relative p-4 rounded-xl text-left transition-all duration-200
                border-2 border-transparent hover:border-white/40
                ${isSelected 
                  ? 'bg-white/20 border-white/60 shadow-lg scale-105' 
                  : 'bg-white/10 hover:bg-white/15'
                }
                ${disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer hover:scale-102'}
              `}
            >
              <div className="flex items-start space-x-3">
                <span className={`
                  flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold
                  transition-colors duration-200
                  ${isSelected 
                    ? 'bg-white text-purple-600' 
                    : 'bg-white/20 text-white group-hover:bg-white/30'
                  }
                `}>
                  {optionLetter}
                </span>
                <span className="text-white font-medium leading-relaxed">
                  {option}
                </span>
              </div>
              
              {/* Selection indicator */}
              {isSelected && (
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/20 to-purple-500/20 pointer-events-none" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Question;