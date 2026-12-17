// Program: Deleting Object Properties
// Concept: Removing properties from JavaScript objects using the delete operator

console.log('===== Deleting Object Properties =====\n');

// Example 1: Deleting Properties Using Dot Notation

const employee = {
  name: 'Vijay',
  age: 30,
  role: 'Automation Tester',
  city: 'Chennai'
};

console.log('Example 1: Before Deleting Property');
console.log(employee);

delete employee.age; // Deleting the 'age' property using dot notation

console.log('\nExample 1: After Deleting Property');
console.log(employee);


// Example 2: Deleting Properties Using Bracket Notation

console.log('\nExample 2: Bracket Notation');

delete employee['city'];
// Deleting the 'city' property using bracket notation

console.log(employee);


// Example 3: Deleting Properties Using Variables

console.log('\nExample 3: Dynamic Property Deletion');

const propertyName = 'role';

delete employee[propertyName];
// Deleting the 'role' property using a variable as the key

console.log(employee);


// Example 4: Deleting a Nested Object Property

const tester = {
  name: 'Vijay',
  skills: {
    language: 'JavaScript',
    tool: 'Playwright',
    framework: 'Automation'
  }
};

console.log('\nExample 4: Before Deleting Nested Property');
console.log(tester);

delete tester.skills.tool;
// Deleting the 'tool' property from the nested 'skills' object
console.log('\nExample 4: After Deleting Nested Property');
console.log(tester);


// Example 5: Checking Property After Deletion

const browser = {
  name: 'Chrome',
  version: 143
};

console.log('\nExample 5: Before Deleting Property');
console.log(browser);

delete browser.version;// Deleting the 'version' property

console.log('\nExample 5: After Deleting Property');
console.log(browser);

console.log('Version:', browser.version);//undefined
console.log('Version Exists:', 'version' in browser);//false


// Example 6: Deleting a Non-Existing Property

const user = {
  name: 'Vijay',
  role: 'Tester'
};

console.log('\nExample 6: Deleting Non-Existing Property');

const deleteResult = delete user.salary;// Attempting to delete a non-existing property 'salary'

console.log('Delete Result:', deleteResult);//true
console.log(user);


// Notes: Deleting Object Properties
//
// 1. delete Operator
//    - The delete operator removes a property from an object.
//    - Syntax: delete objectName.propertyName
//    - Example: delete employee.age
//    - It returns true when the deletion succeeds or the property
//      does not exist, subject to JavaScript property rules.
//
// 2. Dot Notation
//    - Used to delete properties with valid identifier names.
//    - Example: delete employee.age
//
// 3. Bracket Notation
//    - Used to delete properties using strings or expressions.
//    - Example: delete employee['city']
//    - Supports dynamic property deletion using variables.
//
// 4. Nested Object Properties
//    - Nested properties can be deleted using chained notation.
//    - Example: delete tester.skills.tool
//    - This removes the tool property, not the entire skills object.
//
// 5. Checking Deleted Properties
//    - Accessing a deleted property returns undefined.
//    - The in operator checks whether a property exists in the object
//      or its prototype chain.
//    - Example: 'version' in browser
//    - Object.hasOwn(browser, 'version') checks for an own property.
//
// 6. Deleting Non-Existing Properties
//    - Deleting a property that does not exist generally returns true.
//    - It does not throw an error for an ordinary object.
//
// 7. const and delete
//    - const prevents reassignment of the object variable.
//    - Properties of a const object can still be deleted.
//    - Example: delete browser.version
//
// 8. Playwright Applications
//    - Unneeded test data properties can be removed.
//    - Temporary runtime properties can be cleaned up.
//    - Avoid deleting required shared configuration properties
//      because it can affect other tests.