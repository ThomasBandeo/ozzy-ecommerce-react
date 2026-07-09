# OZZY - Fashion Store

![Vista previa](./preview.png)

OZZY es una aplicación e-commerce desarrollada con React que simula la experiencia de compra de una tienda de indumentaria moderna.

El proyecto fue desarrollado con fines educativos para poner en práctica el desarrollo de interfaces modernas, el manejo de estado global mediante Context API y la navegación entre distintas vistas utilizando React Router.

## Características

* Catálogo de productos dividido por categorías.
* Vista de detalle de cada producto.
* Selección de talle antes de agregar al carrito.
* Carrito de compras con:

  * Agregar productos.
  * Modificar cantidades.
  * Eliminar productos.
  * Persistencia mediante LocalStorage.
* Sistema de autenticación simulado.
* Compra como miembro.
* Compra como invitado.
* Resumen de compra y confirmación de pedido.
* Navegación entre páginas utilizando React Router.
* Diseño responsive para dispositivos móviles y escritorio.
* Arquitectura basada en componentes reutilizables y organización modular.

## Tecnologías utilizadas

* React
* React Router DOM
* Context API
* JavaScript (ES6+)
* CSS3
* LocalStorage

## Estructura del proyecto

```
src/
│
├── components/
├── context/
├── data/
├── hooks/
├── pages/
├── services/
├── styles/
├── utils/
└── App.jsx
```

## Arquitectura

El proyecto está organizado siguiendo una estructura modular donde cada responsabilidad se encuentra separada:

* **components/** contiene los componentes reutilizables de la interfaz.
* **pages/** agrupa las páginas principales de la aplicación.
* **context/** administra el estado global (carrito, autenticación y overlays).
* **services/** concentra la lógica de negocio y utilidades relacionadas con carrito y órdenes.
* **hooks/** incluye hooks personalizados.
* **utils/** contiene funciones auxiliares reutilizables.

## Funcionalidades implementadas

### Catálogo

* Navegación por categorías.
* Filtros por disponibilidad y precio.
* Ordenamiento por precio.
* Cambio dinámico de cantidad de columnas.

### Carrito

* Persistencia de datos.
* Gestión de cantidades.
* Eliminación de productos.
* Cálculo automático del total.

### Checkout

* Compra como usuario registrado.
* Compra como invitado.
* Confirmación de pedido.
* Simulación de creación de orden.

### Usuario

* Inicio de sesión simulado.
* Persistencia del usuario.
* Menú de usuario.
* Cierre de sesión.

## Objetivos del proyecto

Este proyecto fue desarrollado con fines educativos para practicar:

* Componentización.
* Reutilización de código.
* Manejo de estado global.
* Navegación entre rutas.
* Diseño responsive.
* Buenas prácticas de organización en React.

## Estado del proyecto

Versión actual: **v1.0**

El proyecto se encuentra finalizado en su versión 1.0, con todas las funcionalidades principales implementadas.

Las próximas versiones estarán enfocadas en incorporar características propias de una aplicación de producción.

* Integración con backend.
* Persistencia mediante base de datos.
* Autenticación completa.
* Pasarela de pagos.
* Historial de pedidos.
* Panel de administración.
* Buscador funcional.
* Filtros avanzados.
