// Program: Demonstrate exponentiation operator in JavaScript.
// Concept: This example explains exponentiation operator using practical examples.

console.log("===== EXPONENTIATION OPERATOR =====\n");

// Example 1: Basic exponentiation
console.log("Example 1: Basic Exponentiation");

let base = 2;
let exponent = 3;

let result = base ** exponent;

console.log("Base:", base);
console.log("Exponent:", exponent);
console.log("Result:", result); //(2 × 2 × 2 = 8)

// Example 2: Square of a number
console.log("\nExample 2: Square of a Number");

let number = 5;
let square = number ** 2;

console.log("Number:", number);
console.log("Square:", square);

// Example 3: Cube of a number
console.log("\nExample 3: Cube of a Number");

let cube = number ** 3;

console.log("Number:", number);
console.log("Cube:", cube);

// Example 4: Exponentiation with different values
console.log("\nExample 4: Different Exponents");

console.log("3 ** 2 =", 3 ** 2);
console.log("4 ** 3 =", 4 ** 3);
console.log("10 ** 2 =", 10 ** 2);

// Example 5: Exponentiation assignment operator (**=)
console.log("\nExample 5: Exponentiation Assignment");

let value = 3;

value **= 2;

console.log("After value **= 2:", value);

// Notes: Exponentiation Operator
//
// 1. The exponentiation operator (**) raises a base number to a specified power.
//    - Syntax: base ** exponent
//    - Example: 2 ** 3 returns 8.
//
// 2. The base is the number being multiplied repeatedly.
//    - In 2 ** 3, the base is 2.
//
// 3. The exponent specifies how many times the base is used as a factor.
//    - In 2 ** 3, the exponent is 3.
//    - Calculation: 2 * 2 * 2 = 8.
//
// 4. Common uses of exponentiation.
//    - Square: number ** 2.
//    - Cube: number ** 3.
//    - Power calculations: base ** exponent.
//
// 5. The exponentiation assignment operator (**=) performs exponentiation
//    and assigns the result back to the variable.
//    - Example: value **= 2 is equivalent to value = value ** 2.
//
// 6. A zero exponent returns 1 for a nonzero base.
//    - Example: 5 ** 0 returns 1.
//
// 7. A negative exponent calculates the reciprocal.
//    - Example: 2 ** -2 returns 0.25.
//
// 8. Exponentiation can produce decimal results.
//    - Example: 9 ** 0.5 returns 3.
//
// 9. The exponentiation operator is right-associative.
//    - Example: 2 ** 3 ** 2 is evaluated as 2 ** (3 ** 2).
//
// 10. Exponentiation is useful in mathematical calculations and test data
//     generation, such as calculating powers and expected numeric values.
