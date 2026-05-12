import { useState } from "react";
import ToggleButton from "./ToggleButton";
import ConverterInput from "./ConverterInput";
import Result from "./Result";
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
