// Program: Demonstrate string concatenation in JavaScript.
// Concept: String concatenation combines two or more strings
// into a single string using the + operator.

console.log("===== STRING CONCATENATION =====\n");

// Declare string variables
let firstName = "John";
let lastName = "David";

// Concatenate strings using the + operator
let fullName = firstName + " " + lastName;

// Display concatenated string
console.log("===== EMPLOYEE NAME =====");
console.log("First Name:", firstName);
console.log("Last Name:", lastName);
console.log("Full Name:", fullName);

// Concatenate multiple strings
let employeeDepartment = "Testing";
let employeeCity = "Chennai";

let employeeDetails =
  fullName +
  " works in " +
  employeeDepartment +
  " department in " +
  employeeCity +
  ".";

console.log("\n===== EMPLOYEE DETAILS =====");
console.log(employeeDetails);

// Concatenate strings using the += operator
let message = "Welcome ";
message += "to JavaScript";

console.log("\n===== STRING CONCATENATION USING += =====");
console.log("Message:", message);

// Note: The + operator and += operator can be used
// to concatenate strings.
