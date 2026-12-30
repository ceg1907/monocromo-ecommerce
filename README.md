# monocromo®

E-commerce de indumentaria en escala de grises: prendas atemporales en blanco, negro y todos los tonos del medio.

Proyecto final del curso de **React JS**. Se construye por etapas (pre-entregas) hasta llegar a una tienda completa con catálogo, carrito, inicio de sesión y generación de órdenes.

## Estado del proyecto

🚧 En desarrollo. Pre-entrega 7: integración con Firebase (Cloud Firestore y Authentication).

## Funcionalidades

- Catálogo de productos obtenido desde **Cloud Firestore**, con filtro por categoría hecho en el servidor (`query` + `where`).
- Detalle de cada producto con selector de cantidad que respeta el stock.
- Carrito global con Context API: agregar, cambiar cantidades, eliminar, vaciar, envío y total. Se guarda en `localStorage`, así no se pierde al recargar ni al iniciar sesión.
- Registro (con nombre y apellido), inicio y cierre de sesión con **Firebase Authentication**. La sesión se mantiene al recargar la página.
- Checkout protegido: solo se puede comprar con una sesión iniciada, y con productos en el carrito.
- Checkout en cuatro pasos (Carrito → Envío → Pago → Listo), con formulario de envío validado, elección del método de pago y generación de la orden en Firestore, con su ID como confirmación.
- Reglas de seguridad de Firestore.

## Tecnologías

