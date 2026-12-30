import { useState } from "react";
import { addReviewRequest } from "../api/review.api";

export default function ReviewForm({movie, onClose}) {
    const [rating, setRating] = useState('');
    const [note, setNote] = useState('');
    const [tags]
}