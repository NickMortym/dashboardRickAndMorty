import { useState } from 'react'

// Formulário de busca. Cada campo corresponde a um parâmetro da API.
export default function Filtros({ campos, iniciais, aoFiltrar }) {
  const [valores, setValores] = useState(iniciais)

  function enviar(evento) {
    evento.preventDefault()
    aoFiltrar(valores)
  }

  function limpar() {
    setValores(iniciais)
    aoFiltrar(iniciais)
  }

  return (
    <form className="filtros" onSubmit={enviar} role="search">
      {campos.map((campo) => {
        const propriedades = {
          name: campo.nome,
          value: valores[campo.nome],
          onChange: (evento) => setValores({ ...valores, [campo.nome]: evento.target.value }),
        }
        return (
          <label key={campo.nome}>
            {campo.rotulo}
            {campo.opcoes ? (
              <select {...propriedades}>
                {campo.opcoes.map(([valor, texto]) => (
                  <option key={valor} value={valor}>{texto}</option>
                ))}
              </select>
            ) : (
              <input type="text" placeholder={campo.exemplo} {...propriedades} />
            )}
          </label>
        )
      })}
      <button type="submit">Buscar</button>
      <button type="button" className="secundario" onClick={limpar}>Limpar</button>
    </form>
  )
}
