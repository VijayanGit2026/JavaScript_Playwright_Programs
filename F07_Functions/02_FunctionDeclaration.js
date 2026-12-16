// Program: Demonstrate function declaration in JavaScript.
// Concept: A function declaration defines a reusable, named block of code.

console.log("===== FUNCTION DECLARATION =====\n");

// Example 1: Basic function declaration
function greetUser() {
  console.log("Hello! Welcome to JavaScript.");
}

// Calling the function
greetUser();

// Example 2: Function declaration with another task
function displayTestName() {
  console.log("Test Name: Login Test");
}

displayTestName();

// Example 3: Calling the same function multiple times
greetUser();
greetUser();

// Notes: Function Declaration
//
// 1. A function declaration defines a named function using the function keyword.
//
// 2. Syntax:
//    function functionName() {
//      // Statements
//    }
//
// 3. A function declaration has two main parts:
//    - Function definition: Defines the function and its statements.
//    - Function call: Executes the function.
//
// 4. A function declaration is hoisted.
//    - It can generally be called before its declaration in the same scope.
//    - This differs from function expressions assigned to const or let.
//
// 5. A function can be called multiple times, avoiding repeated code.
//
// 6. Function names should be meaningful and generally use camelCase.
//
// 7. In Playwright automation, function declarations can organize reusable
//    actions such as login, navigation and test-data setup.
