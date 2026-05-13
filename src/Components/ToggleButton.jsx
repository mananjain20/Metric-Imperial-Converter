function ToggleButton({ mode, onModeChange }) {
    return (
        <div className="toggle-group">
            <button
                className={mode === "celToFah" ? "toggle-btn active" : "toggle-btn"}
                onClick={() => onModeChange("celToFah")}
            >
                °C to °F
            </button>
            <button
                className={mode === "kmToMi" ? "toggle-btn active" : "toggle-btn"}
                onClick={() => onModeChange("kmToMi")}
            >
                KM to Miles
            </button>
        </div>
    );
}

export default ToggleButton;
