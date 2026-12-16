// Program: Demonstrate creating promises in JavaScript.
// Concept: This example explains creating promises using a practical, beginner-friendly example.

const task = new Promise((resolve) => {
  resolve("Operation completed");
});
task.then(console.log);
