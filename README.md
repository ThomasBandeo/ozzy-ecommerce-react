# OZZY - Fashion Store ⚡

![Vista previa](./preview.png)

OZZY es una plataforma de e-commerce moderna, modular y de alto rendimiento orientada a la moda urbana, desarrollada desde cero con **React**. El proyecto simula con precisión una experiencia de compra completa de extremo a extremo, implementando un diseño SPA (Single Page Application) fluido, control estricto de flujos en el Checkout, y gestión de estado persistente.

> 🌐 **Deploy en producción:** [Visitar OZZY E-commerce](https://ozzy-ecommerce-react.vercel.app/)
> *(Nota: El proyecto cuenta con un diseño optimizado bajo el enfoque Mobile-First, ideal para visualización en dispositivos móviles).*

---

## 🛠️ Tecnologías y Herramientas

* **Core:** React (Functional Components + Hooks)
* **Routing:** React Router DOM (Navegación declarativa, rutas dinámicas y Scroll Restoration)
* **State Management:** Context API (Estados globales unificados para Carrito, Autenticación y Overlays)
* **Styling:** CSS3 Vanilla con variables globales (Custom Properties), Flexbox, CSS Grid y breakpoints optimizados para Mobile/Desktop
* **Persistencia:** LocalStorage API para persistencia de sesión y estado del carrito
* **Version Control:** Git & GitHub (Flujo de trabajo basado en ramas como `feature/*`)

---

## 📦 Arquitectura y Organización del Código

El proyecto adopta una **arquitectura modular orientada a responsabilidades únicas**, facilitando la escalabilidad, legibilidad y el mantenimiento del código:

```text
src/
├── components/   # Componentes atómicos e interactivos reutilizables (ProductCard, Navbar, etc.)
├── context/      # Proveedores de estado global (CartContext, AuthContext)
├── data/         # Mock de base de datos indexada (products.js)
├── hooks/        # Hooks personalizados para simplificar lógica de renderizado
├── pages/        # Componentes de vista principal y ruteo estructural (Home, Checkout, ProductDetail)
├── services/     # Capa de lógica de negocio (procesamiento de órdenes, validaciones de stock)
├── styles/       # Estilos compartidos y variables globales de diseño
├── utils/        # Funciones auxiliares y formateadores de datos (precios, strings)
└── App.jsx       # Enrutador principal y configuración del entorno de React


---

## 🚀 Funcionalidades Clave Implementadas

### 1. Catálogo Avanzado e Interactivo
* **Visualización Dinámica de Grillas:** Permite alternar en tiempo real la disposición del catálogo entre grillas de 3, 4 y 6 columnas con transiciones fluidas.
* **Filtros de Búsqueda y Ordenamiento:** Motor de filtrado concurrente que procesa búsqueda semántica, filtrado por categorías, rangos de precio con slider reactivo y ordenamiento menor/mayor precio.
* **Gestión Inteligente de Stock:** * Indicadores visuales en tiempo real (`Sin Stock`) con atenuación y desaturación mediante CSS para productos no disponibles.
  * Bloqueo lógico a nivel UX: uso de cursores `not-allowed` combinados con `e.preventDefault()` en el enrutamiento para inhabilitar por completo la navegación a fichas técnicas de productos agotados.

### 2. Carrito de Compras de Alta Fidelidad
* **Sincronización Persistente:** Modificaciones en tiempo real (agregar, restar cantidad, eliminar ítem) sincronizadas automáticamente con `LocalStorage`.
* **Cálculo Reactivo:** Actualización instantánea de subtotales, totales y volumen de artículos en el Badge del Navbar.
* **Control de Selección Obligatoria:** Validación del ciclo de vida de la prenda exigiendo la selección de talles antes de la incorporación al carrito.

### 3. Flujo de Checkout Adaptativo (Mobile-First)
* **Gestión de Destinos Realista:** Selector dinámico y estilizado para provincias y localidades de envío, optimizado nativamente para su correcta usabilidad en pantallas móviles reducidas.
* **Estrategia Multicanal:** Soporte integrado para compras rápidas mediante flujos diferenciados para **Miembros Registrados** y **Usuarios Invitados**.
* **Motor de Simulación de Órdenes:** Generación de resúmenes de facturación detallados y procesamiento seguro de la orden de compra.

### 4. Sistema de Autenticación Completo (Firebase)
* **Registro e Inicio de Sesión:** Autenticación de usuarios real integrada con Firebase Auth.
* **Proveedores de Acceso:** Soporte de inicio de sesión rápido mediante **Google Sign-In** y correo tradicional.
* **Persistencia de Sesión:** Manejo robusto del estado del usuario autenticado para mantener la consistencia entre recargas de página.

---

## 📈 Próximos Objetivos de Desarrollo

Para evolucionar el ecosistema de OZZY hacia un entorno productivo de gran escala, se planifican los siguientes hitos:

1. **Base de Datos en Tiempo Real:** Migración completa del archivo `products.js` a una base de datos Firebase Firestore para el control de stock concurrente.
2. **Pasarela de Pagos Real:** Integración de la API de Stripe o Mercado Pago en modo Sandbox.
3. **Buscador en Tiempo Real:** Implementación de una barra de búsqueda funcional en el header con filtrado predictivo sobre el catálogo de productos.