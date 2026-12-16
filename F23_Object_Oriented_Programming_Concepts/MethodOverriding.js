// Program: Demonstrate method overriding in JavaScript.
// Concept: This example explains method overriding using a practical, beginner-friendly example.

class Person {
  constructor(name) { this.name = name; }
  describe() { return `${this.name} is a person`; }
}

class Tester extends Person {
  describe() { return `${this.name} is a tester`; }
}

const tester = new Tester("Alex");
console.log(tester.describe());
