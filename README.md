# Explore — App Multi-páginas com React Router

Projeto desenvolvido para praticar navegação entre páginas em uma aplicação React (SPA), utilizando React Router e Tailwind CSS.

## Funcionalidades

- **Home (/):** página inicial com apresentação do projeto.
- **Listagem (/listagem):** exibe conteúdos em cartões.
- **Detalhes (/item/:id):** rota dinâmica que utiliza `useParams()` para capturar e mostrar o ID recebido pela URL.
- **NavBar responsiva:** permanece fixa no topo e utiliza `NavLink` para destacar a rota ativa.
- **Layout compartilhado:** o componente `Layout` contém a navegação, o rodapé e o `Outlet`, evitando repetir esses elementos em cada página.
- **Página 404:** apresenta uma mensagem quando a rota não existe.

## Tecnologias

- React 18
- Vite
- React Router DOM 6
- Tailwind CSS 3

## Como executar

É necessário ter Node.js e npm instalados.

```bash
git clone https://github.com/Artur-88-byte/Entreg-vel-5.git
cd Entreg-vel-5
npm install
npm run dev
```

Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

## Estrutura do projeto

```text
src/
├── components/
│   └── Layout.jsx
├── pages/
│   ├── Home.jsx
│   ├── Listagem.jsx
│   └── Detalhes.jsx
├── App.jsx
├── index.css
└── main.jsx
```

## Reflexão: roteamento tradicional HTML x React Router

No roteamento tradicional do HTML, cada página geralmente corresponde a um arquivo `.html` diferente. Quando o usuário clica em um link, o navegador solicita outro documento ao servidor e faz uma recarga completa da página.

Em uma SPA com React Router, a aplicação carrega inicialmente e o roteador controla a navegação no próprio navegador. Quando o usuário acessa outra rota, o React atualiza apenas a parte necessária da interface, sem recarregar todo o documento. Isso deixa a navegação mais fluida e permite compartilhar componentes, como cabeçalho e rodapé, entre várias páginas.

Outra vantagem do React Router é permitir rotas dinâmicas, como `/item/:id`. Com o hook `useParams`, conseguimos capturar o valor do parâmetro diretamente da URL e utilizar esse dado para exibir o conteúdo correspondente.

## Requisitos praticados

- [x] Instalação e configuração do `react-router-dom`
- [x] `BrowserRouter`, `Routes` e `Route`
- [x] Páginas Home, Listagem e Detalhes
- [x] NavBar fixa e responsiva com `NavLink`
- [x] Estilo de link ativo
- [x] Layout compartilhado com `Outlet`
- [x] Rota dinâmica `/item/:id` com `useParams`
- [x] Reflexão registrada neste README
