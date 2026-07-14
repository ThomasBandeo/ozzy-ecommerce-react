import { Link } from "react-router-dom";
import './ProductCard.css';

function ProductCard({ product }) {
  // Evaluamos si el producto NO esta disponible
  const isOutOfStock = product.available === false;
  
  return (
    <Link
        to={`/product/${product.id}`}
        className={`product-link ${isOutOfStock ? 'out-of-stock-link' : ''}`}
        onClick={(e) => {
          if (isOutOfStock) {
            e.preventDefault(); // Evita que React Router navegue si no hay stock
          } else {
            window.scrollTo(0, 0);
          }
        }}
    >
      <article
        className={`product-card ${isOutOfStock ? 'out-of-stock' : ''}`}
        data-id={product.id}
      >
        <div className="product-image">
          
          {isOutOfStock && <span className="no-stock-badge">Sin Stock</span>}

          <img
            loading="lazy"
            src={product.images.main}
            alt={product.alt}
          />
        </div>

        <div className="product-info">
          <h3>{product.title}</h3>

          {product.badge && !isOutOfStock && (
            <p className="badge">{product.badge}</p>
          )}

          <span className="price">
            ${product.price.toLocaleString('es-AR')}
          </span>
        </div>
      </article>
    </Link>
  );
}

export default ProductCard;