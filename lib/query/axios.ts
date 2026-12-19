import axios from "axios";

const instance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL as string,
  timeout: 5000, // Set a timeout for requests (in milliseconds)
  headers: {
    "Content-Type": "application/json", // Set default headers for requests
    Accept: "application/json",
  },
});
