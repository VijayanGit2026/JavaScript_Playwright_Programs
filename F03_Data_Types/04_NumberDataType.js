// Program: Demonstrate number data type in JavaScript.
// Concept: This example explains the number data type using
// practical examples.

console.log("===== NUMBER DATA TYPE =====\n");

// Example 1: Integer number.
const timeout = 5000;

// Example 2: Decimal number.
const price = 99.5;

// Example 3: Negative number.
const temperature = -10;

// Example 4: Zero.
const retryCount = 0;

// Display number values and their data types.
console.log("===== NUMBER DETAILS =====\n");

console.log("Timeout:", timeout);
console.log("Data Type:", typeof timeout);

console.log("\nPrice:", price);
console.log("Data Type:", typeof price);

console.log("\nTemperature:", temperature);
console.log("Data Type:", typeof temperature);

console.log("\nRetry Count:", retryCount);
console.log("Data Type:", typeof retryCount);

// Example 5: Arithmetic operations using Number.
const totalPrice = 100 + 50;

console.log("\nTotal Price:", totalPrice);
console.log("Data Type:", typeof totalPrice);

// Example 6: Special Number values.
console.log("\n===== SPECIAL NUMBER VALUES =====\n");

console.log("Infinity:", Infinity);
console.log("Data Type:", typeof Infinity);

console.log("Negative Infinity:", -Infinity);
console.log("Data Type:", typeof -Infinity);

console.log("NaN:", NaN);
console.log("Data Type:", typeof NaN);

// Example 7: Number checking methods.
console.log("\n===== NUMBER CHECKING METHODS =====\n");

console.log("Is 25 an Integer?", Number.isInteger(25));
console.log("Is 25.5 an Integer?", Number.isInteger(25.5));

console.log("Is NaN a NaN value?", Number.isNaN(NaN));
console.log("Is 100 a NaN value?", Number.isNaN(100));

console.log("Is Infinity Finite?", Number.isFinite(Infinity));
console.log("Is 5000 Finite?", Number.isFinite(5000));

// Example 8: Safe integer limits.
console.log("\n===== SAFE INTEGER LIMITS =====\n");

console.log("Maximum Safe Integer:", Number.MAX_SAFE_INTEGER);
console.log("Minimum Safe Integer:", Number.MIN_SAFE_INTEGER);

// Example 9: Floating-point precision.
console.log("\n===== FLOATING-POINT PRECISION =====\n");

const result = 0.1 + 0.2;

console.log("0.1 + 0.2:", result);
console.log("Is Result Exactly 0.3?", result === 0.3);

// Notes: JavaScript Number Data Type
//
// 1. Number is one of the 7 primitive data types in JavaScript.
//
// 2. Number represents both integer and decimal values.
//    - Positive numbers: 100
//    - Negative numbers: -10
//    - Decimal numbers: 99.5
//    - Zero: 0
//
// 3. JavaScript uses 64-bit floating-point representation.
//    - It follows the IEEE 754 double-precision format.
//    - Integers and decimal values use the same Number type.
//
// 4. JavaScript's safe integer range is:
//    - Minimum: -(2^53 - 1)
//    - Maximum:  (2^53 - 1)
//    - Number.MAX_SAFE_INTEGER returns the maximum safe integer.
//    - Number.MIN_SAFE_INTEGER returns the minimum safe integer.
//
// 5. Special Number values include:
//    - Infinity: Positive infinity.
//    - -Infinity: Negative infinity.
//    - NaN: Not-a-Number.
//
// 6. typeof returns "number" for:
//    - Regular Number values.
//    - Infinity and -Infinity.
//    - NaN.
//
// 7. NaN represents an invalid numeric result.
//    - NaN means Not-a-Number.
//    - typeof NaN returns "number".
//    - Number.isNaN(value) checks whether a value is NaN.
//    - NaN is not equal to itself.
//
// 8. Important Number checking methods:
//    - Number.isInteger(value): Checks whether a value is an integer.
//    - Number.isFinite(value): Checks whether a value is finite.
//    - Number.isNaN(value): Checks whether a value is NaN.
//    - These methods do not perform implicit type conversion.
//
// 9. Floating-point precision:
//    - Some decimal calculations produce approximate results.
//    - Example: 0.1 + 0.2 produces approximately 0.30000000000000004.
//    - Use suitable rounding or tolerance-based comparisons
//      when validating decimal calculations.
//
// 10. JavaScript Number values support arithmetic operations:
//     - Addition (+)
//     - Subtraction (-)
//     - Multiplication (*)
//     - Division (/)
//     - Modulus (%)
//     - Exponentiation (**)
//
// 11. For integers beyond the safe integer range, use BigInt.
//     - BigInt supports large integer values.
//     - BigInt and Number cannot be mixed directly in arithmetic.
