# Paradise Nursery 🌿

Tienda virtual de plantas construida con **React**, **Vite** y **Redux Toolkit**.

## Funcionalidades
- Página de bienvenida con imagen de fondo y botón **Comenzar**.
- Catálogo con 18 plantas organizadas en tres categorías.
- Nombre, imagen, descripción y precio de cada planta.
- Botón **Agregar al carrito** que se deshabilita si el producto ya fue agregado.
- Navegación entre inicio, catálogo, información de la empresa y carrito.
- Indicador de cantidad total de artículos en el carrito.
- Gestión del carrito: aumentar/disminuir cantidades, eliminar artículos y calcular el costo total.
- Botón **Próximamente** para finalizar la compra y enlace para seguir comprando.

## Ejecutar el proyecto
Se requiere Node.js 18 o superior.

```bash
npm install
npm run dev
```

Abre la dirección local que indique Vite.

## Estructura
- `App.jsx`: navegación y página de inicio.
- `App.css`: diseño e imagen de fondo.
- `AboutUs.jsx`: información de Paradise Nursery.
- `ProductList.jsx`: catálogo de plantas.
- `CartSlice.jsx`: reductores de Redux (`addItem`, `removeItem`, `updateQuantity`).
- `CartItem.jsx`: carrito de compras.
- `paradise-nursery.js`: configuración de Redux.
- `main.jsx`: punto de entrada de React.

**Proyecto final: Paradise Nursery.**
