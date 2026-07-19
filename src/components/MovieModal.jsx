function MovieModal({ movie, onClose }) {
  if (!movie) return null;

  return (
    <div onClick={onClose} className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
      <div onClick={(e) => e.stopPropagation()} className="bg-gray-900 rounded-xl max-w-2xl w-full max-h-[85vh] overflow-y-auto relative">
        <button onClick={onClose} className="absolute top-3 right-3 bg-gray-800 hover:bg-gray-700 w-8 h-8 rounded-full flex items-center justify-center z-10">
          ✕
        </button>

        {movie.backdrop_path && <img src={`https://image.tmdb.org/t/p/w780${movie.backdrop_path}`} alt={movie.title} className="w-full h-56 object-cover rounded-t-xl" />}

        <div className="p-6">
          <h2 className="text-2xl font-bold mb-2">{movie.title}</h2>

          <div className="flex flex-wrap gap-2 mb-4 text-sm text-gray-400">
            <span>⭐ {movie.vote_average?.toFixed(1)}</span>
            <span>•</span>
            <span>{movie.release_date}</span>
            {movie.runtime > 0 && (
              <>
                <span>•</span>
                <span>{movie.runtime} menit</span>
              </>
            )}
          </div>

          {movie.genres?.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {movie.genres.map((g) => (
                <span key={g.id} className="text-xs bg-gray-800 px-3 py-1 rounded-full">
                  {g.name}
                </span>
              ))}
            </div>
          )}

          <p className="text-gray-300 leading-relaxed">{movie.overview || "Tidak ada deskripsi tersedia."}</p>
        </div>
      </div>
    </div>
  );
}

export default MovieModal;
