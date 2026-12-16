// Program: Demonstrate assignment operators in JavaScript.
// Concept: This example explains assignment operators using a practical, beginner-friendly example.

console.log("===== ASSIGNMENT OPERATORS =====\n");

// Example 1: Simple assignment operator (=).

console.log("===== SIMPLE ASSIGNMENT =====");

let total = 20;

console.log("Initial Total:", total);

// Example 2: Addition assignment operator (+=).

console.log("\n===== ADDITION ASSIGNMENT =====");

total += 10;

console.log("After += 10:", total);

// Example 3: Subtraction assignment operator (-=).

console.log("\n===== SUBTRACTION ASSIGNMENT =====");

total -= 5;

console.log("After -= 5:", total);

// Example 4: Multiplication assignment operator (*=).

console.log("\n===== MULTIPLICATION ASSIGNMENT =====");

total *= 2;

console.log("After *= 2:", total);

// Example 5: Division assignment operator (/=).

console.log("\n===== DIVISION ASSIGNMENT =====");

total /= 5;

console.log("After /= 5:", total);

// Example 6: Modulus assignment operator (%=).

console.log("\n===== MODULUS ASSIGNMENT =====");

total %= 3;

console.log("After %= 3:", total);

// Example 7: Exponentiation assignment operator (**=).

console.log("\n===== EXPONENTIATION ASSIGNMENT =====");

let score = 2;

score **= 3;

console.log("After **= 3:", score);

// Example 8: String assignment using +=.

console.log("\n===== STRING ASSIGNMENT =====");

let browserName = "Chromium";

browserName += " Browser";

console.log("Browser Name:", browserName);

// Notes: Assignment Operators
//
// 1. Assignment operators assign values to variables
//    or update their existing values.
//
// 2. Simple assignment operator (=):
//    - Assigns a value to a variable.
//    - Example: let total = 20.
//
// 3. Addition assignment operator (+=):
//    - Adds a value to the existing variable value.
//    - Example: total += 10 is equivalent to total = total + 10.
//
// 4. Subtraction assignment operator (-=):
//    - Subtracts a value from the existing variable value.
//    - Example: total -= 5.
//
// 5. Multiplication assignment operator (*=):
//    - Multiplies the existing variable value.
//    - Example: total *= 2.
//
// 6. Division assignment operator (/=):
//    - Divides the existing variable value.
//    - Example: total /= 5.
//
// 7. Modulus assignment operator (%=):
//    - Assigns the remainder after division.
//    - Example: total %= 3.
//
// 8. Exponentiation assignment operator (**=):
//    - Raises the existing value to a specified power.
//    - Example: score **= 3.
//
// 9. The += operator can also concatenate strings.
//    - Example: browserName += " Browser".
//
// 10. Assignment operators require a variable or other
//     valid assignment target on the left side.
//
// 11. const variables cannot be reassigned using assignment
//     operators. Use let when the variable must be updated.
//
// 12. Assignment operators are useful in Playwright when
//     updating counters, totals, test data, and string values.
