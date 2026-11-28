const menu = {
    burger: 8.5,
    pizza: 12,
    salad: 6.75,
    juice: 3
};

function calculateBill(orderItems) {
    const prices = orderItems.map(item => {
        if (!Object.prototype.hasOwnProperty.call(menu, item)) {
            throw new Error(`"${item}" is not available on the menu.`);
        }
        return menu[item];
    });

    return prices.reduce((total, price) => total + price, 0);
}

[
    ["burger", "juice", "salad"],
    ["pizza", "sushi"]
].forEach(order => {
    try {
        console.log(`Order (${order.join(", ")}): $${calculateBill(order).toFixed(2)}`);
    } catch (error) {
        console.error(`Unable to process order: ${error.message}`);
    }
});
