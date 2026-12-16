// Program: Demonstrate object from entries in JavaScript.
// Concept: This example explains object from entries using a practical, beginner-friendly example.

const employee = { name: "Alex", role: "QA Engineer", active: true };
console.log("Employee:", employee);
const entries = [["browser", "Chromium"], ["retries", 2]];
console.log(Object.fromEntries(entries));
