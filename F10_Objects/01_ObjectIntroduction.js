// Program: Object Introduction
// Concept: Understanding JavaScript objects and storing data as key-value pairs

console.log("===== Object Introduction =====\n");

// Example 1: Creating a simple object
let user = {
  userName: 'Tester',
  age: 30,
  city: 'Chennai'
};

console.log("User Object:", user);

// Example 2: Creating a browser object
let browser = {
  browserName: 'Chrome',
  browserVersion: '143',
  browserStatus: 'Available'
};

console.log("\nBrowser Object:", browser);

// Example 3: Creating a test details object
let testDetails = {
  testName: 'Login Test',
  testStatus: 'Passed',
  duration: 5
};

console.log("\nTest Details:", testDetails);

// Example 4: Object with different data types
let employee = {
  employeeName: 'John',
  employeeId: 101,
  isActive: true,
  skills: ['JavaScript', 'Playwright'],
  address: {
    city: 'Chennai',
    country: 'India'
  }
};

console.log("\nEmployee Object:", employee);

// Example 5: Checking object data type
console.log("\nUser Data Type:", typeof user);
console.log("Browser Data Type:", typeof browser);

// Example 6: Checking whether a value is an object
console.log("\nIs User an Object:", user !== null && typeof user === 'object');

// Notes: Object Introduction
//
// 1. An object is a non-primitive data type in JavaScript.
//    - It stores related data using key-value pairs.
//    - Example: { userName: 'Tester', age: 30 }.
//
// 2. Object properties consist of keys and values.
//    - Key: Property name, such as userName.
//    - Value: Data stored in the property, such as 'Tester'.
//    - Keys are usually strings or Symbols.
//    - Property values can be any JavaScript data type.
//
// 3. Objects can contain different data types.
//    - Strings, numbers, Booleans, arrays and other objects.
//    - Objects can also contain functions called methods.
//
// 4. Objects are mutable.
//    - Properties can be added, updated or deleted.
//    - Existing property values can be changed after object creation.
//
// 5. Objects are reference types.
//    - Assigning an object to another variable copies its reference value.
//    - Both variables can refer to the same underlying object.
//    - Changing a property through one reference can affect the other.
//
// 6. Objects can be created using object literal syntax.
//    - Syntax: const objectName = { key: value };
//    - Object literals are the most common way to create simple objects.
//
// 7. typeof returns 'object' for ordinary objects.
//    - typeof {} returns 'object'.
//    - typeof null also returns 'object' due to a historical JavaScript quirk.
//    - Array.isArray() can be used to distinguish arrays from ordinary objects.
//
// 8. Playwright automation commonly uses objects.
//    - Test configuration, test data and browser options.
//    - Example: { browserName: 'Chromium', headless: true }.
