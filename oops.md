OOP in JavaScript and TypeScript: Interview Preparation Guide
This guide covers Object-Oriented Programming (OOP) concepts in JavaScript (JS) and TypeScript (TS) to help you prepare for technical interviews. It includes core principles, practical examples, and key differences between JS and TS, with concise explanations suitable for quick review.

Table of Contents

Core OOP Principles
OOP in JavaScript
Classes and Objects
Inheritance
Encapsulation
Polymorphism
Prototypal Inheritance


OOP in TypeScript
Classes and Objects
Inheritance
Encapsulation
Polymorphism
Interfaces and Abstract Classes


Key Differences Between JS and TS
Common Interview Questions
Practical Examples
Quick Tips for Interviews


Core OOP Principles

Encapsulation: Bundling data and methods into a single unit (object/class), restricting access to some components.
Inheritance: A class inherits properties/methods from another class for code reuse.
Polymorphism: Objects of different classes can be treated as instances of a common superclass, with methods behaving differently based on the object.
Abstraction: Hiding complex implementation details, exposing only necessary functionality.

Interview Tip: Be ready to explain each principle with a real-world analogy (e.g., encapsulation as a bank vault, inheritance as a family tree).

OOP in JavaScript
JavaScript uses a prototype-based model but supports class-based OOP via ES6 class syntax.
Classes and Objects (JS)
Definition: A class is a blueprint for creating objects with shared properties and methods.
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  introduce() {
    return `Hi, I'm ${this.name}, ${this.age} years old.`;
  }

  static isAdult(age) {
    return age >= 18;
  }
}

const person = new Person("Alice", 25);
console.log(person.introduce()); // Hi, I'm Alice, 25 years old.
console.log(Person.isAdult(20)); // true

Key Points:

constructor: Initializes object properties.
this: Refers to the instance.
static: Methods/properties belong to the class, not instances.

Inheritance (JS)
Definition: A class extends another to inherit its properties/methods.
class Employee extends Person {
  constructor(name, age, jobTitle) {
    super(name, age);
    this.jobTitle = jobTitle;
  }

  introduce() {
    return `${super.introduce()} I'm a ${this.jobTitle}.`;
  }
}

const emp = new Employee("Bob", 30, "Developer");
console.log(emp.introduce()); // Hi, I'm Bob, 30 years old. I'm a Developer.

Key Points:

extends: Defines inheritance.
super: Calls parent class constructor or methods.
Interview Question: Explain how super works in inheritance.

Encapsulation (JS)
Definition: Restricting direct access to object properties (e.g., using private fields).
class BankAccount {
  #balance = 0; // Private field (ES2022)

  constructor(owner) {
    this.owner = owner;
  }

  deposit(amount) {
    if (amount > 0) this.#balance += amount;
    return `Balance: ${this.#balance}`;
  }

  getBalance() {
    return this.#balance;
  }
}

const account = new BankAccount("Charlie");
console.log(account.deposit(100)); // Balance: 100
console.log(account.getBalance()); // 100
// console.log(account.#balance); // SyntaxError

Key Points:

# prefix: Denotes private fields.
Before ES2022, closures were used for encapsulation.

Polymorphism (JS)
Definition: Objects of different classes can share a common interface/method.
class Animal {
  makeSound() {
    return "Generic sound";
  }
}

class Dog extends Animal {
  makeSound() {
    return "Woof!";
  }
}

const animals = [new Animal(), new Dog()];
animals.forEach(a => console.log(a.makeSound()));
// Generic sound
// Woof!

Key Points:

Achieved via method overriding or shared method names.
Interview Question: How does JS support polymorphism without interfaces?

Prototypal Inheritance (JS)
Definition: Objects inherit from other objects via the prototype chain.
function Person(name) {
  this.name = name;
}

Person.prototype.greet = function() {
  return `Hello, ${this.name}`;
};

const person = new Person("Dave");
console.log(person.greet()); // Hello, Dave
console.log(Object.getPrototypeOf(person) === Person.prototype); // true

Key Points:

class syntax is syntactic sugar over prototypes.
Interview Question: Explain the prototype chain and how it differs from class-based inheritance.


OOP in TypeScript
TypeScript extends JavaScript with static typing, access modifiers, interfaces, and more.
Classes and Objects (TS)
Definition: Classes with type annotations and access modifiers.
class Person {
  constructor(public name: string, private age: number) {}

  introduce(): string {
    return `Hi, I'm ${this.name}, ${this.age} years old.`;
  }
}

const person = new Person("Alice", 25);
console.log(person.introduce()); // Hi, I'm Alice, 25 years old.
// console.log(person.age); // Error: Property 'age' is private

Key Points:

public, private, protected: Control access.
Parameter properties: Shorthand for constructor assignments.
Interview Question: How do access modifiers improve code safety?

Inheritance (TS)
Definition: Same as JS but with type safety.
class Employee extends Person {
  constructor(name: string, age: number, private jobTitle: string) {
    super(name, age);
  }

  introduce(): string {
    return `${super.introduce()} I'm a ${this.jobTitle}.`;
  }
}

const emp = new Employee("Bob", 30, "Developer");
console.log(emp.introduce()); // Hi, I'm Bob, 30 years old. I'm a Developer.

