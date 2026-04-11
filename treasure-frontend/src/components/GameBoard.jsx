import { useDispatch, useSelector } from "react-redux";
import { selectCell } from "../redux/gameSlice";
import { moveThunk } from "../redux/gameThunks";
import Cell from "./Cell";

export default function GameBoard() {
  const dispatch = useDispatch();
  const { gameId, board, selected, turns } = useSelector(
    state => state.game
  );

  const submitMove = () => {
    if (selected.length === 0) return;

    dispatch(moveThunk({ gameId, positions: selected }));
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Turns: {turns}</h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(5, 60px)",
        gap: "10px",
        justifyContent: "center"
      }}>
        {[...Array(5)].map((_, row) =>
          [...Array(5)].map((_, col) => (
            <Cell key={`${row}-${col}`} row={row} col={col} />
          ))
        )}
      </div>

      <br />
      <button onClick={submitMove}>Submit Move</button>
    </div>
  );
}