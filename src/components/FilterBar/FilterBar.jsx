
import { validatePriceRange } from '../../utils/validators.js';

import styles from './FilterBar.module.css';

function FilterBar({
    categories,
    category,
    onCategoryChange,
    minPrice,
    maxPrice,
    onMinPriceChange,
    onMaxPriceChange,
    inStockOnly,
    onStockChange,
    onReset
}) {
    const rangeError = validatePriceRange(minPrice, maxPrice);

    return (
        <aside className={styles.filters}>
            <h2>Фильтры</h2>

            <label>
                Категория

                <select
                    value={category}
                    onChange={e => onCategoryChange(e.target.value)}
                >
                    <option value="all">
                        Все категории
                    </option>

                    {categories.map(item => (
                        <option key={item.slug} value={item.slug}>
                            {item.name}
                        </option>
                    ))}
                </select>
            </label>

            <fieldset>
                <legend>Цена, $</legend>

                <div className={styles.priceInputs}>
                    <input
                        type="number"
                        min="0"
                        placeholder="От"
                        value={minPrice}
                        onChange={e => onMinPriceChange(e.target.value)}
                        aria-label="Минимальная цена"
                    />

                    <input
                        type="number"
                        min="0"
                        placeholder="До"
                        value={maxPrice}
                        onChange={e => onMaxPriceChange(e.target.value)}
                        aria-label="Максимальная цена"
                    />
                </div>

                {rangeError && (
                    <p className={styles.error} role="alert">
                        {rangeError}
                    </p>
                )}
            </fieldset>

            <label className={styles.stock}>
                <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={e => onStockChange(e.target.checked)}
                />

                Только в наличии
            </label>

            <button
                type="button"
                className={styles.reset}
                onClick={onReset}
            >
                Сбросить фильтры
            </button>
        </aside>
    );
}

export default FilterBar;
