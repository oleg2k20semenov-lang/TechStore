
import {
    useCallback,
    useEffect,
    useMemo,
    useState
} from 'react';

import { fetchProducts, searchProducts } from '../api/client.js';
import { useDebounce } from '../hooks/useDebounce.js';

import FilterBar from '../components/FilterBar/FilterBar.jsx';
import ProductCard from '../components/ProductCard/ProductCard.jsx';
import StatusView from '../components/StatusView/StatusView.jsx';

import { validatePriceRange } from '../utils/validators.js';

import styles from './HomePage.module.css';

function HomePage() {
    const [products, setProducts] = useState([]);
    const [status, setStatus] = useState('loading');
    const [error, setError] = useState('');

    const [search, setSearch] = useState('');
    const debouncedSearch = useDebounce(search.trim(), 300);

    const [category, setCategory] = useState('all');
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    const [inStockOnly, setInStockOnly] = useState(false);

    const loadProducts = useCallback((signal) => {
        setStatus('loading');
        setError('');

        const request = debouncedSearch
            ? searchProducts(debouncedSearch, { signal })
            : fetchProducts({ signal });

        request
            .then(data => {
                setProducts(data);
                setStatus(data.length ? 'success' : 'empty');
            })
            .catch(err => {
                if (err.name === 'AbortError') return;

                setError(err.message || 'Не удалось загрузить каталог');
                setStatus('error');
            });
    }, [debouncedSearch]);

    // Загрузка и поиск с отменой предыдущего запроса
    useEffect(() => {
        const controller = new AbortController();

        loadProducts(controller.signal);

        return () => controller.abort();
    }, [loadProducts]);

    // Список категорий
    const categories = useMemo(() => {
        return [...new Set(products.map(product => product.category))];
    }, [products]);

    const rangeError = validatePriceRange(minPrice, maxPrice);

    // Комбинированная фильтрация
    const filteredProducts = useMemo(() => {
        if (rangeError) return [];

        const min = minPrice === '' ? 0 : Number(minPrice);
        const max = maxPrice === '' ? Infinity : Number(maxPrice);

        return products.filter(product => {
            const matchesCategory =
                category === 'all' || product.category === category;

            const matchesMin = product.price >= min;
            const matchesMax = product.price <= max;

            const matchesStock =
                !inStockOnly || product.inStock;

            return (
                matchesCategory &&
                matchesMin &&
                matchesMax &&
                matchesStock
            );
        });
    }, [
        products,
        category,
        minPrice,
        maxPrice,
        inStockOnly,
        rangeError
    ]);

    // Сброс фильтров
    const resetFilters = () => {
        setCategory('all');
        setMinPrice('');
        setMaxPrice('');
        setInStockOnly(false);
        setSearch('');
    };

    return (
        <div className={styles.page}>
            <section className={styles.intro}>
                <h1>Магазин электроники TechStore</h1>
                <p>
                    Выбирайте технику для работы, учёбы и развлечений.
                </p>
            </section>

            <section className={styles.searchSection}>
                <label htmlFor="product-search">
                    Поиск товаров
                </label>

                <input
                    id="product-search"
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Введите название товара..."
                />
            </section>

            <div className={styles.catalog}>
                <FilterBar
                    categories={categories}
                    category={category}
                    onCategoryChange={setCategory}
                    minPrice={minPrice}
                    maxPrice={maxPrice}
                    onMinPriceChange={setMinPrice}
                    onMaxPriceChange={setMaxPrice}
                    inStockOnly={inStockOnly}
                    onStockChange={setInStockOnly}
                    onReset={resetFilters}
                />

                <section className={styles.productsSection}>
                    <div className={styles.productsHeading}>
                        <h2>Каталог товаров</h2>

                        <span>
                            Найдено: {filteredProducts.length}
                        </span>
                    </div>

                    <StatusView
                        status={status === 'success' && !rangeError &&
                            filteredProducts.length === 0
                            ? 'empty'
                            : status === 'success' && !rangeError
                                ? 'success'
                                : status}
                        error={rangeError || error}
                        onRetry={() => {
                            const controller = new AbortController();
                            loadProducts(controller.signal);
                        }}
                    >
                        {rangeError ? (
                            <p className={styles.rangeError} role="alert">
                                {rangeError}
                            </p>
                        ) : (
                            <div className={styles.productGrid}>
                                {filteredProducts.map(product => (
                                    <ProductCard
                                        key={product.id}
                                        product={product}
                                    />
                                ))}
                            </div>
                        )}
                    </StatusView>
                </section>
            </div>
        </div>
    );
}

export default HomePage;
