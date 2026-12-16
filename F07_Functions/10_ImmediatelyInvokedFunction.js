// Program: Demonstrate immediately invoked function in JavaScript.
// Concept: An IIFE is a function that executes immediately after it is defined.

console.log("===== IMMEDIATELY INVOKED FUNCTION =====\n");

// Example 1: Basic IIFE
(function () {
  console.log("Hello! This function executes immediately.");
})();

// Example 2: IIFE with parameters
(function (userName) {
  console.log("Welcome,", userName);
})("John");

// Example 3: IIFE with a return value
const totalAmount = (function (price, quantity) {
  return price * quantity;
})(500, 3);

console.log("Total Amount:", totalAmount);

// Example 4: Arrow function IIFE
(() => {
  console.log("Arrow function IIFE executed successfully.");
})();

// Notes: Immediately Invoked Function Expression (IIFE)
//
// 1. IIFE stands for Immediately Invoked Function Expression.
//
// 2. An IIFE is defined and executed immediately.
//
// 3. Basic syntax:
//    (function() {
//      // Statements
//    })();
//
// 4. The function expression is wrapped in parentheses.
//    - The final parentheses () invoke the function immediately.
//
// 5. An IIFE can accept parameters and arguments.
//
// 6. An IIFE can return a value that can be stored in a variable.
//
// 7. IIFEs can be written using:
//    - Function expressions.
//    - Arrow functions.
//
// 8. Variables declared with var, let or const inside an IIFE
//    are scoped to its function body, unless explicitly exposed.
//
// 9. Common uses of IIFEs:
//    - Creating a private function scope.
//    - Avoiding unnecessary global variables.
//    - Running one-time initialization code.
//
// 10. In modern JavaScript, modules and block scope also help
//     prevent global variable pollution.
//
// 11. In Playwright automation, an IIFE can be used for one-time
//     setup logic, although it is not required for ordinary test functions.
