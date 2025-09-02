import { useFavorites } from "../context/useFavorites"


function MovieDetails({ movie, onClose }) {
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  if (!movie) return null;

  return (
    <div className="details-overlay">
      <div className="details-card">
        {/* Poster */}
        <img
          src={movie.Poster !== "N/A" ? movie.Poster : "/no-image.jpg"}
          alt={movie.Title}
          className="details-poster"
        />

        {/* Infos */}
        <div className="details-info">
          <h2>{movie.Title} ({movie.Year})</h2>
          <p><strong>Diretor:</strong> {movie.Director}</p>
          <p><strong>Elenco:</strong> {movie.Actors}</p>
          <p><strong>Gênero:</strong> {movie.Genre}</p>
          <p><strong>Avaliação:</strong> {movie.imdbRating} ⭐</p>
          <p><strong>Sinopse:</strong> {movie.Plot}</p>

          {/* Botões */}
          <div className="details-actions">
            {isFavorite(movie.imdbID) ? (
              <button className="btn remove" onClick={() => removeFavorite(movie.imdbID)}>
                ❌ Remover dos Favoritos
              </button>
            ) : (
              <button className="btn add" onClick={() => addFavorite(movie)}>
                ⭐ Adicionar aos Favoritos
              </button>
            )}
            <button className="btn back" onClick={onClose}>🔙 Voltar</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
