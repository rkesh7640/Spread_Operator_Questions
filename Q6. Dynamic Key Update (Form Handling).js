//6.Dynamic Key Update (Form Handling) 
//Update dynamically using spread and computed property name. 
const formData = { 
username: "", 
email: "", 
password: "" 
}; 

const field = "email"; 
const value = "test@gmail.com"; 

//solution
const updatedform = { 
...formData, 
[field]: value 
}; 
console.log(formData);
console.log(updatedform);
