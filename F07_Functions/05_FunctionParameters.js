// Program: Demonstrate function parameters in JavaScript.
// Concept: Function parameters allow values to be passed into a function for processing.

console.log("===== FUNCTION PARAMETERS =====\n");

// Example 1: Function with one parameter
function greetUser(userName) {
  console.log("Welcome,", userName);
}

// Calling the function with an argument
greetUser("John");

// Example 2: Function with multiple parameters
function displayUserDetails(userName, userAge) {
  console.log("User Name:", userName);
  console.log("User Age:", userAge);
}

displayUserDetails("David", 25);

// Example 3: Function parameters used in a calculation
function calculateTotal(price, quantity) {
  const total = price * quantity;
  console.log("Total Amount:", total);
}

calculateTotal(500, 3);

// Example 4: Reusing the same function with different arguments
greetUser("Sarah");
greetUser("Michael");

// Notes: Function Parameters
//
// 1. Parameters are variables listed inside the parentheses
//    in a function definition.
//
// 2. Arguments are the actual values passed when calling a function.
//
// 3. A function can have:
//    - No parameters.
//    - One parameter.
//    - Multiple parameters.
//
// 4. Multiple parameters are separated by commas.
//
// 5. Arguments are assigned to parameters according to their position.
//
// 6. If an argument is omitted, its parameter receives undefined,
//    unless a default parameter value is specified.
//
// 7. JavaScript does not require parameter data types to be declared.
//    - Parameters can receive values of different data types.
//
// 8. Parameters allow functions to be reusable with different inputs.
//
// 9. In Playwright automation, parameters can make reusable functions
//    flexible, such as login functions accepting usernames and passwords.
