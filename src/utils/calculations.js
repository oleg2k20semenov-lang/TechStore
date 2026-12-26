
export function calculateCartTotals(items) {
    const subtotal = items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    // Скидка 5% при сумме от 500 USD
    const discountPercent = subtotal >= 500 ? 5 : 0;

    const discountAmount =
        subtotal * discountPercent / 100;

    const taxableAmount = subtotal - discountAmount;

    const vatPercent = 20;

    const vatAmount =
        taxableAmount * vatPercent / 100;

    const total = taxableAmount + vatAmount;

    return {
        subtotal,
        discountPercent,
        discountAmount,
        vatPercent,
        vatAmount,
        total
    };
}
