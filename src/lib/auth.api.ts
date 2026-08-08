// lib/auth.api.ts
interface loginData {
  email: string;
  password: string;
}

interface registerData {
  name: string;
  email: string;
  password: string;
  // role: "buyer" | "seller";
}
import api from "./api";

export const loginUser = (data: loginData) => api.post("/auth/login", data);

export const registerUser = (data: registerData) =>
  api.post("/auth/register", data);

export const getMe = () => api.get("/auth/me");

export const logoutUser = () => api.get("/auth/logout");

export const refreshToken = () => api.get("/auth/refresh");
