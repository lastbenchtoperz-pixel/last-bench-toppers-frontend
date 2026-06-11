import axios from "axios";
import { API_URL } from "../config";

export const getSummary = async (subject) => {
  return await axios.get(
    `${API_URL}/api/notes/summary/${subject}`
  );
};