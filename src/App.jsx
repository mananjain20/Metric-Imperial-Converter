import { useState } from "react";
import ToggleButton from "./Components/ToggleButton";
import ConverterInput from "./Components/ConverterInput.jsx";
import Result from "./Components/Result.jsx";
import "./App.css";

function App() {
  const [mode, setMode] = useState("celToFah");
  const [input, setInput] = useState("");

  function changeMode(newMode) {
    setMode(newMode);
    setInput("");
  }

  return (
    <div className="app">
      <h1>Unit Converter</h1>
      <ToggleButton mode={mode} onModeChange={changeMode} />
      <ConverterInput value={input} onChange={(e) => setInput(e.target.value)} />
      <Result input={input} mode={mode} />
    </div>
  );
}

export default App;
