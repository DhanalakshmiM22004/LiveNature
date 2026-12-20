import axios from 'axios';

// Local development: backend runs on http://localhost:5000
// Online (Render): the website and backend run together, so '/auth' on the same address is used.
// If your backend is on another address, set VITE_API_URL (example: https://my-backend.onrender.com/auth)
const API_BASE_URL = import.meta.env.VITE_API_URL || (import.meta.env.PROD ? '/auth' : 'http://localhost:5000/auth');

export const signup = async (fullName, email, password) => {
  const response = await axios.post(`${API_BASE_URL}/signup`, { fullName, email, password });
  return response.data;
};

export const signin = async (email, password) => {
  const response = await axios.post(`${API_BASE_URL}/signin`, { email, password });
  return response.data;
};

export const saveName = async (token, fullName) => {
  const response = await axios.patch(`${API_BASE_URL}/profile`, { fullName }, { headers: { Authorization: `Bearer ${token}` } });
  return response.data;
};

export const signout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('fullName');
  window.location.href = '/';
};
