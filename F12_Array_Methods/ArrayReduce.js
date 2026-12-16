// Program: Demonstrate array reduce in JavaScript.
// Concept: This example explains array reduce using a practical, beginner-friendly example.

const testCases = ["Login", "Search", "Checkout"];
console.log("Original:", testCases);
console.log("Total characters:", testCases.reduce((total, test) => total + test.length, 0));
