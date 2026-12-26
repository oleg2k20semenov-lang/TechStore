
import {
    createContext,
    useContext,
    useEffect,
    useMemo,
    useState
} from 'react';

const CartContext = createContext(null);

const STORAGE_KEY = 'techstore-cart';

// Провайдер корзины
export function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            const parsed = saved ? JSON.parse(saved) : [];

            return Array.isArray(parsed) ? parsed : [];
        } catch {
            return [];
        }
    });

    // Сохраняем корзину
    useEffect(() => {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(cartItems)
        );
    }, [cartItems]);

    // Добавление товара
    const addToCart = (product) => {
        setCartItems(prevItems => {
            const existing = prevItems.find(
                item => item.productId === product.id
            );

            if (existing) {
                return prevItems.map(item =>
                    item.productId === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [
                ...prevItems,
                {
                    productId: product.id,
                    title: product.title,
                    price: product.price,
                    image: product.image,
                    quantity: 1
                }
            ];
        });
    };

    // Изменение количества
    const updateQuantity = (productId, quantity) => {
        const safeQuantity = Math.max(1, Math.floor(Number(quantity) || 1));

        setCartItems(prevItems =>
            prevItems.map(item =>
                item.productId === productId
                    ? { ...item, quantity: safeQuantity }
                    : item
            )
        );
    };

    // Удаление позиции
    const removeFromCart = (productId) => {
        setCartItems(prevItems =>
            prevItems.filter(item => item.productId !== productId)
        );
    };

    // Очистка корзины
    const clearCart = () => {
        setCartItems([]);
    };

    const value = useMemo(() => ({
        cartItems,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart
    }), [cartItems]);

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
}

// Собственный хук доступа к контексту
export function useCart() {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error(
            'useCart должен использоваться внутри CartProvider'
        );
    }

    return context;
}
