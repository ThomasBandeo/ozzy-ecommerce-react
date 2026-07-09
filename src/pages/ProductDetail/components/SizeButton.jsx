function SizeButton({ size, selected, onSelect }) {
  return (
    <button
      className={`size-btn ${selected ? "active" : ""}`}
      onClick={() => onSelect(size)}
    >
      {size}
    </button>
  );
}

export default SizeButton;