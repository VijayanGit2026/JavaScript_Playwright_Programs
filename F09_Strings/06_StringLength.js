// Program: String Length
// Concept: Finding the number of characters in a string using the length property

console.log("===== String Length =====\n");

// Example 1: Finding the length of a simple string
let language = 'JavaScript';

console.log("Language:", language);
console.log("Length:", language.length);

// Example 2: Finding the length of a string with spaces
let testName = 'Login Test';

console.log("\nTest Name:", testName);
console.log("Length:", testName.length);

// Example 3: Finding the length of an empty string
let emptyString = '';

console.log("\nEmpty String:", emptyString);
console.log("Length:", emptyString.length);//0

// Example 4: Finding the length of a string containing numbers
let mobileNumber = '9876543210';

console.log("\nMobile Number:", mobileNumber);
console.log("Length:", mobileNumber.length);

// Example 5: Finding the length of a string with special characters
let message = 'Hello@123!';

console.log("\nMessage:", message);
console.log("Length:", message.length);

// Example 6: Finding the length using a variable
let browserName = 'Chrome';
let browserLength = browserName.length;

console.log("\nBrowser Name:", browserName);
console.log("Browser Length:", browserLength);

// Example 7: Checking whether a string is empty
let userName = '';

console.log("\nIs User Name Empty:", userName.length === 0);

// Notes: String Length
//
// 1. The length property returns the number of UTF-16 code units in a string.
//    - Syntax: stringName.length
//    - length is a property, not a method.
//    - Do not use stringName.length().
//
// 2. String length counts characters represented by UTF-16 code units.
//    - Letters, numbers, spaces and punctuation contribute to the length.
//    - A regular space counts as one code unit.
//    - Some Unicode symbols and emoji use multiple code units.
//
// 3. An empty string has a length of zero.
//    - Example: ''.length returns 0.
//    - It can be used to check whether a string is empty.
//
// 4. String length is commonly used in validation.
//    - Checking username and password length.
//    - Validating input values and text fields.
//    - Checking whether a string contains characters.
//
// 5. String indexes start from zero.
//    - The first character is at index 0.
//    - The last UTF-16 code unit index is length - 1.
//
// 6. Strings are immutable.
//    - The length property cannot be used to modify string characters.
//
// 7. Playwright automation use.
//    - Checking input text length before entering data.
//    - Validating displayed text and user input.
//    - Example: expect(locator).toHaveValue('Login');
//

