interface HomeProps {
  titulo:string;
  texto:string;
}

function Home(propos: HomeProps) {
  return (
    <div>
      <h1>{propos.titulo}</h1>
      <p>{propos.texto}</p>
    </div>
  )
}

export default Home