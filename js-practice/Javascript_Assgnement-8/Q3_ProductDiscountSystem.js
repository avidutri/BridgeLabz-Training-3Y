function Product(name, price) {
    this.name = name;
    this.price = price;
}

Product.prototype.applyDiscount = function (percent) {
    if (!Number.isFinite(percent) || percent < 0 || percent > 100) {
        throw new RangeError("Discount must be between 0 and 100 percent.");
    }

    return this.price * (1 - percent / 100);
};

const products = [
    new Product("Keyboard", 80),
    new Product("Headphones", 120),
    new Product("Monitor", 250)
];
const discounts = [10, 15, 20];

products.forEach((product, index) => {
    const discountedPrice = product.applyDiscount(discounts[index]);
    console.log(
        `${product.name}: $${product.price.toFixed(2)} with ${discounts[index]}% off = $${discountedPrice.toFixed(2)}`
    );
});

console.log("Abstraction: callers provide a discount percentage without managing the price calculation.");
