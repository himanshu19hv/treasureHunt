
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000"
});

export const startGame = (playerName) =>
  API.post("/game/start", { playerName });

export const makeMove = (gameId, positions) =>
  API.post(`/game/${gameId}/move`, { positions });

export const getLeaderboard = () =>
  API.get("/game/leaderboard/top");

export const getGame = (gameId) =>
  API.get(`/game/${gameId}`);