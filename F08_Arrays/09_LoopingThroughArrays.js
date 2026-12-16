// Program: Demonstrate looping through arrays in JavaScript.
// Concept: Array elements can be accessed and processed using different looping methods.

console.log("===== Looping Through Arrays =====\n");

// Example 1: Loop through an array using a for loop.
const testCases = ["Login", "Search", "Checkout"];

console.log("Test Cases:");

for (let i = 0; i < testCases.length; i++) {
  console.log("Index", i, ":", testCases[i]);
}

// Example 2: Loop through an array using a for...of loop.
console.log("\nTest Cases Using for...of:");

for (const testCase of testCases) {
  console.log(testCase);
}

// Example 3: Loop through an array using forEach().
console.log("\nTest Cases Using forEach():");

testCases.forEach((testCase, index) => {
  console.log("Index", index, ":", testCase);
});

// Example 4: Calculate the total of array elements.
const marks = [80, 85, 90, 95];
let total = 0;

for (const mark of marks) {
  total += mark;
}

console.log("\nMarks:", marks);
console.log("Total Marks:", total);
console.log("Average Marks:", total / marks.length);

// Example 5: Filter passed test cases using a loop.
const testResults = ["Passed", "Failed", "Passed", "Passed"];

console.log("\nPassed Test Cases:");

for (let i = 0; i < testResults.length; i++) {
  if (testResults[i] === "Passed") {
    console.log("Index", i, ":", testResults[i]);
  }
}

// Notes: Looping Through Arrays
//
// 1. Arrays can be iterated using different looping methods.
//    - for loop.
//    - for...of loop.
//    - forEach() method.
//    - while loop.
//
// 2. The traditional for loop provides access to the index and element.
//    - Initialization: let i = 0.
//    - Condition: i < array.length.
//    - Update: i++.
//    - Example: testCases[i]
//
// 3. The for...of loop directly accesses array values.
//    - It does not require manual index management.
//    - It works with iterable values such as arrays and strings.
//
// 4. The forEach() method executes a callback function for each array element.
//    - It provides the element, index, and original array.
//    - It does not return a new array.
//    - It cannot be stopped using break or continue.
//
// 5. The while loop can also iterate through arrays.
//    - A counter must be initialized before the loop.
//    - The counter must be updated inside the loop.
//    - Otherwise, an infinite loop may occur.
//
// 6. The for...in loop iterates over enumerable property keys.
//    - For arrays, it provides index keys rather than element values.
//    - for...of is generally preferred for array values.
//
// 7. Array length determines the number of elements.
//    - The first index is 0.
//    - The last index is length - 1.
//
// 8. Looping through arrays is useful in Playwright automation.
//    - Executing multiple test scenarios.
//    - Iterating through test data.
//    - Processing test results.
//    - Validating multiple browser or page elements.
