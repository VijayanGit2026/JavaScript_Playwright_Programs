// Program: Demonstrate constructor introduction in JavaScript.
// Concept: This example explains constructor introduction using a practical, beginner-friendly example.

class TestUser {
  constructor(name, role) {
    this.name = name;
    this.role = role;
  }

  describe() {
    return `${this.name} is a ${this.role}`;
  }
}

const user = new TestUser("Alex", "QA Engineer");
console.log(user.describe());
