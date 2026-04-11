const { v4: uuidv4 } = require("uuid");
const Game = require("../models/game");
const { getMinDistance } = require("../utils/distance.js");

const games = new Map();
const leaderboard = [];

function generateTreasures() {
  const set = new Set();
  while (set.size < 3) {
    const row = Math.floor(Math.random() * 5);
    const col = Math.floor(Math.random() * 5);
    set.add(`${row}-${col}`);
  }
  return [...set].map(s => {
    const [row, col] = s.split("-").map(Number);
    return { row, col };
  });
}

function createGame(playerName) {
  const gameId = uuidv4();
  const treasures = generateTreasures();

  const game = new Game(gameId, playerName, treasures);
  games.set(gameId, game);

  return gameId;
}

function getGame(gameId) {
  return games.get(gameId);
}

function makeMove(gameId, positions) {
  const game = games.get(gameId);
  if (!game) throw new Error("Game not found");

  if (game.completed) throw new Error("Game already finished");

  if (positions.length > 3) throw new Error("Max 3 moves allowed");

  game.turns++;

  const results = [];

  for (let pos of positions) {
    const key = `${pos.row}-${pos.col}`;

    if (game.revealed.has(key)) {
      results.push({ ...pos, alreadyRevealed: true });
      continue;
    }

    game.revealed.add(key);

    const isTreasure = game.treasures.some(
      t => t.row === pos.row && t.col === pos.col
    );

    if (isTreasure) {
      game.foundTreasures.add(key);

      results.push({
        ...pos,
        isTreasure: true
      });
    } else {
      const distance = getMinDistance(pos, game.treasures);

      results.push({
        ...pos,
        isTreasure: false,
        distance
      });
    }
  }

  // Check completion
  if (game.foundTreasures.size === 3) {
    game.completed = true;

    leaderboard.push({
      playerName: game.playerName,
      turns: game.turns
    });

    leaderboard.sort((a, b) => a.turns - b.turns);
  }

  return {
    results,
    turns: game.turns,
    gameCompleted: game.completed
  };
}

function getLeaderboard() {
  return leaderboard.slice(0, 10);
}

module.exports = {
  createGame,
  getGame,
  makeMove,
  getLeaderboard
};