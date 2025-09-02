import React from "react";

const MovieCard = ({ movie, onDetails, onFavorite, isFavorite }) => {
  return (
    <div className="card">
      <img src={movie.Poster} alt={movie.Title} width="150" />
      <h3>{movie.Title} ({movie.Year})</h3>
      <button onClick={() => onDetails(movie.imdbID)}>Ver detalhes</button>
      <button onClick={() => onFavorite(movie)}>
        {isFavorite ? "Remover dos Favoritos" : "Adicionar aos Favoritos"}
      </button>
    </div>
  );
};

export default MovieCard;
