import React, { useState, useEffect } from "react";
import { fetchMovies } from "../api";
import MovieCard from "../components/MovieCard";
import { Link } from "react-router-dom";

const SearchPage = ({ favorites, toggleFavorite }) => {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if (!search) return;
    setLoading(true);
    setError("");
    try {
      const data = await fetchMovies(search, page);
      if (data.Response === "True") {
        setMovies(data.Search);
        setTotalResults(parseInt(data.totalResults));
      } else {
        setError(data.Error);
        setMovies([]);
      }
    } catch (err) {
      setError("Erro ao buscar filmes.");
    }
    setLoading(false);
  };

  useEffect(() => {
    handleSearch();
  }, [page]);

  return (
    <div>
      <h2>Buscar Filmes</h2>
      <input 
        type="text" 
        value={search} 
        onChange={(e) => setSearch(e.target.value)} 
        placeholder="Digite o nome do filme"
      />
      <button onClick={() => {setPage(1); handleSearch();}}>Buscar</button>

      {loading && <p>Carregando...</p>}
      {error && <p>{error}</p>}

      <div>
        {movies.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            onDetails={(id) => {}}
            onFavorite={toggleFavorite}
            isFavorite={favorites.some((fav) => fav.imdbID === movie.imdbID)}
          />
        ))}
      </div>

      {totalResults > 10 && (
        <div>
          <button disabled={page === 1} onClick={() => setPage(page - 1)}>Anterior</button>
          <span> Página {page} </span>
          <button 
            disabled={page * 10 >= totalResults} 
            onClick={() => setPage(page + 1)}
          >
            Próxima
          </button>
        </div>
      )}
    </div>
  );
};

export default SearchPage;
