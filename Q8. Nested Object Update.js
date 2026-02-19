// Q8. Nested Object Update
//Update city to "Kolkata" immutably using spread.

const user = { 
id: 1, 
profile: { 
name: "Prajjal", 
city: "Jaipur" 
} 
};
//Solution
const updatedUser = {
  ...user,
  profile: {...user.profile},
};
updatedUser.profile.city = "Kolkata";
console.log(user);
console.log(updatedUser);



// Q8. Nested Object Update
// //Update officeaddress to "Kolkata" immutably using spread.

// const user= { 
// id: 1, 
// profile: { 
// name: "Prajjal", 
// city: "Jaipur",
// address:{
//   localaddress: "Delhi",
//   officeaddress: "Mumbai",
//     },
//   }, 
// };
// //Solution
// const updatedUser = {
//   ...user,
//   profile: {...user.profile,
//     address:{
//       ...user.profile.address,
//       officeaddress: "Kolkata",
//     },
//   },
// };
// console.log(user);
// console.log(updatedUser);



