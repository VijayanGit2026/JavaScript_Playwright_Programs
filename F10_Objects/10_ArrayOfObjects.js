// Program: Array of Objects
// Concept: Storing and managing multiple JavaScript objects inside an array

console.log('===== JavaScript Array of Objects =====\n');

// Example 1: Declaring an Array of Objects

const employees = [
  {
    name: 'Vijay',
    age: 30,
    role: 'Automation Tester'
  },
  {
    name: 'Rahul',
    age: 28,
    role: 'Manual Tester'
  },
  {
    name: 'Priya',
    age: 25,
    role: 'Developer'
  }
];

console.log('Example 1: Array of Objects');
console.log(employees);


// Example 2: Accessing Objects Using Array Index

console.log('\nExample 2: Accessing Objects Using Index');

console.log(employees[0]);
console.log(employees[1]);
console.log(employees[2]);


// Example 3: Accessing Object Properties Inside an Array

console.log('\nExample 3: Accessing Object Properties');

console.log('First Employee:', employees[0].name);
console.log('Second Employee:', employees[1].age);
console.log('Third Employee:', employees[2].role);

// Example 4: Iterating Through an Array of Objects

console.log('\nExample 4: Using for Loop');

for (let i = 0; i < employees.length; i++) {
  console.log('Name:', employees[i].name);
  console.log('Age:', employees[i].age);
  console.log('Role:', employees[i].role);
}


// Example 5: Iterating Using for...of Loop

console.log('\nExample 5: Using for...of Loop');

for (const employee of employees) {
  console.log(employee.name, employee.role);
}


// Example 6: Updating Object Properties Inside an Array

console.log('\nExample 6: Updating Object Properties');

employees[0].role = 'Senior Automation Tester';

console.log(employees[0]);


// Example 7: Adding a New Object to an Array

console.log('\nExample 7: Adding a New Object');

employees.push({
  name: 'Abdul',
  age: 32,
  role: 'Test Lead'
});

console.log(employees);


// Example 8: Accessing Array of Objects Using forEach

console.log('\nExample 8: Using forEach');

employees.forEach(function (employee) { //callback function to access each employee object
  console.log('Employee:', employee.name);
  console.log('Role:', employee.role);
});


// Example 9: Array of Objects for Playwright Test Data

const testData = [
  {
    username: 'user1',
    password: 'pass123',
    expectedResult: 'Success'
  },
  {
    username: 'user2',
    password: 'pass456',
    expectedResult: 'Failure'
  },
  {
    username: 'user3',
    password: 'pass789',
    expectedResult: 'Success'
  }
];

console.log('\nExample 9: Playwright Test Data');

for (const testCase of testData) {
  console.log('Username:', testCase.username);
  console.log('Expected Result:', testCase.expectedResult);
}


// Notes: Array of Objects
//
// 1. Array of Objects
//    - An array can store multiple objects as its elements.
//    - Each object can contain multiple key-value properties.
//    - Syntax: const arrayName = [{}, {}, {}]
//
// 2. Array Indexing
//    - Array indexing starts from 0.
//    - The first object is accessed using arrayName[0].
//    - The second object is accessed using arrayName[1].
//
// 3. Accessing Object Properties
//    - Array indexing and property access can be combined.
//    - Syntax: arrayName[index].propertyName
//    - Example: employees[0].name
//
// 4. Iterating Through Arrays of Objects
//    - for loop uses an index to access each object.
//    - for...of directly iterates over array elements.
//    - forEach executes a callback for each array element.
//
// 5. Updating Objects Inside Arrays
//    - Objects inside an array can be modified through their index.
//    - Example: employees[0].role = 'Senior Automation Tester'
//    - The array itself does not need to be reassigned.
//
// 6. Adding Objects
//    - push() adds a new object to the end of the array.
//    - Example: employees.push({ name: 'Arun', age: 32 })
//
// 7. Array of Objects vs Nested Objects
//    - Array of objects stores multiple similar records.
//    - Nested objects organize related information within a record.
//    - Arrays are useful when the number of records can vary.
//
// 8. Playwright Applications
//    - Arrays of objects are commonly used for data-driven testing.
//    - Each object can represent one test case or user record.
//    - Test data can contain usernames, passwords, and expected results.
//    - Loops can execute similar tests using different data records.
//    - Example: testData.forEach(testCase => { ... })