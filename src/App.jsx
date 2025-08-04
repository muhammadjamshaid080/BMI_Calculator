import { useState } from "react";
import "./App.css";

function App() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [message, setMessage] = useState("");
  const [color, setColor] = useState("");

  const calcBmi = (e) => {
    e.preventDefault();

    const w = parseFloat(weight);
    const h = parseFloat(height);

    if (!w || !h || w <= 0 || h <= 0) {
      alert("Please enter valid weight and height");
      return;
    }

    const bmiValue = (w / (h * h)) * 703;
    const rounded = bmiValue.toFixed(1);
    setBmi(rounded);

    if (bmiValue < 18.5) {
      setMessage("😟 You are underweight");
      setColor("orange");
    } else if (bmiValue >= 18.5 && bmiValue <= 24.9) {
      setMessage("😊 You are in a healthy range");
      setColor("green");
    } else if (bmiValue >= 25 && bmiValue <= 29.9) {
      setMessage("😐 You are slightly overweight");
      setColor("#ffaa00");
    } else {
      setMessage("😥 You are overweight (Obese)");
      setColor("red");
    }
  };

  const reload = () => {
    setWeight("");
    setHeight("");
    setBmi(null);
    setMessage("");
    setColor("");
  };

  return (
    <div className="App">
      <div className="container">
        <h1>BMI Calculator</h1>
        <form onSubmit={calcBmi}>
          <div>
            <label>Weight (lbs)</label>
            <input
              type="number"
              placeholder="Enter weight"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
          </div>
          <div>
            <label>Height (inches)</label>
            <input
              type="number"
              placeholder="Enter height"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
            />
          </div>
          <div>
            <button className="btn" type="submit">
              Calculate
            </button>
            <button className="btn btn-outline" type="button" onClick={reload}>
              Reload
            </button>
          </div>

          {bmi && (
            <div className="result">
              <h3>Your BMI is: <span style={{ color }}>{bmi}</span></h3>
              <p style={{ color, fontWeight: "bold" }}>{message}</p>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

export default App;
