//Q12. Deep Nested Array Update 
// Update name of user with id 2 to "Prajjal" immutably.
const state = { 
users: [ 
{ id: 1, name: "A" }, 
{ id: 2, name: "B" } 
] 
}; 
const targetId = 2; 

const newstate = {
  ...state,
  users: state.users.map((user) => 
    user.id === targetId ? { ...user, name: "Prajjal" } : user
  )
};
console.log(state);
console.log(newstate);