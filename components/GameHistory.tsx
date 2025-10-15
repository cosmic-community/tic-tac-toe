import { Board } from '@/types'

interface GameHistoryProps {
  moveHistory: Board[]
  currentMoveIndex: number
  onUndo: () => void
}

export default function GameHistory({ moveHistory, currentMoveIndex, onUndo }: GameHistoryProps) {
  const canUndo = moveHistory.length > 1

  return (
    <div className="game-card">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
        Move History
      </h2>
      
      <div className="mb-4">
        <div className="text-center text-gray-600 mb-2">
          <span className="font-semibold">Moves:</span> {currentMoveIndex}
        </div>
        
        <button
          onClick={onUndo}
          disabled={!canUndo}
          className={`btn w-full ${canUndo ? 'btn-primary' : 'btn-secondary opacity-50 cursor-not-allowed'}`}
          aria-label="Undo last move"
        >
          ⏮️ Undo Move
        </button>
      </div>

      {moveHistory.length > 1 && (
        <div className="text-sm text-gray-600 text-center">
          You can undo moves to try different strategies!
        </div>
      )}
    </div>
  )
}