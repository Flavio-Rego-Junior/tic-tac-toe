import { useState } from 'react'
import Square from '../Square/Square'
import './Board.css'


const linhasVencedoras = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

function calcularVencedor(casas) {
  for (let i = 0; i < linhasVencedoras.length; i++) {
    const [a, b, c] = linhasVencedoras[i]
    if (casas[a] && casas[a] === casas[b] && casas[a] === casas[c]) {
      return casas[a]
    }
  }
  return null
}

function Board() {
  const [casas, setCasas] = useState(Array(9).fill(null))
  const [xEhProximo, setXEhProximo] = useState(true)

  const vencedor = calcularVencedor(casas)
  const empate = !vencedor && casas.every((casa) => casa !== null)

  function handleClick(i) {
    // jogada inválida: casa ocupada ou jogo já terminou
    if (casas[i] || vencedor) {
      return
    }

    const novasCasas = casas.slice()
    novasCasas[i] = xEhProximo ? 'X' : 'O'

    setCasas(novasCasas)
    setXEhProximo(!xEhProximo)
  }

  function novoJogo() {
    setCasas(Array(9).fill(null))
    setXEhProximo(true)
  }

  let mensagem
  if (vencedor) {
    mensagem = 'Vencedor: ' + vencedor
  } else if (empate) {
    mensagem = 'Empate'
  } else {
    mensagem = 'Próximo jogador: ' + (xEhProximo ? 'X' : 'O')
  }

  function renderSquare(i) {
    return <Square valor={casas[i]} onClick={() => handleClick(i)} />
  }

  return (
    <div className="board">
      <div className="status">{mensagem}</div>

      <div className="board-row">
        {renderSquare(0)}
        {renderSquare(1)}
        {renderSquare(2)}
      </div>
      <div className="board-row">
        {renderSquare(3)}
        {renderSquare(4)}
        {renderSquare(5)}
      </div>
      <div className="board-row">
        {renderSquare(6)}
        {renderSquare(7)}
        {renderSquare(8)}
      </div>

      <button className="reset" onClick={novoJogo}>
        Novo Jogo
      </button>
    </div>
  )
}

export default Board
