import { useState } from "react";

import { useCart } from "../../context/CartContext";
import { useParams } from "react-router-dom";
import products from "../../data/products";

import ProductGallery from "./components/ProductGallery";
import SizeSelector from "./components/SizeSelector";

import "./ProductDetail.css";


function ProductDetail() {
  const { addToCart } = useCart();

  const [selectedSize, setSelectedSize] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const sizes = ["S", "M", "L", "XL"];

  const { id } = useParams();

  const product = products.find(
    product => product.id === Number(id)
  );

  if (!product) {
    return <h2>Producto no encontrado</h2>;
  }

  return (
    <div className="product-page">
      <div className="product-container">

        <ProductGallery product={product}/>

        <div className="product-details">
          <h1>{product.title}</h1>

          <p className="product-category">
            {product.category}
          </p>

          <p className="product-description">
            Producto de alta calidad con diseño moderno y excelente confección.
          </p>

          <p className="product-price">
            ${product.price.toLocaleString("es-AR")}
          </p>

          <SizeSelector
            sizes={sizes}
            selectedSize={selectedSize}
            setSelectedSize={setSelectedSize}
            isModalOpen={isModalOpen}
            setIsModalOpen={setIsModalOpen}
          />

          <button
            className={`btn btn-primary add-cart-btn ${ isAdded ? "added" : ""}`}
            disabled={!selectedSize || isAdded}
            onClick={() => {
              addToCart({
                ...product,
                size: selectedSize
              });

              setIsAdded(true);

              setTimeout(() => {
                setIsAdded(false);
              }, 2000);
            }}
          >
            {isAdded ? "Agregado al carrito ✓" : "Agregar al carrito"}
          </button>

        </div>

      </div>
    </div>
  );
}

export default ProductDetail;