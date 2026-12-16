// Program: Demonstrate JavaScript execution.
// Concept: JavaScript executes statements in sequence unless control-flow instructions change the execution order.

console.log("===== JAVASCRIPT EXECUTION =====\n");

// Example 1: Sequential execution
console.log("Step 1: Start program.");
console.log("Step 2: Execute JavaScript statement.");
console.log("Step 3: Complete program.");

// Example 2: Execution using variables
const userName = "John";
const userAge = 25;

console.log("\nUser Name:", userName);
console.log("User Age:", userAge);

// Example 3: Execution using a function
function displayMessage() {
  console.log("\nFunction executed successfully.");
}

console.log("\nBefore function call.");
displayMessage();
console.log("After function call.");

// Example 4: Execution using a condition
const testStatus = "Passed";

console.log("\nChecking test status...");

if (testStatus === "Passed") {
  console.log("Test execution successful.");
} else {
  console.log("Test execution failed.");
}

// Example 5: Execution using a loop
console.log("\nLoop execution:");

for (let count = 1; count <= 3; count++) {
  console.log("Execution Count:", count);
}

// Notes: JavaScript Execution
//
// 1. JavaScript code is executed by a JavaScript engine.
//    - Browsers have JavaScript engines.
//    - Node.js also provides a JavaScript runtime environment.
//
// 2. JavaScript generally executes synchronous statements in order,
//    from top to bottom.
//
// 3. Function declarations are hoisted.
//    - They can generally be called before their declaration
//      within the same scope.
//
// 4. Function calls execute the statements inside the function body.
//
// 5. Conditional statements control which code blocks execute.
//
// 6. Loop statements execute code repeatedly while their conditions
//    allow execution to continue.
//
// 7. JavaScript execution includes:
//    - Synchronous execution.
//    - Asynchronous execution.
//
// 8. Asynchronous operations include timers, network requests
//    and other operations that complete later.
//
// 9. The event loop coordinates asynchronous callbacks and other
//    queued work after the current synchronous execution.
//
// 10. In Playwright automation, understanding execution order helps
//     when working with asynchronous browser actions and await.
//
// 11. Useful VS Code shortcuts:
//     - Run JavaScript using the configured Node.js terminal command.
//     - Ctrl + ` opens or closes the integrated terminal.
//     - Ctrl + S saves the current file.
