import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import StartScreen from "./components/StartScreen";
import GameBoard from "./components/GameBoard";
import Leaderboard from "./components/LeaderBoard";
import { resumeGameThunk } from "./redux/gameThunks";

function App() {
  const dispatch = useDispatch();
  const { gameId, completed } = useSelector(state => state.game);

  useEffect(() => {
    const savedGame = localStorage.getItem("gameId");
    if (savedGame) {
      dispatch(resumeGameThunk(savedGame));
    }
  }, []);

  if (!gameId) return <StartScreen />;
  if (completed) return <Leaderboard />;

  return <GameBoard />;
}

export default App;