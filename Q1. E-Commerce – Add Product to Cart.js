// Q1 E-Commerce – Add Product to Cart
// Create a new cart array using spread operator that adds newProduct without mutating original cart.
const cart = [
  { id: 1, name: "Laptop", qty: 1 },
  { id: 2, name: "Mouse", qty: 2 }
];
const newProduct = { id: 3, name: "Keyboard", qty: 1 };
// Solution:
const updatedCart = [...cart, newProduct];
console.log(cart);
console.log(updatedCart);