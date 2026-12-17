// Program: Demonstrate block scope in JavaScript.
// Concept: This example explains block scope using a practical, beginner-friendly example.

console.log("===== BLOCK SCOPE =====\n");

if (true) {
  let status = "Passed";
  console.log("Inside block:", status);
}
// A let variable declared in the block is not available here.
