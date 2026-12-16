// Program: Demonstrate the length property of strings.
// Concept: The length property returns the number of characters
// in a string, including spaces and special characters.

console.log("===== STRING LENGTH =====\n");

// Declare string variables
let employeeName = "John";
let employeeDepartment = "Automation Testing";
let employeeCity = "Chennai";

// Find string lengths
console.log("===== STRING DETAILS =====");

console.log("Employee Name:", employeeName);
console.log("Name Length:", employeeName.length);

console.log("\nEmployee Department:", employeeDepartment);
console.log("Department Length:", employeeDepartment.length);

console.log("\nEmployee City:", employeeCity);
console.log("City Length:", employeeCity.length);

// Check length of an empty string
let emptyString = "";

console.log("\n===== EMPTY STRING =====");
console.log("Empty String:", emptyString);
console.log("Empty String Length:", emptyString.length);

// Note: The length property counts all characters,
// including spaces, but returns 0 for an empty string.
