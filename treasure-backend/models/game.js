class Game {
  constructor(gameId, playerName, treasures) {
    this.gameId = gameId;
    this.playerName = playerName;
    this.treasures = treasures; // [{row, col}]
    this.revealed = new Set(); // "row-col"
    this.turns = 0;
    this.completed = false;
    this.foundTreasures = new Set();
  }
}

module.exports = Game;