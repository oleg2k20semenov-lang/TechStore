
import {
    useEffect,
    useMemo,
    useState
} from 'react';

import {
    fetchProducts,
    searchProducts,
    fetchCategories
} from '../api/client.js';

import { useDebounce } from '../hooks/useDebounce.js';

import FilterBar from '../components/FilterBar/FilterBar.jsx';
import ProductCard from '../components/ProductCard/ProductCard.jsx';
import StatusView from '../components/StatusView/StatusView.jsx';

import { validatePriceRange } from '../utils/validators.js';

import styles from './HomePage.module.css';

function HomePage() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);

    const [status, setStatus] = useState('idle');
    const [error, setError] = useState('');
    const [categoriesError, setCategoriesError] = useState('');

    const [search, setSearch] = useState('');
    const debouncedSearch = useDebounce(search.trim(), 300);

    const [category, setCategory] = useState('all');
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    const [inStockOnly, setInStockOnly] = useState(false);

    const [reloadKey, setReloadKey] = useState(0);

    // Загрузка категорий из API
    useEffect(() => {
        const controller = new AbortController();

        fetchCategories({ signal: controller.signal })
            .then(setCategories)
            .catch(err => {
                if (err.name === 'AbortError') return;

                setCategoriesError(
                    'Не удалось загрузить категории'
                );
            });

        return () => controller.abort();
    }, []);

    // Загрузка каталога или выполнение поиска
    useEffect(() => {
        const controller = new AbortController();

        setStatus('loading');
        setError('');

        const request = debouncedSearch
            ? searchProducts(debouncedSearch, {
                signal: controller.signal
            })
            : fetchProducts({
                signal: controller.signal
            });

        request
            .then(data => {
                setProducts(data);
                setStatus(data.length > 0 ? 'success' : 'empty');
            })
            .catch(err => {
                if (err.name === 'AbortError') return;

                setError(
                    err.message || 'Не удалось загрузить товары'
                );

                setStatus('error');
            });

        return () => controller.abort();
    }, [debouncedSearch, reloadKey]);

    // Проверка диапазона цены
    const rangeError = validatePriceRange(
        minPrice,
        maxPrice
    );

    // Комбинированная фильтрация товаров
    const filteredProducts = useMemo(() => {
        if (rangeError) return [];

        const min = minPrice === '' ? 0 : Number(minPrice);
        const max = maxPrice === '' ? Infinity : Number(maxPrice);

        return products.filter(product => {
            const matchesCategory =
                category === 'all' ||
                product.category === category;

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

    // Сброс всех фильтров
    const resetFilters = () => {
        setCategory('all');
        setMinPrice('');
        setMaxPrice('');
        setInStockOnly(false);
        setSearch('');
    };

    // Состояние списка после применения фильтров
    const displayStatus = status === 'success'
        ? filteredProducts.length > 0
            ? 'success'
            : 'empty'
        : status;

    return (
        <div className={styles.page}>
            <section className={styles.intro}>
                <h1>Магазин электроники TechStore</h1>

                <p>
                    Выбирайте технику для работы, учёбы
                    и развлечений.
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
                    onChange={e => setSearch(e.target.value)}
                    placeholder="Введите название товара..."
                />
            </section>

            {categoriesError && (
                <p role="alert" className={styles.rangeError}>
                    {categoriesError}
                </p>
            )}

            <div className={styles.catalog}>
                <div className={styles.filtersArea}>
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
                </div>

                <section className={styles.productsSection}>
                    <div className={styles.productsHeading}>
                        <h2>Каталог товаров</h2>

                        <span>
                            Найдено: {filteredProducts.length}
                        </span>
                    </div>

                    {rangeError ? (
                        <p
                            className={styles.rangeError}
                            role="alert"
                        >
                            {rangeError}
                        </p>
                    ) : (
                        <StatusView
                            status={displayStatus}
                            error={error}
                            onRetry={() => {
                                setReloadKey(prev => prev + 1);
                            }}
                        >
                            <div className={styles.productGrid}>
                                {filteredProducts.map(product => (
                                    <ProductCard
                                        key={product.id}
                                        product={product}
                                    />
                                ))}
                            </div>
                        </StatusView>
                    )}
                </section>
            </div>
        </div>
    );
}

export default HomePage;
