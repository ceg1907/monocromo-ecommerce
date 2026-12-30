import ItemDetailContainer from './components/ItemDetailContainer/ItemDetailContainer';
import ItemListContainer from './components/ItemListContainer/ItemListContainer';
import Navbar from './components/Navbar/Navbar';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NotFound from './components/NotFound/NotFound';
import { CartProvider } from './context/CartContext';
import Cart from './components/Cart/Cart';
import { AuthProvider } from './context/AuthContext';
import Login from './components/Login/Login';
import Register from './components/Register/Register';
import Checkout from './components/Checkout/Checkout';
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';
import Home from './components/Home/Home';
import Footer from './components/Footer/Footer';
import LookDetail from './components/LookDetail/LookDetail';
import Toast from './components/Toast/Toast';
import LooksStrip from './components/LooksStrip/LooksStrip';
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
