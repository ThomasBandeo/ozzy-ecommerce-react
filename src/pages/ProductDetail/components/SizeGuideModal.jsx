function SizeGuideModal({ onClose }) {
  return (
    <div className="size-guide-modal">
      <div className="size-guide-content">

        <button
            className="close-modal"
            onClick={onClose}
        >
          ✕
        </button>

        <img
            src="/assets/images/modal/talles.png"
            alt="Guía de talles"
            className="size-guide-image"
        />

      </div>
    </div>
  );
}

export default SizeGuideModal;
