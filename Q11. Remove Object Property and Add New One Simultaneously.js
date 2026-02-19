// Q11. Remove Object Property and Add New One Simultaneously 
//Remove role and add accessLevel: "super" in one statement.

const user = { 
id: 1, 
username: "prajjal", 
role: "admin" 
}; 

const { role, ...newuser } = user;
newuser.accessLevel = "super";
console.log(user);
console.log(newuser);
