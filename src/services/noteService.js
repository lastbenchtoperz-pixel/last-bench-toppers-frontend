import axios from "axios";
import { API_URL } from "../config";

const API = `${API_URL}/api/notes`;

export const getNotes = async () => {
  return await axios.get(API);
};