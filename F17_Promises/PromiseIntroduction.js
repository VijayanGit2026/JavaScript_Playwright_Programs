// Program: Demonstrate promise introduction in JavaScript.
// Concept: This example explains promise introduction using a practical, beginner-friendly example.

const task = new Promise((resolve) => resolve("Test data ready"));
task.then((message) => console.log(message));
