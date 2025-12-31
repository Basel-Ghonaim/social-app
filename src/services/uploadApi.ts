import axios from "axios";
import { api } from "./api";

export const uploadApi = axios.create({
  ...api.defaults,
  headers: {
    "Content-Type": "multipart/form-data",
  },
});
