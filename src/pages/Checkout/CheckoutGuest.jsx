import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { calcularTotalPrice } from "../../services/cartService";
import { crearOrden } from "../../services/orderService";

import "./CheckoutGuest.css";

function CheckoutGuest() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();
  const total = calcularTotalPrice(cart);

  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);

    crearOrden(total, data);

    clearCart();
    navigate("/checkout/success");
  }

  return (
    <main className="checkout-page-split">
      
      {/* COLUMNA IZQUIERDA: FORMULARIO MODERNIZADO */}
      <section className="checkout-form-column">
        <div className="checkout-form-inner">
          
          <div className="auth-brand-logo">
            <Link to="/">OZZY</Link>
          </div>

          <h1>Finalizar compra</h1>
          <p className="checkout-subtitle">
            Completá tus datos para continuar como invitado
          </p>

          <form className="guest-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group-modern">
                <input type="text" id="name" name="name" placeholder="Nombre" required />
              </div>
              <div className="form-group-modern">
                <input type="text" id="lastname" name="lastname" placeholder="Apellido" required />
              </div>
            </div>

            <div className="form-group-modern">
              <input type="email" id="email" name="email" placeholder="Email (ejemplo@mail.com)" required />
            </div>

            <div className="form-group-modern">
              <input type="text" id="address" name="address" placeholder="Dirección (Calle y número)" required />
            </div>

            <div className="form-row">
              <div className="form-group-modern">
                <input type="text" id="postalCode" name="postalCode" placeholder="Código postal" required />
              </div>
              <div className="form-group-modern">
                <input type="text" id="city" name="city" placeholder="Ciudad" required />
              </div>
            </div>

            <button type="submit" className="btn-submit-auth">
              Confirmar compra
            </button>
          </form>

        </div>
      </section>

      {/* COLUMNA DERECHA: RESUMEN DE COMPRA (INTACTA) */}
      <section className="checkout-summary-column">
        <div className="summary-inner">
          <h3>Resumen del pedido</h3>
          
          <div className="summary-products-list">
            {cart.map((item, index) => (
              <div key={`${item.id}-${index}`} className="summary-product-item">
                <div className="product-item-left">
                  <img 
                    src={item.images?.main || "/assets/images/placeholder.png"} 
                    alt={item.title} 
                  />
                  <div>
                    <h4>{item.title}</h4>
                    <p>Cant: {item.quantity}</p>
                  </div>
                </div>
                <span className="product-item-price">
                  ${item.price * item.quantity}
                </span>
              </div>
            ))}
          </div>

          <div className="summary-totals-box">
            <div className="summary-line">
              <span>Subtotal</span>
              <span>${total.toLocaleString("es-AR")}</span>
            </div>
            <div className="summary-line">
              <span>Envío</span>
              <span className="shipping-free">Gratis</span>
            </div>
            <div className="summary-line total-line">
              <span>Total a pagar</span>
              <strong>${total.toLocaleString("es-AR")}</strong>
            </div>
          </div>

        </div>
      </section>

    </main>
  );
}

export default CheckoutGuest;