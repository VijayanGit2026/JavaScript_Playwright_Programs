// Program: Demonstrate return statement in JavaScript.
// Concept: The return statement sends a value from a function back to its caller.

console.log("===== RETURN STATEMENT =====\n");

// Example 1: Returning a string
function getUserName() {
  return "John";
}

const userName = getUserName();
console.log("User Name:", userName);

// Example 2: Returning a calculated value
function calculateTotal(price, quantity) {
  const total = price * quantity;
  return total;
}

const totalAmount = calculateTotal(500, 3);
console.log("Total Amount:", totalAmount);

// Example 3: Returning a Boolean value
function isTestPassed(testStatus) {
  return testStatus === "Passed";
}

const result = isTestPassed("Passed");
console.log("Test Passed:", result);

// Example 4: Returning an array
function getBrowserList() {
  return ["Chrome", "Firefox", "WebKit"];
}

const browsers = getBrowserList();
console.log("Available Browsers:", browsers);

// Example 5: Function without an explicit return
function displayMessage() {
  console.log("Function executed successfully.");
}

const message = displayMessage();
console.log("Returned Value:", message);

// Notes: Return Statement
//
// 1. The return statement sends a value from a function to its caller.
//
// 2. Syntax:
//    function functionName() {
//      return value;
//    }
//
// 3. A returned value can be stored in a variable, displayed,
//    calculated or passed to another function.
//
// 4. A function can return different types of values:
//    - String.
//    - Number.
//    - Boolean.
//    - Array.
//    - Object.
//    - Another function.
//
// 5. The return statement immediately terminates the function.
//    - Statements written after return in the same execution path
//      are not executed.
//
// 6. If a function has no return statement, it returns undefined.
//
// 7. A return statement without a value also returns undefined.
//
// 8. A function can return only one value directly.
//    - Multiple values can be grouped inside an array or object.
//
// 9. In Playwright automation, returned values can be used to:
//    - Return login results.
//    - Retrieve page titles and URLs.
//    - Return test data.
//    - Check validation results.
