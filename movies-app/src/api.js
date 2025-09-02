const API_KEY = "94eaa688";
const BASE_URL = "https://www.omdbapi.com/";

export async function searchMovies(query, page = 1) {
  const response = await fetch(`${BASE_URL}?apikey=${API_KEY}&s=${query}&page=${page}`);
  if (!response.ok) throw new Error("Erro ao buscar filmes");
  return response.json();
}

export async function getMovieDetails(id) {
  const response = await fetch(`${BASE_URL}?apikey=${API_KEY}&i=${id}&plot=full`);
  if (!response.ok) throw new Error("Erro ao buscar detalhes do filme");
  return response.json();
}
