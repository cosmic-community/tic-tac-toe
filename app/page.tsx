'use client'

import { useState, useEffect } from 'react'
import confetti from 'canvas-confetti'
import GameBoard from '@/components/GameBoard'
import GameStatus from '@/components/GameStatus'
import GameControls from '@/components/GameControls'
import GameHistory from '@/components/GameHistory'
import { GameState, Board, Player } from '@/types'
import {
  createEmptyBoard,
  checkWinner,
  isBoardFull,
  getWinner,
  getOpponent,
  makeMove,
} from '@/lib/game-utils'

export default function Home() {
  const [gameState, setGameState] = useState<GameState>({
    board: createEmptyBoard(),
    currentPlayer: 'X',
    status: 'playing',
    winner: null,
    winningLine: null,
    scores: {
      X: 0,
      O: 0,
      draws: 0,
    },
    moveHistory: [createEmptyBoard()],
  })

  // Trigger confetti when someone wins
  useEffect(() => {
    if (gameState.status === 'won' && gameState.winner) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      })
    }
  }, [gameState.status, gameState.winner])

  const handleCellClick = (position: number) => {
    // Don't allow moves if game is over or cell is filled
    if (gameState.status !== 'playing' || gameState.board[position] !== null) {
      return
    }

    // Make the move
    const newBoard = makeMove(gameState.board, position, gameState.currentPlayer)
    
    // Check for winner
    const winningLine = checkWinner(newBoard)
    const winner = getWinner(newBoard)
    
    if (winner) {
      // Someone won!
      setGameState(prev => ({
        ...prev,
        board: newBoard,
        status: 'won',
        winner,
        winningLine,
        scores: {
          ...prev.scores,
          [winner]: prev.scores[winner] + 1,
        },
        moveHistory: [...prev.moveHistory, newBoard],
      }))
    } else if (isBoardFull(newBoard)) {
      // It's a draw
      setGameState(prev => ({
        ...prev,
        board: newBoard,
        status: 'draw',
        scores: {
          ...prev.scores,
          draws: prev.scores.draws + 1,
        },
        moveHistory: [...prev.moveHistory, newBoard],
      }))
    } else {
      // Continue playing
      setGameState(prev => ({
        ...prev,
        board: newBoard,
        currentPlayer: getOpponent(prev.currentPlayer),
        moveHistory: [...prev.moveHistory, newBoard],
      }))
    }
  }

  const handleNewGame = () => {
    setGameState(prev => ({
      ...prev,
      board: createEmptyBoard(),
      currentPlayer: 'X',
      status: 'playing',
      winner: null,
      winningLine: null,
      moveHistory: [createEmptyBoard()],
    }))
  }

  const handleResetAll = () => {
    setGameState({
      board: createEmptyBoard(),
      currentPlayer: 'X',
      status: 'playing',
      winner: null,
      winningLine: null,
      scores: {
        X: 0,
        O: 0,
        draws: 0,
      },
      moveHistory: [createEmptyBoard()],
    })
  }

  const handleUndo = () => {
    if (gameState.moveHistory.length <= 1) {
      return // Can't undo if we're at the start
    }

    const newHistory = gameState.moveHistory.slice(0, -1)
    const previousBoard = newHistory[newHistory.length - 1]
    
    if (!previousBoard) {
      return
    }

    // Count moves to determine current player
    const moveCount = previousBoard.filter(cell => cell !== null).length
    const currentPlayer: Player = moveCount % 2 === 0 ? 'X' : 'O'

    setGameState(prev => ({
      ...prev,
      board: previousBoard,
      currentPlayer,
      status: 'playing',
      winner: null,
      winningLine: null,
      moveHistory: newHistory,
    }))
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-2 drop-shadow-lg">
            Tic-Tac-Toe
          </h1>
          <p className="text-white/90 text-lg drop-shadow">
            Challenge a friend to a classic game!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Left column - Game status and history */}
          <div className="space-y-6">
            <GameStatus
              currentPlayer={gameState.currentPlayer}
              status={gameState.status}
              winner={gameState.winner}
              scores={gameState.scores}
            />
            
            <GameHistory
              moveHistory={gameState.moveHistory}
              currentMoveIndex={gameState.moveHistory.length - 1}
              onUndo={handleUndo}
            />
          </div>

          {/* Center column - Game board */}
          <div className="md:col-span-2 game-card">
            <GameBoard
              board={gameState.board}
              winningLine={gameState.winningLine}
              onCellClick={handleCellClick}
            />
            
            <GameControls
              onNewGame={handleNewGame}
              onResetAll={handleResetAll}
              canUndo={gameState.moveHistory.length > 1}
            />
          </div>
        </div>
      </div>
    </main>
  )
}