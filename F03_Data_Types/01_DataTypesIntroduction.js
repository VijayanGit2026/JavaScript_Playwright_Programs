// Program: Introduce JavaScript data types.
// Concept: JavaScript supports different data types to represent
// different kinds of values.

console.log("===== INTRODUCTION TO DATA TYPES =====\n");

// Example 1: Primitive data types.

// String data type
let employeeName = "John";

// Number data type
let employeeAge = 25;

// Boolean data type
let isEmployeeActive = true;

// Undefined data type
let employeeSalary;

// Null data type
let employeeDepartment = null;

// BigInt data type
let employeeId = 12345678901234567890n;

// Symbol data type
let employeeCode = Symbol("EmployeeCode");

// Example 2: Non-primitive data types.

// Object data type
let employeeDetails = {
  name: "John",
  age: 25,
};

// Array data type
let employeeSkills = ["JavaScript", "Playwright", "Testing"];

// Example 3: Display values and their data types.
console.log("===== PRIMITIVE DATA TYPES =====\n");

console.log("Employee Name:", employeeName);
console.log("Data Type:", typeof employeeName);

console.log("\nEmployee Age:", employeeAge);
console.log("Data Type:", typeof employeeAge);

console.log("\nEmployee Active:", isEmployeeActive);
console.log("Data Type:", typeof isEmployeeActive);

console.log("\nEmployee Salary:", employeeSalary);
console.log("Data Type:", typeof employeeSalary);

console.log("\nEmployee Department:", employeeDepartment);
console.log("Data Type:", typeof employeeDepartment);

console.log("\nEmployee ID:", employeeId);
console.log("Data Type:", typeof employeeId);

console.log("\nEmployee Code:", employeeCode);
console.log("Data Type:", typeof employeeCode);

// Example 4: Display non-primitive data types.
console.log("\n===== NON-PRIMITIVE DATA TYPES =====\n");

console.log("Employee Details:", employeeDetails);
console.log("Data Type:", typeof employeeDetails);

console.log("\nEmployee Skills:", employeeSkills);
console.log("Data Type:", typeof employeeSkills);
console.log("Is Employee Skills an Array?", Array.isArray(employeeSkills));

// Notes: JavaScript Data Types
//
// 1. JavaScript has 8 commonly taught data types:
//    - 7 primitive types.
//    - 1 non-primitive category: Object.
//
// 2. JavaScript supports 7 primitive data types:
//    - String: Represents text.
//    - Number: Represents integers and decimal numbers.
//    - Boolean: Represents true or false.
//    - Undefined: Represents a variable without an assigned value.
//    - Null: Represents an intentional absence of a value.
//    - BigInt: Represents integers beyond the safe Number range.
//    - Symbol: Represents a unique identifier.
//
// 3. Object is the non-primitive data type category.
//    - Objects store data as key-value pairs.
//    - Arrays store ordered collections of values.
//    - Functions are callable objects.
//
// 4. Primitive and reference types behave differently.
//    - Primitive values are immutable and copied by value.
//    - Objects and arrays are mutable.
//    - Assigning an object or array copies its reference value.
//    - Multiple variables can refer to the same object.
//
// 5. The typeof operator returns a string describing a value's type.
//    - typeof "John"       -> "string"
//    - typeof 25           -> "number"
//    - typeof true         -> "boolean"
//    - typeof undefined    -> "undefined"
//    - typeof null         -> "object" (historical JavaScript quirk)
//    - typeof 123n         -> "bigint"
//    - typeof Symbol()     -> "symbol"
//    - typeof {}           -> "object"
//    - typeof []           -> "object"
//    - typeof function(){} -> "function"
//
// 6. Array.isArray(value) checks whether a value is an array.
//    - Example: Array.isArray([1, 2, 3]) returns true.
//    - typeof alone cannot distinguish arrays from ordinary objects.
//
// 7. JavaScript is dynamically typed.
//    - Variables are not permanently associated with one data type.
//    - A variable can hold values of different types during execution.
//
// 8. Data types are important in Playwright automation.
//    - Strings store URLs, usernames and test names.
//    - Numbers store counts and timeout values.
//    - Booleans store validation results.
//    - Arrays store collections of test data.
//    - Objects store test configurations and user details.
