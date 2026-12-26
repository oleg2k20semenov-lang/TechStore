
import { useMemo } from 'react';
import { Link } from 'react-router-dom';

import { useCart } from '../context/CartContext.jsx';

import { calculateCartTotals } from '../utils/calculations.js';
import { formatPrice } from '../utils/formatters.js';

import styles from './CartPage.module.css';

function CartPage() {
    const {
        cartItems,
        updateQuantity,
        removeFromCart,
        clearCart
    } = useCart();

    const totals = useMemo(
        () => calculateCartTotals(cartItems),
        [cartItems]
    );

    if (cartItems.length === 0) {
        return (
            <section className={styles.empty}>
                <h1>Корзина пуста</h1>
                <p>Добавьте товары из каталога.</p>

                <Link to="/">
                    Перейти в каталог
                </Link>
            </section>
        );
    }

    return (
        <section className={styles.page}>
            <h1>Корзина</h1>

            <div className={styles.cartLayout}>
                <div className={styles.items}>
                    {cartItems.map(item => (
                        <article
                            key={item.productId}
                            className={styles.item}
                        >
                            <img
                                src={item.image}
                                alt={item.title}
                                onError={(e) => {
                                    e.currentTarget.onerror = null;
                                    e.currentTarget.src = '/placeholder.svg';
                                }}
                            />

                            <div className={styles.itemInfo}>
                                <h2>{item.title}</h2>

                                <p>{formatPrice(item.price)}</p>

                                <div className={styles.quantity}>
                                    <button
                                        type="button"
                                        aria-label={`Уменьшить количество ${item.title}`}
                                        onClick={() => updateQuantity(
                                            item.productId,
                                            item.quantity - 1
                                        )}
                                    >
                                        −
                                    </button>

                                    <span>{item.quantity}</span>

                                    <button
                                        type="button"
                                        aria-label={`Увеличить количество ${item.title}`}
                                        onClick={() => updateQuantity(
                                            item.productId,
                                            item.quantity + 1
                                        )}
                                    >
                                        +
                                    </button>
                                </div>
                            </div>

                            <div className={styles.itemActions}>
                                <strong>
                                    {formatPrice(item.price * item.quantity)}
                                </strong>

                                <button
                                    type="button"
                                    onClick={() => removeFromCart(item.productId)}
                                >
                                    Удалить
                                </button>
                            </div>
                        </article>
                    ))}

                    <button
                        type="button"
                        className={styles.clearButton}
                        onClick={clearCart}
                    >
                        Очистить корзину
                    </button>
                </div>

                <aside className={styles.summary}>
                    <h2>Ваш заказ</h2>

                    <div>
                        <span>Подытог</span>
                        <strong>{formatPrice(totals.subtotal)}</strong>
                    </div>

                    <div>
                        <span>
                            Скидка ({totals.discountPercent}%)
                        </span>

                        <strong>
                            −{formatPrice(totals.discountAmount)}
                        </strong>
                    </div>

                    <div>
                        <span>НДС ({totals.vatPercent}%)</span>
                        <strong>{formatPrice(totals.vatAmount)}</strong>
                    </div>

                    <div className={styles.total}>
                        <span>Итого</span>
                        <strong>{formatPrice(totals.total)}</strong>
                    </div>

                    <Link to="/checkout">
                        Оформить заказ
                    </Link>
                </aside>
            </div>
        </section>
    );
}

export default CartPage;
