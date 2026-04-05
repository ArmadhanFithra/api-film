import { useEffect, useState } from "react";
import { Link } from "react-router-dom";


export default function Home() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    console.log("useEffect jalan");

    const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
    console.log("API KEY:", API_KEY);

    fetch(`https://www.omdbapi.com/?s=batman&apikey=${API_KEY}`)
      .then(res => res.json())
      .then(data => {
        console.log("DATA:", data);

        if (data.Response === "False") {
            console.log("ERROR API:", data.Error);
        }

        setMovies(data.Search || []);
        });
  }, []);

  return (
  <div>
    <h1>Daftar Film</h1>
    <p>Jumlah film: {movies.length}</p>

    <div style={{ display: "flex", gap: "20px", flexWrap: "wrap"}}>
      {movies.map(movie => (
        <div key={movie.imdbID} style={{ width: "150px", textAlign: "center" }}>
          
          <img src={movie.Poster} width="100%" />

          <h3>{movie.Title}</h3>

          <Link to={`/movie/${movie.imdbID}`}>
            Lihat Detail
          </Link>

        </div>
      ))}
    </div>
  </div>
);
}
