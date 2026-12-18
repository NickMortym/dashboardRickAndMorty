// Mostra carregamento, erro, lista vazia ou os itens com a paginação.
export default function Resultados({ consulta, classeLista, renderizarItem }) {
  const { carregando, erro, dados, pagina, irParaPagina, tentarNovamente } = consulta

  if (carregando) {
    return (
      <div className="aviso" role="status">
        <span className="giro" aria-hidden="true" />
        Carregando...
      </div>
    )
  }

  if (erro) {
    return (
      <div className="aviso erro" role="alert">
        <p>{erro}</p>
        <button type="button" onClick={tentarNovamente}>Tentar novamente</button>
      </div>
    )
  }

  if (dados.results.length === 0) {
    return (
      <div className="aviso" role="status">
        Nenhum resultado encontrado. Altere os filtros e busque novamente.
      </div>
    )
  }

  const { count, pages, prev, next } = dados.info

  return (
    <>
      <p className="total">{count} {count === 1 ? 'resultado' : 'resultados'}</p>
      <ul className={classeLista}>{dados.results.map(renderizarItem)}</ul>
      <nav className="paginacao" aria-label="Paginação">
        <button type="button" disabled={!prev} onClick={() => irParaPagina(pagina - 1)}>Anterior</button>
        <span>Página {pagina} de {pages}</span>
        <button type="button" disabled={!next} onClick={() => irParaPagina(pagina + 1)}>Próxima</button>
      </nav>
    </>
  )
}
