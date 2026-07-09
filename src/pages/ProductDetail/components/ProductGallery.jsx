import { useState } from "react";

function ProductGallery({ product }) {

  const [selectedImage, setSelectedImage] = useState(product.images.main);

  const allImages = [product.images.main, ...product.images.gallery];

  return (
    <div className="product-gallery">
        <img
          className="main-image"
          src={selectedImage}
          alt={product.alt}
        />

        <div className="thumbnails">
          {allImages.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={product.alt}
              className={`thumbnail ${selectedImage === image ? "active" : ""}`}
              onClick={() => setSelectedImage(image)}
            />
          ))}
        </div>
    </div>
  );
}

export default ProductGallery;