import ItemDetailContainer from './features/products/components/ItemDetailContainer/ItemDetailContainer';
import ItemListContainer from './features/products/components/ItemListContainer/ItemListContainer';
import Navbar from './components/Navbar/Navbar';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NotFound from './pages/NotFound/NotFound';
import { CartProvider } from './features/cart/context/CartContext';
import Cart from './features/cart/components/Cart/Cart';
import { AuthProvider } from './features/auth/context/AuthContext';
import Login from './features/auth/components/Login/Login';
import Register from './features/auth/components/Register/Register';
import Checkout from './features/checkout/components/Checkout/Checkout';
import ProtectedRoute from './features/auth/components/ProtectedRoute/ProtectedRoute';
import Home from './pages/Home/Home';
import Footer from './components/Footer/Footer';
import LookDetail from './features/looks/components/LookDetail/LookDetail';
import Toast from './components/Toast/Toast';
import LooksStrip from './features/looks/components/LooksStrip/LooksStrip';
import Preloader from './components/Preloader/Preloader';
import RevealOnScroll from './components/RevealOnScroll/RevealOnScroll';
import ScrollToTop from './components/ScrollToTop/ScrollToTop';
function App() {
    return (
        <BrowserRouter>
            <ScrollToTop />
            <AuthProvider>
                <CartProvider>
                    <Preloader />
                    <Navbar />
                    <Routes>
                        <Route path='/' element={<Home />} />
                        <Route
                            path='/coleccion'
                            element={<ItemListContainer />}
                        />
                        <Route
                            path='/category/:id'
                            element={<ItemListContainer />}
                        />
                        <Route
                            path='/item/:id'
                            element={<ItemDetailContainer />}
                        />
                        <Route
                            path='/looks'
                            element={
                                <main>
                                    <LooksStrip />
                                </main>
                            }
                        />
                        <Route path='/look/:id' element={<LookDetail />} />
                        <Route path='/cart' element={<Cart />} />
                        <Route path='/login' element={<Login />} />
                        <Route path='/register' element={<Register />} />
                        <Route
                            path='/checkout'
                            element={
                                <ProtectedRoute>
                                    <Checkout />
                                </ProtectedRoute>
                            }
                        />
                        <Route path='*' element={<NotFound />} />
                    </Routes>
                    <Footer />
                    <Toast />
                    <RevealOnScroll />
                </CartProvider>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
