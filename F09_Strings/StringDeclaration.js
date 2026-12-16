// Program: Demonstrate string variable declaration.
// Concept: A string variable can be declared using var, let, or const.
// A string value is represented using single quotes, double quotes,
// or backticks.

console.log("===== STRING DECLARATION =====\n");

// Declare string variables using var
var employeeName = "John";

// Declare string variables using let
let employeeDepartment = "Testing";

// Declare string variables using const
const employeeCity = "Chennai";

// Display declared string variables
console.log("===== EMPLOYEE DETAILS =====");
console.log("Employee Name:", employeeName);
console.log("Employee Department:", employeeDepartment);
console.log("Employee City:", employeeCity);

// Display data types
console.log("\n===== DATA TYPES =====");
console.log("Employee Name:", typeof employeeName);
console.log("Employee Department:", typeof employeeDepartment);
console.log("Employee City:", typeof employeeCity);

// Note: var, let, and const can all be used to declare string variables.
