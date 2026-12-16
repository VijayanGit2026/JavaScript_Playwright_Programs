// Program: Demonstrate function arguments in JavaScript.
// Concept: Function arguments are the actual values passed to a function when it is called.

console.log("===== FUNCTION ARGUMENTS =====\n");

// Example 1: Passing a string argument
function greetUser(userName) {
  console.log("Welcome,", userName);
}

greetUser("John");

// Example 2: Passing multiple arguments
function displayUserDetails(userName, userAge) {
  console.log("User Name:", userName);
  console.log("User Age:", userAge);
}

displayUserDetails("David", 25);

// Example 3: Passing numeric arguments
function calculateTotal(price, quantity) {
  const total = price * quantity;
  console.log("Total Amount:", total);
}

calculateTotal(500, 3);

// Example 4: Passing different arguments to the same function
function displayTestDetails(testName, testStatus) {
  console.log("Test Name:", testName);
  console.log("Test Status:", testStatus);
}

displayTestDetails("Login Test", "Passed");
displayTestDetails("Search Test", "Failed");

// Notes: Function Arguments
//
// 1. Arguments are the actual values supplied when a function is called.
//
// 2. Parameters and arguments are different:
//    - Parameters are variables defined in the function declaration.
//    - Arguments are values passed during the function call.
//
// 3. Arguments are assigned to parameters according to their position.
//
// 4. JavaScript allows different types of arguments:
//    - String arguments.
//    - Number arguments.
//    - Boolean arguments.
//    - Array and object arguments.
//    - Function arguments.
//
// 5. If fewer arguments are passed than there are parameters,
//    the remaining parameters receive undefined unless default values exist.
//
// 6. Extra arguments can be passed.
//    - They are not automatically assigned to additional named parameters.
//    - They can be accessed using the rest parameter (...args).
//
// 7. JavaScript passes arguments by value.
//    - For objects, the value passed is a reference to the object.
//    - Mutating the referenced object can affect the original object.
//
// 8. In Playwright automation, arguments allow reusable functions
//    to accept test data such as usernames, passwords and URLs.
