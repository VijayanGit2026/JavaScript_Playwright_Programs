// Program: Demonstrate function expression in JavaScript.
// Concept: A function expression stores a function in a variable for reuse.

console.log("===== FUNCTION EXPRESSION =====\n");

// Example 1: Basic function expression
const greetUser = function () {
  console.log("Hello! Welcome to JavaScript.");
};

// Calling the function expression
greetUser();

// Example 2: Function expression with a practical task
const displayTestDetails = function () {
  const testName = "Login Test";
  const testStatus = "Passed";

  console.log("Test Name:", testName);
  console.log("Test Status:", testStatus);
};

displayTestDetails();

// Example 3: Calling the same function multiple times
greetUser();

// Notes: Function Expression
//
// 1. A function expression creates a function and assigns it to a variable.
//
// 2. Syntax:
//    const functionName = function() {
//      // Statements
//    };
//
// 3. The function can be called using the variable name followed by parentheses.
//
// 4. Function expressions can be:
//    - Named function expressions.
//    - Anonymous function expressions.
//
// 5. A function expression assigned to const or let is not available
//    before its assignment is executed.
//    - This differs from function declaration hoisting.
//
// 6. A const variable prevents reassignment of the variable,
//    but does not make the function itself immutable.
//
// 7. Function expressions are useful for:
//    - Assigning functions to variables.
//    - Passing functions as arguments.
//    - Creating callback functions.
//    - Organizing reusable automation actions.
//
// 8. In Playwright, function expressions can store reusable actions
//    such as login, navigation and validation steps.
