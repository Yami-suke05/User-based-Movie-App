import api from './axios.js';

export const loginRequest = (email, password) =>
  api.post('/auth/login', { email, password });

export const registerRequest = (username, email, password) =>
  api.post('/auth/register', { username, email, password });

export const getMeRequest = () => 
  api.get('/auth/getMe');

