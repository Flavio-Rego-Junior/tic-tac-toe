import './Square.css'


function Square({ valor, onClick }) {
  return (
    <button className="square" onClick={onClick}>
      {valor}
    </button>
  )
}

export default Square
