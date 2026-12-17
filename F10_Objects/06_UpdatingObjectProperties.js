// Program: Updating Object Properties
// Concept: Modifying existing JavaScript object property values

console.log('===== Updating Object Properties =====\n');

// Example 1: Updating Properties Using Dot Notation

const employee = {
  name: 'Vijay',
  age: 30,
  role: 'Tester',
  city: 'Chennai'
};

console.log('Example 1: Before Updating');
console.log(employee);
// Updating properties using dot notation
employee.name = 'Kumar';
employee.age = 35;
employee.role = 'Automation Tester';

console.log('\nExample 1: After Updating');
console.log(employee);


// Example 2: Updating Properties Using Bracket Notation

console.log('\nExample 2: Bracket Notation');
// Updating properties using bracket notation
employee['city'] = 'Bangalore';
employee['role'] = 'Senior Automation Tester';

console.log(employee);


// Example 3: Updating Property Using a Variable

console.log('\nExample 3: Updating Using a Variable');
// Updating properties using a variable
const propertyName = 'name';

employee[propertyName] = 'Rahul';

console.log(employee);


// Example 4: Updating Properties with Different Data Types
const testDetails = {
  testName: 'Login Test',
  testId: 101,
  isPassed: false
};

console.log('\nExample 4: Before Updating');
console.log(testDetails);
// Updating properties with different data types
testDetails.testId = 102;
testDetails.isPassed = true;
testDetails.testName = 'Logout Test';

console.log('\nExample 4: After Updating');
console.log(testDetails);


// Example 5: Updating Nested Object Properties
const tester = {
  name: 'Vijay',
  skills: {
    language: 'JavaScript',
    tool: 'Selenium'
  }
};

console.log('\nExample 5: Before Updating');
console.log(tester);
// Updating nested object properties
tester.skills.tool = 'Playwright';
tester.skills.language = 'JavaScript';

console.log('\nExample 5: After Updating');
console.log(tester);


// Example 6: Updating Object Properties Using const
const browser = {
  name: 'Chrome',
  version: 143
};

console.log('\nExample 6: Updating const Object');
// Updating properties of a const object is allowed
browser.name = 'Firefox';
browser.version = 145;

console.log(browser);


// Notes: Updating Object Properties
//
// 1. Updating Existing Properties
//    - Existing property values can be changed after object creation.
//    - Syntax: objectName.propertyName = newValue
//    - Example: employee.age = 35
//
// 2. Dot Notation
//    - Used to update properties with valid identifier names.
//    - Syntax: objectName.propertyName = value
//
// 3. Bracket Notation
//    - Used to update properties using strings or expressions.
//    - Syntax: objectName['propertyName'] = value
//    - Supports dynamic property updates using variables.
//    - Example: objectName[propertyName] = value
//
// 4. Updating Different Data Types
//    - A property value can be reassigned to another value.
//    - The new value can have a different data type.
//    - JavaScript is dynamically typed.
//
// 5. Updating Nested Object Properties
//    - Nested properties can be updated using chained notation.
//    - Example: tester.skills.tool = 'Playwright'
//    - Each intermediate object must exist.
//
// 6. const and Object Mutability
//    - const prevents reassignment of the variable binding.
//    - const does not prevent modification of object properties.
//    - Example: browser.name = 'Firefox' is valid.
//    - Reassigning browser to a different object is not allowed.
//
// 7. Updating Properties in Playwright
//    - Browser configuration values can be updated.
//    - Test data can be modified before test execution.
//    - Environment-specific settings can be adjusted.
//    - Updating shared test data should be handled carefully
//      to avoid unintended side effects.