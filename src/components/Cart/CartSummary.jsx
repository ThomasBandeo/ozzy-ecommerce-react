import { useCart } from '../../context/CartContext';
import { calcularTotalPrice } from '../../services/cartService';
import { Link } from 'react-router-dom';
import './CartSummary.css';

function CartSummary({ onClose }) {
  const { cart } = useCart();
  const total = calcularTotalPrice(cart);

  return (
    <div className='cart-summary-footer'>
      <div className='summary-line'>
        <span>Subtotal</span>
        <span>${total.toLocaleString('es-AR')}</span>
      </div>

      <div className='summary-line'>
        <span>Envio</span>
        <span className='shipping-free'>Gratis</span>
      </div>

      <div className='summary-line total-line'>
        <span>Total</span>
        <strong>${total.toLocaleString('es-AR')}</strong>
      </div>

      <Link
        to='/checkout'
        className='btn-checkout-cart'
        onClick={onClose}
      >
        Finalizar compra
      </Link>
    </div>
  );
}

export default CartSummary;