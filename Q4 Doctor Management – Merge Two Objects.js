//Q4 Doctor Management – Merge Two Objects
//  Merge both objects using spread operator.
const doctorBasic = {
  name: "Dr. Sharma",
  specialization: "Cardiology"
};
const doctorExtra = {
  experience: 12,
  rating: 4.8
};

// Solution:
const mergedDoctor = { ...doctorBasic, ...doctorExtra };
//original doctorBasic and doctorExtra objects
console.log(doctorBasic);
console.log(doctorExtra);
//merged doctor object with all properties
console.log(mergedDoctor);