import axios from "axios";

export const api = axios.create({
  baseURL: "/",          // let Vite proxy handle it
  withCredentials: true, // ensures cookies (JWT) are sent
});
