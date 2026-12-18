// Traduções exibidas na tela. Os dados continuam vindo da API em tempo de execução;
// aqui só mudamos o texto mostrado. Valores sem tradução cadastrada aparecem como a API enviou.

const ESPECIES = {
  Human: 'Humano',
  Alien: 'Alienígena',
  Humanoid: 'Humanoide',
  Robot: 'Robô',
  Animal: 'Animal',
  Cronenberg: 'Cronenberg',
  Disease: 'Doença',
  Planet: 'Planeta',
  Vampire: 'Vampiro',
  'Mythological Creature': 'Criatura Mitológica',
  unknown: 'Desconhecida',
}

// Trechos de nomes de lugares. Os mais longos vêm primeiro.
const TRECHOS_DE_LUGARES = [
  ['Evil Rick\'s Target Dimension', 'Dimensão Alvo do Rick Malvado'],
  ['Replacement Dimension', 'Dimensão Substituta'],
  ['Post-Apocalyptic Earth', 'Terra Pós-Apocalíptica'],
  ['Cronenberg Earth', 'Terra Cronenberg'],
  ['Immortality Field Resort', 'Resort do Campo da Imortalidade'],
  ['Interdimensional Cable', 'TV a Cabo Interdimensional'],
  ['Pawn Shop Planet', 'Planeta da Casa de Penhores'],
  ['Citadel of Ricks', 'Cidadela dos Ricks'],
  ['Anatomy Park', 'Parque Anatômico'],
  ['Purge Planet', 'Planeta da Purga'],
  ['Planet Squanch', 'Planeta Squanch'],
  ['Bird World', 'Mundo dos Pássaros'],
  ['Earth', 'Terra'],
]

export function traduzirEspecie(valor) {
  return ESPECIES[valor] ?? valor
}

export function traduzirLugar(nome) {
  if (!nome || nome === 'unknown') return 'Não informada'
  return TRECHOS_DE_LUGARES.reduce((texto, [ingles, portugues]) => texto.replace(ingles, portugues), nome)
}
