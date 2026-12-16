// Program: Demonstrate ternary operator in JavaScript.
// Concept: This example explains ternary operator using practical examples.

console.log("===== TERNARY OPERATOR =====\n");

// Example 1: Basic ternary operator
console.log("Example 1: Basic Ternary Operator");

const age = 25;

const ageMessage = age >= 18 ? "Eligible" : "Not Eligible";

console.log("Age:", age);
console.log("Result:", ageMessage);

// Example 2: Checking login status
console.log("\nExample 2: Login Status");

const isLoggedIn = true;

const loginMessage = isLoggedIn ? "Login Successful" : "Please Login";

console.log("Logged In:", isLoggedIn);
console.log("Message:", loginMessage);

// Example 3: Checking even or odd number
console.log("\nExample 3: Even or Odd");

const number = 10;

const numberType = number % 2 === 0 ? "Even" : "Odd";

console.log("Number:", number);
console.log("Type:", numberType);

// Example 4: Ternary operator with comparison
console.log("\nExample 4: Comparing Values");

const score = 75;

const result = score >= 50 ? "Pass" : "Fail";

console.log("Score:", score);
console.log("Result:", result);

// Example 5: Nested ternary operator
console.log("\nExample 5: Nested Ternary Operator");

const marks = 85;

const grade =
  marks >= 90 ? "A" : marks >= 75 ? "B" : marks >= 50 ? "C" : "Fail";

console.log("Marks:", marks);
console.log("Grade:", grade);

// Notes: Ternary Operator
//
// 1. The ternary operator is a conditional operator.
//    - It evaluates a condition and returns one of two expressions.
//    - It is commonly used as a short form of if...else.
//
// 2. Ternary operator syntax:
//    - condition ? expressionIfTrue : expressionIfFalse.
//    - The question mark (?) separates the condition from the true expression.
//    - The colon (:) separates the true and false expressions.
//
// 3. The condition is evaluated first.
//    - If the condition is truthy, the expression after ? is evaluated.
//    - If the condition is falsy, the expression after : is evaluated.
//
// 4. The ternary operator returns a value.
//    - The returned value can be stored in a variable.
//    - It can also be used directly inside console.log().
//
// 5. The ternary operator can replace simple if...else statements.
//    - Use if...else when multiple statements or complex logic are required.
//
// 6. Nested ternary operators are allowed.
//    - A ternary expression can be placed inside another ternary expression.
//    - Avoid excessive nesting because it can reduce readability.
//
// 7. The ternary operator is an expression, not a statement.
//    - It produces a value based on the evaluated condition.
//
// 8. Common automation use cases:
//    - Checking login status.
//    - Selecting expected test results.
//    - Choosing test data based on a condition.
//    - Displaying conditional messages.
