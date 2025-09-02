import { useFavorites } from "../context/useFavorites";

const MovieCard = ({ movie, onDetails }) => {
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  const handleFavorite = () => {
    if (isFavorite(movie.imdbID)) {
      removeFavorite(movie.imdbID);
    } else {
      addFavorite(movie);
    }
  };

  const poster = movie.Poster && movie.Poster !== "N/A" 
    ? movie.Poster 
    : "/placeholder-movie.png";

  return (
    <div className="card">
      <img
        src={poster}
        alt={movie.Title || "Filme"}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "https://via.placeholder.com/200x250?text=Sem+Imagem";
        }}
      />
      <h3>{movie.Title || "Título indisponível"}</h3>
      <p>{movie.Year || "Ano desconhecido"}</p>
      <div className="card-buttons ">
        <button className="btn-primary" onClick={() => onDetails(movie.imdbID)}>
          Detalhes
        </button>
        <button
          className={isFavorite(movie.imdbID) ? "btn-danger" : "btn-success"}
          onClick={handleFavorite}
        >
          {isFavorite(movie.imdbID) ? "Remover" : "Favoritar"}
        </button>
      </div>
    </div>
  );
};

export default MovieCard;
