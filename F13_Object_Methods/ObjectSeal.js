// Program: Demonstrate object seal in JavaScript.
// Concept: This example explains object seal using a practical, beginner-friendly example.

const employee = { name: "Alex", role: "QA Engineer", active: true };
console.log("Employee:", employee);
Object.seal(employee);
console.log("Sealed:", Object.isSealed(employee));