Key Points:

TypeScript ensures overridden methods match parent signatures.

Encapsulation (TS)
Definition: Use private or # for encapsulation.
class BankAccount {
  private balance: number = 0;

  constructor(public owner: string) {}

  deposit(amount: number): string {
    if (amount > 0) this.balance += amount;
    return `Balance: ${this.balance}`;
  }

  getBalance(): number {
    return this.balance;
  }
}

const account = new BankAccount("Charlie");
console.log(account.deposit(100)); // Balance: 100
// console.log(account.balance); // Error: Property 'balance' is private

Key Points:

private ensures compile-time encapsulation.
# private fields are also supported.

Polymorphism (TS)
Definition: Achieved via interfaces or abstract classes.
interface Animal {
  makeSound(): string;
}

class Dog implements Animal {
  makeSound(): string {
    return "Woof!";
  }
}

const animals: Animal[] = [new Dog()];
console.log(animals[0].makeSound()); // Woof!

Key Points:

Interfaces enforce method signatures.
Interview Question: How do interfaces enable polymorphism in TS?

Interfaces and Abstract Classes (TS)
Interfaces: Define contracts without implementation.
interface Vehicle {
  brand: string;
  drive(): string;
}

class Car implements Vehicle {
  constructor(public brand: string) {}
  drive(): string {
    return `${this.brand} is driving!`;
  }
}

Abstract Classes: Provide partial implementation.
abstract class Shape {
  abstract calculateArea(): number;
}

class Circle extends Shape {
  constructor(public radius: number) {
    super();
  }

  calculateArea(): number {
    return Math.PI * this.radius ** 2;
  }
}

Key Points:

Interfaces: Pure contracts, no implementation.
Abstract classes: Can include implemented methods.
Interview Question: When to use interfaces vs. abstract classes?


Key Differences Between JS and TS



Feature
JavaScript
TypeScript



Typing
Dynamic
Static


Access Modifiers
# private fields (ES2022)
public, private, protected


Interfaces
Not supported
Supported


Abstract Classes
Simulated with errors
abstract keyword


Generics
Not supported
Supported


Interview Tip: Highlight how TS’s static typing catches errors at compile time, unlike JS’s runtime errors.

Common Interview Questions

What are the main OOP principles, and how are they implemented in JS/TS?
Explain encapsulation, inheritance, polymorphism, and abstraction with examples.


How does prototypal inheritance work in JS?
Discuss the prototype chain and Person.prototype.


What are the benefits of TypeScript’s type system for OOP?
Mention type safety, interfaces, and IDE support.


How do you achieve encapsulation in JS and TS?
JS: # fields or closures; TS: private or #.


Explain super and its role in inheritance.
Calls parent class constructor/methods in both JS and TS.


What’s the difference between interfaces and abstract classes in TS?
Interfaces: Contracts only; Abstract classes: Partial implementation.


How do you handle polymorphism in JS/TS?
JS: Method overriding; TS: Interfaces or abstract classes.



Interview Tip: Practice explaining code examples on a whiteboard or in a coding environment.

Practical Examples
Example 1: Library System (JS)
class Book {
  #isCheckedOut = false;

  constructor(title, author) {
    this.title = title;
    this.author = author;
  }

  checkOut() {
    if (!this.#isCheckedOut) {
      this.#isCheckedOut = true;
      return `${this.title} checked out.`;
    }
    return `${this.title} is already checked out.`;
  }
}

class Library {
  constructor() {
    this.books = [];
  }

  addBook(book) {
    this.books.push(book);
    return `${book.title} added.`;
  }
}

const book = new Book("1984", "Orwell");
const library = new Library();
console.log(library.addBook(book)); // 1984 added.
console.log(book.checkOut()); // 1984 checked out.

Example 2: Library System (TS)
interface IBook {
  title: string;
  checkOut(): string;
}

class Book implements IBook {
  private isCheckedOut: boolean = false;

  constructor(public title: string, public author: string) {}

  checkOut(): string {
    if (!this.isCheckedOut) {
      this.isCheckedOut = true;
      return `${this.title} checked out.`;
    }
    return `${this.title} is already checked out.`;
  }
}

class Library {
  private books: IBook[] = [];

  addBook(book: IBook): string {
    this.books.push(book);
    return `${book.title} added.`;
  }
}

const book = new Book("1984", "Orwell");
const library = new Library();
console.log(library.addBook(book)); // 1984 added.
console.log(book.checkOut()); // 1984 checked out.

Interview Tip: Be ready to modify these examples (e.g., add a method to list books or handle errors).

Quick Tips for Interviews

Explain Clearly: Break down concepts into simple terms and use analogies.
Write Clean Code: Use consistent naming and structure in examples.
Know Prototypes: Be prepared to explain JS’s prototype chain, even with class syntax.
Highlight TS Benefits: Emphasize type safety and tooling (e.g., IDE autocompletion).
Practice Edge Cases: Handle invalid inputs (e.g., negative deposits in a bank account).
Ask Clarifying Questions: If given a coding problem, confirm requirements (e.g., JS or TS?).

Final Note: Review this guide, practice coding examples, and be ready to adapt them to specific interview questions. Good luck!