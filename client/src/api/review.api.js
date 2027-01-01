import api from "./axios";

export const getReviewsRequest = () => 
    api.get('/reviews');

export const addReviewRequest = (data) => {
    api.post('/reviews');
}

export const deleteReviewRequest = (id) => 
    api.delete(`/reviews/${id}`);