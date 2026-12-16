// Program: Demonstrate BigInt data type in JavaScript.
// Concept: This example explains the BigInt data type using
// practical examples.

console.log("===== BIGINT DATA TYPE =====\n");

// Example 1: Create a BigInt using n suffix.
const largeId = 9007199254740993n;

console.log("===== BIGINT DETAILS =====\n");

console.log("Large ID:", largeId);
console.log("Data Type:", typeof largeId);

// Example 2: Create BigInt using BigInt() function.
const employeeId = BigInt("12345678901234567890");

console.log("\nEmployee ID:", employeeId);
console.log("Data Type:", typeof employeeId);

// Example 3: BigInt arithmetic operations.
const number1 = 100n;
const number2 = 200n;

console.log("\n===== BIGINT ARITHMETIC =====\n");

console.log("Addition:", number1 + number2);
console.log("Subtraction:", number2 - number1);
console.log("Multiplication:", number1 * number2);
console.log("Division:", number2 / number1);

// Example 4: Compare BigInt and Number.
const normalNumber = 100;
const bigIntNumber = 100n;

console.log("\n===== BIGINT AND NUMBER =====\n");

console.log("Number Value:", normalNumber);
console.log("Number Type:", typeof normalNumber);

console.log("BigInt Value:", bigIntNumber);
console.log("BigInt Type:", typeof bigIntNumber);

console.log("Loose Equality:", normalNumber == bigIntNumber);
console.log("Strict Equality:", normalNumber === bigIntNumber);

// Example 5: Convert BigInt to String.
const orderId = 98765432101234567890n;
const orderIdString = orderId.toString();

console.log("\n===== BIGINT TO STRING =====\n");

console.log("Order ID:", orderIdString);
console.log("Converted Data Type:", typeof orderIdString);

// Notes: JavaScript BigInt Data Type
//
// 1. BigInt is one of the 7 primitive data types in JavaScript.
//
// 2. BigInt represents integers larger than the safe integer range
//    of the Number data type.
//
// 3. Add the letter n at the end of an integer literal to create BigInt.
//    Example: const largeNumber = 12345678901234567890n.
//
// 4. BigInt can also be created using the BigInt() function.
//    Example: BigInt("12345678901234567890").
//
// 5. BigInt supports arithmetic operations:
//    Addition (+), Subtraction (-), Multiplication (*),
//    Division (/), Modulus (%) and Exponentiation (**).
//
// 6. BigInt division removes the fractional part.
//    Example: 5n / 2n returns 2n.
//
// 7. BigInt and Number cannot be mixed directly in arithmetic operations.
//    Convert values explicitly when necessary.
//
// 8. BigInt and Number can be compared using comparison operators.
//    Strict equality (===) considers them different types.
//
// 9. BigInt does not support decimal or fractional values.
//
// 10. typeof returns "bigint" for BigInt values.
//
// 11. BigInt can be converted to a string using toString().
//
// 12. BigInt is useful when working with very large integer values,
//     such as large identifiers and high-precision integer calculations.
