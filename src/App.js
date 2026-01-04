// src/App.js
import React from "react";
import PlayersList from "./PlayersList";

function App() {
  return (
    <div className="App">
      <h1 style={{ textAlign: "center", margin: "2rem 0" }}>FIFA Players</h1>
      <PlayersList />
    </div>
  );
}

export default App;
