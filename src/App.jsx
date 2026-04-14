import { useState } from "react";
import "./App.css";

export default function App() {
  const [alpha, setAlpha] = useState(0.7);
  const [collapsed, setCollapsed] = useState(null); // null | "measuring" | 0 | 1

  const beta = Math.sqrt(1 - alpha * alpha);
  const p0 = alpha * alpha;
  const p1 = beta * beta;

  const handleMeasure = () => {
    setCollapsed("measuring");

    setTimeout(() => {
      const rand = Math.random();
      const result = rand < p0 ? 0 : 1;
      setCollapsed(result);
    }, 700);
  };

  const handleReset = () => {
    setCollapsed(null);
  };

  const getHeight = (prob, state) => {
    if (collapsed === "measuring") return `${Math.random() * 100}%`;
    if (collapsed === null) return `${prob * 100}%`;
    return collapsed === state ? "100%" : "0%";
  };

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">Quantum Superposition</h1>

        <p className="status">
          {collapsed === null && "Qubit is in superposition"}
          {collapsed === "measuring" && "Measuring..."}
          {collapsed === 0 && "Collapsed to |0⟩"}
          {collapsed === 1 && "Collapsed to |1⟩"}
        </p>

        <div className="slider-section">
          <label>α (alpha): {alpha.toFixed(2)}</label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={alpha}
            onChange={(e) => {
              setAlpha(parseFloat(e.target.value));
              setCollapsed(null);
            }}
          />
        </div>

        <div className="bars">
          <div className="bar-container">
            <div
              className="bar zero"
              style={{ height: getHeight(p0, 0) }}
            ></div>
            <p>|0⟩ ({p0.toFixed(2)})</p>
          </div>

          <div className="bar-container">
            <div
              className="bar one"
              style={{ height: getHeight(p1, 1) }}
            ></div>
            <p>|1⟩ ({p1.toFixed(2)})</p>
          </div>
        </div>

        <div className="buttons">
          <button onClick={handleMeasure}>Measure</button>
          <button className="reset" onClick={handleReset}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}