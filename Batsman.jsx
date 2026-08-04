import { useState } from "react";
import "./src/App.css";

export default function Batsman() {
  const [runs, setRuns] = useState(0);
  const [singles, setSingles] = useState(0);
  const [fours, setFours] = useState(0);
  const [sixes, setSixes] = useState(0);

  const updateSingles = () => {
    const updateRuns = runs + 1;
    const updateSingles = singles + 1;
    setSingles(updateSingles)
    setRuns(updateRuns);
  };
  const updateFour = () => {
    const updateRuns = runs + 4;
    const updateFours= fours+1;
    setFours(updateFours)
    setRuns(updateRuns);
  };
  const updateSix = () => {
    const updateRuns = runs + 6;
    const updateSixes= sixes+1;
    setSixes(updateSixes);
    setRuns(updateRuns);
  };

  return (
    <div className="batsman">
      <h3>Player Name: Ridwan Ahmed</h3>
      <h1>Runs: {runs} </h1>
      <p>Singles: {singles}</p>
      <p>Fours: {fours}</p>
      <p>Sixes: {sixes} </p>
      <button onClick={updateSingles}>Singles</button>
      <br />
      <button onClick={updateFour}>Four</button>
      <br />
      <button onClick={updateSix}>Six</button>
    </div>
  );
}
