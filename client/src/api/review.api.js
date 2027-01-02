import api from "./axios";

export const getReviewsRequest = () => 
    api.get('/reviews');

export const addReviewRequest = (data) => {
    api.post('/reviews', data);
}

export const deleteReviewRequest = (id) => 
    api.delete(`/reviews/${id}`);

export const rewatchReviewRequest = (id) => api.patch(`/reviews/${id}/rewatch`);