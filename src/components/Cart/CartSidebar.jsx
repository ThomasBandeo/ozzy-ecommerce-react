import { Link } from 'react-router-dom';

import { useCart } from '../../context/CartContext';

import CartSummary from './CartSummary';
import CartItem from './CartItem';

import useLockBodyScroll from '../../hooks/useLockBodyScroll';
import './CartSidebar.css';

function CartSidebar({ isOpen, onClose }) {
  const { cart } = useCart();

  useLockBodyScroll(isOpen);

  if (!isOpen) return null;

  return (
    <div className='cart'>
      <div className='cart-header'>
        <h2>Mi compra</h2>
        <button
          className='cart-close'
          onClick={onClose}
          aria-label='Cerrar carrito'
        ></button>
      </div>

      {cart.length === 0 && (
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
          <p>Explora nuestra coleccion y encontra tu proximo ingreso.</p>

          <Link
            to='/#drops'
            className='btn btn-primary empty-cart-btn'
            onClick={onClose}
          >
            Descubrir productos
          </Link>
        </div>
      )}

      {cart.length > 0 && (
        <>
          <div className='cart-items summary-products-list'>
            {cart.map((item, index) => (
              <CartItem
                key={`${item.id}-${item.size}-${index}`}
                item={item}
              />
            ))}
          </div>

          <CartSummary onClose={onClose} />
        </>
      )}
    </div>
  );
}

export default CartSidebar;