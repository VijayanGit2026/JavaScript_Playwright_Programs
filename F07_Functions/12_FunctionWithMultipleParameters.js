// Program: Demonstrate function with multiple parameters in JavaScript.
// Concept: A function can accept multiple parameters to process different input values.

console.log("===== FUNCTION WITH MULTIPLE PARAMETERS =====\n");

// Example 1: Function with two parameters
function addNumbers(firstNumber, secondNumber) {
  const sum = firstNumber + secondNumber;
  console.log("Sum:", sum);
}

addNumbers(10, 20);

// Example 2: Function with three parameters
function displayUserDetails(userName, userAge, userRole) {
  console.log("User Name:", userName);
  console.log("User Age:", userAge);
  console.log("User Role:", userRole);
}

displayUserDetails("John", 25, "Tester");

// Example 3: Function with multiple parameters and return value
function calculateTotal(price, quantity, discount) {
  const total = price * quantity - discount;
  return total;
}

const totalAmount = calculateTotal(500, 3, 100);
console.log("Total Amount:", totalAmount);

// Example 4: Practical Playwright-related example
function displayTestDetails(testName, browserName, testStatus) {
  console.log("Test Name:", testName);
  console.log("Browser:", browserName);
  console.log("Test Status:", testStatus);
}

displayTestDetails("Login Test", "Chromium", "Passed");

// Notes: Function With Multiple Parameters
//
// 1. A function can accept two or more parameters.
//
// 2. Parameters are declared inside the function parentheses
//    and separated by commas.
//
// 3. Arguments are assigned to parameters according to their position.
//
// 4. The number of parameters and arguments can differ.
//    - Missing arguments receive undefined unless defaults are provided.
//    - Extra arguments are not assigned to additional named parameters.
//
// 5. Parameters can accept different JavaScript data types,
//    such as strings, numbers, Booleans, arrays and objects.
//
// 6. A function with multiple parameters can:
//    - Perform calculations.
//    - Display information.
//    - Return a result.
//    - Execute reusable tasks.
//
// 7. Default parameters can provide fallback values for omitted
//    or undefined arguments.
//
// 8. The rest parameter (...args) can collect multiple remaining
//    arguments into an array.
//
// 9. Use meaningful parameter names to improve readability.
//
// 10. In Playwright automation, multiple parameters are useful
//     for reusable functions that accept test names, browser names,
//     URLs, usernames and other test data.
