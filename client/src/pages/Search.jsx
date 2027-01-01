import { useState, useEffect } from 'react';
import { searchMoviesRequest } from '../api/movie.api.js';
import { addReviewRequest } from '../api/review.api.js';
import ReviewForm from '../components/ReviewForm.jsx';


export default function Search() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [selected, setSelected] = useState(null);   // NEW: the clicked movie

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    try {
      const res = await searchMoviesRequest(query);
      setResults(res.data.data);
    } catch (err) {
      alert(err.response?.data?.message || 'Search failed, try again');
    }
  };

  const handleAdd = async (movie) => {
    try {
      await addReviewRequest({ tmdbId: movie.tmdbId, type: movie.type });
      alert(`${movie.title} added`);
    } catch (err) {
      alert(err.response?.data?.message || 'Could not add');
    }
  };

  return (
    <div className="p-6">
      <form onSubmit={handleSearch} className="flex gap-2">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a movie..."
          className="border rounded px-3 py-2"
        />
        <button type="submit" className="bg-blue-600 text-white px-4 rounded">
          Search
        </button>
      </form>

      <div className="flex flex-wrap gap-4 mt-4">
        {results.map((movie) => (
          <div key={`${movie.type}-${movie.tmdbId}`} className="w-40">
            <img
              src={`https://image.tmdb.org/t/p/w300${movie.posterPath}`}
              alt={movie.title}
              onClick={() => setSelected(movie)}      // NEW
              className="cursor-pointer"
            />
            <p>{movie.title}</p>
            <p>{movie.releaseYear}</p>
            <button
              onClick={() => handleAdd(movie)}
              className="bg-blue-600 text-white px-3 py-1 rounded"
            >
              + Add
            </button>
          </div>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center">
          <div className="bg-white text-black p-6 rounded-xl w-80">
            <h2 className="font-bold text-lg">{selected.title}</h2>
            <p>{selected.releaseYear}</p>
            <ReviewForm movie={selected} onClose={() => setSelected(null)} />   
            <button onClick={() => setSelected(null)} className="mt-3 border px-3 py-1 rounded">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}