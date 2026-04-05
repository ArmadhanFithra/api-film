import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  return (
    <div>
      <h3>{movie.Title}</h3>
      <img src={movie.Poster} width="100" />
      <br />
      <Link to={`/movie/${movie.imdbID}`}>
        Lihat Detail
      </Link>
    </div>
  );
}
