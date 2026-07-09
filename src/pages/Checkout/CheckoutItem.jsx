import { useCart } from "../../context/CartContext";

function CheckoutItem({ item }) {

  const { increaseQuantity, decreaseQuantity, removeFromCart } = useCart();

  return (
    <div className="cart-item-checkout checkout-grid">

      <div className="cart-col product-col">

        <img
          src={item.images.main}
          alt={item.title}
        />

        <div className="product-info">
          <p className="product-title">
            {item.title}
          </p>

          <p className="product-variant">
            Talle: {item.size}
          </p>
        </div>

      </div>

      <div className="cart-col price-col">
        ${item.price.toLocaleString("es-AR")}
      </div>

      <div className="cart-item-qty">

        <button
          onClick={() =>
            decreaseQuantity(item.id, item.size)
          }
        >
          -
        </button>

        <span>{item.quantity}</span>

        <button
          onClick={() =>
            increaseQuantity(item.id, item.size)
          }
        >
          +
        </button>

      </div>

      <div className="cart-col subtotal-col">
        $
        {(item.price * item.quantity)
          .toLocaleString("es-AR")}
      </div>

      <div className="cart-col remove-col">
        <button
            className="cart-item-remove"
            aria-label="Eliminar producto"
            onClick={() =>
                removeFromCart(item.id, item.size)
            }
            >
            <svg
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="M3 6h18" />
                <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
                <path d="M6 6l1 14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-14" />
                <line x1="10" y1="11" x2="10" y2="18" />
                <line x1="14" y1="11" x2="14" y2="18" />
            </svg>
        </button>
      </div>

    </div>
  );
}

export default CheckoutItem;