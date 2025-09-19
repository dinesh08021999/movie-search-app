function MovieCard({ movie }) {
  return (
    <div className="bg-gray-800 p-4 rounded-lg shadow-md text-center">
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Image"}
        alt={movie.Title}
        className="w-full h-64 object-cover rounded-lg mb-3"
      />
      <h2 className="text-lg font-semibold">{movie.Title}</h2>
      <p className="text-gray-400">{movie.Year}</p>
    </div>
  );
}

export default MovieCard;
