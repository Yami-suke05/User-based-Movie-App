import api from "./axios";

export const searchMoviesRequest = (query) => {
    return api.get('/movies/search', { params: { query } });
};