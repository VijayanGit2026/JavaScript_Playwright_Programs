// Program: Demonstrate const scope in JavaScript.
// Concept: This example explains const scope using a practical, beginner-friendly example.

console.log("===== CONST SCOPE =====\n");

if (true) {
  const environment = "QA";
  console.log("Environment:", environment);
}
// environment is limited to the block.
