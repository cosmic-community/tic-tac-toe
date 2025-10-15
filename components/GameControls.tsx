interface GameControlsProps {
  onNewGame: () => void
  onResetAll: () => void
  canUndo: boolean
}

export default function GameControls({ onNewGame, onResetAll, canUndo }: GameControlsProps) {
  return (
    <div className="flex gap-3 justify-center">
      <button
        onClick={onNewGame}
        className="btn btn-primary"
        aria-label="Start a new game"
      >
        New Game
      </button>
      
      <button
        onClick={onResetAll}
        className="btn btn-secondary"
        aria-label="Reset all scores and start fresh"
      >
        Reset All
      </button>
    </div>
  )
}