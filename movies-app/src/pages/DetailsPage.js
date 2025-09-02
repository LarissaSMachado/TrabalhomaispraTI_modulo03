import React, { useEffect, useState } from "react";
import { fetchMovieDetails } from "../api";
import { useParams } from "react-router-dom";

const DetailsPage = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDetails = async () => {
      const data = await fetchMovieDetails(id);
      setMovie(data);
      setLoading(false);
    };
    loadDetails();
  }, [id]);

  if (loading) return <p>Carregando...</p>;
  if (!movie) return <p>Filme não encontrado</p>;

  return (
    <div>
      <h2>{movie.Title} ({movie.Year})</h2>
      <img src={movie.Poster} alt={movie.Title} />
      <p><b>Diretor:</b> {movie.Director}</p>
      <p><b>Elenco:</b> {movie.Actors}</p>
      <p><b>Sinopse:</b> {movie.Plot}</p>
      <p><b>Avaliação:</b> {movie.imdbRating}</p>
    </div>
  );
};

export default DetailsPage;
