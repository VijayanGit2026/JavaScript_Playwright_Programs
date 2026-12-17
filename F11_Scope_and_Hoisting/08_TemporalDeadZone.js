// Program: Demonstrate temporal dead zone in JavaScript.
// Concept: This example explains temporal dead zone using a practical, beginner-friendly example.

console.log("===== TEMPORAL DEAD ZONE =====\n");

// Accessing a let/const binding before its declaration causes ReferenceError.
try {
  console.log(testStatus);
} catch (error) {
  console.log("Expected error:", error.name);
}
let testStatus = "Ready";
console.log("After declaration:", testStatus);
