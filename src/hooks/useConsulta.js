import { useEffect, useState } from 'react'
import { buscarNaApi, montarUrl } from '../api.js'

const TEMPO_LIMITE = 15000

// Controla filtros, página, carregamento e erro de uma listagem da API.
export function useConsulta(recurso, filtrosIniciais) {
  const [consulta, setConsulta] = useState({ filtros: filtrosIniciais, pagina: 1, tentativa: 0 })
  const [resposta, setResposta] = useState({ chave: null })

  const url = montarUrl(recurso, consulta.filtros, consulta.pagina)
  const chave = `${url}#${consulta.tentativa}`

  useEffect(() => {
    const controle = new AbortController()
    let expirou = false
    const relogio = setTimeout(() => {
      expirou = true
      controle.abort()
    }, TEMPO_LIMITE)

    buscarNaApi(url, controle.signal)
      .then((dados) => {
        if (!controle.signal.aborted) setResposta({ chave, dados })
      })
      .catch((erro) => {
        if (expirou) {
          setResposta({ chave, erro: 'A API demorou demais para responder. Tente novamente.' })
        } else if (!controle.signal.aborted) {
          setResposta({ chave, erro: erro.message })
        }
      })
      .finally(() => clearTimeout(relogio))

    // Cancela a requisição anterior quando a consulta muda.
    return () => {
      clearTimeout(relogio)
      controle.abort()
    }
  }, [url, chave])

  const carregando = resposta.chave !== chave

  return {
    carregando,
    erro: carregando ? null : resposta.erro,
    dados: carregando ? null : resposta.dados,
    pagina: consulta.pagina,
    filtrar: (filtros) => setConsulta((atual) => ({ ...atual, filtros, pagina: 1 })),
    irParaPagina: (pagina) => {
      setConsulta((atual) => ({ ...atual, pagina }))
      window.scrollTo({ top: 0 })
    },
    tentarNovamente: () => setConsulta((atual) => ({ ...atual, tentativa: atual.tentativa + 1 })),
  }
}
