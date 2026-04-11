import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchLeaderboardThunk } from "../redux/gameThunks";

export default function Leaderboard() {
  const dispatch = useDispatch();
  const leaderboard = useSelector(state => state.game.leaderboard);

  useEffect(() => {
    dispatch(fetchLeaderboardThunk());
  }, []);

  return (
    <div style={{ textAlign: "center" }}>
      <h1>🏆 Leaderboard</h1>
      {leaderboard.map((p, i) => (
        <div key={i}>
          {i + 1}. {p.playerName} - {p.turns}
        </div>
      ))}
    </div>
  );
}