// Program: Demonstrate custom errors in JavaScript.
// Concept: This example explains custom errors using a practical, beginner-friendly example.

class TestDataError extends Error {
  constructor(message) { super(message); this.name = "TestDataError"; }
}

try { throw new TestDataError("Required test data is missing"); } catch (error) { console.log(error.name + ":", error.message); }