- [React 19](https://react.dev/)
- [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/) para la navegación entre vistas
- [Firebase](https://firebase.google.com/): Cloud Firestore (base de datos) y Firebase Authentication (usuarios)
- Context API de React para el estado global del carrito y del usuario
- `localStorage` para que el carrito se mantenga al recargar la página
- JavaScript
- CSS (Flexbox, Grid y variables de CSS)
- [Bootstrap](https://getbootstrap.com/) para la grilla del detalle de producto
- [react-icons](https://react-icons.github.io/react-icons/) para los íconos
- [Fontsource](https://fontsource.org/) para las tipografías Bricolage Grotesque e Instrument Serif
- ESLint

## Instalación y ejecución

1. Clonar el repositorio:

```bash
git clone https://github.com/ceg1907/monocromo-ecommerce.git
```

2. Entrar a la carpeta del proyecto:

```bash
cd monocromo-ecommerce
```

3. Instalar las dependencias:

```bash
npm install
```

4. Crear un archivo `.env` en la raíz del proyecto, copiando `.env.example` y completando los datos de un proyecto de Firebase (ver [Variables de entorno](#variables-de-entorno)).
5. Iniciar el servidor de desarrollo:

```bash
npm run dev
```

6. Abrir en el navegador la dirección que aparece en la terminal (por defecto, `http://localhost:5173`).

### Cargar los productos en Firestore

El proyecto incluye un script que sube los productos de `scripts/data/products.json` a la colección `products`. Se usa una sola vez, con la base de datos en modo de prueba (las reglas definitivas no permiten escribir productos):

```bash
npm run seed
```

## Variables de entorno

La configuración de Firebase se lee desde un archivo `.env` (que **no** se sube al repositorio: está en `.gitignore`). El archivo `.env.example` muestra los nombres de las variables necesarias, sin valores:

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

Todas empiezan con `VITE_` porque Vite solo expone al código las variables con ese prefijo. Los valores se obtienen en la consola de Firebase, al registrar una app web en el proyecto.

## Firebase

La conexión está centralizada en `src/firebase/config.js`, que inicializa Firebase con las variables de entorno y exporta:

- **`db`**: la instancia de Cloud Firestore.
- **`auth`**: la instancia de Firebase Authentication.

La lógica que habla con Firebase está separada de los componentes, en la carpeta `services/` de cada sección:

| Archivo              | Funciones                                                                                                            |
| -------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `productsService.js` | `getProducts(categoryId)` con `getDocs` (y `query` + `where` si hay categoría), y `getProductById(id)` con `getDoc`. |
| `authService.js`     | `registerUser` (crea la cuenta y guarda el nombre con `updateProfile`), `loginUser` y `logoutUser`.                  |
| `orderService.js`    | `createOrder(order)`: guarda la orden con `addDoc` y la fecha con `serverTimestamp()`, y devuelve el ID.             |

### Colecciones de Firestore

#### `products`

Un documento por producto. El ID lo genera Firestore y la app lo agrega al objeto como `id`.

```json
{
    "name": "Abrigo largo de lana",
    "description": "Abrigo recto con forro liviano, solapa ancha y dos bolsillos. Largo debajo de la rodilla.",
    "price": 189000,
    "img": "/img/abrigo.jpg",
    "category": "abrigos",
    "stock": 4
}
```

Las categorías son `abrigos`, `tejidos`, `camisas`, `pantalones` y `accesorios`.

#### `orders`

Un documento por compra, creado con `addDoc`. Ejemplo de estructura:

```json
{
    "buyer": {
        "nombre": "Cristina Gonzalez",
        "telefono": "2991234567",
        "direccion": "Av. Argentina 123",
        "ciudad": "Neuquén",
        "codigoPostal": "8300"
    },
    "user": {
        "uid": "Xy12AbCd...",
        "email": "cliente@mail.com"
    },
    "items": [
        {
            "id": "7MwAyuWf8kiIT3ZiLKrS",
            "name": "Abrigo largo de lana",
            "price": 189000,
            "quantity": 1
        },
        {
            "id": "8vQxWlhwi4c4QuAy0pcf",
            "name": "Sweater cuello alto",
            "price": 74000,
            "quantity": 2
        }
    ],
    "subtotal": 337000,
    "shipping": 0,
    "total": 337000,
    "paymentMethod": "transferencia",
    "createdAt": "serverTimestamp()"
}
```

- **`buyer`**: los datos de entrega del formulario del checkout.
- **`user`**: el usuario autenticado que hizo la compra.
- **`items`**: solo los datos necesarios de cada producto (ID, nombre, precio unitario y cantidad).
- **`subtotal`**, **`shipping`** y **`total`**: el envío cuesta $5.000 y es gratis desde $150.000.
- **`createdAt`**: la fecha la pone el servidor de Firebase con `serverTimestamp()`.
- **`paymentMethod`**: el método de pago elegido (`transferencia` o `efectivo`).

### Reglas de seguridad

Las reglas están en `firestore.rules` y publicadas en la consola de Firebase:

- **`products`**: cualquiera puede leerlos; nadie puede crearlos, modificarlos ni borrarlos desde la app.
- **`orders`**: solo un usuario autenticado puede crear una orden, y solo a su propio nombre (`user.uid` tiene que ser el suyo). Cada usuario puede leer únicamente sus órdenes. Las órdenes no se pueden modificar ni borrar.

## Navegación

La aplicación usa **React Router** (`react-router-dom`). En `App.jsx`, `BrowserRouter` envuelve toda la app y `Routes` decide qué vista mostrar según la dirección. La `Navbar` está fuera de `Routes`, por eso se ve en todas las páginas.

| Ruta            | Componente            | Qué muestra                                           |
| --------------- | --------------------- | ----------------------------------------------------- |
| `/`             | `ItemListContainer`   | Todos los productos                                   |
| `/category/:id` | `ItemListContainer`   | Solo los productos de la categoría indicada en la URL |
| `/item/:id`     | `ItemDetailContainer` | El detalle del producto con ese `id`                  |
| `/cart`         | `Cart`                | El carrito de compras                                 |
| `/login`        | `Login`               | Inicio de sesión                                      |
| `/register`     | `Register`            | Registro de usuario                                   |
| `/checkout`     | `Checkout`            | Datos de envío y confirmación (ruta protegida)        |
| `*`             | `NotFound`            | Página 404 para cualquier otra dirección              |

### Ruta protegida

`/checkout` está envuelta en **`ProtectedRoute`**:

- Mientras Firebase verifica la sesión, muestra "Verificando sesión...".
- Si no hay usuario, redirige a `/login` con `<Navigate>` y guarda en el `state` la página de origen.
- Después de iniciar sesión (o de registrarse), el usuario vuelve a la página de donde venía, con el carrito intacto.

## Estado global

### `AuthContext`

En `src/features/auth/context/AuthContext.jsx`. Envuelve toda la app (por fuera del `CartProvider`) y comparte:

| Nombre     | Qué es                                                                                          |
| ---------- | ----------------------------------------------------------------------------------------------- |
| `user`     | El usuario autenticado, o `null` si no hay sesión.                                              |
| `loading`  | `true` mientras se valida la sesión inicial.                                                    |
| `register` | Registra un usuario con email, contraseña, nombre y apellido, y actualiza `user` con su nombre. |
| `login`    | Inicia sesión con email y contraseña.                                                           |
| `logout`   | Cierra la sesión.                                                                               |

Un `useEffect` usa **`onAuthStateChanged`** para escuchar los cambios de sesión: así el estado se mantiene sincronizado y la sesión no se pierde al recargar la página.

### `CartContext`

En `src/features/cart/context/CartContext.jsx`. Comparte el estado `cart` (un array de productos con su `quantity`) y:

| Nombre                         | Qué hace                                                                                                    |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| `addItem(item, quantity)`      | Agrega un producto. Si ya estaba, suma la cantidad sin duplicarlo, con `Math.min` para no superar el stock. |
| `removeItem(id)`               | Elimina un producto con `.filter()`.                                                                        |
| `updateQuantity(id, cantidad)` | Cambia la cantidad de un producto con `.map()`.                                                             |
| `clear()`                      | Vacía el carrito.                                                                                           |
| `isInCart(id)`                 | Devuelve `true` o `false` con `.some()`.                                                                    |
| `totalItems`                   | Cantidad total de unidades, calculada con `.reduce()`.                                                      |
| `totalPrice`                   | Subtotal (precio × cantidad de cada producto), calculado con `.reduce()`.                                   |
| `shipping`                     | Costo de envío: $5.000, o gratis si el subtotal llega a $150.000.                                           |
| `totalConEnvio`                | Total a pagar: subtotal + envío.                                                                            |

Todas las actualizaciones son **inmutables**: siempre se crea un array nuevo con el spread, `.map()` o `.filter()`. Al arrancar, el carrito se lee de `localStorage`, y un `useEffect` con `[cart]` lo guarda cada vez que cambia.

## Componentes

### Catálogo

- **Navbar**: logo (`Link` al inicio), categorías generadas con `.map()` como `NavLink` hacia `/category/:id`, el `UserMenu` y el `CartWidget`.
- **UserMenu**: si hay sesión, muestra "Hola, nombre", el email y un botón con ícono para cerrar sesión; si no, un ícono que lleva al login. No muestra nada mientras se valida la sesión.
- **CartWidget**: botón del carrito con la cantidad de unidades. Si hay productos, abre un desplegable con la lista, el total y "Ver carrito"; si está vacío, lleva a `/cart`.
- **ItemListContainer**: lee la categoría de la URL con `useParams` y pide los productos a Firestore con `getProducts(id)`. Maneja la carga, los errores y el caso de una categoría sin productos. Se los pasa a `ItemList`.
- **ItemList** y **ProductCard**: muestran la grilla de productos; cada card es un `Link` al detalle.

### Detalle de producto

- **ItemDetailContainer**: lee el `id` de la URL y obtiene el producto con `getProductById(id)`. Si no existe, muestra "Producto no encontrado" y un enlace al catálogo.
- **ItemDetail**: la información completa del producto y el `ItemCount`; al agregar, llama a `addItem` del carrito.
- **ItemCount**: contador que no baja de 1 ni supera el stock, con el botón "Agregar al carrito".

### Carrito

- **Cart**: la página `/cart`, con el estado vacío, la cantidad de unidades, la lista de `CartItem`, "Vaciar carrito" y el `CartSummary`.
- **CartItem**: cada producto, con su contador, subtotal y botón "Eliminar".
- **CartSummary**: subtotal, envío, total y el enlace "Finalizar compra" a `/checkout`.

### Usuarios

- **AuthForm**: formulario reutilizable de email y contraseña (y nombre y apellido en el registro, con la prop `conNombre`). Muestra los errores y el estado de carga.
- **Login** y **Register**: usan `AuthForm`, llaman a `login` o `register` del contexto, traducen los errores de Firebase al español (`src/features/auth/utils/authErrors.js`) y redirigen a la página de origen.
- **ProtectedRoute**: protege las rutas privadas (ver [Ruta protegida](#ruta-protegida)).

### Checkout

- **Checkout**: contenedor de la compra, en cuatro pasos. Si el carrito está vacío, redirige a `/cart`. Guarda en un estado el paso actual y los datos de envío. Al confirmar, verifica que haya usuario y productos, arma la orden con los datos de envío y el método de pago, la guarda con `createOrder` y **recién después de que se guardó** vacía el carrito y muestra el ID. Si falla, el carrito se conserva y se muestra un mensaje de error.
- **CheckoutSteps**: indicador de los pasos de la compra (Carrito, Envío, Pago y Listo), con el paso actual resaltado.
- **CheckoutForm**: formulario de envío (nombre y apellido, teléfono, dirección, ciudad y código postal), con un solo estado objeto y el nombre precompletado del usuario. Si el usuario vuelve desde el pago, conserva los datos que había completado.
- **PaymentStep**: elección del método de pago (transferencia bancaria o efectivo al recibir), con botones para volver al envío o confirmar la compra.
- **OrderSummary**: el detalle del pedido, con cada producto, el envío, el total y la cantidad de unidades.

### Otras vistas

- **NotFound**: página 404 con un enlace para volver al catálogo.

## Estructura

```
├── scripts/
│   ├── data/products.json   # Productos para cargar en Firestore
│   └── seedProducts.js      # Script de carga inicial (npm run seed)
├── src/
│   ├── components/          # Piezas compartidas: Navbar, Footer, Toast, Preloader,
│   │                        # ScrollToTop, RevealOnScroll, Cargando, EstadoVacio, MensajeError
│   ├── features/            # Una carpeta por sección, con sus componentes, contexto y servicios
│   │   ├── auth/            # AuthForm, Login, Register, UserMenu, ProtectedRoute,
│   │   │                    # AuthContext, authService y authErrors
│   │   ├── cart/            # Cart, CartItem, CartSummary, CartWidget y CartContext
│   │   ├── checkout/        # Checkout, CheckoutForm, CheckoutSteps, PaymentStep,
│   │   │                    # OrderSummary y orderService
│   │   ├── home/            # Hero, Manifesto, CategoryGrid, Banner y heroContent
│   │   ├── looks/           # LooksStrip, LookDetail y looks.js
│   │   └── products/        # ItemListContainer, ItemList, ProductCard, ProductSkeleton,
│   │                        # ItemDetailContainer, ItemDetail, ItemCount y productsService
│   ├── pages/               # Home y NotFound
│   ├── data/
│   │   └── categorias.js    # Categorías que usan el menú, los filtros y la grilla
│   ├── firebase/
│   │   └── config.js        # Inicialización de Firebase: db y auth
│   ├── App.jsx              # Providers y rutas
│   ├── main.jsx             # Punto de entrada: Bootstrap, estilos globales y tipografías
│   └── index.css            # Estilos globales, reset y variables de color
├── .env.example             # Nombres de las variables de entorno
└── firestore.rules          # Reglas de seguridad de Firestore
```

## Autora

Cristina Gonzalez · [GitHub](https://github.com/ceg1907)
