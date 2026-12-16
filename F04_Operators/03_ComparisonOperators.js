// Program: Demonstrate comparison operators in JavaScript.
// Concept: This example explains comparison operators using a practical, beginner-friendly example.

console.log("===== COMPARISON OPERATORS =====\n");

const firstNumber = 20;
const secondNumber = 10;

// Example 1: Equal operator (==).

console.log("===== EQUAL OPERATOR =====");

console.log("20 == 10:", firstNumber == secondNumber);
console.log("20 == 20:", firstNumber == 20);

// Example 2: Strict equal operator (===).

console.log("\n===== STRICT EQUAL OPERATOR =====");

console.log("20 === 20:", firstNumber === 20);
console.log('20 === "20":', firstNumber === "20");

// Example 3: Not equal operator (!=).

console.log("\n===== NOT EQUAL OPERATOR =====");

console.log("20 != 10:", firstNumber != secondNumber);
console.log("20 != 20:", firstNumber != 20);

// Example 4: Strict not equal operator (!==).

console.log("\n===== STRICT NOT EQUAL OPERATOR =====");

console.log("20 !== 10:", firstNumber !== secondNumber);
console.log('20 !== "20":', firstNumber !== "20");

// Example 5: Greater than operator (>).

console.log("\n===== GREATER THAN OPERATOR =====");

console.log("20 > 10:", firstNumber > secondNumber);

// Example 6: Less than operator (<).

console.log("\n===== LESS THAN OPERATOR =====");

console.log("20 < 10:", firstNumber < secondNumber);

// Example 7: Greater than or equal operator (>=).

console.log("\n===== GREATER THAN OR EQUAL OPERATOR =====");

console.log("20 >= 20:", firstNumber >= 20);
console.log("20 >= 10:", firstNumber >= secondNumber);

// Example 8: Less than or equal operator (<=).

console.log("\n===== LESS THAN OR EQUAL OPERATOR =====");

console.log("10 <= 20:", secondNumber <= firstNumber);
console.log("20 <= 20:", firstNumber <= 20);

// Example 9: Practical comparison.

console.log("\n===== PRACTICAL COMPARISON =====");

const minimumAge = 18;
const userAge = 25;

console.log("User Age:", userAge);
console.log("Minimum Age:", minimumAge);
console.log("Eligible:", userAge >= minimumAge);

// Notes: Comparison Operators
//
// 1. Comparison operators compare two values.
//    - They return a Boolean result: true or false.
//
// 2. JavaScript has 8 commonly used comparison operators:
//    - Equal (==)
//    - Strict Equal (===)
//    - Not Equal (!=)
//    - Strict Not Equal (!==)
//    - Greater Than (>)
//    - Less Than (<)
//    - Greater Than or Equal (>=)
//    - Less Than or Equal (<=)
//
// 3. Equal operator (==):
//    - Compares values after performing type conversion when needed.
//    - Example: 20 == "20" returns true.
//
// 4. Strict equal operator (===):
//    - Compares both value and data type.
//    - It does not perform type conversion.
//    - Example: 20 === "20" returns false.
//
// 5. Not equal operator (!=):
//    - Checks whether two values are not equal.
//    - It may perform type conversion.
//
// 6. Strict not equal operator (!==):
//    - Checks whether values or data types are different.
//    - It does not perform type conversion.
//
// 7. Relational operators:
//    - > checks whether the left value is greater.
//    - < checks whether the left value is smaller.
//    - >= checks greater than or equal.
//    - <= checks less than or equal.
//
// 8. Comparison operators return Boolean values.
//    - true means the comparison is satisfied.
//    - false means the comparison is not satisfied.
//
// 9. Prefer === and !== for most JavaScript comparisons
//    to avoid unexpected type conversion.
//
// 10. Comparison operators are commonly used in if statements,
//     loops, assertions, and Playwright test validations.
