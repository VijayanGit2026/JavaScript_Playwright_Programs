// Program: Demonstrate function introduction in JavaScript.
// Concept: A function is a reusable block of code designed to perform a specific task.

console.log("===== FUNCTION INTRODUCTION =====\n");

// Example 1: Function declaration
function greetUser() {
  console.log("Hello! Welcome to JavaScript Functions.");
}

// Example 2: Calling the function
greetUser();

// Example 3: Calling the same function again
greetUser();

// Example 4: Function with a practical task
function displayTestStatus() {
  const testName = "Login Test";
  const testStatus = "Passed";

  console.log("Test Name:", testName);
  console.log("Test Status:", testStatus);
}

displayTestStatus();

// Notes: Function Introduction
//
// 1. A function is a reusable block of code designed to perform a specific task.
//
// 2. Function declaration syntax:
//    function functionName() {
//      // Code to execute
//    }
//
// 3. A function does not execute just because it is declared.
//    - It must be called to execute.
//    - A function can be called multiple times.
//
// 4. Function names should be meaningful and generally use camelCase.
//
// 5. Functions help with:
//    - Code reusability.
//    - Reducing code duplication.
//    - Improving readability and organization.
//    - Dividing large programs into smaller tasks.
//
// 6. In Playwright automation, functions can be used to:
//    - Perform login actions.
//    - Navigate to a webpage.
//    - Execute repeated test steps.
//    - Verify application behavior.
