import { getReviewsRequest, deleteReviewRequest, rewatchReviewRequest } from "../api/review.api";
import { useState, useEffect } from "react";


export default function Dashboard() {

  const [reviews, setReviews] = useState([]);

  useEffect(() => {
      getReviewsRequest().then((res) => setReviews(res.data.data));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this movie from your list?')) return;

    try {
      await deleteReviewRequest(id);
      setReviews(reviews.filter((r) => r._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || 'Could not delete');
    }
  };

  const handleRewatch = async(id) => {
    if (!window.confirm('Did you watch this again?')) return;
    try{
      const res = await rewatchReviewRequest(id);
      const updated = res.data.data;
      setReviews(reviews.map((r) => (r._id === id ? updated : r))); 
    } catch (err) {
    console.log(err, err.response?.status);
    alert(err.response?.data?.message || 'Could not update');
  }  
  }
    return (
    <div className="flex flex-wrap gap-4 mt-4">
      {reviews.map((review) => (
        <div key={review._id} className="w-40">
          <img src=
          {`https://image.tmdb.org/t/p/w300${review.movie.posterPath}`} 
          alt={review.movie.title} />
          <p className="font-semibold">{review.movie.title}</p>
          <p>{review.rating}</p>
          <p>Watched {review.watchCount}x</p>
          <button
            onClick={() => {handleDelete(review._id)}}
            className="border px-3 py-1 rounded text-red-600"
          >
            Delete
          </button>  
          <button
            onClick={() => {handleRewatch(review._id)}}
          >
              Rewatch +
          </button>     
        </div>
      ))}
    </div>
  );
}