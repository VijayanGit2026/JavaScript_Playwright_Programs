// Program: Demonstrate promise catch in JavaScript.
// Concept: This example explains promise catch using a practical, beginner-friendly example.

Promise.reject(new Error("Sample failure")).catch((error) => console.log("Handled:", error.message));
