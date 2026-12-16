// Program: Demonstrate nullish coalescing operator in JavaScript.
// Concept: This example explains nullish coalescing operator using practical examples.

console.log("===== NULLISH COALESCING OPERATOR =====\n");

// Example 1: Basic nullish coalescing
console.log("Example 1: Basic Nullish Coalescing");

let userName = null;

let displayName = userName ?? "Guest";

console.log("User Name:", userName);
console.log("Display Name:", displayName);

// Example 2: Using undefined
console.log("\nExample 2: Undefined Value");

let userCity;

let city = userCity ?? "Chennai";

console.log("User City:", userCity);
console.log("Default City:", city);

// Example 3: Zero is not nullish
console.log("\nExample 3: Zero Value");

let quantity = 0;

let finalQuantity = quantity ?? 10;

console.log("Quantity:", quantity);
console.log("Final Quantity:", finalQuantity);

// Example 4: False is not nullish
console.log("\nExample 4: Boolean False");

let isLoggedIn = false;

let loginStatus = isLoggedIn ?? true;

console.log("Login Status:", loginStatus);

// Example 5: Empty string is not nullish
console.log("\nExample 5: Empty String");

let message = "";

let displayMessage = message ?? "Default Message";

console.log("Message:", message);
console.log("Display Message:", displayMessage);

// Example 6: Comparing ?? and ||
console.log("\nExample 6: Nullish Coalescing vs OR");

let score = 0;

let nullishResult = score ?? 100;
let orResult = score || 100;

console.log("Original Score:", score);
console.log("Nullish Result:", nullishResult);
console.log("OR Result:", orResult);

// Notes: Nullish Coalescing Operator
//
// 1. The nullish coalescing operator (??) provides a default value.
//    - Syntax: value ?? defaultValue.
//    - It returns the left-hand value if it is not null or undefined.
//    - Otherwise, it returns the right-hand value.
//
// 2. Only two values are considered nullish.
//    - null.
//    - undefined.
//
// 3. Values such as 0, false, and an empty string are not nullish.
//    - 0 ?? 10 returns 0.
//    - false ?? true returns false.
//    - "" ?? "Default" returns "".
//
// 4. The right-hand expression is evaluated only when the left-hand
//    value is null or undefined.
//    - This is an example of short-circuit evaluation.
//
// 5. Difference between ?? and ||.
//    - ?? checks only for null and undefined.
//    - || checks whether the left-hand value is truthy.
//    - Therefore, 0 || 100 returns 100, but 0 ?? 100 returns 0.
//
// 6. Nullish coalescing is useful when valid values may be falsy.
//    - Examples: zero quantities, false settings, and empty strings.
//
// 7. Nullish coalescing can be used with optional chaining.
//    - Example: user.profile?.name ?? "Guest".
//
// 8. JavaScript does not allow ?? to be directly combined with && or ||
//    without parentheses.
//    - Use parentheses to make the intended evaluation explicit.
//
// 9. Common automation use cases:
//    - Providing default test data.
//    - Handling optional configuration values.
//    - Setting fallback values for missing user information.
//    - Preserving valid values such as false and zero.
