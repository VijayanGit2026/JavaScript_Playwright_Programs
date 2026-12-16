// Program: Demonstrate promise reject in JavaScript.
// Concept: This example explains promise reject using a practical, beginner-friendly example.

Promise.reject(new Error("Request failed")).catch((error) => console.log(error.message));
