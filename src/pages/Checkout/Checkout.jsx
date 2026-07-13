import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { useCheckout } from "../../context/CheckoutContext";

import { calcularTotalPrice } from "../../services/cartService";
import { crearOrden } from "../../services/orderService";

import CheckoutItem from "./CheckoutItem";

import { formatUserName } from "../../utils/formatUserName";

import {
  getProvincias,
  getLocalidades,
  calcularCostoEnvio,
} from "../../services/shippingService";

import "./Checkout.css";

function Checkout() {
  const { cart, clearCart } = useCart();
  const { user } = useAuth();

  // 2. Traemos los estados globales y la función de limpieza
  const {
    provincia: provinciaSeleccionada,
    setProvincia: setProvinciaSeleccionada,
    localidad: localidadSeleccionada,
    setLocalidad: setLocalidadSeleccionada,
    costoEnvio,
    setCostoEnvio,
    limpiarCheckout
  } = useCheckout();

  const navigate = useNavigate();

  const total = calcularTotalPrice(cart);

  const [provincias, setProvincias] = useState([]);
  const [localidades, setLocalidades] = useState([]);
  const [isLoadingLocalidades, setIsLoadingLocalidades] = useState(false);

  // Bandera global para controlar el estado de los botones de acción
  const isShippingSelected = provinciaSeleccionada && localidadSeleccionada;

  // ===========================
  // CARGAR PROVINCIAS
  // ===========================
  useEffect(() => {
    async function cargarProvincias() {
      try {
        const listaProvincias = await getProvincias();
        setProvincias(listaProvincias);
      } catch (error) {
        console.error("Error al cargar provincias:", error);
      }
    }

    cargarProvincias();
  }, []);

  // ===========================
  // CARGAR LOCALIDADES
  // ===========================
  useEffect(() => {
    if (!provinciaSeleccionada) {
      setLocalidades([]);
      return;
    }

    async function cargarLocalidades() {
      setIsLoadingLocalidades(true);

      try {
        const listaLocalidades = await getLocalidades(
          provinciaSeleccionada
        );

        setLocalidades(listaLocalidades);
      } catch (error) {
        console.error("Error al cargar localidades:", error);
      } finally {
        setIsLoadingLocalidades(false);
      }
    }

    cargarLocalidades();
  }, [provinciaSeleccionada]);

  // ===========================
  // CALCULAR ENVÍO
  // ===========================
  useEffect(() => {
    if (!localidadSeleccionada) {
      setCostoEnvio(0);
      return;
    }

    setCostoEnvio(
      calcularCostoEnvio(provinciaSeleccionada)
    );
  }, [provinciaSeleccionada, localidadSeleccionada]);

  function handleMemberCheckout() {
    if (!isShippingSelected) return;

    crearOrden(total + costoEnvio, user);

    clearCart();
    limpiarCheckout();

    navigate("/checkout/success");
  }

  return (
    <div className="checkout-page-wrapper">
      <header className="checkout-minimal-nav">
        <Link
          to="/"
          className="checkout-brand-logo"
        >
          OZZY
        </Link>
      </header>

      <main className="checkout-page">
        {cart.length === 0 ? (
          <div className="cart-empty-state">
            <svg
              className="empty-cart-icon"
              width="44"
              height="44"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.25"
            >
              <path
                d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4H6z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M3 6h18M16 10a4 4 0 01-8 0"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <h3>Tu carrito está vacío</h3>

            <p>
              No tenés productos seleccionados para finalizar la compra.
            </p>

            <Link
              to="/"
              className="btn btn-primary empty-cart-btn"
            >
              Volver a la tienda
            </Link>
          </div>
        ) : (
          <div className="checkout-container">
            {/* CARRITO */}
            <div className="checkout-cart">
              <div className="checkout-header checkout-grid">
                <span>Producto</span>
                <span>Precio</span>
                <span>Cantidad</span>
                <span>Subtotal</span>
                <span></span>
              </div>

              <section className="section-cart">
                {cart.map((item) => (
                  <CheckoutItem
                    key={`${item.id}-${item.size}`}
                    item={item}
                  />
                ))}
              </section>
            </div>

            {/* RESUMEN */}
            <section className="shopping-summary">
              <div className="summary-box">
                <h2>Resumen de compra</h2>

                {user && (
                  <div className="member-session-badge">
                    <span>
                      Sesión iniciada:
                      <strong>
                        {" "}
                        {formatUserName(user.name)}
                      </strong>
                    </span>
                  </div>
                )}

                <div className="shipping-box">
                  <h3>🚚 Destino del envío</h3>

                  <div className="shipping-form-dropdowns">
                    <div className="select-group">
                      <select
                        value={provinciaSeleccionada}
                        onChange={(e) => {
                          setProvinciaSeleccionada(e.target.value);
                          setLocalidadSeleccionada(""); // Reinicia la localidad elegida si cambia la provincia
                        }}
                        className="shipping-select"
                      >
                        <option value="">
                          Seleccioná una provincia
                        </option>

                        {provincias.map((prov) => (
                          <option
                            key={prov.id}
                            value={prov.nombre}
                          >
                            {prov.nombre}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="select-group">
                      <select
                        value={localidadSeleccionada}
                        onChange={(e) =>
                          setLocalidadSeleccionada(e.target.value)
                        }
                        className="shipping-select"
                        disabled={!provinciaSeleccionada || isLoadingLocalidades }
                      >
                        <option value="">
                          {isLoadingLocalidades
                            ? "Cargando localidades..."
                            : "Seleccioná una localidad"}
                        </option>

                        {localidades.map((loc) => (
                          <option
                            key={loc.id}
                            value={loc.nombre}
                          >
                            {loc.nombre}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="summary-totals">
                  <div className="summary-totals-div">
                    <p>Subtotal</p>

                    <p className="subtotal-price">
                      ${total.toLocaleString("es-AR")}
                    </p>
                  </div>

                  <div className="summary-totals-div">
                    <p>
                      {localidadSeleccionada
                        ? `Envío a ${localidadSeleccionada}`
                        : "Envío estimado. Seleccioná tu destino."}
                    </p>

                    <p className="shipping-price">
                      {localidadSeleccionada
                        ? `$${costoEnvio.toLocaleString("es-AR")}`
                        : "--"}
                    </p>
                  </div>

                  <div className="summary-totals-div total">
                    <p>Total</p>

                    <p className="total-price">
                      ${(total + costoEnvio).toLocaleString("es-AR")}
                    </p>
                  </div>
                </div>
              </div>

              <div className="summary-actions">
                {user ? (
                  <button
                    className="btn btn-primary"
                    onClick={handleMemberCheckout}
                    disabled={!isShippingSelected} // Bloquea la compra si no seleccionó destino
                  >
                    Confirmar compra
                  </button>
                ) : (
                  <>
                    <Link
                      to="/login"
                      state={{ from: "/checkout" }}
                      className={`btn btn-primary btn-member ${!isShippingSelected ? 'disabled-link' : ''}`}
                      onClick={(e) => !isShippingSelected && e.preventDefault()} // Evita ir a login sin destino
                    >
                      Comprar como miembro
                    </Link>

                    <Link
                      to="/checkout/guest"
                      className={`btn btn-secondary btn-guest ${!isShippingSelected ? 'disabled-link' : ''}`}
                      onClick={(e) => !isShippingSelected && e.preventDefault()} // Evita ir a guest sin destino
                    >
                      Comprar como invitado
                    </Link>
                  </>
                )}

                <Link
                  to="/"
                  className="btn btn-text continue-shopping"
                >
                  Seguir comprando
                </Link>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

export default Checkout;