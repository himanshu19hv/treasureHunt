import { useDispatch } from "react-redux";
import { useState } from "react";
import { startGameThunk } from "../redux/gameThunks";

export default function StartScreen() {
  const dispatch = useDispatch();
  const [name, setName] = useState("");

  const handleStart = () => {
    if (!name) return alert("Enter name");
    dispatch(startGameThunk(name));
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Treasure Hunt</h1>
      <input
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Enter name"
      />
      <br /><br />
      <button onClick={handleStart}>Start</button>
    </div>
  );
}