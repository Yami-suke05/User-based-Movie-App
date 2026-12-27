import api from "./axios";

export const getReviewsRequest = () => 
    api.get('/reviews')
