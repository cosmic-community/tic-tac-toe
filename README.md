# Tic-Tac-Toe Game

![Game Preview](https://images.unsplash.com/photo-1611996575749-79a3a250f948?w=1200&h=300&fit=crop&auto=format)

An interactive Tic-Tac-Toe game built with React and Next.js, featuring clean UI, game state management, win detection, and score tracking.

## Features

- ✨ Clean, modern UI with gradient background
- 🎮 Two-player gameplay with alternating turns
- 🏆 Automatic win detection with visual highlighting
- 📊 Score tracking (wins for X, wins for O, draws)
- 🔄 Reset game board or full game with scores
- 📱 Fully responsive design
- 🎉 Celebratory confetti animation for winners
- ⏮️ Move history with undo functionality
- 💾 Persistent score tracking across games

## Clone this Project

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=68efd24acd54b61e327b6875&clone_repository=68efd4b6cc0941245a90363f)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> No content model prompt provided - app built as a standalone game application

### Code Generation Prompt

> Build a tic-tac-toe game in React with clean UI and game state management

The app has been tailored to work as a standalone interactive game with comprehensive state management and user experience features.

## Technologies

- [Next.js 15](https://nextjs.org/) - React framework with App Router
- [React 18](https://react.dev/) - UI library
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti) - Winner celebration animation

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- npm, yarn, or bun package manager

### Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd tic-tac-toe-game
```

2. Install dependencies
```bash
bun install
```

3. Run the development server
```bash
bun dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Game Rules

1. Players take turns placing X's and O's on a 3x3 grid
2. First player to get 3 in a row (horizontally, vertically, or diagonally) wins
3. If all 9 squares are filled with no winner, the game is a draw
4. Scores are tracked across multiple games
5. Use "New Game" to reset the board or "Reset All" to clear scores

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with global styles
│   ├── page.tsx            # Main game page
│   └── globals.css         # Global styles and Tailwind imports
├── components/
│   ├── GameBoard.tsx       # Main game board component
│   ├── GameStatus.tsx      # Game status and score display
│   ├── GameControls.tsx    # Reset and new game controls
│   └── GameHistory.tsx     # Move history with undo
├── lib/
│   └── game-utils.ts       # Game logic utilities
├── types.ts                # TypeScript type definitions
└── public/
    └── dashboard-console-capture.js  # Console logging for debugging
```

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository to [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and deploy

### Deploy to Netlify

1. Push your code to GitHub
2. Import your repository to [Netlify](https://netlify.com)
3. Build settings:
   - Build command: `bun run build`
   - Publish directory: `.next`

## License

MIT

<!-- README_END -->