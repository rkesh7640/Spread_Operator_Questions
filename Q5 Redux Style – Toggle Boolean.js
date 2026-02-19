//Q5 Redux Style – Toggle Boolean
// Return new state where isLoggedIn is toggled using spread operator.
const state = {
  isLoggedIn: false,
  theme: "dark"
};

// Solution:
function toggle(state) {
  return {
    ...state,
    isLoggedIn: !state.isLoggedIn,
    theme: state.theme === "dark" ? "light" : "dark"
  };
}
let newState = toggle(state);
let newState2 = toggle(newState);
let newState3 = toggle(newState2);
//original
console.log(state);
//new states
console.log(newState);
console.log(newState2);
console.log(newState3);
