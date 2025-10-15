import { Board, CellValue, Player, WinningLine } from '@/types'

// All possible winning combinations in tic-tac-toe
const WINNING_COMBINATIONS: WinningLine[] = [
  [0, 1, 2], // Top row
  [3, 4, 5], // Middle row
  [6, 7, 8], // Bottom row
  [0, 3, 6], // Left column
  [1, 4, 7], // Middle column
  [2, 5, 8], // Right column
  [0, 4, 8], // Diagonal top-left to bottom-right
  [2, 4, 6], // Diagonal top-right to bottom-left
]

/**
 * Check if there's a winner on the board
 * Returns the winning line if found, null otherwise
 */
export function checkWinner(board: Board): WinningLine | null {
  for (const combination of WINNING_COMBINATIONS) {
    const [a, b, c] = combination
    const cellA = board[a]
    const cellB = board[b]
    const cellC = board[c]
    
    if (cellA && cellA === cellB && cellA === cellC) {
      return combination
    }
  }
  
  return null
}

/**
 * Check if the board is full (all cells occupied)
 */
export function isBoardFull(board: Board): boolean {
  return board.every(cell => cell !== null)
}

/**
 * Get the winner from the board
 * Returns 'X', 'O', or null
 */
export function getWinner(board: Board): Player | null {
  const winningLine = checkWinner(board)
  
  if (!winningLine) {
    return null
  }
  
  const firstCell = board[winningLine[0]]
  return firstCell as Player
}

/**
 * Create an empty game board
 */
export function createEmptyBoard(): Board {
  return Array(9).fill(null)
}

/**
 * Get the opposite player
 */
export function getOpponent(player: Player): Player {
  return player === 'X' ? 'O' : 'X'
}

/**
 * Check if a move is valid (cell is empty)
 */
export function isValidMove(board: Board, position: number): boolean {
  return board[position] === null
}

/**
 * Make a move on the board (returns new board, doesn't mutate)
 */
export function makeMove(board: Board, position: number, player: Player): Board {
  if (!isValidMove(board, position)) {
    return board
  }
  
  const newBoard = [...board]
  newBoard[position] = player
  return newBoard
}