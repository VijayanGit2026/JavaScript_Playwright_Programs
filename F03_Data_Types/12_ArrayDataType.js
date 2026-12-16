// Program: Demonstrate array data type in JavaScript.
// Concept: This example explains array data type using a practical, beginner-friendly example.

console.log("===== ARRAY DATA TYPE =====\n");

// Example 1: Create an array.

const browsers = ["Chromium", "Firefox", "WebKit"];

// Example 2: Display the complete array.

console.log("===== DISPLAY ARRAY =====");

console.log("Browsers:", browsers);
console.log("Is Array:", Array.isArray(browsers));
console.log("typeof:", typeof browsers);

// Example 3: Access array elements.

console.log("\n===== ACCESS ARRAY ELEMENTS =====");

console.log("First Browser:", browsers[0]);
console.log("Second Browser:", browsers[1]);
console.log("Third Browser:", browsers[2]);

// Example 4: Check the array length.

console.log("\n===== ARRAY LENGTH =====");

console.log("Number of Browsers:", browsers.length);

// Example 5: Update an array element.

console.log("\n===== UPDATE ARRAY ELEMENT =====");

browsers[1] = "Firefox Browser";

console.log("Updated Browsers:", browsers);

// Example 6: Add an array element.

console.log("\n===== ADD ARRAY ELEMENT =====");

browsers.push("Edge");

console.log("Browsers After Adding:", browsers);

// Example 7: Remove the last array element.

console.log("\n===== REMOVE ARRAY ELEMENT =====");

browsers.pop();

console.log("Browsers After Removing:", browsers);

// Notes: Array Data Type
//
// 1. An array is a non-primitive data type in JavaScript.
//    - Arrays are used to store ordered collections of values.
//    - Arrays can store multiple values in a single variable.
//
// 2. Arrays are created using square brackets [].
//
// 3. Array elements are accessed using indexes.
//    - Array indexes start from 0.
//    - The first element has index 0.
//    - The second element has index 1.
//
// 4. Arrays can store different data types.
//    - Strings, numbers, Booleans, objects, and other arrays.
//
// 5. The length property returns the number of elements.
//    - Example: browsers.length.
//
// 6. Array elements can be updated using their indexes.
//    - Example: browsers[1] = "Firefox Browser".
//
// 7. push() adds an element to the end of an array.
//    pop() removes the last element from an array.
//
// 8. typeof array returns "object".
//    - Arrays are a special type of object in JavaScript.
//    - Array.isArray() checks whether a value is an array.
//
// 9. Arrays are reference types.
//    - Assigning an array to another variable copies its reference.
//    - Changes through either reference affect the same array.
//
// 10. const prevents reassignment of the array variable,
//     but it does not prevent modification of array elements.
//
// 11. Arrays are commonly used in Playwright to store
//     browser names, test data, test cases, and collections of values.
