// Program: Demonstrate non-primitive data types in JavaScript.
// Concept: Non-primitive data types represent collections of values
// and complex data structures. Objects, arrays, and functions
// are examples of non-primitive values.

console.log("===== NON-PRIMITIVE DATA TYPES =====\n");

// Example 1: Create an object.
const employeeDetails = {
  name: "John",
  age: 25,
  department: "Testing",
};

// Example 2: Create an array.
const employeeSkills = ["JavaScript", "Playwright", "Testing"];

// Example 3: Create a function.
function displayEmployeeDetails() {
  console.log("Employee details displayed successfully.");
}

// Example 4: Display object.
console.log("===== OBJECT =====");

console.log("Employee Details:", employeeDetails);
console.log("Data Type:", typeof employeeDetails);

// Example 5: Display array.
console.log("\n===== ARRAY =====");

console.log("Employee Skills:", employeeSkills);
console.log("Data Type:", typeof employeeSkills);
console.log("Is Array:", Array.isArray(employeeSkills));

// Example 6: Display and call function.
console.log("\n===== FUNCTION =====");

console.log("Function:", displayEmployeeDetails);
console.log("Data Type:", typeof displayEmployeeDetails);

displayEmployeeDetails();

// Example 7: Demonstrate reference copying.
console.log("\n===== REFERENCE COPYING =====");

const updatedEmployeeDetails = employeeDetails;

updatedEmployeeDetails.name = "David";

console.log("Original Object:", employeeDetails);
console.log("Updated Object:", updatedEmployeeDetails);

// Example 8: Demonstrate that arrays are also reference types.
console.log("\n===== ARRAY REFERENCE COPYING =====");

const updatedEmployeeSkills = employeeSkills;

updatedEmployeeSkills.push("API Testing");

console.log("Original Array:", employeeSkills);
console.log("Updated Array:", updatedEmployeeSkills);

// Notes: JavaScript Non-Primitive Data Types
//
// 1. Non-primitive values represent collections of values
//    and more complex data structures.
//
// 2. Objects, arrays, and functions are examples of
//    non-primitive values in JavaScript.
//
// 3. Objects:
//    - Store data as key-value pairs.
//    - Properties can contain different data types.
//    - Objects are commonly created using curly braces {}.
//
// 4. Arrays:
//    - Store ordered collections of values.
//    - Elements are accessed using indexes starting from 0.
//    - Arrays are specialized objects in JavaScript.
//    - Array.isArray() checks whether a value is an array.
//
// 5. Functions:
//    - Represent reusable blocks of executable code.
//    - Can accept parameters and return values.
//    - Functions are callable objects.
//    - typeof function returns "function".
//
// 6. typeof results:
//    - typeof {}       -> "object"
//    - typeof []       -> "object"
//    - typeof function -> "function"
//
// 7. Non-primitive values use reference semantics.
//    - Assigning an object or array copies its reference value.
//    - Both variables can refer to the same underlying object.
//    - Changes through one reference are visible through the other.
//
// 8. Primitive and non-primitive values behave differently.
//    - Primitive values are copied by value.
//    - Objects and arrays are assigned by copying their references.
//    - Objects and arrays can be mutated through their references.
//
// 9. Creating an independent copy:
//    - Spread syntax can create a shallow copy of an object or array.
//    - Nested objects remain shared in a shallow copy.
//    - Deep copying requires a separate approach.
//
// 10. Non-primitive values are commonly used in Playwright:
//     - Objects store test data and browser configuration.
//     - Arrays store collections of test cases.
//     - Functions contain reusable automation operations.
