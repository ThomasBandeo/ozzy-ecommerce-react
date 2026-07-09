export function crearOrden(total, customer = null) {

  const order = {
    id: `ORD-${Date.now()}`,
    date: new Date().toLocaleDateString("es-AR"),
    total,

    customerName: customer?.name || null,
    customerLastName: customer?.lastname || null,
    email: customer?.email || null,
    address: customer?.address || null,
    city: customer?.city || null,
    postalCode: customer?.postalCode || null
  };

  localStorage.setItem(
    "lastOrder",
    JSON.stringify(order)
  );

  return order;
}