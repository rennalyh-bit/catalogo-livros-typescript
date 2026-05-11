import axios from "axios";

export const API_URL =
  "https://6a01b5da36fb6ad04de1881f.mockapi.io/livros";

export const api = axios.create({
  baseURL: API_URL,
});