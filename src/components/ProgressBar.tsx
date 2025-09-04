import React from 'react';

interface ProgressBarProps {
  current: number;
  total: number;
  timeRemaining?: number;
  maxTime?: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ 
  current, 
  total, 
  timeRemaining = 0, 
  maxTime = 30 
}) => {
  const progressPercentage = (current / total) * 100;
  const timePercentage = (timeRemaining / maxTime) * 100;
  
  return (
    <div className="w-full space-y-4">
      {/* Quiz Progress */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm font-medium text-white/90">
          <span>Progress</span>
          <span>{current} of {total}</span>
        </div>
        <div className="w-full bg-white/20 rounded-full h-3">
          <div 
            className="bg-gradient-to-r from-green-400 to-blue-500 h-3 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>
      
      {/* Timer */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm font-medium text-white/90">
          <span>Time Remaining</span>
          <span className={timeRemaining <= 10 ? 'text-red-300 animate-pulse' : ''}>
            {timeRemaining}s
          </span>
        </div>
        <div className="w-full bg-white/20 rounded-full h-2">
          <div 
            className={`h-2 rounded-full transition-all duration-1000 ease-linear ${
              timeRemaining <= 10 
                ? 'bg-gradient-to-r from-red-400 to-red-600' 
                : 'bg-gradient-to-r from-yellow-400 to-orange-500'
            }`}
            style={{ width: `${timePercentage}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;