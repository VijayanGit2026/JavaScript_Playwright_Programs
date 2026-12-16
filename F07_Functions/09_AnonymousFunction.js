// Program: Demonstrate anonymous function in JavaScript.
// Concept: An anonymous function is a function that does not have its own name.

console.log("===== ANONYMOUS FUNCTION =====\n");

// Example 1: Anonymous function assigned to a variable
const greetUser = function () {
  console.log("Hello! Welcome to JavaScript.");
};

greetUser();

// Example 2: Anonymous function with parameters
const displayUserDetails = function (userName, userRole) {
  console.log("User Name:", userName);
  console.log("User Role:", userRole);
};

displayUserDetails("John", "Tester");

// Example 3: Anonymous function with a return value
const calculateTotal = function (price, quantity) {
  return price * quantity;
};

const totalAmount = calculateTotal(500, 3);
console.log("Total Amount:", totalAmount);

// Example 4: Anonymous function passed as a callback
setTimeout(function () {
  console.log("Callback executed successfully.");
}, 1000);

// Notes: Anonymous Function
//
// 1. An anonymous function is a function without an explicit name.
//
// 2. Syntax:
//    const functionName = function() {
//      // Statements
//    };
//
// 3. An anonymous function can be:
//    - Assigned to a variable.
//    - Passed as an argument to another function.
//    - Used as a callback function.
//
// 4. An anonymous function assigned to a variable can be called
//    using that variable name.
//
// 5. Function expressions can be named or anonymous.
//
// 6. Anonymous functions assigned to const or let variables
//    cannot be called before the assignment is executed.
//
// 7. Anonymous functions are commonly used with:
//    - setTimeout() and setInterval().
//    - Array methods such as map(), filter() and forEach().
//    - Event handlers.
//    - Callback functions.
//
// 8. In Playwright automation, anonymous functions are useful
//    when passing callback logic to methods and event handlers.
//
// 9. An anonymous function is different from an arrow function.
//    - Anonymous functions use the function keyword.
//    - Arrow functions use the => syntax.
