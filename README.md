# monocromo®

E-commerce de indumentaria en escala de grises: prendas atemporales en blanco, negro y todos los tonos del medio.

🔗 **Demo:** [monocromo-ecommerce.vercel.app](https://monocromo-ecommerce.vercel.app)

Proyecto final del curso de **React JS**. Se construyó por etapas (pre-entregas) hasta llegar a una tienda completa con catálogo, carrito, inicio de sesión y generación de órdenes, publicada en Vercel.

## Estado del proyecto

✅ Terminado. Entrega final publicada en [Vercel](https://monocromo-ecommerce.vercel.app).

## Funcionalidades

### Tienda

- Catálogo de productos obtenido desde **Cloud Firestore**, con filtro por categoría hecho en el servidor (`query` + `where`).
- Detalle de cada producto con selector de cantidad que respeta el stock. Si un producto no tiene stock, no se puede agregar al carrito.
- Etiquetas de stock en las tarjetas: **"Sin stock"** (y la tarjeta en gris) y **"Últimas unidades"** cuando quedan 3 o menos.
- **Looks:** conjuntos armados con fotos propias. Cada look muestra sus prendas (traídas de Firestore), el precio total y un botón **"Comprar el look"** que agrega todas las prendas con stock al carrito.
- Aviso emergente (_toast_) cada vez que se agrega algo al carrito, con un enlace para verlo.
- Carrito global con Context API: agregar, cambiar cantidades, eliminar, vaciar, envío y total. Se guarda en `localStorage`, así no se pierde al recargar ni al iniciar sesión.
- Registro (con nombre y apellido), inicio y cierre de sesión con **Firebase Authentication**. La sesión se mantiene al recargar la página.
- Checkout protegido: solo se puede comprar con una sesión iniciada, y con productos en el carrito.
- Checkout en cuatro pasos (Carrito → Envío → Pago → Listo), con formulario de envío validado, elección del método de pago y generación de la orden en Firestore, con su ID como confirmación.
- Reglas de seguridad de Firestore.

### Diseño y experiencia de uso

- Diseño propio en escala de grises, hecho a partir de un prototipo, con las tipografías Bricolage Grotesque e Instrument Serif.
- **Home** con portada (con el producto destacado traído de Firestore), frase de la marca, grilla de categorías, banner, vista previa de la colección y tira de looks.
- Menú con **Productos**, **Categorías** (desplegable) y **Looks**, y menú hamburguesa en el celular.
- Adaptado a computadora, tablet y celular.
- **Animaciones:** pantalla de carga con contador (una sola vez por visita), entrada de la portada, zoom de la foto principal, secciones que aparecen al hacer scroll y banner que se abre. Se desactivan si el sistema tiene activado "reducir movimiento".
- **Estados de carga:** tarjetas fantasma (_skeleton_) en el catálogo y un indicador giratorio en el detalle, los looks y la verificación de sesión.
- **Estados vacíos y errores:** diseño propio para el carrito vacío, la categoría sin productos, el producto o look inexistente y la página 404. Los errores de carga tienen un botón **"Reintentar"**, y los de formularios se muestran en rojo según el sistema visual.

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
- Animaciones con CSS (`@keyframes`, `transition`, `animation-timeline`) e `IntersectionObserver`
- ESLint
- [Vercel](https://vercel.com/) para la publicación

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

El proyecto incluye un script que sube productos desde un archivo JSON de `scripts/data/` a la colección `products`:

```bash
npm run seed          # carga scripts/data/products.json
npm run seed:nuevos   # carga scripts/data/products-nuevos.json
```

Cada archivo se carga **una sola vez** (si se repite, los productos quedan duplicados). Como las reglas definitivas no permiten escribir productos, hay que habilitar la escritura de `products` en la consola de Firebase solo mientras corre el script, y volver a cerrarla enseguida.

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

Las categorías son `abrigos`, `tejidos`, `camisas`, `pantalones`, `accesorios` y `faldas`. La lista que usan el menú, los filtros y la grilla del Home está en `src/data/categorias.js`.

#### `orders`

Un documento por compra, creado con `addDoc`. Ejemplo de estructura:

```json
{
    "buyer": {
        "nombre": "Ana Pérez",
        "telefono": "1123456789",
        "direccion": "Calle Falsa 123",
        "ciudad": "Ciudad de ejemplo",
        "codigoPostal": "1000"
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

La aplicación usa **React Router** (`react-router-dom`). En `App.jsx`, `BrowserRouter` envuelve toda la app y `Routes` decide qué vista mostrar según la dirección. La `Navbar` y el `Footer` están fuera de `Routes`, por eso se ven en todas las páginas. `ScrollToTop` lleva la página arriba de todo cada vez que cambia la ruta.

| Ruta            | Componente            | Qué muestra                                           |
| --------------- | --------------------- | ----------------------------------------------------- |
| `/`             | `Home`                | Portada, categorías, banner, vista previa y looks     |
| `/coleccion`    | `ItemListContainer`   | Todos los productos, con filtros por categoría        |
| `/category/:id` | `ItemListContainer`   | Solo los productos de la categoría indicada en la URL |
| `/item/:id`     | `ItemDetailContainer` | El detalle del producto con ese `id`                  |
| `/looks`        | `LooksStrip`          | Todos los looks                                       |
| `/look/:id`     | `LookDetail`          | Las prendas de un look y el botón para comprarlo      |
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
| `aviso` y `cerrarAviso`        | El mensaje del _toast_: `addItem` lo activa y `cerrarAviso` (con `useCallback`) lo cierra.                  |

Todas las actualizaciones son **inmutables**: siempre se crea un array nuevo con el spread, `.map()` o `.filter()`. Al arrancar, el carrito se lee de `localStorage`, y un `useEffect` con `[cart]` lo guarda cada vez que cambia.

## Componentes

### Compartidos

- **Navbar**: logo (`Link` al inicio), los enlaces **Productos** y **Looks**, el desplegable **Categorías** (generado con `.map()` desde `categorias.js`), el `UserMenu` y el `CartWidget`. En el celular se convierte en menú hamburguesa.
- **Footer**: enlaces de la tienda y de ayuda, y el logo grande.
- **Toast**: el aviso de "Se agregó al carrito correctamente", que se cierra solo a los pocos segundos.
- **Preloader**: la pantalla de carga con contador. Se muestra una vez por visita (usa `sessionStorage`).
- **RevealOnScroll**: un `IntersectionObserver` que anima los elementos con la clase `reveal` cuando entran en la pantalla, y un `MutationObserver` que detecta los que aparecen después (por ejemplo, los productos que llegan de Firestore).
- **ScrollToTop**: vuelve arriba al cambiar de página.
- **Cargando**, **EstadoVacio** y **MensajeError**: el indicador de carga, los estados vacíos (con título, texto y botón) y la tarjeta de error con "Reintentar".

### Home

- **Hero**: la portada, con el producto destacado traído de Firestore. Sus textos e imagen se editan en `src/features/home/data/heroContent.jsx`.
- **Manifesto**, **CategoryGrid** y **Banner**: la frase de la marca, la grilla de categorías y el banner "Hecho para durar".

### Catálogo

- **UserMenu**: si hay sesión, muestra "Hola, nombre", el email y un botón con ícono para cerrar sesión; si no, un ícono que lleva al login. No muestra nada mientras se valida la sesión.
- **CartWidget**: botón del carrito con la cantidad de unidades. Si hay productos, abre un desplegable con la lista, el total y "Ver carrito"; si está vacío, lleva a `/cart`.
- **ItemListContainer**: lee la categoría de la URL con `useParams` y pide los productos a Firestore con `getProducts(id)`. Muestra el _skeleton_ mientras carga, el error con "Reintentar" y el estado vacío si la categoría no tiene productos. Con la prop `vistaPrevia` (en el Home) muestra solo 4 productos y un enlace a toda la colección.
- **ItemList** y **ProductCard**: muestran la grilla de productos; cada card es un `Link` al detalle, con zoom y "Ver detalle" al pasar el mouse, y la etiqueta de stock cuando corresponde.
- **ProductSkeleton**: las tarjetas fantasma que se ven mientras cargan los productos.

### Detalle de producto

- **ItemDetailContainer**: lee el `id` de la URL y obtiene el producto con `getProductById(id)`. Si no existe, muestra "Producto no encontrado" y un enlace al catálogo.
- **ItemDetail**: la información completa del producto y el `ItemCount`; al agregar, llama a `addItem` del carrito. Si no hay stock, muestra un aviso en lugar del contador.
- **ItemCount**: contador que no baja de 1 ni supera el stock, con el botón "Agregar al carrito".

### Looks

- **LooksStrip**: la tira de looks (en el celular se desliza de costado). Los looks y los IDs de sus prendas están en `src/features/looks/data/looks.js`.
- **LookDetail**: la foto del look, sus prendas (pedidas a Firestore con `Promise.all`), el total y el botón "Comprar el look".

### Carrito

- **Cart**: la página `/cart`, con el estado vacío, la cantidad de unidades, la lista de `CartItem`, "Vaciar carrito" y el `CartSummary`.
- **CartItem**: cada producto, con su contador, subtotal y botón "Eliminar".
- **CartSummary**: subtotal, envío, total y el enlace "Iniciar compra" a `/checkout`.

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

- **NotFound**: página 404 con un enlace a la colección.

## Publicación en Vercel

La app está publicada en **[monocromo-ecommerce.vercel.app](https://monocromo-ecommerce.vercel.app)**, conectada al repositorio de GitHub: cada cambio en `main` se publica solo.

- **`vercel.json`**: redirige todas las direcciones a `index.html`, para que las rutas internas (como `/item/:id` o `/checkout`) funcionen al recargar la página.
- **Variables de entorno**: las seis `VITE_FIREBASE_*` están cargadas en la configuración del proyecto en Vercel, porque el `.env` no se sube al repositorio.
- **Dominio autorizado**: `monocromo-ecommerce.vercel.app` está agregado en Firebase Authentication, para que el registro y el inicio de sesión funcionen en producción.

## Estructura

```
├── scripts/
│   ├── data/
│   │   ├── products.json         # Productos iniciales (npm run seed)
│   │   └── products-nuevos.json  # Productos de los looks (npm run seed:nuevos)
│   └── seedProducts.js      # Script de carga a Firestore
├── public/img/              # Fotos de productos, categorías, looks y portada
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
├── firestore.rules          # Reglas de seguridad de Firestore
└── vercel.json              # Configuración de las rutas en Vercel
```

## Autora

[@ceg1907](https://github.com/ceg1907) en GitHub
