import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <div className="bg-white rounded shadow hover:shadow-lg transition overflow-hidden">
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x400"}
        alt={movie.Title}
        className="w-full h-64 object-cover"
      />
      <div className="p-4">
        <h3 className="font-bold">{movie.Title}</h3>
        <p className="text-gray-600">{movie.Year}</p>
        <Link to={`/movie/${movie.imdbID}`} className="text-blue-600 hover:underline text-sm mt-2 block">
          View Details
        </Link>
      </div>
    </div>
  );
}

export default MovieCard;
