// Program: Demonstrate multidimensional arrays in JavaScript.
// Concept: A multidimensional array stores arrays as elements within another array.

console.log("===== Multidimensional Arrays =====\n");

// Example 1: Create a two-dimensional array.
const testResults = [
  ["Login", "Passed"],
  ["Search", "Passed"],
  ["Checkout", "Failed"],
];

console.log("Test Results:", testResults);

// Example 2: Access elements using row and column indexes.
console.log("\nFirst Test Case:", testResults[0][0]);
console.log("First Test Status:", testResults[0][1]);

console.log("\nThird Test Case:", testResults[2][0]);
console.log("Third Test Status:", testResults[2][1]);

// Example 3: Loop through a two-dimensional array.
console.log("\nAll Test Results:");

for (let i = 0; i < testResults.length; i++) {
  for (let j = 0; j < testResults[i].length; j++) {
    console.log(testResults[i][j]);
  }
}

// Example 4: Display each row separately.
console.log("\nTest Results Row by Row:");

for (const row of testResults) {
  console.log(row);
}

// Example 5: Update an element in a multidimensional array.
testResults[2][1] = "Passed";

console.log("\nAfter Updating Third Test Status:", testResults);

// Example 6: Create a three-dimensional array.
const testData = [
  [
    ["Login", "Admin"],
    ["Search", "Product"],
  ],
  [
    ["Checkout", "Payment"],
    ["Logout", "User"],
  ],
];

console.log("\nThree-Dimensional Array:\n", testData);

console.log("First Test Data:", testData[0][0][0]);
console.log("Second Test Data:", testData[0][0][1]);
console.log("Third Test Data:", testData[0][1][0]);
console.log("Fourth Test Data:", testData[0][1][1]);

// Example 7: Loop through a three-dimensional array.
console.log("\nAll Three-Dimensional Array Elements:");

for (let i = 0; i < testData.length; i++) {
  for (let j = 0; j < testData[i].length; j++) {
    for (let k = 0; k < testData[i][j].length; k++) {
      console.log(`Element [${i}][${j}][${k}]:`, testData[i][j][k]);
    }
  }
}

// Notes: Multidimensional Arrays
//
// 1. A multidimensional array is an array containing other arrays.
//    - It can organize data into rows, columns, and additional dimensions.
//    - JavaScript does not have a separate multidimensional array type.
//
// 2. A two-dimensional array represents data in rows and columns.
//    - Example: const results = [["Login", "Passed"], ["Search", "Failed"]];
//
// 3. Elements are accessed using multiple index positions.
//    - First index identifies the row.
//    - Second index identifies the column.
//    - Example: testResults[0][1]
//
// 4. JavaScript arrays use zero-based indexing.
//    - First row: index 0.
//    - First column: index 0.
//
// 5. Nested loops are commonly used to iterate through multidimensional arrays.
//    - Outer loop accesses each row.
//    - Inner loop accesses each element within that row.
//
// 6. Elements in a multidimensional array can be updated using their indexes.
//    - Example: testResults[2][1] = "Passed";
//
// 7. Multidimensional arrays can contain rows with different lengths.
//    - They do not have to form a rectangular table.
//    - Always check the length of the current row when iterating.
//
// 8. A three-dimensional array contains arrays nested within arrays.
//    - Elements require three index positions.
//    - Example: testData[0][0][0]
//
// 9. Three nested loops can be used to iterate through a three-dimensional array.
//    - First loop accesses the outer array.
//    - Second loop accesses the nested arrays.
//    - Third loop accesses the individual elements.
//
// 10. Multidimensional arrays are useful in Playwright automation.
//     - Storing multiple test data combinations.
//     - Organizing test names and expected results.
//     - Managing data-driven test scenarios.
