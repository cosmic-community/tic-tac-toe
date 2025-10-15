// Player type - X or O
export type Player = 'X' | 'O'

// Board cell - can be X, O, or null (empty)
export type CellValue = Player | null

// Game board - 3x3 array of cells
export type Board = CellValue[]

// Winning line indices
export type WinningLine = number[]

// Game status
export type GameStatus = 'playing' | 'won' | 'draw'

// Game state
export interface GameState {
  board: Board
  currentPlayer: Player
  status: GameStatus
  winner: Player | null
  winningLine: WinningLine | null
  scores: {
    X: number
    O: number
    draws: number
  }
  moveHistory: Board[]
}

// Move in history
export interface Move {
  board: Board
  player: Player
  position: number
}