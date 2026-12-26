
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import { useCart } from '../context/CartContext.jsx';

import { validateCheckout } from '../utils/validators.js';
import { calculateCartTotals } from '../utils/calculations.js';
import { formatPrice } from '../utils/formatters.js';

import styles from './CheckoutPage.module.css';

const INITIAL_VALUES = {
    fullName: '',
    email: '',
    phone: '',
    address: '',
    deliveryType: 'courier',
    comment: ''
};

function CheckoutPage() {
    const { cartItems, clearCart } = useCart();

    const [values, setValues] = useState(INITIAL_VALUES);
    const [touched, setTouched] = useState({});
    const [hasSubmitted, setHasSubmitted] = useState(false);
    const [orderCompleted, setOrderCompleted] = useState(false);

    const errors = validateCheckout(values);

    const totals = useMemo(
    () => calculateCartTotals(cartItems),
    [cartItems]
);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setValues(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleBlur = (e) => {
        setTouched(prev => ({
            ...prev,
            [e.target.name]: true
        }));
    };

    const showError = (field) => {
        return Boolean(errors[field]) &&
            (touched[field] || hasSubmitted);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setHasSubmitted(true);

        if (Object.keys(errors).length > 0) {
            return;
        }

        if (cartItems.length === 0) {
            return;
        }

        setOrderCompleted(true);
        clearCart();
    };

    if (orderCompleted) {
        return (
            <section className={styles.success}>
                <h1>Заказ оформлен!</h1>
                <p>
                    Спасибо за покупку. Ваш заказ успешно создан.
                </p>

                <Link to="/">
                    Вернуться в каталог
                </Link>
            </section>
        );
    }

    if (cartItems.length === 0) {
        return (
            <section className={styles.success}>
                <h1>Нет товаров для оформления</h1>
                <Link to="/">Перейти в каталог</Link>
            </section>
        );
    }

    return (
        <section className={styles.page}>
            <h1>Оформление заказа</h1>

            <div className={styles.checkoutLayout}>
                <form
                    className={styles.form}
                    onSubmit={handleSubmit}
                    noValidate
                >
                    <h2>Данные покупателя</h2>

                    <label>
                        ФИО

                        <input
                            name="fullName"
                            value={values.fullName}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            aria-invalid={showError('fullName')}
                            aria-describedby={
                                showError('fullName')
                                    ? 'fullName-error'
                                    : undefined
                            }
                            className={
                                showError('fullName')
                                    ? styles.invalid
                                    : ''
                            }
                        />
                    </label>

                    {showError('fullName') && (
                        <p id="fullName-error" className={styles.error} role="alert">
                            {errors.fullName}
                        </p>
                    )}

                    <label>
                        Электронная почта

                        <input
                            type="email"
                            name="email"
                            value={values.email}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            aria-invalid={showError('email')}
                            aria-describedby={
                                showError('email') ? 'email-error' : undefined
                            }
                            className={
                                showError('email') ? styles.invalid : ''
                            }
                        />
                    </label>

                    {showError('email') && (
                        <p id="email-error" className={styles.error} role="alert">
                            {errors.email}
                        </p>
                    )}

                    <label>
                        Телефон

                        <input
                            type="tel"
                            name="phone"
                            value={values.phone}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            aria-invalid={showError('phone')}
                            aria-describedby={
                                showError('phone') ? 'phone-error' : undefined
                            }
                            className={
                                showError('phone') ? styles.invalid : ''
                            }
                        />
                    </label>

                    {showError('phone') && (
                        <p id="phone-error" className={styles.error} role="alert">
                            {errors.phone}
                        </p>
                    )}

                    <label>
                        Адрес доставки

                        <input
                            name="address"
                            value={values.address}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            aria-invalid={showError('address')}
                            aria-describedby={
                                showError('address') ? 'address-error' : undefined
                            }
                            className={
                                showError('address') ? styles.invalid : ''
                            }
                        />
                    </label>

                    {showError('address') && (
                        <p id="address-error" className={styles.error} role="alert">
                            {errors.address}
                        </p>
                    )}

                    <label>
                        Способ доставки

                        <select
                            name="deliveryType"
                            value={values.deliveryType}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            aria-invalid={showError('deliveryType')}
                        >
                            <option value="courier">Курьер</option>
                            <option value="pickup">Самовывоз</option>
                        </select>
                    </label>

                    {showError('deliveryType') && (
                        <p className={styles.error} role="alert">
                            {errors.deliveryType}
                        </p>
                    )}

                    <label>
                        Комментарий к заказу

                        <textarea
                        name="comment"
                        value={values.comment}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={showError('comment')}
                        aria-describedby={
                            showError('comment')
                                ? 'comment-error comment-counter'
                                : 'comment-counter'
                        }
                    />
                    </label>

                    {showError('comment') && (
    <p
        id="comment-error"
        className={styles.error}
        role="alert"
    >
        {errors.comment}
    </p>
)}

                    <span id="comment-counter" className={styles.counter}>
                        {values.comment.length} / 200
                    </span>

                    <button type="submit">
                        Подтвердить заказ
                    </button>
                </form>

                <aside className={styles.summary}>
                    <h2>Итого к оплате</h2>

                    <p>
                        Товаров: {cartItems.reduce(
                            (sum, item) => sum + item.quantity,
                            0
                        )}
                    </p>

                    <p>Подытог: {formatPrice(totals.subtotal)}</p>

                    <p>
                        Скидка: −{formatPrice(totals.discountAmount)}
                    </p>

                    <p>НДС: {formatPrice(totals.vatAmount)}</p>

                    <strong>{formatPrice(totals.total)}</strong>

                    <Link to="/cart">Вернуться в корзину</Link>
                </aside>
            </div>
        </section>
    );
}

export default CheckoutPage;
