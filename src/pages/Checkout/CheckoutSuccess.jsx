import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { formatUserName } from "../../utils/formatUserName";

import "./CheckoutSuccess.css";

function CheckoutSuccess() {
  const navigate = useNavigate();
  const order = JSON.parse(localStorage.getItem("lastOrder"));

  useEffect(() => {
    // Redireccion de seguridad si intentan entrar directo a la URL sin comprar
    if (!order) {
      navigate("/", { replace: true });
      return;
    }

    //limpia el storage de la orden SOLO cuando el usuario se va de la pantalla
    return () => {
      localStorage.removeItem("lastOrder");
    };
  }, [order, navigate]);

  if (!order) return null;

  return (
    <div className="checkout-success-page">
      <div className="success-content-box">
        
        {/* CHECK VERDE */}
        <div className="success-icon">✓</div>

        <h1>
          {order?.customerName
            ? `Gracias por tu compra, ${formatUserName(order.customerName)} 🎉`
            : "Gracias por tu compra 🎉"}
        </h1>

        <p className="success-subtitle">
          Tu pedido fue confirmado correctamente.
        </p>

        <div className="success-order-details">
          <p>
            <span>Pedido</span>
            <strong>{order?.id || "N/A"}</strong>
          </p>
          <p>
            <span>Fecha</span>
            <strong>{order?.date || "N/A"}</strong>
          </p>
          <p className="success-total-row">
            <span>Total</span>
            <strong>
              {order?.total 
                ? `$${order.total.toLocaleString("es-AR")}` 
                : "$0"}
            </strong>
          </p>
        </div>

        <Link to="/" className="btn btn-primary success-home-btn">
          Volver al inicio
        </Link>

      </div>
    </div>
  );
}

export default CheckoutSuccess;