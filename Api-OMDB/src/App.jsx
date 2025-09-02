import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import MoviesList from "./components/MoviesList";
import Pagination from "./components/Pagination";
import Details from "./components/Details";
import ThemeToggle from "./components/ThemeToggle";
import { useFavorites } from "./context/useFavorites";
import { searchMovies, getMovieDetails } from "./api";

function App() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);

  const { favorites } = useFavorites();

  // Buscar filmes
  useEffect(() => {
    if (!query) return;
    setLoading(true);
    setError("");

    searchMovies(query, page)
      .then((data) => {
        console.log("🔍 Resposta da busca:", data);
        if (data.Response === "True") {
          setMovies(data.Search);
          setTotalPages(Math.ceil(data.totalResults / 10));
        } else {
          setError(data.Error || "Nenhum filme encontrado");
          setMovies([]);
        }
      })
      .catch((err) => {
        console.error("❌ Erro na busca:", err);
        setError("Erro ao buscar filmes");
      })
      .finally(() => setLoading(false));
  }, [query, page]);

  // Buscar detalhes de um filme
  const handleDetails = (id) => {
    setLoading(true);
    getMovieDetails(id)
      .then((data) => {
        console.log("🎥 Detalhes carregados:", data);
        setSelectedMovie(data);
      })
      .catch((err) => {
        console.error("❌ Erro nos detalhes:", err);
        setError("Erro ao carregar detalhes");
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="container">
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1>🎬 Catálogo de Filmes</h1>
        <ThemeToggle />
      </header>

      <SearchBar
        onSearch={(term) => {
          setQuery(term);
          setPage(1);
        }}
      />

      {loading && <p>Carregando...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {selectedMovie ? (
        <Details movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
      ) : (
        <>
          {!loading && query && movies.length === 0 && (
            <p>Nenhum filme encontrado.</p>
          )}

          {movies.length > 0 && (
            <MoviesList movies={movies} onDetails={handleDetails} />
          )}

          {movies.length > 0 && (
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          )}

          {favorites.length > 0 && (
            <section style={{ marginTop: "2rem" }}>
              <h2>⭐ Meus Favoritos</h2>
              <MoviesList movies={favorites} onDetails={handleDetails} />
            </section>
          )}
        </>
      )}
    </div>
  );
}

export default App;
