import { Link } from 'react-router-dom'

function NaoEncontrado() {
  return (
    <div className="pagina-404">
      <h1>404</h1>
      <p>Essa página não existe.</p>
      <Link to="/">Voltar ao início</Link>
    </div>
  )
}

export default NaoEncontrado
