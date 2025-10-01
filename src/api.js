import axios from "axios";

export const api = axios.create({
  baseURL: "https://springboot-todoapp-1k00.onrender.com", // 
  withCredentials: true, // ✅ send JWT cookie
});