import { getReviewsRequest } from "../api/review.api";
import { useState, useEffect } from "react";


export default function Dashboard() {

  const [reviews, setReviews] = useState([]);

  useEffect(() => {
      getReviewsRequest().then((res) => setReviews(res.data.data));
  }, []);

    return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      {reviews.map((review) => (
        <p key={review._id}>{review.movie.title}</p>
      ))}
    </div>
  );
}see