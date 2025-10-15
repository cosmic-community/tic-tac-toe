import { Board, WinningLine } from '@/types'

interface GameBoardProps {
  board: Board
  winningLine: WinningLine | null
  onCellClick: (position: number) => void
}

export default function GameBoard({ board, winningLine, onCellClick }: GameBoardProps) {
  const isCellWinning = (index: number): boolean => {
    return winningLine !== null && winningLine.includes(index)
  }

  const getCellClasses = (index: number): string => {
    const baseClasses = 'cell'
    const filled = board[index] !== null
    const winning = isCellWinning(index)
    const playerClass = board[index] === 'X' ? 'cell-x' : board[index] === 'O' ? 'cell-o' : ''
    
    return [
      baseClasses,
      filled && 'cell-filled',
      winning && 'cell-winning',
      playerClass,
    ].filter(Boolean).join(' ')
  }

  return (
    <div className="mb-6">
      <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-md mx-auto">
        {board.map((cell, index) => (
          <button
            key={index}
            className={getCellClasses(index)}
            onClick={() => onCellClick(index)}
            disabled={cell !== null}
            aria-label={`Cell ${index + 1}${cell ? `, occupied by ${cell}` : ', empty'}`}
          >
            {cell && (
              <span className="animate-scale-in">
                {cell}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  )
}