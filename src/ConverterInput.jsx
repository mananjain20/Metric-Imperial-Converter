function ConverterInput({ value, onChange }) {
    return (
        <input
            type="number"
            placeholder="Enter a number"
            value={value}
            onChange={onChange}
        />
    );
}

export default ConverterInput;
