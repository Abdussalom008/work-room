import axios from "axios";
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BACKEND_URL,
  withCredentials: true,
});

export const getUserProfile = async () => {
  const res = await api.get("/user/profile"); // backendda qanday endpoint bo'lsa shuni yozasan
  return res.data;
};
