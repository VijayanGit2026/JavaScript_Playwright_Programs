// Program: Demonstrate modulus operator in JavaScript.
// Concept: This example explains modulus operator using a practical, beginner-friendly example.

console.log("===== MODULUS OPERATOR =====\n");

// Example 1: Basic modulus operation.

console.log("===== BASIC MODULUS =====");

const firstNumber = 20;
const secondNumber = 6;

console.log("First Number:", firstNumber);
console.log("Second Number:", secondNumber);
console.log("Remainder:", firstNumber % secondNumber); //(20 % 6 = 2)  

// Example 2: Modulus with zero remainder.

console.log("\n===== ZERO REMAINDER =====");

console.log("10 % 5:", 10 % 5);
console.log("12 % 4:", 12 % 4);

// Example 3: Check even and odd numbers.

console.log("\n===== EVEN AND ODD NUMBERS =====");

const number1 = 8;
const number2 = 7;

console.log("Is", number1, "Even?", number1 % 2 === 0);
console.log("Is", number2, "Even?", number2 % 2 === 0);

// Example 4: Check divisibility.

console.log("\n===== DIVISIBILITY CHECK =====");

const number = 15;

console.log("Is Divisible by 3:", number % 3 === 0);
console.log("Is Divisible by 5:", number % 5 === 0);

// Example 5: Modulus with negative numbers.

console.log("\n===== NEGATIVE NUMBER MODULUS =====");

console.log("-10 % 3:", -10 % 3);
console.log("10 % -3:", 10 % -3);

// Example 6: Practical example using modulus.

console.log("\n===== PRACTICAL EXAMPLE =====");

const totalTests = 10;
const testsPerGroup = 3;

console.log("Total Tests:", totalTests);
console.log("Tests Per Group:", testsPerGroup);
console.log("Remaining Tests:", totalTests % testsPerGroup);

// Notes: Modulus Operator
//
// 1. The modulus operator (%) returns the remainder
//    after dividing one number by another.
//
// 2. Syntax:
//    remainder = firstNumber % secondNumber.
//
// 3. Examples:
//    - 10 % 3 returns 1.
//    - 12 % 4 returns 0.
//    - 20 % 6 returns 2.
//
// 4. A remainder of 0 means the number is evenly divisible
//    by the divisor.
//
// 5. Modulus is commonly used to check even and odd numbers.
//    - number % 2 === 0 means the number is even.
//    - number % 2 !== 0 means the number is odd.
//
// 6. Modulus can check whether a number is divisible by another number.
//    - Example: number % 5 === 0.
//
// 7. JavaScript's remainder operator preserves the sign
//    of the dividend (the number before %).
//    - Example: -10 % 3 returns -1.
//    - Example: 10 % -3 returns 1.
//
// 8. Division by zero using the modulus operator returns NaN.
//    - Example: 10 % 0 returns NaN.
//
// 9. The modulus assignment operator (%=) updates a variable
//    with the remainder.
//    - Example: total %= 3.
//
// 10. Modulus is useful in Playwright for grouping test cases,
//     checking indexes, and performing conditional test logic.
