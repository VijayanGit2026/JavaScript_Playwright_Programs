// Program: Demonstrate looping through objects in JavaScript.
// Concept: This example explains different ways to iterate through
// object properties using practical examples.

console.log("===== LOOPING THROUGH OBJECTS =====\n");

// Example 1: Iterate through object properties using for...in.
console.log("Example 1: Display object properties");

const user = {
  userName: "John",
  role: "Tester",
  experience: 3,
};

for (const key in user) {
  console.log(key, ":", user[key]);
}

// Example 2: Iterate through object keys using Object.keys().
console.log("\nExample 2: Display object keys");

const browser = {
  name: "Chrome",
  version: "120",
  platform: "Windows",
};

const browserKeys = Object.keys(browser);

for (const key of browserKeys) {
  console.log("Property:", key);
}

// Example 3: Iterate through object values using Object.values().
console.log("\nExample 3: Display object values");

const testResult = {
  loginTest: "Passed",
  searchTest: "Passed",
  checkoutTest: "Failed",
};

const results = Object.values(testResult);

for (const result of results) {
  console.log("Result:", result);
}

// Example 4: Iterate through key-value pairs using Object.entries().
console.log("\nExample 4: Display key-value pairs");

const employee = {
  employeeName: "David",
  department: "Automation",
  experience: 5,
};

for (const [key, value] of Object.entries(employee)) {
  console.log(key, ":", value);
}

// Example 5: Calculate total marks from an object.
console.log("\nExample 5: Calculate total marks");

const studentMarks = {
  mathematics: 85,
  science: 90,
  english: 80,
};

let total = 0;

for (const mark of Object.values(studentMarks)) {
  total += mark;
}

console.log("Total Marks:", total);
console.log("Average Marks:", total / Object.keys(studentMarks).length);

// Notes: Looping Through Objects
//
// 1. Objects store data as key-value pairs.
//    - Keys are property names.
//    - Values contain the corresponding property data.
//
// 2. Common ways to loop through object properties:
//    - for...in loop.
//    - Object.keys().
//    - Object.values().
//    - Object.entries().
//
// 3. for...in loop:
//    - Iterates over enumerable property keys.
//    - Use object[key] to access the corresponding value.
//    - It can also iterate over inherited enumerable properties.
//
// 4. Object.keys(object):
//    - Returns an array of the object's own enumerable string keys.
//    - Does not include inherited or Symbol properties.
//
// 5. Object.values(object):
//    - Returns an array of the object's own enumerable string values.
//    - Does not include inherited or Symbol properties.
//
// 6. Object.entries(object):
//    - Returns an array of key-value pairs.
//    - Each pair is represented as a two-element array.
//    - Useful when both property keys and values are required.
//
// 7. Object.hasOwn(object, key):
//    - Checks whether a property belongs directly to the object.
//    - Does not check inherited properties.
//
// 8. Difference between for...in and Object.keys():
//    - for...in can include inherited enumerable string properties.
//    - Object.keys() returns only own enumerable string keys.
//
// 9. Object iteration order:
//    - Integer-index-like string keys are generally listed first
//      in ascending numeric order.
//    - Other string keys follow their insertion order.
//    - Symbol keys are excluded from these methods.
//
// 10. Objects are reference types.
//     - Assigning an object to another variable copies its reference.
//     - Changes through one reference can be visible through another.
//
// 11. In Playwright automation, object iteration is useful for:
//     - Processing test data.
//     - Reading browser configurations.
//     - Validating form field values.
//     - Checking expected API response properties.
