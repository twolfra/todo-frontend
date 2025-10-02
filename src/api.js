import axios from "axios";

console.log("API base URL:", import.meta.env.VITE_API_URL); // 👈 add here

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL, 
  withCredentials: true, // ✅ send JWT cookie
});