import MovieCard from "./MovieCard";

const MoviesList = ({ movies = [], onDetails }) => {
  if (!movies || movies.length === 0) {
    return <p>Nenhum filme encontrado.</p>;
  }

  return (
    <div className="grid">
      {movies.map((movie, index) => (
        <MovieCard
          key={movie.imdbID || index} 
          movie={movie}
          onDetails={onDetails}
        />
      ))}
    </div>
  );
};

export default MoviesList;
