// Program: Demonstrate composition in JavaScript.
// Concept: This example explains composition using a practical, beginner-friendly example.

const logger = { log(message) { console.log("LOG:", message); } };
const testRunner = { logger, run() { this.logger.log("Test executed"); } };
testRunner.run();
