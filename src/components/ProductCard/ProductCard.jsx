
import { Link, useLocation } from 'react-router-dom';

import { useCart } from '../../context/CartContext.jsx';
import { formatPrice } from '../../utils/formatters.js';

import styles from './ProductCard.module.css';

function ProductCard({ product }) {
    const { addToCart } = useCart();
    const location = useLocation();

    return (
        <article className={styles.card}>
            <Link
                to={`/product/${product.id}`}
                state={{ from: location.pathname }}
                className={styles.imageLink}
            >
                <img
                    src={product.image}
                    alt={product.title}
                    onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = '/placeholder.svg';
                    }}
                />
            </Link>

            <div className={styles.content}>
                <span className={styles.category}>
                    {product.category}
                </span>

                <h3>
                    <Link
                        to={`/product/${product.id}`}
                        state={{ from: location.pathname }}
                    >
                        {product.title}
                    </Link>
                </h3>

                <div className={styles.rating}>
                    ★ {product.rating}
                </div>

                <p className={styles.price}>
                    {formatPrice(product.price)}
                </p>

                <span
                    className={
                        product.inStock
                            ? styles.available
                            : styles.unavailable
                    }
                >
                    {product.inStock ? 'В наличии' : 'Нет в наличии'}
                </span>

                <div className={styles.actions}>
                    <Link
                        to={`/product/${product.id}`}
                        state={{ from: location.pathname }}
                        className={styles.detailsButton}
                    >
                        Подробнее
                    </Link>

                    <button
                        type="button"
                        onClick={() => addToCart(product)}
                        disabled={!product.inStock}
                    >
                        В корзину
                    </button>
                </div>
            </div>
        </article>
    );
}

export default ProductCard;
