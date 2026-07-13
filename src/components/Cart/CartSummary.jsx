import { useCart } from '../../context/CartContext';
import { calcularTotalPrice } from '../../services/cartService';
import { Link } from 'react-router-dom';
import './CartSummary.css';

function CartSummary({ onClose }) {
  const { cart } = useCart();
  const total = calcularTotalPrice(cart);

  return (
    <div className='cart-summary-footer'>
      <div className='cart-total-block'>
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