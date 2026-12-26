
import { useEffect, useState } from 'react';

import {
    useNavigate,
    useParams,
    useLocation
} from 'react-router-dom';

import { fetchProductById } from '../api/client.js';
import { useCart } from '../context/CartContext.jsx';
import { formatPrice } from '../utils/formatters.js';

import StatusView from '../components/StatusView/StatusView.jsx';

import styles from './DetailsPage.module.css';

function DetailsPage() {
    const { id } = useParams();

    const navigate = useNavigate();
    const location = useLocation();

    const { addToCart } = useCart();

    const [product, setProduct] = useState(null);
    const [status, setStatus] = useState('loading');
    const [error, setError] = useState('');

    const loadProduct = (signal) => {
        setStatus('loading');
        setError('');

        fetchProductById(id, { signal })
            .then(data => {
                setProduct(data);
                setStatus(data ? 'success' : 'empty');
            })
            .catch(err => {
                if (err.name === 'AbortError') return;

                setError('Не удалось загрузить товар');
                setStatus('error');
            });
    };

    useEffect(() => {
        const controller = new AbortController();

        loadProduct(controller.signal);

        return () => controller.abort();
    }, [id]);

    const goBack = () => {
        navigate(location.state?.from || '/', {
            replace: true
        });
    };

    return (
        <section>
            <button
                type="button"
                className={styles.backButton}
                onClick={goBack}
            >
                ← Назад
            </button>

            <StatusView
                status={status}
                error={error || 'Товар не найден'}
                onRetry={() => {
                    const controller = new AbortController();
                    loadProduct(controller.signal);
                }}
            >
                {product && (
                    <article className={styles.details}>
                        <div className={styles.imageArea}>
                            <img
                                src={product.image}
                                alt={product.title}
                                onError={(e) => {
                                    e.currentTarget.onerror = null;
                                    e.currentTarget.src = '/placeholder.svg';
                                }}
                            />
                        </div>

                        <div className={styles.info}>
                            <span className={styles.category}>
                                {product.category}
                            </span>

                            <h1>{product.title}</h1>

                            <p className={styles.rating}>
                                ★ {product.rating}
                            </p>

                            <p>{product.description}</p>

                            <p className={styles.price}>
                                {formatPrice(product.price)}
                            </p>

                            <p>
                                {product.inStock
                                    ? 'Есть в наличии'
                                    : 'Нет в наличии'}
                            </p>

                            <button
                                type="button"
                                disabled={!product.inStock}
                                onClick={() => addToCart(product)}
                            >
                                Добавить в корзину
                            </button>
                        </div>
                    </article>
                )}
            </StatusView>
        </section>
    );
}

export default DetailsPage;
