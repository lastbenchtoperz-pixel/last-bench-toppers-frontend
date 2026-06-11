import axios from "axios";
import { API_URL } from "../config";

const API = `${API_URL}/api/auth`;

export const loginUser = async (data) => {
  return await axios.post(`${API}/login`, data);
};

export const registerUser = async (data) => {
  return await axios.post(`${API}/register`, data);
};