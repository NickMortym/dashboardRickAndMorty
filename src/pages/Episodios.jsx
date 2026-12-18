import Filtros from '../components/Filtros.jsx'
import Resultados from '../components/Resultados.jsx'
import { useConsulta } from '../hooks/useConsulta.js'

const FILTROS_INICIAIS = { name: '', episode: '' }

const CAMPOS = [
  { nome: 'name', rotulo: 'Nome', exemplo: 'Ex.: Pilot' },
  { nome: 'episode', rotulo: 'Código', exemplo: 'Ex.: S01 ou S01E01' },
]

// Extrai a temporada e o número do episódio de um código como "S01E01".
function lerCodigo(codigo) {
  const partes = /^S(\d+)E(\d+)$/i.exec(codigo)
  return partes ? { temporada: Number(partes[1]), numero: Number(partes[2]) } : null
}

// Converte a data em inglês da API ("December 2, 2013") para o formato brasileiro.
function formatarData(texto) {
  const data = new Date(texto)
  return Number.isNaN(data.getTime()) ? texto : data.toLocaleDateString('pt-BR')
}

function CartaoEpisodio({ episodio }) {
  const codigo = lerCodigo(episodio.episode)

  return (
    <li className="cartao">
      <div className="conteudo">
        <p className="codigo">{episodio.episode}</p>
        <h2>{episodio.name}</h2>
        <dl>
          {codigo && (
            <>
              <dt>Temporada</dt>
              <dd>{codigo.temporada}</dd>
              <dt>Episódio</dt>
              <dd>{codigo.numero}</dd>
            </>
          )}
          <dt>Data de exibição</dt>
          <dd>{formatarData(episodio.air_date)}</dd>
        </dl>
      </div>
    </li>
  )
}

export default function Episodios() {
  const consulta = useConsulta('episode', FILTROS_INICIAIS)

  return (
    <>
      <Filtros campos={CAMPOS} iniciais={FILTROS_INICIAIS} aoFiltrar={consulta.filtrar} />
      <Resultados
        consulta={consulta}
        classeLista="grade episodios"
        renderizarItem={(episodio) => <CartaoEpisodio key={episodio.id} episodio={episodio} />}
      />
    </>
  )
}
