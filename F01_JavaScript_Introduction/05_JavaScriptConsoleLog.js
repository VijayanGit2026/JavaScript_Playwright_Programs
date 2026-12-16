// Program: Demonstrate JavaScript console methods.
// Concept: Console methods display messages, values and debugging information during JavaScript execution.

console.log("===== JAVASCRIPT CONSOLE METHODS =====\n");

// Example 1: Display a simple message
console.log("Welcome to JavaScript.");

// Example 2: Display string and numeric values
const userName = "John";
const userAge = 25;

console.log("User Name:", userName);
console.log("User Age:", userAge);

// Example 3: Display multiple values
const browserName = "Chrome";
const testStatus = "Passed";

console.log("Browser:", browserName, "| Test Status:", testStatus);

// Example 4: Display calculated values
const firstNumber = 10;
const secondNumber = 20;

console.log("Sum:", firstNumber + secondNumber);

// Example 5: Display an array
const browsers = ["Chrome", "Firefox", "WebKit"];

console.log("\nBrowser List:");
console.log(browsers);

// Example 6: Display an object
const testDetails = {
  testName: "Login Test",
  browser: "Chrome",
  status: "Passed",
};

console.log("\nTest Details:");
console.log(testDetails);

// Example 7: Display tabular data
const testResults = [
  { testName: "Login Test", status: "Passed" },
  { testName: "Search Test", status: "Passed" },
  { testName: "Payment Test", status: "Failed" },
];

console.log("\nTest Results Table:");
console.table(testResults);

// Example 8: Display a warning and an error
console.warn("\nWarning: This is a sample warning message.");
console.error("Error: This is a sample error message.");

// Example 9: Display a message using console.info
console.info("\nJavaScript console methods demonstrated successfully.");

// Notes: JavaScript Console Methods
//
// 1. The console object provides methods for displaying information
//    and debugging JavaScript programs.
//
// 2. Common console methods include:
//    - console.log(): Displays general information.
//    - console.info(): Displays informational messages.
//    - console.warn(): Displays warning messages.
//    - console.error(): Displays error messages.
//    - console.table(): Displays tabular data.
//
// 3. console.log() can display:
//    - Strings.
//    - Numbers.
//    - Booleans.
//    - Arrays.
//    - Objects.
//    - Multiple values.
//
// 4. console.table() is useful for displaying arrays of objects
//    and tabular data.
//
// 5. Console output is useful for checking variable values,
//    tracking execution and debugging programs.
//
// 6. Console methods do not normally stop JavaScript execution.
//    - console.error() displays an error message but does not
//      automatically throw a JavaScript exception.
//
// 7. Browser developer tools provide a Console panel.
//    - Common shortcut: F12 or Ctrl + Shift + J in supported browsers.
//    - Node.js displays console output in the terminal.
//
// 8. In Playwright automation, console methods help to:
//    - Debug test execution.
//    - Display test data.
//    - Track browser actions.
//    - Investigate failures.
