function Result({ input, mode }) {
    const num = parseFloat(input);
    const valid = input !== "" && !isNaN(num);

    if (mode === "celToFah") {
        const result = valid ? ((num * 9) / 5 + 32).toFixed(2) : "—";
        return (
            <div className="result-card">
                <p className="formula"><b>Formula:</b> °F = (°C × 9/5) + 32</p>
                <p className="result-value">{valid ? `${num} °C = ${result} °F` : "Enter a number above"}</p>
            </div>
        );
    }

    const result = valid ? (num * 0.621371).toFixed(2) : "—";
    return (
        <div className="result-card">
            <p className="formula"><b>Formula:</b> Miles = KM × 0.621371</p>
            <p className="result-value">{valid ? `${num} km = ${result} mi` : "Enter a number above"}</p>
        </div>
    );
}

export default Result;
