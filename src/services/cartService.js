export function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

export function saveCart(cart){
  localStorage.setItem("cart", JSON.stringify(cart));
}

export function addProductToCart(cart, product) {

  const existingProduct = cart.find(item =>
    item.id === product.id &&
    item.size === product.size
  );

  if (existingProduct) {
    return cart.map(item =>
      item.id === product.id &&
      item.size === product.size
        ? {
            ...item,
            quantity: item.quantity + 1
          }
        : item
    );
  }

  return [
    ...cart,
    {
      ...product,
      quantity: 1
    }
  ];
}

export function incrementarCantidad(cart, productId, size) {
  return cart.map(item =>
    item.id === productId &&
    item.size === size
      ? {
          ...item,
          quantity: item.quantity + 1
        }
      : item
  );
}

export function disminuirCantidad(cart, productId, size) {

  return cart
    .map(item =>
      item.id === productId &&
      item.size === size
        ? {
            ...item,
            quantity: item.quantity - 1
          }
        : item
    )
    .filter(item => item.quantity > 0);
}


export function eliminarProducto(cart, productId, size) {
  return cart.filter(item =>
    !(item.id === productId && item.size === size)
  );
}

export function calcularTotalPrice(cart) {

  return cart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);
}

export function calcularCantidadTotal(cart) {

  return cart.reduce((total, item) => {
    return total + item.quantity;
  }, 0);
}



