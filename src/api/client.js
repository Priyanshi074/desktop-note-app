import axios from "axios";
import { io } from "socket.io-client";

const API_BASE = import.meta.env.VITE_API_BASE || "";
export const api = axios.create({ baseURL: API_BASE });

export function attachAuth(token) {
  api.interceptors.request.use((cfg) => {
    if (token) cfg.headers.Authorization = `Bearer ${token}`;
    return cfg;
  });
}

export const socket = io(API_BASE, { autoConnect: false });
