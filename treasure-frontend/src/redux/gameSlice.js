// features/game/gameSlice.js
import { createSlice } from "@reduxjs/toolkit";
import { startGameThunk, moveThunk, fetchLeaderboardThunk, resumeGameThunk } from "./gameThunks";

export const initialState = {
  gameId: null,
  board: {},
  selected: [],
  turns: 0,
  completed: false,
  leaderboard: [],
  status: "idle"
};

const gameSlice = createSlice({
  name: "game",
  initialState,
  reducers: {
    selectCell: (state, action) => {
      const { row, col } = action.payload;
      const key = `${row}-${col}`;

      if (state.board[key]) return;
      if (state.selected.length >= 3) return;

      const exists = state.selected.find(
        c => c.row === row && c.col === col
      );
      if (exists) return;

      state.selected.push({ row, col });
    },
    clearSelection: (state) => {
      state.selected = [];
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(startGameThunk.fulfilled, (state, action) => {
        state.gameId = action.payload;
      })
      .addCase(moveThunk.fulfilled, (state, action) => {
        const { results, turns, gameCompleted } = action.payload;

        results.forEach(cell => {
          const key = `${cell.row}-${cell.col}`;
          state.board[key] = cell;
        });

        state.turns = turns;
        state.selected = [];

        if (gameCompleted) {
          state.completed = true;
          localStorage.removeItem("gameId");
          localStorage.removeItem("gameState");
        }
      })
      .addCase(fetchLeaderboardThunk.fulfilled, (state, action) => {
        state.leaderboard = action.payload;
      })
      .addCase(resumeGameThunk.fulfilled, (state, action) => {
        const { gameId, turns, completed } = action.payload;
        state.gameId = gameId;
        state.turns = turns;
        state.completed = completed;
      });
  }
});

export const { selectCell, clearSelection } = gameSlice.actions;
export default gameSlice.reducer;