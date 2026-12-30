import api from "./axios";

export const getReviewsRequest = () => 
    api.get('/reviews');

export const addReviewRequest = (data) => {
    api.post('/reviews');
}
