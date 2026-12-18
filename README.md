# Rick and Morty Dashboard

## Identificação

- Nome: Nicolas de Almeida Galiza
- Matrícula: 01893503

## Descrição e objetivo

Este projeto é uma aplicação frontend feita em React que usa a Rick and Morty API. Ele tem duas telas, uma para consultar os personagens e outra para consultar os episódios. O objetivo é mostrar os dados da API com paginação e filtros de busca.


## Tecnologias e versões
- JavaScript (ES2022) com JSX
- HTML5 e CSS3
- React 19.2.8
- React DOM 19.2.8
- esbuild 0.28.2
- Node.js 22 ou superior
- npm 10 ou superior

## Requisitos do ambiente

- Sistemas operacionais compatíveis: Windows 10 ou 11, macOS e Linux.
- Node.js 22 ou superior, que já inclui o npm: <https://nodejs.org/en/download>
- Git, para obter o código: <https://git-scm.com/downloads>
- Navegador atualizado (Chrome, Edge, Firefox ou Safari).
- Conexão com a internet (obrigatória).

Não é necessário criar arquivos de configuração, variáveis de ambiente, chaves de acesso ou backend.

## Como executar

 1. Conferir as ferramentas

Abra um terminal (no Windows, o Prompt de Comando) e execute:

```bash
git --version
node --version
npm --version
```

Os três comandos devem mostrar um número de versão. A do Node.js deve ser 22 ou superior.

 2. Obter o código

```bash
git clone https://github.com/NickMortym/dashboardRickAndMorty.git
```

 3. Entrar na pasta do projeto

```bash
cd dashboardRickAndMorty
```

 4. Instalar as dependências

```bash
npm install
```

 5. Iniciar a aplicação

```bash
npm start
```

 6. Abrir no navegador

Acesse <http://localhost:3000> (porta 3000). Se a página não abrir, tente <http://127.0.0.1:3000>.

O terminal deve permanecer aberto enquanto a aplicação estiver em uso. Para encerrar, pressione `Ctrl + C`.

## Solução de problemas

- PowerShell informa que a execução de scripts está desabilitada: use o Prompt de Comando, ou troque `npm` por `npm.cmd` nos comandos.


## Rick and Morty API

Todos os dados são consultados em tempo real pelo frontend, por requisições HTTP com respostas em JSON. Não há dados fixos ou simulados. Sem conexão com a internet e acesso à API, os dados não são carregados.

- Site: <https://rickandmortyapi.com/>
- Documentação: <https://rickandmortyapi.com/documentation>
- Endpoint de personagens: <https://rickandmortyapi.com/api/character>
  - Parâmetros utilizados: `page`, `name`, `status`, `gender`
- Endpoint de episódios: <https://rickandmortyapi.com/api/episode>
  - Parâmetros utilizados: `page`, `name`, `episode`

## Licença

Distribuído sob a licença MIT. Veja o arquivo [LICENSE](LICENSE).


## Minhas observações

Não assisti Rick and Morty, ent todas as informações exibidas na aplicação eu pesquisei na internet, da Rick and Morty API e nem todas estão traduzidas, Ent pfvr desconsidere se eu tiver errado alguma informação ou grafia. Obrigado !

