// Program: Demonstrate let scope in JavaScript.
// Concept: This example explains let scope using a practical, beginner-friendly example.

console.log("===== LET SCOPE =====\n");

if (true) {
  let result = "Block scoped";
  console.log(result);
}
// result cannot be accessed outside the block.
