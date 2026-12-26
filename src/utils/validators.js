export function validatePriceRange(minValue, maxValue) {
    const min = minValue === '' ? 0 : Number(minValue);
    const max = maxValue === '' ? Infinity : Number(maxValue);

    if (
        !Number.isFinite(min) ||
        min < 0 ||
        !Number.isFinite(max) && max !== Infinity ||
        max < 0
    ) {
        return 'Введите корректные неотрицательные значения';
    }

    if (min > max) {
        return 'Минимальная цена не может быть больше максимальной';
    }

    return '';
}

export function validateCheckout(values) {
    const errors = {};

    if (!values.fullName.trim()) {
        errors.fullName = 'Введите ФИО';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
        errors.email = 'Введите корректный адрес электронной почты';
    }

    if (!/^[+()\d\s-]{7,20}$/.test(values.phone)) {
        errors.phone = 'Введите корректный номер телефона';
    }

    if (!values.address.trim()) {
        errors.address = 'Введите адрес доставки';
    }

    if (!values.deliveryType) {
        errors.deliveryType = 'Выберите способ доставки';
    }

    if (values.comment.length > 200) {
        errors.comment = 'Максимальная длина комментария — 200 символов';
    }

    return errors;
}