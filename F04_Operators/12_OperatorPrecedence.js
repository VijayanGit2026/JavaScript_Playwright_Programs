// Program: Demonstrate operator precedence in JavaScript.
// Concept: This example explains operator precedence using practical examples.

console.log("===== OPERATOR PRECEDENCE =====\n");

// Example 1: Multiplication before addition
console.log("Example 1: Multiplication and Addition");

let result1 = 10 + 5 * 2;

console.log("Expression: 10 + 5 * 2");
console.log("Result:", result1);

// Example 2: Parentheses change evaluation order
console.log("\nExample 2: Using Parentheses");

let result2 = (10 + 5) * 2;

console.log("Expression: (10 + 5) * 2");
console.log("Result:", result2);

// Example 3: Division before subtraction
console.log("\nExample 3: Division and Subtraction");

let result3 = 20 - 12 / 3;

console.log("Expression: 20 - 12 / 3");
console.log("Result:", result3);

// Example 4: Same precedence - left to right
console.log("\nExample 4: Left-to-Right Evaluation");

let result4 = (20 / 5) * 2;

console.log("Expression: 20 / 5 * 2");
console.log("Result:", result4);

// Example 5: Comparison and logical operators
console.log("\nExample 5: Comparison and Logical Operators");

let age = 25;
let hasLicense = true;

let canDrive = age >= 18 && hasLicense;

console.log("Age:", age);
console.log("Has License:", hasLicense);
console.log("Can Drive:", canDrive);

// Example 6: Assignment after expression evaluation
console.log("\nExample 6: Assignment Operator");

let total = 10 + 5 * 2;

console.log("Expression: total = 10 + 5 * 2");
console.log("Total:", total);

// Example 7: Exponentiation precedence
console.log("\nExample 7: Exponentiation");

let result7 = 2 ** (3 ** 2);

console.log("Expression: 2 ** 3 ** 2");
console.log("Result:", result7);

// Example 8: Using parentheses for clarity
console.log("\nExample 8: Complex Expression");

let result8 = ((10 + 5) * (8 - 3)) / 5;

console.log("Expression: (10 + 5) * (8 - 3) / 5");
console.log("Result:", result8);

// Notes: Operator Precedence
//
// 1. Operator precedence determines the order in which operators
//    are evaluated in an expression.
//
// 2. Parentheses have high precedence.
//    - Expressions inside parentheses are evaluated first.
//    - Example: (10 + 5) * 2 returns 30.
//
// 3. Common operator precedence order, from higher to lower:
//    - Grouping: ().
//    - Exponentiation: **.
//    - Multiplication, division, and remainder: *, /, %.
//    - Addition and subtraction: +, -.
//    - Comparison: <, >, <=, >=.
//    - Equality: ==, ===, !=, !==.
//    - Logical AND: &&.
//    - Logical OR: ||.
//    - Nullish coalescing: ??.
//    - Conditional: ? :.
//    - Assignment: =, +=, -=, and other assignment operators.
//
// 4. Operators with the same precedence are generally evaluated
//    according to their associativity.
//    - Multiplication and division are left-associative.
//    - Example: 20 / 5 * 2 is evaluated as (20 / 5) * 2.
//
// 5. Exponentiation is right-associative.
//    - Example: 2 ** 3 ** 2 is evaluated as 2 ** (3 ** 2).
//    - The result is 512.
//
// 6. Assignment operators are right-associative.
//    - Example: a = b = 10 assigns 10 to both variables.
//
// 7. Operator precedence is different from associativity.
//    - Precedence determines which operator has priority.
//    - Associativity determines evaluation direction when
//      operators have the same precedence.
//
// 8. Parentheses should be used to make complex expressions clear.
//    - They help prevent mistakes and improve readability.
//
// 9. Common automation use cases:
//    - Combining conditions in test validations.
//    - Calculating expected values.
//    - Evaluating multiple conditions.
//    - Building readable test expressions.
