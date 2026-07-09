import { useState } from 'react';
import Products from "../../components/Products/Products";
import products from "../../data/products";
import './Outerwear.css';

function Outerwear() {
  const maxPrice = Math.max(
    ...products
      .filter(product => product.category === "outerwear")
      .map(product => product.price)
  );

  const [precioMax, setPrecioMax] = useState(maxPrice);
  const [soloDisponibles, setSoloDisponibles] = useState(false);

  return (
    <div className="hombre-page-container">
      <Products category="outerwear" showToolbar={true}  precioMax={precioMax} soloDisponibles={soloDisponibles} >
        
        {/* Todo esto se inyecta directo en el sidebar abajo del toolbar */}
        <aside className="filters-sidebar">
          
          <div className="filter-group">
            <h3>DISPONIBILIDAD</h3>
            <label className="toggle-container">
              <input 
                type="checkbox" 
                checked={soloDisponibles}
                onChange={(e) => setSoloDisponibles(e.target.checked)}
              />
              <span className="checkmark"></span>
              <span className="toggle-label">Solo mostrar disponibles</span>
            </label>
          </div>

          <div className="filter-group">
            <h3>PRECIO</h3>
            <div className="price-filter-wrapper">
              <input 
                type="range" 
                min="0" 
                max={maxPrice}
                step="5000"
                value={precioMax}
                onChange={(e) => setPrecioMax(Number(e.target.value))}
                className="price-range-slider"
              />
              <div className="price-boxes">
                <div className="price-box-field">
                  <span className="currency-symbol">$</span>
                  <input type="number" value="0" readOnly />
                </div>
                <span className="price-to-text">a</span>
                <div className="price-box-field">
                  <span className="currency-symbol">$</span>
                  <input 
                    type="number" 
                    value={precioMax}
                    min="0"
                    max={maxPrice}
                    onChange={(e) => {
                      let value = Number(e.target.value);

                      if (value > maxPrice) {
                        value = maxPrice;
                      }

                      if (value < 0) {
                        value = 0;
                      }

                      setPrecioMax(value);
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

        </aside>

      </Products>
    </div>
  );
}

export default Outerwear;
