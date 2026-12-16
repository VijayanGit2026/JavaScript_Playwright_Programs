// Program: Demonstrate error introduction in JavaScript.
// Concept: This example explains error introduction using a practical, beginner-friendly example.

try {
  const result = JSON.parse("invalid JSON");
  console.log(result);
} catch (error) {
  console.log("Error name:", error.name);
  console.log("Error message:", error.message);
} finally {
  console.log("Execution finished.");
}
