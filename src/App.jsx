import React, { useState } from 'react'


export default function App() {
  const [board, setBoard] = useState(Array(9).fill(null))
  const [isXNext, setIsXNext] = useState(true)

  const handleClick = (index) => {
    if (board[index] || calculateWinner(board)) return
    const newBoard = [...board]
    newBoard[index] = isXNext ? 'X' : 'O'
    setBoard(newBoard)
    setIsXNext(!isXNext)
  }

  const winner = calculateWinner(board)
  const status = winner 
    ? `Winner: ${winner}` 
    : `Next player: ${isXNext ? 'X' : 'O'}`

  return (
    <div style={styles.container}>
      <h1>Tic Tac Toe</h1>
      <p>{status}</p>
      <div style={styles.board}>
        {board.map((square, index) => (
          <button 
            key={index} 
            style={styles.square} 
            onClick={() => handleClick(index)}
          >
            {square}
          </button>
        ))}
      </div>
      <button style={styles.reset} onClick={() => setBoard(Array(9).fill(null))}>
        Restart Game
      </button>
    </div>
  )
}

// Helper: Check Winner
function calculateWinner(squares) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ]
  for (let [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a]
    }
  }
  return null
}

// Inline Styles
const styles = {
  container: { textAlign: 'center', marginTop: '50px', fontFamily: 'Arial' },
  board: { display: 'grid', gridTemplateColumns: 'repeat(3, 100px)', gap: '5px', justifyContent: 'center' },
  square: { width: '100px', height: '100px', fontSize: '24px', cursor: 'pointer' },
  reset: { marginTop: '20px', padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }
}
