const API_KEY = import.meta.env.VITE_OMDB_API_KEY;; 
const BASE_URL = "https://www.omdbapi.com/";

export const searchMovies = async (query, page = 1) => {
  try {
    const res = await fetch(
      `${BASE_URL}?s=${encodeURIComponent(query)}&page=${page}&apikey=${API_KEY}`
    );
    const data = await res.json();
    console.log("🔍 searchMovies resposta:", data); // debug
    return data;
  } catch (err) {
    console.error("❌ Erro em searchMovies:", err);
    throw err;
  }
};

export const getMovieDetails = async (id) => {
  try {
    const res = await fetch(
      `${BASE_URL}?i=${id}&apikey=${API_KEY}&plot=full`
    );
    const data = await res.json();
    console.log("🎥 getMovieDetails resposta:", data); // debug
    return data;
  } catch (err) {
    console.error("❌ Erro em getMovieDetails:", err);
    throw err;
  }
};
