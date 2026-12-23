# 🎬 FlixBase

<div align="center">

![React](https://img.shields.io/badge/React_18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![React Query](https://img.shields.io/badge/React_Query-FF4154?style=for-the-badge&logo=reactquery&logoColor=white)
![Material UI](https://img.shields.io/badge/Material_UI-007FFF?style=for-the-badge&logo=mui&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)

**Aplicação web SPA para explorar, buscar e descobrir filmes consumindo a API oficial do The Movie Database (TMDb).**

👉 **[Ver demonstração ao vivo](https://flixbase.onrender.com/)**

</div>

---

## 📌 Sobre o Projeto

O **FlixBase** é um catálogo interativo de filmes construído com **React** e **Vite**, focado em fluidez de navegação, gerenciamento eficiente de cache assíncrono com **React Query** e feedback visual com **Skeleton Loading** do **Material UI**.

---

## ✨ Funcionalidades

- **Vitrines dinâmicas na página inicial:** exibição de filmes **Populares**, **Mais Votados** e **Novidades** em português (`pt-BR`).
- **Navegação por categorias com paginação:** exploração paginada utilizando componentes customizados do Material UI.
- **Busca por título:** pesquisa direta no catálogo do TMDb com gerenciamento de estado via Context API.
- **Página de detalhes:** consulta completa de sinopse, avaliações e informações de cada filme.
- **Skeleton Loading:** carregamento progressivo para melhorar a experiência do usuário durante requisições.

---

## 🛠️ Tecnologias Utilizadas

- **React 18** e **Vite 5**
- **React Query** para cache e gerenciamento de requisições assíncronas
- **Material UI (MUI)** para paginação, ícones e estados de carregamento (Skeleton)
- **React Router DOM v6** para roteamento SPA
- **Context API** para estado compartilhado de busca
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

3. Crie um arquivo `.env` na raiz do projeto (você pode copiar o `.env.example`) e preencha sua chave do TMDb:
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
