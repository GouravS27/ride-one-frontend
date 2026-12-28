import axios from "axios";
import store from "../redux/store"; // adjust if your store file is elsewhere

const axiosApi = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: true,
});

// add the token to every request
axiosApi.interceptors.request.use((config) => {
  const token = store.getState().auth.accessToken;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default axiosApi;