import { useState } from "react";
import "./App.css";
import Programmes from "./Programmes";
import imgM6 from "/m6.png";

function App() {
  return (
    <>
      <header>
        <img src={imgM6} alt="Logo M6" />
        <h1>M6</h1>
      </header>
      <main>
        <Programmes />
      </main>
    </>
  );
}

export default App;
