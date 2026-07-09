import { Link } from "react-router-dom";
import './ProductCard.css';

function ProductCard({ product }) {
  return (
    <Link
        to={`/product/${product.id}`}
        className="product-link"
        onClick={() => window.scrollTo(0, 0)}
    >
      <article
        className="product-card"
        data-id={product.id}
      >
        <div className="product-image">
          <img
            loading="lazy"
            src={product.images.main}
            alt={product.alt}
          />
        </div>

        <div className="product-info">
          <h3>{product.title}</h3>

          {product.badge && (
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