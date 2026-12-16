// Program: Demonstrate symbol data type in JavaScript.
// Concept: This example explains symbol data type using a practical, beginner-friendly example.

console.log("===== SYMBOL DATA TYPE =====\n");

// Example 1: Create two symbols with the same description.

const id1 = Symbol("user");
const id2 = Symbol("user");

console.log("Symbol 1:", id1);
console.log("Symbol 2:", id2);
console.log("Symbols are unique:", id1 === id2);

// Example 2: Check the data type of a symbol.

console.log("\n===== SYMBOL TYPE =====\n");

console.log("Data Type:", typeof id1);

// Example 3: Use a symbol as an object property key.

const userDetails = {
  name: "John",
  [id1]: 101,
};

console.log("\n===== SYMBOL AS OBJECT PROPERTY =====\n");

console.log("User Name:", userDetails.name);
console.log("User ID:", userDetails[id1]);

// Example 4: Check whether symbol properties appear in Object.keys().

console.log("\n===== SYMBOL PROPERTY ENUMERATION =====\n");

console.log("Object Keys:", Object.keys(userDetails));
console.log("All Own Keys:", Reflect.ownKeys(userDetails));

// Example 5: Create symbols using Symbol.for().

const sharedId1 = Symbol.for("userId");
const sharedId2 = Symbol.for("userId");

console.log("\n===== SYMBOL REGISTRY =====\n");

console.log("Shared Symbol 1:", sharedId1);
console.log("Shared Symbol 2:", sharedId2);
console.log("Shared symbols are equal:", sharedId1 === sharedId2);

// Example 6: Retrieve the key of a registered symbol.

console.log("\n===== SYMBOL KEY =====\n");

console.log("Registry Key:", Symbol.keyFor(sharedId1));

// Notes: Symbol Data Type
//
// 1. Symbol is one of the 7 primitive data types in JavaScript.
//
// 2. A Symbol creates a unique value.
//    - Each call to Symbol() creates a new, unique symbol.
//    - Symbols remain unique even when they have the same description.
//
// 3. Symbol(description) creates a symbol.
//    - The description is optional.
//    - The description helps identify the symbol when debugging.
//    - The description does not determine symbol uniqueness.
//
// 4. typeof symbol returns "symbol".
//
// 5. Symbols can be used as object property keys.
//    - Use square brackets to define a symbol property.
//    - Access the property using the same symbol.
//    - Symbol-keyed properties are not included in Object.keys().
//    - Reflect.ownKeys() returns both string and symbol property keys.
//
// 6. Symbol.for(key) uses the global symbol registry.
//    - It returns an existing symbol for the same key, if available.
//    - Otherwise, it creates and registers a new symbol.
//    - Symbol.for("userId") === Symbol.for("userId") returns true.
//
// 7. Symbol.keyFor(symbol) retrieves the registry key
//    of a globally registered symbol.
//    - It returns undefined for symbols not registered using Symbol.for().
//
// 8. Symbols are primitive values and are immutable.
//
// 9. Symbols help create unique property keys and avoid
//    accidental property name conflicts in objects.
//
// 10. Symbols are useful in JavaScript libraries and frameworks
//     when unique object property keys are required.
