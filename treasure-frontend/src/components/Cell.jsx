import { useDispatch, useSelector } from "react-redux";
import { selectCell } from "../redux/gameSlice";

export default function Cell({ row, col }) {
  const dispatch = useDispatch();
  const { board, selected } = useSelector(state => state.game);

  const key = `${row}-${col}`;
  const data = board[key];
  const isSelected = selected.some(
    c => c.row === row && c.col === col
  );

  let content = "?";

  if (data) {
    content = data.isTreasure ? "💎" : data.distance;
  } else if (isSelected) {
    content = "✓";
  }

  return (
    <div
      onClick={() => dispatch(selectCell({ row, col }))}
      style={{
        width: "60px",
        height: "60px",
        border: "1px solid black",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        cursor: "pointer",
        background: isSelected ? "#ddd" : "#fff"
      }}
    >
      {content}
    </div>
  );
}