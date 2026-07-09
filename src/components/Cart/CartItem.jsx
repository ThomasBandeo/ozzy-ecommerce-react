import { useCart } from '../../context/CartContext';
import './CartItem.css';

function CartItem({ item }) {
  const { increaseQuantity, decreaseQuantity, removeFromCart } = useCart();

  return (
    <div className='summary-product-item cart-item-extended'>
      <div className='product-item-left'>
        <img
          src={item.images?.main || '/assets/images/placeholder.png'}
          alt={item.title}
        />
        <div className='item-details-block'>
          <h4>{item.title}</h4>
          <p className='cart-item-size'>Talle: {item.size}</p>
          <p className='cart-item-unit-price'>
            ${item.price.toLocaleString('es-AR')} c/u
          </p>
        </div>
      </div>

      <div className='cart-item-actions-right'>
        <div className='cart-item-qty'>
          <button onClick={() => decreaseQuantity(item.id, item.size)}>-</button>
          <span>{item.quantity}</span>
          <button onClick={() => increaseQuantity(item.id, item.size)}>+</button>
        </div>

        <div className='price-and-remove'>
          <span className='product-item-price'>
            ${(item.price * item.quantity).toLocaleString('es-AR')}
          </span>

          <button
            className='cart-item-remove'
            aria-label='Eliminar producto'
            onClick={() => removeFromCart(item.id, item.size)}
          >
            <svg
              aria-hidden='true'
              xmlns='http://www.w3.org/2000/svg'
              width='16'
              height='16'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='1.5'
              strokeLinecap='round'
              strokeLinejoin='round'
            >
              <path d='M3 6h18' />
              <path d='M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2' />
              <path d='M6 6l1 14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-14' />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartItem;