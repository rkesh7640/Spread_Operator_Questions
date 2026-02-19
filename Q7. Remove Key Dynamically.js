// Q7. Remove Key Dynamically
// Remove key dynamically using destructuring + spread

const user = { 
id: 1, 
name: "Prajjal", 
role: "Admin", 
active: true 
}; 
const keyToRemove = "role"; 

//solution
const { [keyToRemove]: removed, ...updatedUser } = user;

console.log(user);
console.log(updatedUser);
