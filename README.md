# 🎬 Movie Explorer - Atividade 5 

Aplicação em **React** que consome a API do [OMDb](https://www.omdbapi.com/) para permitir que usuários busquem filmes, visualizem detalhes e montem uma lista de favoritos.  

---

## 🚀 Funcionalidades  

- 🔍 **Página de Busca**  
  - Campo de pesquisa para digitar o nome do filme.  
  - Lista de resultados exibindo **pôster, título, ano e botão de detalhes**.  

- 📑 **Paginação**  
  - Navegação entre diferentes páginas de resultados.  

- 🎥 **Página de Detalhes**  
  - Exibe informações completas: **diretor, elenco, sinopse e avaliação**.  

- ⭐ **Lista de Favoritos**  
  - Adicionar/remover filmes da lista de favoritos.  
  - Persistência em **localStorage**.  

- ⚠️ **Tratamento de Erros & Loading**  
  - Indicador de carregamento enquanto aguarda resposta da API.  
  - Mensagens de erro quando necessário.  

---

## 🛠️ Tecnologias Utilizadas  

- [React](https://react.dev/)  
- [React Router](https://reactrouter.com/)  
- **Fetch API**  
- Estilização: **CSS Modules** 

---

## 📦 Instalação  

1. Clone o repositório:  
```bash
# 1. Clone o repositório
git clone https://github.com/VeroPaz13/Atividade-5-maisPraTI.git

# 2. Acesse o diretório
cd Api-OMDB

# 3. Instale as dependências
npm install

# 4. Crie um arquivo .env na raiz do projeto
VITE_API_KEY=SUA_CHAVE_DA_API
VITE_API_URL=https://www.omdbapi.com

# 5. Inicie a aplicação
npm run dev

## 🖊️ Autor

**Verônica Oliveira**  
