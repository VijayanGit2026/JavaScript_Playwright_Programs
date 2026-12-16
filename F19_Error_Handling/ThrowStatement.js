// Program: Demonstrate throw statement in JavaScript.
// Concept: This example explains throw statement using a practical, beginner-friendly example.

function validateStatus(status) {
  if (status !== "Passed") throw new Error("Test did not pass");
  return "Valid test status";
}

try { console.log(validateStatus("Failed")); } catch (error) { console.log(error.message); }
