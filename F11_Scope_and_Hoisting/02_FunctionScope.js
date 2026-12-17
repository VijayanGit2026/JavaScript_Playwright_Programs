// Program: Demonstrate function scope in JavaScript.
// Concept: This example explains function scope using a practical, beginner-friendly example.

console.log("===== FUNCTION SCOPE =====\n");

function runTest() {
  const testName = "Login";
  console.log("Inside function:", testName);
}
runTest();
// testName is not accessible outside runTest().
