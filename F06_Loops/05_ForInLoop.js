// Program: Demonstrate for...in loop in JavaScript.
// Concept: This example explains how a for...in loop iterates over
// enumerable property keys of an object.

console.log("===== FOR IN LOOP =====\n");

// Example 1: Iterate through an object.
console.log("Example 1: Iterate through object properties");

const user = {
  userName: "John",
  role: "Tester",
  experience: 3,
};

for (const key in user) {
  console.log(key, ":", user[key]);
}

// Example 2: Display object property names.
console.log("\nExample 2: Display property names");

const browser = {
  name: "Chrome",
  version: "120",
  platform: "Windows",
};

for (const key in browser) {
  console.log("Property:", key);
}

// Example 3: Display object property values.
console.log("\nExample 3: Display property values");

const testResult = {
  loginTest: "Passed",
  searchTest: "Passed",
  logoutTest: "Failed",
};

for (const key in testResult) {
  console.log("Result:", testResult[key]);
}

// Example 4: Iterate through an array using for...in.
console.log("\nExample 4: Iterate through array indexes");

const browsers = ["Chrome", "Firefox", "WebKit"];

for (const index in browsers) {
  console.log("Index:", index, "Value:", browsers[index]);
}

// Notes: For...In Loop
//
// 1. A for...in loop iterates over enumerable property keys
//    of an object.
//
// 2. Basic syntax:
//    for (const key in object) {
//      // Code to execute
//    }
//
// 3. The loop variable represents the property key.
//    - Use object[key] to access the corresponding property value.
//    - Use dot notation when the property name is known.
//    - Use bracket notation when accessing a property dynamically.
//
// 4. Loop execution:
//    - The loop retrieves an enumerable property key.
//    - The loop body executes using that key.
//    - Iteration continues through the remaining enumerable keys.
//
// 5. The loop variable can be declared using const or let.
//    - const is suitable when the variable is not reassigned.
//    - The loop variable is block-scoped.
//
// 6. for...in also considers enumerable properties inherited
//    through the object's prototype chain.
//    - Use Object.hasOwn(object, key) to check whether a property
//      belongs directly to the object.
//
// 7. Arrays can be used with for...in, but it iterates over
//    their enumerable keys, usually their indexes.
//    - It is generally better to use for...of for array values.
//    - Avoid relying on for...in for array iteration order.
//
// 8. Difference between for...in and for...of:
//    - for...in iterates over enumerable property keys.
//    - for...of iterates over values of iterable objects.
//
// 9. A plain object is not directly iterable using for...of.
//    - Use Object.keys() for property keys.
//    - Use Object.values() for property values.
//    - Use Object.entries() for key-value pairs.
//
// 10. In Playwright automation, for...in can be useful for
//     inspecting configuration objects and test data properties.
