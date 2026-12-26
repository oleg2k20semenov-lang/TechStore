
const API_BASE_URL = (
    import.meta.env.VITE_API_BASE_URL || 'https://dummyjson.com'
).replace(/\/+$/, '');

const ELECTRONICS_CATEGORIES = new Set([
    'smartphones',
    'laptops',
    'tablets',
    'mobile-accessories'
]);

async function request(path, { signal, notFoundAsNull = false } = {}) {
    const response = await fetch(`${API_BASE_URL}${path}`, {
        headers: {
            Accept: 'application/json'
        },
        signal
    });

    if (notFoundAsNull && response.status === 404) {
        return null;
    }

    if (!response.ok) {
        throw new Error(
            `Ошибка сервера: ${response.status} ${response.statusText}`
        );
    }

    return response.json();
}

// Проверяем, относится ли товар к электронике
function isElectronics(product) {
    return ELECTRONICS_CATEGORIES.has(product.category);
}

// Нормализуем товар
function normalizeProduct(product) {
    return {
        id: product.id,
        title: product.title,
        category: product.category,
        price: product.price,
        inStock: product.stock > 0,
        rating: product.rating ?? 0,
        image:
            product.thumbnail ||
            product.images?.[0] ||
            '/placeholder.svg',
        description: product.description || 'Описание отсутствует',
        stock: product.stock ?? 0
    };
}

// Весь каталог электроники
export async function fetchProducts({ signal } = {}) {
    const data = await request('/products?limit=0', { signal });

    if (!Array.isArray(data.products)) {
        throw new Error('Некорректный ответ сервера');
    }

    return data.products
        .filter(isElectronics)
        .map(normalizeProduct);
}

// Поиск электроники
export async function searchProducts(query, { signal } = {}) {
    const normalized = query.trim();

    if (!normalized) {
        return fetchProducts({ signal });
    }

    const params = new URLSearchParams({
        q: normalized,
        limit: '0'
    });

    const data = await request(
        `/products/search?${params.toString()}`,
        { signal }
    );

    if (!Array.isArray(data.products)) {
        throw new Error('Некорректный ответ поиска');
    }

    return data.products
        .filter(isElectronics)
        .map(normalizeProduct);
}

// Категории электроники
export async function fetchCategories({ signal } = {}) {
    const data = await request('/products/categories', { signal });

    if (!Array.isArray(data)) {
        throw new Error('Не удалось получить категории');
    }

    return data
        .filter(category =>
            ELECTRONICS_CATEGORIES.has(category.slug)
        )
        .map(category => ({
            slug: category.slug,
            name: category.name
        }));
}

// Товар по ID
export async function fetchProductById(id, { signal } = {}) {
    const data = await request(
        `/products/${encodeURIComponent(id)}`,
        {
            signal,
            notFoundAsNull: true
        }
    );

    if (!data || !isElectronics(data)) {
        return null;
    }

    return normalizeProduct(data);
}
