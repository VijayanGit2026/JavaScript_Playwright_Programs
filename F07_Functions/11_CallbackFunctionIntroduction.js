// Program: Demonstrate callback function introduction in JavaScript.
// Concept: A callback function is passed as an argument to another function and executed by it.

console.log("===== CALLBACK FUNCTION INTRODUCTION =====\n");

// Example 1: Basic callback function
function greetUser(callback) {
  console.log("Welcome to JavaScript.");

  callback();
}

function displayMessage() {
  console.log("Callback function executed.");
}

greetUser(displayMessage);

// Example 2: Callback function using an anonymous function
function displayTestStatus(callback) {
  console.log("Executing Login Test...");

  callback();
}

displayTestStatus(function () {
  console.log("Login Test Passed.");
});

// Example 3: Callback function with arguments
function calculateTotal(price, quantity, callback) {
  const total = price * quantity;

  callback(total);
}

function displayTotal(amount) {
  console.log("Total Amount:", amount);
}

calculateTotal(500, 3, displayTotal);

// Example 4: Callback function using an arrow function
function executeTest(callback) {
  console.log("Test execution started.");

  callback();
}

executeTest(() => {
  console.log("Test execution completed.");
});

// Notes: Callback Function Introduction
//
// 1. A callback is a function passed as an argument to another function.
//
// 2. The receiving function decides when to execute the callback.
//
// 3. Basic syntax:
//    function mainFunction(callback) {
//      callback();
//    }
//
// 4. A callback can be:
//    - A named function.
//    - An anonymous function.
//    - An arrow function.
//
// 5. A callback can receive arguments from the receiving function.
//
// 6. Callback functions can be used in:
//    - Synchronous operations.
//    - Asynchronous operations.
//
// 7. A synchronous callback executes during the execution of
//    the receiving function.
//
// 8. An asynchronous callback may execute later, after an operation
//    such as a timer, event or network request completes.
//
// 9. Passing a callback and executing a callback are different:
//    - callback passes the function reference.
//    - callback() executes the function.
//
// 10. In Playwright automation, callback functions are useful for:
//     - Handling events.
//     - Providing functions to array methods.
//     - Executing custom logic in supported callbacks.
//     - Working with asynchronous operations.
