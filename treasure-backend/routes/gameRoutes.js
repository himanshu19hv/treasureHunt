const express = require("express");
const router = express.Router();
const gameService = require("../services/gameService.js");

// Start Game
router.post("/start", (req, res) => {
  const { playerName } = req.body;
  const gameId = gameService.createGame(playerName);

  res.json({ gameId });
});

// Resume Game
router.get("/:gameId", (req, res) => {
  const game = gameService.getGame(req.params.gameId);

  if (!game) return res.status(404).json({ error: "Not found" });

  res.json({
    gameId: game.gameId,
    playerName: game.playerName,
    turns: game.turns,
    completed: game.completed
  });
});

// Make Move
router.post("/:gameId/move", (req, res) => {
  try {
    const result = gameService.makeMove(
      req.params.gameId,
      req.body.positions
    );

    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Leaderboard
router.get("/leaderboard/top", (req, res) => {
  res.json(gameService.getLeaderboard());
});

module.exports = router;