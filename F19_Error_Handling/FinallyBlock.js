// Program: Demonstrate finally block in JavaScript.
// Concept: This example explains finally block using a practical, beginner-friendly example.

try {
  const result = JSON.parse("invalid JSON");
  console.log(result);
} catch (error) {
  console.log("Error name:", error.name);
  console.log("Error message:", error.message);
} finally {
  console.log("Execution finished.");
}
