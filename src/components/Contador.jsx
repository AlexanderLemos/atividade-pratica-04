import { useState } from 'react'

function Contador() {
  const [contador, setContador] = useState(0)

  function incrementar() {
    setContador(contador + 1)
  }

  function decrementar() {
    setContador(contador - 1)
  }

  return (
    <div className="contador">
      <h1>Contador</h1>
      <p className="valor">{contador}</p>
      <div className="botoes">
        <button onClick={decrementar}>-</button>
        <button onClick={incrementar}>+</button>
      </div>
    </div>
  )
}

export default Contador
