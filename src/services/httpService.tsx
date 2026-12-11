import axios from "axios";

const baseURL = import.meta.env.VITE_BASE_URL;
const timeout = Number(import.meta.env.VITE_TIMEOUT ?? 5000);

if (!baseURL) {
    throw new Error("VITE_BASE_URL is not defined in .env");
}

export const http = axios.create({
    baseURL,
    timeout,
    headers: {
        "Content-Type": "application/json",
    },
});