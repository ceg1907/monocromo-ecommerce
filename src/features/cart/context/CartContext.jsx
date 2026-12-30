/* eslint-disable react-refresh/only-export-components */

import {
    createContext,
    useContext,
    useState,
    useEffect,
    useCallback,
} from 'react';

const COSTO_ENVIO = 5000;
const ENVIO_GRATIS_DESDE = 150000;

export const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
    const [cart, setCart] = useState(() => {
        try {
            const guardado = JSON.parse(localStorage.getItem('localCart'));
            return Array.isArray(guardado) ? guardado : [];
        } catch {
            return [];
        }
    });
    const [aviso, setAviso] = useState(null);
    useEffect(() => {
        localStorage.setItem('localCart', JSON.stringify(cart));
    }, [cart]);

    const addItem = (item, quantity) => {
        setCart((prev) => {
            const existe = prev.find((p) => p.id === item.id);
            if (existe) {
                return prev.map((p) =>
                    p.id === item.id
                        ? {
                              ...p,
                              quantity: Math.min(
                                  p.quantity + quantity,
                                  p.stock,
                              ),
                          }
                        : p,
                );
            }
            return [...prev, { ...item, quantity }];
        });
        setAviso({
            texto: 'Se agregó al carrito correctamente',
            id: Date.now(),
        });
    };

    const removeItem = (id) => {
        setCart((prev) => prev.filter((p) => p.id !== id));
    };

    const updateQuantity = (id, cantidad) => {
        setCart((prev) =>
            prev.map((p) => (p.id === id ? { ...p, quantity: cantidad } : p)),
        );
    };

    const clear = () => {
        setCart([]);
    };
    const cerrarAviso = useCallback(() => {
        setAviso(null);
    }, []);

    const isInCart = (id) => {
        return cart.some((p) => p.id === id);
    };

    const totalItems = cart.reduce((acc, p) => acc + p.quantity, 0);
    const totalPrice = cart.reduce((acc, p) => acc + p.price * p.quantity, 0);
    const shipping = totalPrice >= ENVIO_GRATIS_DESDE ? 0 : COSTO_ENVIO;
    const totalConEnvio = totalPrice + shipping;

    return (
        <CartContext.Provider
            value={{
                cart,
                addItem,
                removeItem,
                clear,
                isInCart,
                totalItems,
                totalPrice,
                shipping,
                totalConEnvio,
                updateQuantity,
                aviso,
                cerrarAviso,
            }}>
            {children}
        </CartContext.Provider>
    );
}
