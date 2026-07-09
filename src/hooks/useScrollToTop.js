// src/hooks/useScrollToTop.js
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export function useScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Cada vez que el pathname (la ruta) cambie, sube al tope de la pantalla
    window.scrollTo(0, 0);
  }, [pathname]);
}