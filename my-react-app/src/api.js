import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5001/api", // use 5001 now
});

export default API;
