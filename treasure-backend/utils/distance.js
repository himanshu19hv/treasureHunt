function getDistance(p1, p2) {
  return Math.abs(p1.row - p2.row) + Math.abs(p1.col - p2.col);
}

function getMinDistance(pos, treasures) {
  let min = Infinity;
  for (let t of treasures) {
    min = Math.min(min, getDistance(pos, t));
  }
  return min;
}

module.exports = { getMinDistance };