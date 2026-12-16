// Program: Demonstrate object iteration in JavaScript.
// Concept: This example explains object iteration using a practical, beginner-friendly example.

const employee = { name: "Alex", role: "QA Engineer", active: true };
console.log("Employee:", employee);
for (const [key, value] of Object.entries(employee)) console.log(key, value);
