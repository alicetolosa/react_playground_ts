import { useState } from "react";

function Contador() {
  
  const [contador, setContador] = useState<number>(0);
  
  /*function incrementar () {
    setContador(contador + 1);
  }*/

  return (
    <div>
      <h1>Componente Contador</h1>
      <p> Valor Inicial: {contador} </p>
      <button onClick={() => setContador(contador + 1)}>Adicionar 1</button>
    </div>
   
  )
}

export default Contador