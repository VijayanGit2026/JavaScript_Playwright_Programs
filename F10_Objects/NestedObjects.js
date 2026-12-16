// Program: Demonstrate nested objects in JavaScript.
// Concept: This example explains nested objects using a practical, beginner-friendly example.

const employee = { name: "Alex", role: "QA Engineer", active: true };
console.log("Employee:", employee);
const profile = { employee, contact: { city: "Chennai" } };
console.log(profile.contact.city);
