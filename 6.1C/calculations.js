function calculateTotal(price, quantity) {
    if (!Number.isFinite(price) || !Number.isInteger(quantity) ||
        price < 0 || quantity < 0) {
        throw new Error('Invalid price or quantity');
    }

    return price * quantity;
}

module.exports = calculateTotal;
