import { Player, GameStatus as Status } from '@/types'

interface GameStatusProps {
  currentPlayer: Player
  status: Status
  winner: Player | null
  scores: {
    X: number
    O: number
    draws: number
  }
}

export default function GameStatus({ currentPlayer, status, winner, scores }: GameStatusProps) {
  const getStatusMessage = (): string => {
    if (status === 'won' && winner) {
      return `🎉 Player ${winner} wins!`
    }
    if (status === 'draw') {
      return "🤝 It's a draw!"
    }
    return `Player ${currentPlayer}'s turn`
  }

  const getStatusBadgeClasses = (): string => {
    const baseClasses = 'status-badge'
    
    if (status === 'won') {
      return `${baseClasses} bg-green-100 text-green-800`
    }
    if (status === 'draw') {
      return `${baseClasses} bg-gray-100 text-gray-800`
    }
    return `${baseClasses} ${currentPlayer === 'X' ? 'bg-blue-100 text-blue-800' : 'bg-red-100 text-red-800'}`
  }

  return (
    <div className="game-card">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
        Game Status
      </h2>
      
      <div className="text-center mb-6">
        <span className={getStatusBadgeClasses()}>
          {getStatusMessage()}
        </span>
      </div>

      <div className="space-y-3">
        <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
          <span className="font-semibold text-blue-800">Player X</span>
          <span className="text-2xl font-bold text-blue-600">{scores.X}</span>
        </div>
        
        <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
          <span className="font-semibold text-red-800">Player O</span>
          <span className="text-2xl font-bold text-red-600">{scores.O}</span>
        </div>
        
        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
          <span className="font-semibold text-gray-800">Draws</span>
          <span className="text-2xl font-bold text-gray-600">{scores.draws}</span>
        </div>
      </div>
    </div>
  )
}