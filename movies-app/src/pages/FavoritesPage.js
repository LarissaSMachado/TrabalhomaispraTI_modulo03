import React from "react";
import MovieCard from "../components/MovieCard";

const FavoritesPage = ({ favorites, toggleFavorite }) => {
  return (
    <div>
      <h2>Meus Favoritos</h2>
      {favorites.length === 0 && <p>Nenhum filme favoritado ainda.</p>}
      <div>
        {favorites.map((movie) => (
          <MovieCard 
            key={movie.imdbID} 
            movie={movie} 
            onDetails={() => {}} 
            onFavorite={toggleFavorite}
            isFavorite={true}
          />
        ))}
      </div>
    </div>
  );
};

export default FavoritesPage;
