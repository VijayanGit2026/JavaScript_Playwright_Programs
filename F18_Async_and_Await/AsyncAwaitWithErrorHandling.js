// Program: Demonstrate async await with error handling in JavaScript.
// Concept: This example explains async await with error handling using a practical, beginner-friendly example.

async function runTest() {
  try {
    throw new Error("Example test failure");
  } catch (error) {
    console.log("Handled error:", error.message);
  }
}

runTest();
