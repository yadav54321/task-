import axios from "axios";

// Change baseURL if your backend runs on another port
const API = axios.create({
  baseURL: process.env.REACT_APP_API || "http://localhost:5000/api",
});

// Automatically add token to requests
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default API;
