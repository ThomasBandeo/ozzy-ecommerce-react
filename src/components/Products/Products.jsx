import { useState, useEffect, useRef } from 'react';
import products from '../../data/products';
import ProductCard from '../ProductCard/ProductCard';

import './Products.css';

function Products({
  title,
  category,
  showToolbar = false,
  children,
  precioMax = Infinity,
  soloDisponibles = false,
}) {
  
  const [viewColumns, setViewColumns] = useState(4); // 4 columnas por defecto
  const [sortBy, setSortBy] = useState('defecto');
  const [isOpen, setIsOpen] = useState(false); // Estado para abrir/cerrar el dropdown
  
  const dropdownRef = useRef(null); // Referencia para cerrar al hacer click afuera

  // Cerrar el dropdown automáticamente si se clickea fuera del contenedor
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredProducts = products.filter(product => {
    const matchCategory = product.category === category;
    const matchPrice = product.price <= precioMax;
    const matchAvailability = !soloDisponibles || product.available;

    return matchCategory && matchPrice && matchAvailability;
  });

  // Lógica de ordenamiento (Solo las 3 variantes clave)
  const displayProducts = [...filteredProducts];
  if (showToolbar) {
    if (sortBy === 'precio-menor') {
      displayProducts.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'precio-mayor') {
      displayProducts.sort((a, b) => b.price - a.price);
    }
  }

  return (
    <section className="products" id={category}>
      
      {title && <h2 className="section-title">{title}</h2>}

      {/* 1. EL TOOLBAR SE FIJA AL 100% DEL ANCHO DE LA PAGINA */}
      {showToolbar && (
        <div className="collection-toolbar">
          
          {/* Izquierda: Selectores de Grilla Dinamicos (3, 4 y 6) */}
          <div className="toolbar-left">
            {/* Grilla 3 Columnas */}
            <button 
              className={`grid-btn ${viewColumns === 3 ? 'active' : ''}`}
              onClick={() => setViewColumns(3)}
              title="Ver 3 columnas"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="4.5" height="16" rx="0.5" stroke="currentColor" strokeWidth="1.5"/>
                <rect x="9" y="2" width="4.5" height="16" rx="0.5" stroke="currentColor" strokeWidth="1.5"/>
                <rect x="16" y="2" width="4.5" height="16" rx="0.5" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
            </button>

            {/* Grilla 4 Columnas */}
            <button 
              className={`grid-btn ${viewColumns === 4 ? 'active' : ''}`}
              onClick={() => setViewColumns(4)}
              title="Ver 4 columnas"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="1.5" y="2" width="3" height="16" rx="0.5" stroke="currentColor" strokeWidth="1.5"/>
                <rect x="6.5" y="2" width="3" height="16" rx="0.5" stroke="currentColor" strokeWidth="1.5"/>
                <rect x="11.5" y="2" width="3" height="16" rx="0.5" stroke="currentColor" strokeWidth="1.5"/>
                <rect x="16.5" y="2" width="3" height="16" rx="0.5" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
            </button>

            {/* Grilla 6 Columnas */}
            <button 
              className={`grid-btn ${viewColumns === 6 ? 'active' : ''}`}
              onClick={() => setViewColumns(6)}
              title="Ver 6 columnas"
            >
              <svg width="22" height="20" viewBox="0 0 22 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="1" y="2" width="2" height="16" rx="0.5" fill="currentColor"/>
                <rect x="5" y="2" width="2" height="16" rx="0.5" fill="currentColor"/>
                <rect x="9" y="2" width="2" height="16" rx="0.5" fill="currentColor"/>
                <rect x="13" y="2" width="2" height="16" rx="0.5" fill="currentColor"/>
                <rect x="17" y="2" width="2" height="16" rx="0.5" fill="currentColor"/>
                <rect x="21" y="2" width="2" height="16" rx="0.5" fill="currentColor"/>
              </svg>
            </button>
          </div>

          {/* Centro: Contador */}
          <div className="toolbar-center">
            <span className="products-count">{filteredProducts.length} PRODUCTOS</span>
          </div>

          {/* Derecha: Selector de orden Custom con 3 Opciones */}
          <div className="toolbar-right" ref={dropdownRef}>
            <div className="custom-dropdown">
              <div 
                className={`dropdown-trigger ${isOpen ? 'open' : ''}`} 
                onClick={() => setIsOpen(!isOpen)}
              >
                <span>
                  {sortBy === 'defecto' && 'ORDENAR POR'}
                  {sortBy === 'precio-menor' && 'Precio: Menor a Mayor'}
                  {sortBy === 'precio-mayor' && 'Precio: Mayor a Menor'}
                </span>
                <svg className="chevron-icon" width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>

              {isOpen && (
                <ul className="dropdown-menu">
                  <li 
                    className={sortBy === 'defecto' ? 'selected' : ''} 
                    onClick={() => { setSortBy('defecto'); setIsOpen(false); }}
                  >
                    ORDENAR POR
                  </li>
                  <li 
                    className={sortBy === 'precio-menor' ? 'selected' : ''} 
                    onClick={() => { setSortBy('precio-menor'); setIsOpen(false); }}
                  >
                    Precio: Menor a Mayor
                  </li>
                  <li 
                    className={sortBy === 'precio-mayor' ? 'selected' : ''} 
                    onClick={() => { setSortBy('precio-mayor'); setIsOpen(false); }}
                  >
                    Precio: Mayor a Menor
                  </li>
                </ul>
              )}
            </div>
          </div>

        </div>
      )}

      {/* 2. CONTENEDOR INFERIOR: Diseño partido o completo */}
      <div className={children ? "products-layout-split" : "products-layout-full"}>
        
        {children && (
          <div className="products-sidebar-area">
            {children}
          </div>)}

        <div className={`products-grid columns-${viewColumns}`}>
          {displayProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

      </div>

    </section>
  );
}

export default Products;