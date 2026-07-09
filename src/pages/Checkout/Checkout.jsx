import { Link, useNavigate } from 'react-router-dom';

import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { calcularTotalPrice } from '../../services/cartService';

import { crearOrden } from '../../services/orderService';

import CheckoutItem from './CheckoutItem';

import { formatUserName } from '../../utils/formatUserName';

import './Checkout.css';

function Checkout() {
  const { cart, clearCart } = useCart();
  const { user } = useAuth();

  const total = calcularTotalPrice(cart);
  const navigate = useNavigate();

  function handleMemberCheckout() {
    crearOrden(total, user);
    clearCart();
    navigate('/checkout/success');
  }

  return (
    <div className='checkout-page-wrapper'>
      <header className='checkout-minimal-nav'>
        <Link to='/' className='checkout-brand-logo'>OZZY</Link>
      </header>

      <main className='checkout-page'>
        {cart.length === 0 ? (
          <div className='cart-empty-state'>
            <svg
              className='empty-cart-icon'
              width='44'
              height='44'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='1.25'
            >
              <path d='M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4H6z' strokeLinecap='round' strokeLinejoin='round' />
              <path d='M3 6h18M16 10a4 4 0 01-8 0' strokeLinecap='round' strokeLinejoin='round' />
            </svg>

            <h3>Tu carrito esta vacio</h3>
            <p>No tenes productos seleccionados para finalizar la compra.</p>

            <Link to='/' className='btn btn-primary empty-cart-btn'>
              Volver a la tienda
            </Link>
          </div>
        ) : (
          <div className='checkout-container'>
            {/* CARRITO */}
            <div className='checkout-cart'>
              <div className='checkout-header checkout-grid'>
                <span>Producto</span>
                <span>Precio</span>
                <span>Cantidad</span>
                <span>Subtotal</span>
                <span></span>
              </div>

              <section className='section-cart'>
                {cart.map(item => (
                  <CheckoutItem
                    key={`${item.id}-${item.size}`}
                    item={item}
                  />
                ))}
              </section>
            </div>

            {/* RESUMEN DE COMPRA */}
            <section className='shopping-summary'>
              <div className='summary-box'>
                <h2>Resumen de compra</h2>

                {/* BADGE DE SESION INTEGRADO ABAJO DEL TITULO */}
                {user && (
                  <div className='member-session-badge'>
                    <span>Sesion iniciada: <strong>{formatUserName(user.name)}</strong></span>
                  </div>
                )}

                {/* ENVIO */}
                <div className='shipping-box'>
                  <h3>🚚 Calcular tiempos y costos de envio</h3>
                  <div className='shipping-form'>
                    <input
                      type='text'
                      className='shipping-zip'
                      placeholder='Codigo postal'
                    />
                    <button className='shipping-btn'>Calcular</button>
                  </div>
                </div>

                {/* TOTALES */}
                <div className='summary-totals'>
                  <div className='summary-totals-div'>
                    <p>Subtotal</p>
                    <p className='subtotal-price'>
                      ${total.toLocaleString('es-AR')}
                    </p>
                  </div>

                  <div className='summary-totals-div'>
                    <p>Envio estimado. Calcula segun tu codigo postal.</p>
                    <p className='shipping-price'>Gratis</p>
                  </div>

                  <div className='total summary-totals-div'>
                    <p>Total</p>
                    <p className='total-price'>
                      ${total.toLocaleString('es-AR')}
                    </p>
                  </div>
                </div>
              </div>

              <div className='summary-actions'>
                {user ? (
                  <button
                    className='btn btn-primary'
                    onClick={handleMemberCheckout}
                  >
                    Confirmar compra
                  </button>
                ) : (
                  <>
                    <Link
                      to='/login'
                      state={{ from: '/checkout' }}
                      className='btn btn-primary btn-member'
                    >
                      Comprar como miembro
                    </Link>

                    <Link
                      to='/checkout/guest'
                      className='btn btn-secondary btn-guest'
                    >
                      Comprar como invitado
                    </Link>
                  </>
                )}

                <Link
                  to='/'
                  className='btn btn-text continue-shopping'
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