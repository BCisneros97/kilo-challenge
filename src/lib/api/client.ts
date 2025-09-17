import axios from "axios";

const client = axios.create({
  baseURL: process.env.API_BASE_URL || "https://data.javin.io/api",
});

export default client;
