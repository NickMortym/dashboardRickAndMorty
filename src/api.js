const URL_BASE = 'https://rickandmortyapi.com/api'

// Monta o endereço da consulta, ignorando os filtros vazios.
export function montarUrl(recurso, filtros, pagina) {
  const parametros = new URLSearchParams({ page: pagina })
  for (const [nome, valor] of Object.entries(filtros)) {
    if (valor.trim()) parametros.set(nome, valor.trim())
  }
  return `${URL_BASE}/${recurso}?${parametros}`
}

// Faz a requisição HTTP e devolve o JSON no formato { info, results }.
export async function buscarNaApi(url, signal) {
  let resposta
  try {
    resposta = await fetch(url, { signal })
  } catch {
    throw new Error('Não foi possível conectar à API. Verifique sua conexão com a internet.')
  }

  // A API responde 404 quando nenhum registro atende aos filtros.
  if (resposta.status === 404) return { info: null, results: [] }

  if (resposta.status === 429) {
    throw new Error('Muitas consultas em pouco tempo. Aguarde alguns segundos e tente novamente.')
  }

  if (!resposta.ok) {
    throw new Error(`A API respondeu com erro (HTTP ${resposta.status}). Tente novamente.`)
  }

  const dados = await resposta.json().catch(() => null)
  if (!Array.isArray(dados?.results)) {
    throw new Error('A API retornou uma resposta inválida. Tente novamente.')
  }
  return dados
}
