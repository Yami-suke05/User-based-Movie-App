import { getReviewsRequest } from "../api/review.api";
import { useState, useEffect } from "react";


export default function Dashboard() {

  const [reviews, setReviews] = useState([]);

  useEffect(() => {
      getReviewsRequest().then((res) => setReviews(res.data.data));
  }, []);

    return (
    <div className="flex flex-wrap gap-4 mt-4">
      {reviews.map((review) => (
        <div key={review._id} className="w-40">
          <img src=
          {`https://image.tmdb.org/t/p/w300${review.movie.posterPath}`} 
          alt={review.movie.title} />
          <p className="font-semibold">{review.movie.title}</p>
          <p>{review.rating}</p>
        </div>
      ))}
    </div>
  );
}