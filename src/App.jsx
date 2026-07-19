import { useState, useEffect } from "react";
import { searchMovies, getTrending, getMovieDetail } from "./services/tmdb";
import MovieModal from "./components/MovieModal";

function App() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);

  useEffect(() => {
    getTrending()
      .then((data) => setMovies(data))
      .catch(() => setError("Gagal memuat film trending"))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") setSelectedMovie(null);
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedMovie ? "hidden" : "auto";
  }, [selectedMovie]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const results = await searchMovies(query);
      setMovies(results);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleMovieClick = async (id) => {
    setDetailLoading(true);
    try {
      const detail = await getMovieDetail(id);
      setSelectedMovie(detail);
    } catch (err) {
      console.error(err);
    } finally {
      setDetailLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white px-6 py-10">
      <h1 className="text-3xl font-bold text-center mb-8 text-orange-500">🎬 Movie Search</h1>

      <form onSubmit={handleSearch} className="max-w-md mx-auto mb-10 flex gap-2">
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari judul film..." className="flex-1 px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:border-orange-500" />
        <button type="submit" className="px-5 py-2 bg-orange-500 hover:bg-orange-600 rounded-lg font-semibold transition">
          Cari
        </button>
      </form>

      {loading && <p className="text-center text-gray-400">Memuat film...</p>}

      {error && <p className="text-center text-red-500">{error}</p>}

      {!loading && !error && movies.length === 0 && <p className="text-center text-gray-500">Film tidak ditemukan.</p>}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 max-w-6xl mx-auto">
        {movies.map((movie) => (
          <div key={movie.id} onClick={() => handleMovieClick(movie.id)} className="bg-gray-900 rounded-lg overflow-hidden hover:scale-105 transition cursor-pointer shadow-lg">
            {movie.poster_path ? (
              <img src={`https://image.tmdb.org/t/p/w342${movie.poster_path}`} alt={movie.title} className="w-full aspect-2/3 object-cover" />
            ) : (
              <div className="w-full aspect-2/3 bg-gray-800 flex items-center justify-center text-gray-500 text-sm">No Image</div>
            )}
            <div className="p-3">
              <h3 className="text-sm font-semibold truncate">{movie.title}</h3>
              <p className="text-xs text-gray-400 mt-1">⭐ {movie.vote_average?.toFixed(1) ?? "N/A"}</p>
            </div>
          </div>
        ))}
      </div>
      {detailLoading && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <p className="text-white text-lg">Memuat detail...</p>
        </div>
      )}
      <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
    </div>
  );
}

export default App;
