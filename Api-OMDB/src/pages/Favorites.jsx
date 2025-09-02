import { useContext } from "react"
import { FavoritesContext } from "../context/FavoritesContext"
import MovieCard from "../components/MovieCard"

const Favorites = () => {
  const { favorites } = useContext(FavoritesContext);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Meus Favoritos</h2>
      {favorites.length === 0 ? (
        <p>Nenhum filme favoritado.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {favorites.map(movie => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;
