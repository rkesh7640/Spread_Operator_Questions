//Q3 HR System – Add Employee Property Conditionally
// If promoted, add salary: 90000 using spread. Otherwise return unchanged object.
const employee = {
  id: 101,
  name: "Rahul",
  role: "Developer"
};
const isPromoted = true;

// Solution:
let updatedData = { 
  ...employee, 
  ...(isPromoted && { salary: 90000 }), 
};
//original data before promotion
console.log(employee);  
//updated data after if employee is promoted or not
console.log(updatedData); 