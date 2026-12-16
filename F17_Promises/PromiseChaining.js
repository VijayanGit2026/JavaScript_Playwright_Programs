// Program: Demonstrate promise chaining in JavaScript.
// Concept: This example explains promise chaining using a practical, beginner-friendly example.

Promise.resolve(5).then((value) => value * 2).then((value) => value + 1).then(console.log);
