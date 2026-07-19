const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

export async function searchMovies(query) {
  const res = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&language=id-ID`);
  if (!res.ok) throw new Error("Gagal ambil data film");
  const data = await res.json();
  return data.results;
}

export async function getTrending() {
  const res = await fetch(`${BASE_URL}/trending/movie/week?api_key=${API_KEY}&language=id-ID`);
  if (!res.ok) throw new Error("Gagal memuat trending");
  const data = await res.json();
  return data.results;
}

export async function getMovieDetail(id) {
  const res = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=id-ID`);
  if (!res.ok) throw new Error("Gagal memuat detail film");
  const data = await res.json();
  return data;
}
