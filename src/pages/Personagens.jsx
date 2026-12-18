import Filtros from '../components/Filtros.jsx'
import Resultados from '../components/Resultados.jsx'
import { useConsulta } from '../hooks/useConsulta.js'
import { traduzirEspecie, traduzirLugar } from '../traducoes.js'

const FILTROS_INICIAIS = { name: '', status: '', gender: '' }

// A tela mostra só 1/4 do total de personagens devolvido pela API,
// com ou sem filtro, então filtrar nunca aumenta a quantidade exibida.
const FRACAO_DA_LISTA = 4
const POR_PAGINA = 20 // tamanho da página da API

// Recorta a resposta da API para o primeiro quarto do total encontrado.
function limitarLista(dados, pagina) {
  if (!dados.info) return dados
  const total = Math.ceil(dados.info.count / FRACAO_DA_LISTA)
  const paginas = Math.ceil(total / POR_PAGINA)
  const restantes = total - (pagina - 1) * POR_PAGINA
  return {
    info: { ...dados.info, count: total, pages: paginas, next: pagina < paginas ? dados.info.next : null },
    results: dados.results.slice(0, restantes),
  }
}

const STATUS = { Alive: 'Vivo', Dead: 'Morto', unknown: 'Desconhecido' }
const GENEROS = { Female: 'Feminino', Male: 'Masculino', Genderless: 'Sem gênero', unknown: 'Desconhecido' }

const CAMPOS = [
  { nome: 'name', rotulo: 'Nome', exemplo: 'Ex.: Rick' },
  {
    nome: 'status',
    rotulo: 'Status',
    opcoes: [['', 'Todos'], ['alive', 'Vivo'], ['dead', 'Morto'], ['unknown', 'Desconhecido']],
  },
  {
    nome: 'gender',
    rotulo: 'Gênero',
    opcoes: [['', 'Todos'], ['female', 'Feminino'], ['male', 'Masculino'], ['genderless', 'Sem gênero']],
  },
]

function CartaoPersonagem({ personagem }) {
  return (
    <li className="cartao">
      <img src={personagem.image} alt={personagem.name} width="300" height="300" loading="lazy" />
      <div className="conteudo">
        <h2>{personagem.name}</h2>
        <p className={`status ${personagem.status.toLowerCase()}`}>
          {STATUS[personagem.status] ?? personagem.status}
        </p>
        <dl>
          <dt>Espécie</dt>
          <dd>{traduzirEspecie(personagem.species)}</dd>
          <dt>Gênero</dt>
          <dd>{GENEROS[personagem.gender] ?? personagem.gender}</dd>
          <dt>Origem</dt>
          <dd>{traduzirLugar(personagem.origin?.name)}</dd>
          <dt>Localização atual</dt>
          <dd>{traduzirLugar(personagem.location?.name)}</dd>
        </dl>
      </div>
    </li>
  )
}

export default function Personagens() {
  const consulta = useConsulta('character', FILTROS_INICIAIS)
  const exibida = consulta.dados
    ? { ...consulta, dados: limitarLista(consulta.dados, consulta.pagina) }
    : consulta

  return (
    <>
      <Filtros campos={CAMPOS} iniciais={FILTROS_INICIAIS} aoFiltrar={consulta.filtrar} />
      <Resultados
        consulta={exibida}
        classeLista="grade personagens"
        renderizarItem={(personagem) => <CartaoPersonagem key={personagem.id} personagem={personagem} />}
      />
    </>
  )
}
