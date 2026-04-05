import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Detail() {
  const { id } = useParams();
  const [movie, setMovie] = useState({});
    const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

  useEffect(() => {
    fetch(`https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`)

      .then(res => res.json())
      .then(data => setMovie(data));
  }, [id]);

  return (
    <div>
      <h1>{movie.Title}</h1>
      <img src={movie.Poster} width="200" />
      <p>{movie.Plot}</p>
      <p>Tahun: {movie.Year}</p>
      <p>Genre: {movie.Genre}</p>
    </div>
  );
}
