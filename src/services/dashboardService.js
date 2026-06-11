import axios from "axios";
import { API_URL } from "../config";

export const getStats = async () => {
  return await axios.get(
    `${API_URL}/api/dashboard/stats`
  );
};