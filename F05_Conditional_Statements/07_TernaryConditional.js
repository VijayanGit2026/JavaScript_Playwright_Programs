// Program: Demonstrate ternary conditional in JavaScript.
// Concept: This example explains ternary conditional using practical examples.

console.log("===== TERNARY CONDITIONAL =====\n");

// Example 1: Basic ternary conditional
console.log("Example 1: Basic Ternary Conditional");

let age = 25;

let ageResult = age >= 18 ? "Adult" : "Minor";

console.log("Age:", age);
console.log("Result:", ageResult);

// Example 2: Checking login status
console.log("\nExample 2: Login Status");

let isLoggedIn = true;

let loginMessage = isLoggedIn ? "Login successful." : "Please login.";

console.log("Logged In:", isLoggedIn);
console.log("Message:", loginMessage);

// Example 3: Checking even or odd
console.log("\nExample 3: Even or Odd");

let number = 8;

let numberResult = number % 2 === 0 ? "Even" : "Odd";

console.log("Number:", number);
console.log("Result:", numberResult);

// Example 4: Checking test status
console.log("\nExample 4: Test Status");

let testStatus = "Success";

let testMessage = testStatus === "Success" ? "Test passed." : "Test failed.";

console.log("Test Status:", testStatus);
console.log("Message:", testMessage);

// Example 5: Checking marks
console.log("\nExample 5: Student Result");

let marks = 75;

let result = marks >= 50 ? "Pass" : "Fail";

console.log("Marks:", marks);
console.log("Result:", result);

// Notes: Ternary Conditional
//
// 1. The ternary operator is a conditional operator.
//    - It is used to make decisions based on a condition.
//    - It is a short form of a simple if...else statement.
//
// 2. Syntax:
//    - condition ? expressionIfTrue : expressionIfFalse.
//
// 3. The condition is evaluated first.
//    - If true, the expression after ? is evaluated.
//    - If false, the expression after : is evaluated.
//
// 4. The ternary operator returns a value.
//    - The returned value can be stored in a variable.
//    - It can also be used directly in console.log().
//
// 5. The ternary operator contains three parts.
//    - Condition.
//    - Expression for the true result.
//    - Expression for the false result.
//
// 6. Ternary operators can be used with comparison operators.
//    - Examples: >, <, >=, <=, ===, !==.
//
// 7. Nested ternary operators are supported.
//    - They allow multiple conditional choices.
//    - Avoid excessive nesting because it reduces readability.
//
// 8. Difference between if...else and ternary.
//    - if...else is suitable for complex logic and multiple statements.
//    - Ternary is suitable for simple conditions that return a value.
//
// 9. Common automation use cases:
//    - Selecting expected test messages.
//    - Checking login status.
//    - Evaluating test results.
//    - Choosing values based on conditions.
