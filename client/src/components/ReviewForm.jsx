import { useState, useEffect } from 'react';
import { addReviewRequest } from '../api/review.api.js';
import { TAGS } from '../utils/tags.js';

export default function ReviewForm({ movie, onClose }) {
  const [rating, setRating] = useState('');
  const [note, setNote] = useState('');
  const [tags, setTags] = useState([]);

  const toggleTag = (tag) =>
    setTags(tags.includes(tag) ? tags.filter((t) => t !== tag) : [...tags, tag]);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      await addReviewRequest({
        tmdbId: movie.tmdbId,
        type: movie.type,
        rating: rating ? Number(rating) : undefined,
        note,
        tags,
      });
      alert(`${movie.title} added`);
      onClose();
    } catch (err) {
      alert(err.response?.data?.message || 'Could not add');
    }
  };

  return (
    <form onSubmit={handleSave} className="mt-3 flex flex-col gap-2">
      <input
        type="number"
        min="1"
        max="10"
        placeholder="Rating (1-10)"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
        className="border rounded px-2 py-1"
      />

      <textarea
        placeholder="Note"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        className="border rounded px-2 py-1"
      />

      <div className="flex flex-wrap gap-2">
        {TAGS.map((tag) => (
          <button
            type="button"
            key={tag}
            onClick={() => toggleTag(tag)}
            className={`border rounded-full px-3 py-1 text-sm ${
              tags.includes(tag) ? 'bg-blue-600 text-white' : ''
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      <button type="submit" className="bg-blue-600 text-white py-1 rounded">
        Save
      </button>
    </form>
  );
}