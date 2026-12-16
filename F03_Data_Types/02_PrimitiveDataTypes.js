// Program: Demonstrate primitive data types in JavaScript.
// Concept: JavaScript has seven primitive data types:
// String, Number, BigInt, Boolean, Undefined, Null, and Symbol.

console.log("===== PRIMITIVE DATA TYPES =====\n");

// Example 1: String
let employeeName = "John";

// Example 2: Number
let employeeAge = 25;

// Example 3: BigInt
let employeeSalary = 50000n;

// Example 4: Boolean
let isEmployeeActive = true;

// Example 5: Undefined
let employeeDepartment;

// Example 6: Null
let employeeAddress = null;

// Example 7: Symbol
const employeeId = Symbol("Employee ID");

// Display primitive values and their data types.
console.log("===== PRIMITIVE DATA TYPE DETAILS =====\n");

console.log("Employee Name:", employeeName);
console.log("Data Type:", typeof employeeName);

console.log("\nEmployee Age:", employeeAge);
console.log("Data Type:", typeof employeeAge);

console.log("\nEmployee Salary:", employeeSalary);
console.log("Data Type:", typeof employeeSalary);

console.log("\nEmployee Active:", isEmployeeActive);
console.log("Data Type:", typeof isEmployeeActive);

console.log("\nEmployee Department:", employeeDepartment);
console.log("Data Type:", typeof employeeDepartment);

console.log("\nEmployee Address:", employeeAddress);
console.log("Data Type:", typeof employeeAddress);

console.log("\nEmployee ID:", employeeId);
console.log("Data Type:", typeof employeeId);

// Notes: JavaScript Primitive Data Types
//
// 1. JavaScript has 7 primitive data types:
//    - String
//    - Number
//    - BigInt
//    - Boolean
//    - Undefined
//    - Null
//    - Symbol
//
// 2. String:
//    - Represents text enclosed in single quotes, double quotes,
//      or backticks.
//    - Examples: "John", 'John', `John`.
//
// 3. Number:
//    - Represents both integer and decimal values.
//    - Uses IEEE 754 64-bit floating-point representation.
//    - Safe integer range: -(2^53 - 1) to (2^53 - 1).
//    - Special numeric values include Infinity, -Infinity and NaN.
//    - NaN means Not-a-Number, but its data type is still Number.
//
// 4. BigInt:
//    - Represents integers beyond the safe integer range of Number.
//    - Add n at the end of an integer literal to create a BigInt.
//    - BigInt does not support decimal values.
//    - Cannot be mixed directly with Number in arithmetic operations.
//
// 5. Boolean:
//    - Represents only two values: true and false.
//    - Commonly used in conditions and logical expressions.
//
// 6. Undefined:
//    - A variable declared without an assigned value has undefined.
//    - typeof undefined returns "undefined".
//
// 7. Null:
//    - Represents an intentional absence of value.
//    - null is a primitive data type.
//    - typeof null returns "object" due to historical JavaScript behavior.
//
// 8. Symbol:
//    - Creates a unique primitive value.
//    - Commonly used as an object property key.
//    - Two Symbols with the same description are still unique.
//
// 9. Primitive values are immutable and copied by value.
//    - The primitive value itself cannot be changed.
//    - Reassigning a variable gives it a different value.
//    - It does not change the original value held elsewhere.
//
// 10. typeof returns the data type of a value as a string.
//     - typeof null returns "object" (historical quirk).
//     - typeof NaN returns "number".
//     - typeof 123n returns "bigint".
//     - typeof Symbol() returns "symbol".
