
const MOCK_DELAY = 450;

// Тестовый каталог товаров
const PRODUCTS = [
    {
        id: 1,
        title: 'Apple iPhone 15',
        category: 'Смартфоны',
        price: 79990,
        inStock: true,
        rating: 4.8,
        image: '/placeholder.svg',
        description: 'Смартфон с OLED-дисплеем, производительным процессором и современной камерой.'
    },
    {
        id: 2,
        title: 'Samsung Galaxy S24',
        category: 'Смартфоны',
        price: 69990,
        inStock: true,
        rating: 4.7,
        image: '/placeholder.svg',
        description: 'Современный смартфон с ярким экраном и интеллектуальными функциями.'
    },
    {
        id: 3,
        title: 'Apple MacBook Air M3',
        category: 'Ноутбуки',
        price: 129990,
        inStock: true,
        rating: 4.9,
        image: '/placeholder.svg',
        description: 'Лёгкий ноутбук для работы, учёбы и повседневных задач.'
    },
    {
        id: 4,
        title: 'ASUS TUF Gaming A15',
        category: 'Ноутбуки',
        price: 109990,
        inStock: false,
        rating: 4.6,
        image: '/placeholder.svg',
        description: 'Игровой ноутбук с производительной видеокартой и системой охлаждения.'
    },
    {
        id: 5,
        title: 'Sony WH-1000XM5',
        category: 'Наушники',
        price: 32990,
        inStock: true,
        rating: 4.9,
        image: '/placeholder.svg',
        description: 'Беспроводные наушники с активным шумоподавлением.'
    },
    {
        id: 6,
        title: 'Apple AirPods Pro 2',
        category: 'Наушники',
        price: 24990,
        inStock: true,
        rating: 4.8,
        image: '/placeholder.svg',
        description: 'Компактные беспроводные наушники с адаптивным звуком.'
    },
    {
        id: 7,
        title: 'Samsung Galaxy Tab S9',
        category: 'Планшеты',
        price: 58990,
        inStock: false,
        rating: 4.7,
        image: '/placeholder.svg',
        description: 'Универсальный планшет для развлечений и продуктивной работы.'
    },
    {
        id: 8,
        title: 'Apple iPad Air',
        category: 'Планшеты',
        price: 64990,
        inStock: true,
        rating: 4.8,
        image: '/placeholder.svg',
        description: 'Тонкий планшет с качественным дисплеем и высокой производительностью.'
    }
];

// Имитация асинхронного запроса
function mockRequest(callback, signal) {
    return new Promise((resolve, reject) => {
        if (signal?.aborted) {
            reject(new DOMException('Запрос отменён', 'AbortError'));
            return;
        }

        let settled = false;

        const cleanup = () => {
            clearTimeout(timer);
            signal?.removeEventListener('abort', handleAbort);
        };

        const handleAbort = () => {
            if (settled) return;

            settled = true;
            cleanup();

            reject(new DOMException('Запрос отменён', 'AbortError'));
        };

        const timer = setTimeout(() => {
            if (settled) return;

            settled = true;
            cleanup();

            try {
                resolve(callback());
            } catch (error) {
                reject(error);
            }
        }, MOCK_DELAY);

        signal?.addEventListener('abort', handleAbort, {
            once: true
        });
    });
}

// Получение всего каталога
export function fetchProducts({ signal } = {}) {
    return mockRequest(() => [...PRODUCTS], signal);
}

// Поиск товаров
export function searchProducts(query, { signal } = {}) {
    const normalized = query.trim().toLowerCase();

    return mockRequest(() => {
        return PRODUCTS.filter(product =>
            product.title.toLowerCase().includes(normalized)
        );
    }, signal);
}

// Получение товара по ID
export function fetchProductById(id, { signal } = {}) {
    return mockRequest(() => {
        return PRODUCTS.find(
            product => String(product.id) === String(id)
        ) || null;
    }, signal);
}
