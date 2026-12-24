# 🎬 FlixBase

<div align="center">

![React](https://img.shields.io/badge/React_18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![React Query](https://img.shields.io/badge/React_Query-FF4154?style=for-the-badge&logo=reactquery&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)

**Catálogo cinematográfico SPA em React e Vite para explorar, buscar e descobrir filmes consumindo a API oficial do The Movie Database (TMDb).**

👉 **[Ver demonstração ao vivo](https://flixbase.onrender.com/)**

</div>

---

## 📌 Sobre o Projeto

O **FlixBase** é uma aplicação web de filmes focada em estética cinematográfica limpa e alto desempenho. A arquitetura elimina dependências pesadas de runtime, agrega requisições do TMDb em chamadas únicas, aplica code splitting por rota e carrega trailers sob demanda.

---

## ✨ Funcionalidades e Otimizações

- **Hero cinematográfico em destaque:** rotação dos principais títulos populares com `srcSet` responsivo e `fetchPriority="high"` para LCP rápido.
- **Vitrines e categorias paginadas:** carrosséis horizontais na página inicial (`Populares`, `Mais Votados`, `Em Breve`) e grade responsiva com paginação otimizada e prefetch automático da próxima página.
- **Página de detalhes em 1 requisição:** uso de `append_to_response=videos,recommendations` no TMDb para carregar detalhes, trailer e filmes recomendados em um único round-trip HTTP.
- **Lite YouTube Facade:** trailer exibido inicialmente como miniatura leve, carregando o player do YouTube (`youtube-nocookie`) apenas ao clicar em reproduzir.
- **Busca com debounce e cancelamento (`AbortController`):** pesquisa em tempo real sem requisições obsoletas e com Context API dividido para evitar re-renders nos cards.
- **Prefetch ao passar o mouse:** pré-carregamento inteligente de detalhes e categorias para navegação quase instantânea.

---

## 🛠️ Tecnologias Utilizadas

- **React 18** e **Vite 5** (com `React.lazy`, `Suspense` e `manualChunks`)
- **React Query** para cache, deduplicação e prefetching assíncrono
- **React Router DOM v6** para roteamento SPA
- **CSS3 moderno** com Skeleton Loading puro em GPU e `content-visibility: auto`
- **TMDb API** como fonte de dados cinematográficos

---

## ⚙️ Como Executar Localmente

### Pré-requisitos
- Node.js 18+ e npm
- Uma chave de API gratuita do [TMDb](https://www.themoviedb.org/documentation/api)

### Passo a passo

1. Clone o repositório:
   ```bash
   git clone https://github.com/jadsoncerqueira/flixbase.git
   cd flixbase
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Crie um arquivo `.env` na raiz do projeto (baseado no `.env.example`) e preencha sua chave do TMDb:
   ```env
   VITE_API_KEY=api_key=SUA_CHAVE_AQUI
   VITE_API=https://api.themoviedb.org/3/movie/
   VITE_SEARCH=https://api.themoviedb.org/3/search/movie/
   VITE_IMAGE=https://image.tmdb.org/t/p/
   VITE_API_SEARCH=https://api.themoviedb.org/3/search/movie
   ```

4. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

5. Para gerar o build de produção:
   ```bash
   npm run build
   ```

---

## 👤 Autor

Desenvolvido por **Jadson Cerqueira**

- LinkedIn: [linkedin.com/in/jadsoncerqueira](https://www.linkedin.com/in/jadsoncerqueira/)
- GitHub: [github.com/jadsoncerqueira](https://github.com/jadsoncerqueira)
