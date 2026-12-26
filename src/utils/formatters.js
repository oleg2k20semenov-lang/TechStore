
export function formatPrice(value) {
    return Number(value).toLocaleString('ru-RU', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}
