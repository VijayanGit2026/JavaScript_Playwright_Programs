// Program: Demonstrate handling async errors in JavaScript.
// Concept: This example explains handling async errors using a practical, beginner-friendly example.

try {
  const result = JSON.parse("invalid JSON");
  console.log(result);
} catch (error) {
  console.log("Error name:", error.name);
  console.log("Error message:", error.message);
} finally {
  console.log("Execution finished.");
}
