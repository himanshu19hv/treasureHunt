// src/app/store.js
import { configureStore } from "@reduxjs/toolkit";
import gameReducer, { initialState as gameInitialState } from "./redux/gameSlice";

const loadGameState = () => {
  try {
    const raw = localStorage.getItem("gameState");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const persistedGameState = loadGameState();

export const store = configureStore({
  reducer: {
    game: gameReducer
  },
  preloadedState: {
    game: persistedGameState
      ? { ...gameInitialState, ...persistedGameState }
      : gameInitialState
  }
});