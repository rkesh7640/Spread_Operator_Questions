//Q2 E-Commerce – Update Quantity (Immutable)
// Update only the product with id = productId using spread operator.
const cart = [ 
  { id: 1, name: "Laptop", qty: 1 }, 
  { id: 2, name: "Mouse", qty: 2 }, 
  { id: 3, name: "Keyboard", qty: 2 }, 
  { id: 4, name: "pendrive", qty: 2 }, 
  { id: 5, name: "tablet", qty: 2 } 
]; 

const productId = 3; 
const newQty = 5; 

// Solution:
let updatedCart = cart.map((x) => 
  x.id === productId ? { ...x, qty: newQty } : x, 
); 
console.log(cart); 
console.log(updatedCart); 