// Program: Demonstrate object destructuring in JavaScript.
// Concept: This example explains object destructuring using a practical, beginner-friendly example.

const employee = { name: "Alex", role: "QA Engineer", active: true };
console.log("Employee:", employee);
const { name, role } = employee;
console.log(name, role);
