import { useEffect, useState } from 'react'
import Personagens from './pages/Personagens.jsx'
import Episodios from './pages/Episodios.jsx'

const TELAS = [
  { rota: '#/personagens', titulo: 'Personagens', Componente: Personagens },
  { rota: '#/episodios', titulo: 'Episódios', Componente: Episodios },
]

export default function App() {
  const [rota, setRota] = useState(window.location.hash)

  useEffect(() => {
    const atualizar = () => setRota(window.location.hash)
    window.addEventListener('hashchange', atualizar)
    return () => window.removeEventListener('hashchange', atualizar)
  }, [])

  const tela = TELAS.find((item) => item.rota === rota) ?? TELAS[0]

  return (
    <>
      <header className="topo">
        <span className="marca">Rick and Morty Dashboard</span>
        <nav aria-label="Telas">
          {TELAS.map((item) => (
            <a key={item.rota} href={item.rota} aria-current={item === tela ? 'page' : undefined}>
              {item.titulo}
            </a>
          ))}
        </nav>
      </header>
      <main>
        <h1>{tela.titulo}</h1>
        <tela.Componente />
      </main>
      <footer>
        Dados fornecidos pela <a href="https://rickandmortyapi.com/">Rick and Morty API</a>
      </footer>
    </>
  )
}
