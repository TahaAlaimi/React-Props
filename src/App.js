import 'bootstrap/dist/css/bootstrap.min.css';
import React from "react";
import PlayersList from "./PlayersList";
import './App.css';

function App() {
  return (
    <div className="App">
      <h1 style={{ textAlign: "center", margin: "20px" }}>FIFA Players</h1>
      <PlayersList />
    </div>
  );
}

export default App;
