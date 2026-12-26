
import { useEffect, useState } from 'react';
import NotFoundPage from './NotFoundPage.jsx';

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
    const [status, setStatus] = useState('idle');
    const [error, setError] = useState('');
    const [reloadKey, setReloadKey] = useState(0);

    // Загрузка товара по ID
    useEffect(() => {
        const controller = new AbortController();

        setStatus('loading');
        setError('');
        setProduct(null);

        fetchProductById(id, {
            signal: controller.signal
        })
            .then(data => {
                setProduct(data);
                setStatus(data ? 'success' : 'empty');
            })
            .catch(err => {
                if (err.name === 'AbortError') return;

                setError(
                    err.message || 'Не удалось загрузить товар'
                );

                setStatus('error');
            });

        return () => controller.abort();
    }, [id, reloadKey]);

    // Возврат на предыдущую страницу
    const goBack = () => {
        navigate(location.state?.from || '/');
    };
    if (status === 'empty') {
    return <NotFoundPage />;
    }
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
                error={error}
                onRetry={() => setReloadKey(prev => prev + 1)}
            >
                {product && (
                    <article className={styles.details}>
                        <div className={styles.imageArea}>
                            <img
                                src={product.image}
                                alt={product.title}
                                onError={e => {
                                    e.currentTarget.onerror = null;
                                    e.currentTarget.src = '/placeholder.svg';
                                }}
                            />
                        </div>

                        <div className={styles.info}>
                            <span className={styles.category}>
                                {product.category.replaceAll('-', ' ')}
                            </span>

                            <h1>{product.title}</h1>

                            <p className={styles.rating}>
                                ★ {product.rating.toFixed(1)}
                            </p>

                            <p>{product.description}</p>

                            <p className={styles.price}>
                                {formatPrice(product.price)}
                            </p>

                            <p>
                                {product.inStock
                                    ? `В наличии: ${product.stock} шт.`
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
