// Program: Demonstrate primitive vs reference types in JavaScript.
// Concept: This example explains primitive vs reference types using a practical, beginner-friendly example.

console.log("===== PRIMITIVE VS REFERENCE TYPES =====\n");

// Example 1: Copy a primitive number value.

console.log("===== PRIMITIVE VALUE COPYING =====");

let firstCount = 5;
let secondCount = firstCount;

secondCount = 10;

console.log("First Count:", firstCount);
console.log("Second Count:", secondCount);

// Example 2: Copy a primitive string value.

console.log("\n===== PRIMITIVE STRING COPYING =====");

let firstName = "Alex";
let secondName = firstName;

secondName = "Jordan";

console.log("First Name:", firstName);
console.log("Second Name:", secondName);

// Example 3: Copy an object reference.

console.log("\n===== OBJECT REFERENCE COPYING =====");

const firstUser = { name: "Alex" };
const secondUser = firstUser;

secondUser.name = "Jordan";

console.log("First User:", firstUser);
console.log("Second User:", secondUser);
console.log("Same Object Reference:", firstUser === secondUser);

// Example 4: Copy an array reference.

console.log("\n===== ARRAY REFERENCE COPYING =====");

const firstBrowsers = ["Chromium", "Firefox"];
const secondBrowsers = firstBrowsers;

secondBrowsers.push("WebKit");

console.log("First Browsers:", firstBrowsers);
console.log("Second Browsers:", secondBrowsers);
console.log("Same Array Reference:", firstBrowsers === secondBrowsers);

// Example 5: Create a separate object using spread syntax.

console.log("\n===== SEPARATE OBJECT COPYING =====");

const originalUser = { name: "Alex" };
const copiedUser = { ...originalUser };

copiedUser.name = "Jordan";

console.log("Original User:", originalUser);
console.log("Copied User:", copiedUser);
console.log("Same Object Reference:", originalUser === copiedUser);

// Notes: Primitive vs Reference Types
//
// 1. JavaScript values are broadly classified into:
//    - Primitive types.
//    - Non-primitive (reference) types.
//
// 2. Primitive types include 7 data types:
//    String, Number, BigInt, Boolean, Undefined, Null, Symbol.
//
// 3. Primitive values are copied by value.
//    - A variable receives an independent copy of the value.
//    - Changing one variable does not change the other variable.
//
// 4. Objects, arrays, and functions are reference types.
//    - Assigning them to another variable copies the reference.
//    - Both variables can refer to the same underlying object.
//
// 5. Changes made through one reference are visible
//    through other references to the same object.
//
// 6. The === operator compares primitive values by value
//    and objects by reference identity.
//
// 7. Spread syntax ({ ...object }) creates a shallow copy.
//    - The new object has a different reference.
//    - Nested objects are still shared references.
//
// 8. const prevents reassignment of a variable.
//    - It does not prevent modification of object properties
//      or array elements.
//
// 9. Reference copying does not automatically create
//    a separate object or array.
//
// 10. Understanding value and reference copying is useful
//     when handling Playwright test data, arrays, and configuration objects.
