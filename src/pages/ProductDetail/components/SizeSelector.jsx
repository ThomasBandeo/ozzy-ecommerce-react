import SizeButton from "./SizeButton";
import SizeGuideModal from "./SizeGuideModal";

function SizeSelector({
  sizes,
  selectedSize,
  setSelectedSize,
  isModalOpen,
  setIsModalOpen
}) {
  return (
    <div className="size-selector">

      <div className="size-selector-header">
        <p className="size-title">
            seleccionar talle
        </p>

        <button
            className="size-guide-link"
            type="button"
            onClick={() => setIsModalOpen(true)}
        >
            Guía de talles
        </button>
      </div>

      {isModalOpen && (
        <SizeGuideModal
          onClose={() => setIsModalOpen(false)}
        />
      )}

      <div className="sizes">
        {sizes.map(size => (
          <SizeButton
            key={size}
            size={size}
            selected={selectedSize === size}
            onSelect={setSelectedSize}
          />
        ))}
      </div>

    </div>
  );
}

export default SizeSelector;