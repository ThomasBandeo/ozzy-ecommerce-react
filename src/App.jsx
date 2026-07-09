// React Router
import { Routes, Route, useLocation } from 'react-router-dom';

// Componentes de Layout
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import CartSidebar from './components/Cart/CartSidebar';
import GlobalOverlay from './components/UI/GlobalOverlay';

// Paginas
import Home from './pages/Home';
import Outerwear from './pages/Outerwear/Outerwear';
import Footwear from './pages/Footwear/Footwear';
import Accessories from './pages/Accessories/Accessories';
import ProductDetail from './pages/ProductDetail/ProductDetail';
import Checkout from './pages/Checkout/Checkout';
import CheckoutGuest from './pages/Checkout/CheckoutGuest';
import CheckoutSuccess from './pages/Checkout/CheckoutSuccess';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import ComingSoon from './components/UI/ComingSoon';

// Hook 
import { useScrollToTop } from './hooks/useScrollToTop';  

// Context
import { useOverlay } from './context/OverlayContext';

function App() {
  const { activeOverlay, closeOverlay } = useOverlay();
  const location = useLocation();

  useScrollToTop();

  // Paginas que no llevan la estructura principal de la tienda (Navbar, Footer, Carrito)
  const minimalLayoutPages = [
    '/checkout',
    '/checkout/guest',
    '/checkout/success',
    '/login',
    '/register',
    '/account',
    '/orders'
  ];

  const isMinimalLayout = minimalLayoutPages.includes(location.pathname);

  return (
    <>
      <GlobalOverlay />

      {/* Layout de la Tienda (Catalogo) */}
      {!isMinimalLayout && (
        <>
          <Header />
          <CartSidebar
            isOpen={activeOverlay === 'cart'}
            onClose={closeOverlay}
          />
        </>
      )}

      <main className="main-content">
        <Routes>
          {/* Principales */}
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetail />} />

          {/* Categorias */}
          <Route path="/outerwear" element={<Outerwear />} />
          <Route path="/footwear" element={<Footwear />} />
          <Route path="/accessories" element={<Accessories />} />

          {/* Checkout Flow */}
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/checkout/guest" element={<CheckoutGuest />} />
          <Route path="/checkout/success" element={<CheckoutSuccess />} />

          {/* Autenticacion */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Secciones Proximamente */}
          <Route
            path='/account'
            element={
              <ComingSoon
                title='Panel en desarrollo'
                description='Estamos optimizando la gestion de tu perfil. Muy pronto podras ver tu historial de compras y datos personales aqui.'
              />
            }
          />
          <Route
            path='/orders'
            element={
              <ComingSoon
                title='Mis pedidos'
                description='Proximamente podras hacer el seguimiento de tus compras en tiempo real.'
              />
            }
          />
        </Routes>
      </main>

      {!isMinimalLayout && <Footer />}
    </>
  );
}

export default App;