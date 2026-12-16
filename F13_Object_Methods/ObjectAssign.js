// Program: Demonstrate object assign in JavaScript.
// Concept: This example explains object assign using a practical, beginner-friendly example.

const employee = { name: "Alex", role: "QA Engineer", active: true };
console.log("Employee:", employee);
const updated = Object.assign({}, employee, { active: false });
console.log(updated);
