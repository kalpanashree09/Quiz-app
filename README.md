# Quiz Challenge App

A beautiful, interactive quiz application built with React, TypeScript, and Tailwind CSS. Features 10 trivia questions with a 30-second timer per question, progress tracking, and detailed results review.

## Features

- 🧠 **10 Trivia Questions** - Random questions from Open Trivia Database
- ⏱️ **Timed Challenge** - 30 seconds per question with auto-advance
- 📊 **Progress Tracking** - Visual progress bar and question counter
- 🎯 **Score Tracking** - Real-time scoring with high score persistence
- 📱 **Responsive Design** - Optimized for mobile, tablet, and desktop
- 🎨 **Modern UI** - Glass-morphism design with smooth animations
- 📈 **Results Review** - Detailed breakdown of all answers
- 💾 **Local Storage** - Saves high scores locally

## Technologies Used

- React 18 with TypeScript
- React Router for navigation
- Tailwind CSS for styling
- Open Trivia Database API
- Vite for development and building
- Lucide React for icons

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd quiz-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/          # React components
│   ├── Home.tsx        # Landing page
│   ├── Quiz.tsx        # Main quiz interface
│   ├── Question.tsx    # Individual question display
│   ├── Results.tsx     # Results and review page
│   ├── ProgressBar.tsx # Progress and timer display
│   └── LoadingSpinner.tsx # Loading state component
├── hooks/              # Custom React hooks
│   └── useQuiz.ts      # Quiz state management
├── services/           # API services
│   └── triviaAPI.ts    # Open Trivia DB integration
├── types/              # TypeScript type definitions
│   └── quiz.ts         # Quiz-related types
├── App.tsx             # Main app component with routing
├── main.tsx            # Application entry point
└── index.css           # Global styles
```

## How It Works

1. **Start**: Users begin on the home page with quiz overview
2. **Questions**: 10 multiple-choice questions with 30-second timer
3. **Scoring**: Real-time score tracking with immediate feedback
4. **Results**: Comprehensive review of all answers with time spent
5. **Restart**: Easy restart functionality to retake the quiz

## Deployment

### Netlify

1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy the `dist` folder to Netlify

### Vercel

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

## API Integration

The app uses the [Open Trivia Database](https://opentdb.com/) API to fetch questions:

- **Endpoint**: `https://opentdb.com/api.php`
- **Parameters**: 
  - `amount=10` (number of questions)
  - `type=multiple` (multiple choice format)
  - `encode=url3986` (URL encoding for special characters)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is open source and available under the MIT License.