// Program: Demonstrate encapsulation in JavaScript.
// Concept: This example explains encapsulation using a practical, beginner-friendly example.

class LoginDetails {
  #password;
  constructor(username, password) { this.username = username; this.#password = password; }
  verifyPassword(value) { return this.#password === value; }
}

const details = new LoginDetails("tester", "demo123");
console.log(details.verifyPassword("demo123"));
