import axios from "axios";

export const api = axios.create({
  baseURL: "/api", // ✅ all requests go through Nginx proxy
  withCredentials: true, // ✅ send JWT cookie
});