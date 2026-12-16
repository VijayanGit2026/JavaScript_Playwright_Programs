// Program: Demonstrate object methods in JavaScript.
// Concept: This example explains object methods using a practical, beginner-friendly example.

const employee = { name: "Alex", role: "QA Engineer", active: true };
console.log("Employee:", employee);
employee.describe = function () { return `${this.name} - ${this.role}`; };
console.log(employee.describe());
