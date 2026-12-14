import ItemDetailContainer from './components/ItemDetailContainer/ItemDetailContainer';
import ItemListContainer from './components/ItemListContainer/ItemListContainer';
import Navbar from './components/Navbar/Navbar';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NotFound from './components/NotFound/NotFound';
import { CartProvider } from './context/CartContext';
function App() {
    return (
        <BrowserRouter>
            <CartProvider>
                <Navbar />
                <Routes>
                    <Route
                        path='/'
                        element={
                            <ItemListContainer greeting='Bienvenida a monocromo: el gris también es un color' />
                        }
                    />
                    <Route
                        path='/category/:id'
                        element={
                            <ItemListContainer greeting='Bienvenida a monocromo: el gris también es un color' />
                        }
                    />
                    <Route path='/item/:id' element={<ItemDetailContainer />} />
                    <Route path='*' element={<NotFound />} />
                </Routes>
            </CartProvider>
        </BrowserRouter>
    );
}

export default App;
