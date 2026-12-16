// Program: Demonstrate object data type in JavaScript.
// Concept: This example explains object data type using a practical, beginner-friendly example.

console.log("===== OBJECT DATA TYPE =====\n");

// Example 1: Create an object.

const user = {
  name: "Alex",
  role: "Tester",
  age: 25,
  isActive: true,
};

// Example 2: Display the complete object.

console.log("===== USER OBJECT =====");

console.log("User Details:", user);
console.log("Data Type:", typeof user);

// Example 3: Access object properties.

console.log("\n===== ACCESS OBJECT PROPERTIES =====");

console.log("User Name:", user.name);
console.log("User Role:", user["role"]);
console.log("User Age:", user.age);

// Example 4: Update an object property.

console.log("\n===== UPDATE OBJECT PROPERTY =====");

user.role = "Automation Tester";

console.log("Updated Role:", user.role);

// Example 5: Add a new object property.

console.log("\n===== ADD OBJECT PROPERTY =====");

user.department = "Testing";

console.log("User Department:", user.department);

// Example 6: Check whether a property exists.

console.log("\n===== CHECK OBJECT PROPERTY =====");

console.log("Has Name:", "name" in user);
console.log("Has Salary:", "salary" in user);

// Notes: Object Data Type
//
// 1. An object is a non-primitive data type in JavaScript.
//
// 2. Objects store data in key-value pairs.
//    - Keys are also called property names.
//    - Values can be strings, numbers, Booleans, arrays,
//      functions, or other objects.
//
// 3. Objects are created using curly braces {}.
//
// 4. Object properties can be accessed in two ways.
//    - Dot notation: user.name
//    - Bracket notation: user["name"]
//
// 5. Object properties can be updated.
//    - Example: user.role = "Automation Tester".
//
// 6. New properties can be added to an object.
//    - Example: user.department = "Testing".
//
// 7. The in operator checks whether a property exists
//    in an object or anywhere in its prototype chain.
//
// 8. typeof object returns "object".
//    - typeof null also returns "object" because of a
//      historical JavaScript behavior.
//
// 9. Objects are reference types.
//    - Assigning an object to another variable copies its reference.
//    - Both variables can refer to the same object.
//
// 10. const prevents reassignment of the object variable,
//     but it does not prevent modification of object properties.
//
// 11. Objects are commonly used in Playwright to store
//     test data, user details, and configuration settings.
