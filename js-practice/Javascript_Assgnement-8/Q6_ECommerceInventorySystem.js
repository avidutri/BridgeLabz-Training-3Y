const products = [
    { id: 1, name: "Notebook", category: "Stationery", price: 3, stock: 4 },
    { id: 2, name: "Pen set", category: "Stationery", price: 8, stock: 20 },
    { id: 3, name: "Mug", category: "Home", price: 12, stock: 3 },
    { id: 4, name: "Desk lamp", category: "Home", price: 35, stock: 7 },
    { id: 5, name: "USB drive", category: "Electronics", price: 15, stock: 2 }
];

function getLowStockProducts(items, threshold = 5) {
    return items.filter(product => product.stock < threshold);
}

function sortProductsByPrice(items) {
    return [...items].sort((first, second) => first.price - second.price);
}

function calculateTotalInventoryValue(items) {
    return items.reduce((total, product) => total + product.price * product.stock, 0);
}

function groupByCategory(items) {
    return items.reduce((groups, product) => {
        if (!groups[product.category]) {
            groups[product.category] = [];
        }
        groups[product.category].push(product);
        return groups;
    }, {});
}

console.log("Low stock products:", getLowStockProducts(products));
console.log("Products sorted by price:", sortProductsByPrice(products));
console.log(`Total inventory value: $${calculateTotalInventoryValue(products).toFixed(2)}`);
console.log("Products grouped by category:", groupByCategory(products));
