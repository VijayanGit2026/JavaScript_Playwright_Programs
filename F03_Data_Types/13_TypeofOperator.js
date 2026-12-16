// Program: Demonstrate typeof operator in JavaScript.
// Concept: This example explains typeof operator using a practical, beginner-friendly example.

console.log("===== TYPEOF OPERATOR =====\n");

// Example 1: Check primitive data types.

console.log("===== PRIMITIVE DATA TYPES =====");

const employeeName = "John";
const employeeAge = 25;
const employeeSalary = 50000n;
const isEmployeeActive = true;
let employeeDepartment;
const employeeAddress = null;
const employeeId = Symbol("EmployeeID");

console.log("String:", employeeName, "=>", typeof employeeName);
console.log("Number:", employeeAge, "=>", typeof employeeAge);
console.log("BigInt:", employeeSalary, "=>", typeof employeeSalary);
console.log("Boolean:", isEmployeeActive, "=>", typeof isEmployeeActive);
console.log("Undefined:", employeeDepartment, "=>", typeof employeeDepartment);
console.log("Null:", employeeAddress, "=>", typeof employeeAddress);
console.log("Symbol:", employeeId, "=>", typeof employeeId);

// Example 2: Check non-primitive data types.

console.log("\n===== NON-PRIMITIVE DATA TYPES =====");

const employeeDetails = { name: "John" };
const employeeSkills = ["JavaScript", "Playwright"];

function displayEmployee() {
  console.log("Employee function executed.");
}

console.log("Object:", employeeDetails, "=>", typeof employeeDetails);
console.log("Array:", employeeSkills, "=>", typeof employeeSkills);
console.log("Function:", displayEmployee, "=>", typeof displayEmployee);

// Example 3: Check special typeof results.

console.log("\n===== SPECIAL TYPEOF RESULTS =====");

console.log("NaN:", typeof NaN);
console.log("Infinity:", typeof Infinity);
console.log("Null:", typeof null);
console.log("Array:", typeof []);
console.log("Function:", typeof function () {});

// Example 4: Use typeof in a condition.

console.log("\n===== TYPE CHECKING =====");

const testResult = 95;

if (typeof testResult === "number") {
  console.log("Test result is a number.");
} else {
  console.log("Test result is not a number.");
}

// Notes: typeof Operator
//
// 1. typeof is a JavaScript operator used to determine
//    the data type of a value.
//
// 2. typeof returns the data type as a string.
//
// 3. typeof results for primitive data types:
//    - String    -> "string"
//    - Number    -> "number"
//    - BigInt    -> "bigint"
//    - Boolean   -> "boolean"
//    - Undefined -> "undefined"
//    - Null      -> "object" (historical JavaScript behavior)
//    - Symbol    -> "symbol"
//
// 4. typeof results for non-primitive values:
//    - Object   -> "object"
//    - Array    -> "object"
//    - Function -> "function"
//
// 5. Special typeof results:
//    - typeof NaN       -> "number"
//    - typeof Infinity  -> "number"
//    - typeof null      -> "object"
//    - typeof []        -> "object"
//
// 6. typeof null returning "object" is a historical JavaScript quirk.
//    Null is still a primitive data type.
//
// 7. typeof cannot directly distinguish arrays from ordinary objects.
//    - Use Array.isArray() to check whether a value is an array.
//
// 8. typeof is useful in conditional statements and type checking.
//    - Example: typeof value === "number".
//
// 9. typeof undeclaredVariable returns "undefined".
//    However, accessing an undeclared variable directly causes a ReferenceError.
//
// 10. typeof is commonly useful in Playwright when checking
//     test data, configuration values, and variable types.
