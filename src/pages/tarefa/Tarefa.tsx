import { useEffect, useState } from "react";

function Tarefa() {

  const [completo, setCompleto] = useState<boolean>(false);
  const [tarefa, setTarefa] = useState<string>("");

  useEffect(() => {
    if(completo) {
      setTarefa("Tarefa Concluída");
    }else {
      setTarefa("Tarefa Pendente");
    }
  },[completo])

  return (
    <div style={{marginTop:"100px"}}>
      <h2>Componente Tarefa</h2>
      <h3>{tarefa}</h3>
      <p>Conclua essa tarefa</p>
      <button onClick={() => setCompleto(!completo)}> {
        completo ? "Marcar como Pendente" : "Marcar como Concluída" //renderização condicional 
      }</button>

    </div>
  )
}

export default Tarefa