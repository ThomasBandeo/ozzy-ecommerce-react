import { createContext, useContext, useState, useEffect } from 'react';

const CheckoutContext = createContext();

export function CheckoutProvider({ children }) {
  // Inicializa el estado leyendo el localStorage
  const [provincia, setProvincia] = useState(() => {
    return localStorage.getItem('ozzy_checkout_provincia') || '';
  });

  const [localidad, setLocalidad] = useState(() => {
    return localStorage.getItem('ozzy_checkout_localidad') || '';
  });

  const [costoEnvio, setCostoEnvio] = useState(() => {
    const guardado = localStorage.getItem('ozzy_checkout_costo');
    return guardado ? Number(guardado) : 0;
  });

  // Cada vez que cambien los datos, los respaldamos en el Storage
  useEffect(() => {
    localStorage.setItem('ozzy_checkout_provincia', provincia);
    localStorage.setItem('ozzy_checkout_localidad', localidad);
    localStorage.setItem('ozzy_checkout_costo', costoEnvio.toString());
  }, [provincia, localidad, costoEnvio]);

  // Funcion limpia para resetear el Checkout al confirmar la compra
  const limpiarCheckout = () => {   
    setProvincia('');
    setLocalidad('');
    setCostoEnvio(0);
    localStorage.removeItem('ozzy_checkout_provincia');
    localStorage.removeItem('ozzy_checkout_localidad');
    localStorage.removeItem('ozzy_checkout_costo');
  };

  return (
    <CheckoutContext.Provider value={{
      provincia,
      setProvincia,
      localidad,
      setLocalidad,
      costoEnvio,
      setCostoEnvio,
      limpiarCheckout
    }}>
      {children}
    </CheckoutContext.Provider>
  );
}

export function useCheckout() {
  return useContext(CheckoutContext);
}