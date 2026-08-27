import { useMovieContext } from "../contexts/MovieContext";
import MovieCard from "../components/MovieCard";
import "../css/Favorites.css";

function Favorites() {
  const { favorites } = useMovieContext ();

  if (favorites) {
    return (
      <div className="favorites">
        <h2>Your Favorites!</h2>
        <div className="movies-grid">
          {favorites.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="favorite-empty">
      <h2>No Favorite Movies!</h2>
      <p>Start hearting your movies to view them here</p>
    </div>
  );
}
export default Favorites;
