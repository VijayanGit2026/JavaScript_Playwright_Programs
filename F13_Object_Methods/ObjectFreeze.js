// Program: Demonstrate object freeze in JavaScript.
// Concept: This example explains object freeze using a practical, beginner-friendly example.

const employee = { name: "Alex", role: "QA Engineer", active: true };
console.log("Employee:", employee);
Object.freeze(employee);
console.log("Frozen:", Object.isFrozen(employee));
