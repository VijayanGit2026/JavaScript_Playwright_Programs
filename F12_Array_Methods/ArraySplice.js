// Program: Demonstrate array splice in JavaScript.
// Concept: This example explains array splice using a practical, beginner-friendly example.

const testCases = ["Login", "Search", "Checkout"];
console.log("Original:", testCases);
const removed = testCases.splice(1, 1, "Profile");
console.log("Removed:", removed);
