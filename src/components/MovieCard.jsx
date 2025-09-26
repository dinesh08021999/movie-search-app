export default function MovieCard({ movie }) {
  return (
    <div className="bg-white shadow rounded-lg overflow-hidden hover:shadow-lg transition">
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "/no-image.png"}
        alt={movie.Title}
        className="w-full h-72 object-cover"
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-slate-800 truncate">
          {movie.Title}
        </h3>
        <p className="text-sm text-slate-500">{movie.Year}</p>
        <a
          href={`/movie/${movie.imdbID}`}
          className="mt-2 inline-block text-blue-600 hover:underline text-sm font-medium"
        >
          View Details →
        </a>
      </div>
    </div>
  );
}
