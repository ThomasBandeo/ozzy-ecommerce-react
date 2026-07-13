import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import App from './App.jsx';

import { AuthProvider } from './context/AuthContext.jsx';
import { CartProvider } from './context/CartContext.jsx';
import { CheckoutProvider } from './context/CheckoutContext.jsx';
import { OverlayProvider } from "./context/OverlayContext.jsx";

import './styles/global.css';
import './styles/buttons.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AuthProvider>
      <CartProvider>
        <CheckoutProvider>
          <OverlayProvider>
            <App />
          </OverlayProvider>
        </CheckoutProvider>
      </CartProvider>
    </AuthProvider>
  </BrowserRouter>
);