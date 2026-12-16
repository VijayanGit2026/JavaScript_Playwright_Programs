// Program: Demonstrate strings using template literals.
// Concept: Template literals use backticks (`) to create strings.
// They allow variables and expressions to be embedded using ${}.

console.log("===== STRING USING TEMPLATE LITERALS =====\n");

// Declare string variables using template literals
let employeeName = `John`;
let employeeDepartment = `Testing`;
let employeeCity = `Chennai`;

// Display string values
console.log("===== EMPLOYEE DETAILS =====");
console.log(`Employee Name: ${employeeName}`);
console.log(`Employee Department: ${employeeDepartment}`);
console.log(`Employee City: ${employeeCity}`);

// Embed expressions inside template literals
let employeeAge = 25;

console.log("\n===== TEMPLATE LITERAL EXPRESSIONS =====");
console.log(`Employee Age: ${employeeAge}`);
console.log(`Employee Age Next Year: ${employeeAge + 1}`);

// Display data types
console.log("\n===== DATA TYPES =====");
console.log("Employee Name:", typeof employeeName);
console.log("Employee Department:", typeof employeeDepartment);
console.log("Employee City:", typeof employeeCity);

// Note: Template literals use backticks and support
// variable interpolation and multiline strings.
