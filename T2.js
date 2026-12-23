const cart = [
    { name: "Keyboard", price: 800, quantity: 2 },
    { name: "Mouse", price: 400, quantity: 1 },
    { name: "Monitor", price: 5000, quantity: 1 },
    { name: "USB Cable", price: 200, quantity: 3 }
];

const products = cart.map(product => ({
    name: product.name,
    price: product.price,
    quantity: product.quantity,
    total: product.price * product.quantity
}));

const finalBill = products.reduce((sum, product) => sum + product.total, 0);

const expensiveProducts = products.filter(product => product.price > 500);

products.forEach(product => {
    console.log(`${product.name} | Price: ₹${product.price} | Quantity: ${product.quantity} | Total: ₹${product.total}`);
});

console.log(`Final Bill: ₹${finalBill}`);

expensiveProducts.forEach(product => {
    console.log(`${product.name} - ₹${product.price}`);
});
