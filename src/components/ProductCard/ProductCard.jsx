
import { Link, useLocation } from 'react-router-dom';

import { useCart } from '../../context/CartContext.jsx';
import { formatPrice } from '../../utils/formatters.js';

import styles from './ProductCard.module.css';

function ProductCard({ product }) {
    const { addToCart } = useCart();
    const location = useLocation();

    const productPath = `/product/${product.id}`;
    const categoryName = product.category.replaceAll('-', ' ');

    return (
        <article className={styles.card}>
            <Link
                to={productPath}
                state={{ from: location.pathname }}
                className={styles.imageLink}
            >
                <img
                    src={product.image}
                    alt={product.title}
                    loading="lazy"
                    onError={e => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = '/placeholder.svg';
                    }}
                />
            </Link>

            <div className={styles.content}>
                <span className={styles.category}>
                    {categoryName}
                </span>

                <h3>
                    <Link
                        to={productPath}
                        state={{ from: location.pathname }}
                    >
                        {product.title}
                    </Link>
                </h3>

                <div className={styles.rating}>
                    ★ {product.rating.toFixed(1)}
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
                    {product.inStock
                        ? `В наличии: ${product.stock} шт.`
                        : 'Нет в наличии'}
                </span>

                <div className={styles.actions}>
                    <Link
                        to={productPath}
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
