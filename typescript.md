TypeScript Interview Guide
This guide covers key TypeScript concepts, common interview questions, and examples to help you prepare for a TypeScript-related interview. Focus on understanding the type system, decorators, and nuances like any vs. unknown.
1. TypeScript Basics
What is TypeScript?

A superset of JavaScript that adds static typing.
Compiles to plain JavaScript, compatible with any JS environment (browsers, Node.js).
Key benefits: type safety, better tooling, scalability for large projects.

Setup

Install: npm install -g typescript
Compile: tsc file.ts → file.js
Configure with tsconfig.json:{
  "compilerOptions": {
    "target": "es6",
    "module": "commonjs",
    "strict": true
  }
}



Basic Types
let age: number = 30;
let name: string = "Alice";
let isActive: boolean = true;
let arr: number[] = [1, 2, 3];
let tuple: [string, number] = ["Bob", 25];

2. Type System
Key Concepts

Interfaces: Define object shapes.interface User {
  id: number;
  name: string;
  email?: string; // Optional
}
let user: User = { id: 1, name: "Alice" };


Type Aliases: Flexible for non-object types.type ID = string | number;
let id: ID = "abc123";


Union Types: Allow multiple types.let value: string | number = "Hello";
value = 42; // OK


Intersection Types: Combine types.interface A { x: number }
interface B { y: string }
type C = A & B;
let obj: C = { x: 1, y: "test" };


Generics: Reusable, type-safe code.function identity<T>(value: T): T {
  return value;
}
let num = identity<number>(42);


Type Guards: Narrow types dynamically.function isString(value: unknown): value is string {
  return typeof value === "string";
}
let val: unknown = "Hello";
if (isString(val)) {
  console.log(val.toUpperCase()); // OK
}



Interview Questions

Q: What’s the difference between interface and type?
Interface: Best for object shapes, supports declaration merging.
Type: More flexible (unions, primitives), no merging.
Example:interface User { name: string }
interface User { age: number } // Merges
let user: User = { name: "Alice", age: 30 };




Q: How do you handle null/undefined?
Use strictNullChecks in tsconfig.json.
Example:let name: string | null = null;
if (name) console.log(name.toUpperCase()); // Safe





3. any vs. unknown
any

Disables type checking, allows any operation.
Use Case: Legacy code, untyped APIs.
Risk: No type safety, runtime errors possible.
Example:let value: any = 42;
value = "Hello";
console.log(value.toUpperCase()); // No error, but risky



unknown

Type-safe alternative, requires narrowing before operations.
Use Case: API responses, user input.
Example:let value: unknown = "Hello";
if (typeof value === "string") {
  console.log(value.toUpperCase()); // Safe
}



Interview Questions

Q: When to use any vs. unknown?
Use any for quick prototyping or legacy code migration.
Use unknown for type-safe handling of dynamic data.
Example:function process(value: unknown) {
  if (typeof value === "string") return value.toUpperCase();
  return "Not a string";
}
console.log(process(42)); // "Not a string"
console.log(process("hello")); // "HELLO"




Q: Why is unknown safer?
Forces type checking, prevents unchecked operations.



4. Decorators
Decorators add metadata or behavior to classes, methods, or properties. Enable in tsconfig.json:
{
  "compilerOptions": {
    "experimentalDecorators": true
  }
}

Types and Examples

Class Decorator:function sealed(constructor: Function) {
  Object.seal(constructor);
  Object.seal(constructor.prototype);
}
@sealed
class MyClass {
  name: string = "Test";
}


Method Decorator:function log(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
  const original = descriptor.value;
  descriptor.value = function (...args: any[]) {
    console.log(`Calling ${propertyKey} with`, args);
    return original.apply(this, args);
  };
}
class Calculator {
  @log
  add(a: number, b: number) {
    return a + b;
  }
}
const calc = new Calculator();
calc.add(2, 3); // Logs: "Calling add with [2, 3]"



Interview Questions

Q: What are decorators used for?
Metadata (e.g., Angular’s @Component), logging, validation.


Q: Limitations of decorators?
Experimental, may change; can make code harder to read if overused.



5. Advanced Topics

Conditional Types:type IsString<T> = T extends string ? "yes" : "no";
type Test = IsString<string>; // "yes"


Mapped Types:type Optional<T> = { [P in keyof T]?: T[P] };
interface User { name: string; age: number }
type OptionalUser = Optional<User>; // { name?: string; age?: number }


Type Inference:let x = 42; // Inferred as number



Interview Questions

Q: Explain generics with an example.
Generics allow reusable, type-safe functions.
Example:function pair<T, U>(a: T, b: U): [T, U] {
  return [a, b];
}
let p = pair<string, number>("age", 30);




Q: How to narrow union types?
Use type guards:function print(value: string | number) {
  if (typeof value === "string") {
    console.log(value.toUpperCase());
  } else {
    console.log(value.toFixed(2));
  }
}





6. Common Interview Tips

Explain Type Safety: Emphasize catching errors at compile-time.
Show Practicality: Relate to frameworks (e.g., React, Angular).
Know Trade-offs: any is flexible but unsafe; unknown is safer but requires effort.
Practice Examples: Be ready to write small TypeScript snippets on a whiteboard or editor.
Common Questions:
Difference between TypeScript and JavaScript?
How to handle dynamic data (e.g., API responses)?
Benefits of TypeScript in large teams?



7. Example: Practical Interview Problem
Problem: Write a function to process API data that could be a user object or an error.
interface User { id: number; name: string }
interface Error { message: string }
type ApiResponse = User | Error;

function processResponse(data: unknown): string {
  if (typeof data === "object" && data !== null) {
    if ("message" in data) {
      return `Error: ${(data as Error).message}`;
    }
    if ("name" in data) {
      return `User: ${(data as User).name}`;
    }
  }
  return "Invalid data";
}

console.log(processResponse({ id: 1, name: "Alice" })); // "User: Alice"
console.log(processResponse({ message: "Failed" })); // "Error: Failed"
console.log(processResponse(42)); // "Invalid data"

8. Resources

Official Docs: typescriptlang.org
TypeScript Handbook
Practice: TypeScript Playground, build small projects (e.g., React + TypeScript)
