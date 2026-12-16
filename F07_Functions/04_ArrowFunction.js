// Program: Demonstrate arrow function in JavaScript.
// Concept: An arrow function provides a shorter syntax for writing function expressions.

console.log("===== ARROW FUNCTION =====\n");

// Example 1: Basic arrow function
const greetUser = () => {
  console.log("Hello! Welcome to JavaScript.");
};

// Calling the arrow function
greetUser();

// Example 2: Arrow function with a practical task
const displayTestDetails = () => {
  const testName = "Login Test";
  const testStatus = "Passed";

  console.log("Test Name:", testName);
  console.log("Test Status:", testStatus);
};

displayTestDetails();

// Example 3: Arrow function with a single expression
const displayMessage = () =>
  console.log("Playwright automation is easy to learn.");

displayMessage();

// Notes: Arrow Function
//
// 1. An arrow function is a shorter way to write a function expression.
//
// 2. Syntax:
//    const functionName = () => {
//      // Statements
//    };
//
// 3. The arrow symbol => separates the parameters from the function body.
//
// 4. Arrow function variations:
//    - No parameters: () => { }
//    - One parameter: name => { }
//    - Multiple parameters: (name, age) => { }
//
// 5. When the function body contains one expression, curly braces
//    and the return keyword can be omitted.
//    - Example: const add = (a, b) => a + b;
//
// 6. Arrow functions have an implicit return when written with
//    an expression body.
//    - A block body using { } requires an explicit return when
//      a value needs to be returned.
//
// 7. Arrow functions do not have their own this, arguments,
//    or prototype, and cannot be used as constructors.
//
// 8. Arrow functions are commonly used for:
//    - Callback functions.
//    - Array methods such as map(), filter() and forEach().
//    - Short reusable functions.
//    - Playwright test helper functions.
