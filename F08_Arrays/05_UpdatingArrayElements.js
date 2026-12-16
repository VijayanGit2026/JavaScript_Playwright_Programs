// Program: Demonstrate updating array elements in JavaScript.
// Concept: Existing array elements can be updated by assigning new values to their indexes.

console.log("===== Updating Array Elements =====\n");

// Example 1: Update an individual array element.
const testCases = ["Login", "Search", "Checkout"];

console.log("Original Array:", testCases);

testCases[1] = "Registration";

console.log("\nAfter Updating Second Element:", testCases);

// Example 2: Update the first element.
testCases[0] = "User Login";

console.log("\nAfter Updating First Element:", testCases);

// Example 3: Update the last element using array length.
testCases[testCases.length - 1] = "Payment";

console.log("\nAfter Updating Last Element:", testCases);

// Example 4: Update an element using a variable index.
const index = 1;

testCases[index] = "Product Search";

console.log("\nAfter Updating Using Index:", testCases);

// Notes: Updating Array Elements
//
// 1. Array elements can be updated using their index positions.
//    - Square bracket notation is used.
//    - Example: testCases[0] = "User Login";
//
// 2. JavaScript arrays use zero-based indexing.
//    - First element: index 0.
//    - Second element: index 1.
//    - Third element: index 2.
//
// 3. Updating an existing element replaces its previous value.
//    - The array length remains unchanged.
//    - Other elements are not affected.
//
// 4. An element can be updated using a variable as an index.
//    - Example: testCases[index] = "Product Search";
//
// 5. An array declared with const can still have its elements updated.
//    - const prevents reassignment of the array variable.
//    - It does not make the array immutable.
//
// 6. Assigning a value to an index beyond the current array length
//    creates empty slots between the existing elements.
//    - The array length increases to accommodate the assigned index.
//
// 7. Updating array elements is useful in Playwright automation.
//    - Modifying test data.
//    - Updating test scenario names.
//    - Replacing outdated browser or environment values.
