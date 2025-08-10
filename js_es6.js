// ES6 Features (Complete) - Including Array Methods and All Other ES6 Additions
// Run in Node.js or link in an HTML file to see console output.
// Note: Modules (import/export) require a module-compatible environment.

// ---------------------
// 1. Array-Specific Methods (ES6)
// ---------------------

// Array.from() - Creates array from array-like or iterable
const str = "abc";
const arrFromStr = Array.from(str);
console.log("Array.from:", arrFromStr); // ['a', 'b', 'c']

// Array.of() - Creates array from arguments
const arrOf = Array.of(1, "hello", true);
console.log("Array.of:", arrOf); // [1, "hello", true]

// fill() - Fills array with a static value
const filled = [1, 2, 3, 4].fill(0, 1, 3);
console.log("fill:", filled); // [1, 0, 0, 4]

// copyWithin() - Copies part of array to another position
const copied = [1, 2, 3, 4].copyWithin(0, 2);
console.log("copyWithin:", copied); // [3, 4, 3, 4]

// find() - Returns first element satisfying condition
const numbers = [10, 20, 30];
const found = numbers.find(num => num > 15);
console.log("find:", found); // 20

// findIndex() - Returns index of first element satisfying condition
const index = numbers.findIndex(num => num > 15);
console.log("findIndex:", index); // 1

// includes() - Checks if array contains a value (ES7, often associated with ES6)
console.log("includes:", numbers.includes(20)); // true

// Iterators (entries, keys, values) - Arrays are iterable
const arr = ['a', 'b', 'c'];
console.log("entries:");
for (let [i, v] of arr.entries()) {
  console.log(`Index: ${i}, Value: ${v}`); // 0 'a', 1 'b', 2 'c'
}
console.log("keys:", [...arr.keys()]); // [0, 1, 2]
console.log("values:", [...arr.values()]); // ['a', 'b', 'c']

// ---------------------
// 2. Array-Related ES6 Features
// ---------------------

// Spread Operator (...) - Expands array elements
const arr1 = [1, 2];
const arr2 = [3, 4];
const merged = [...arr1, ...arr2];
console.log("Spread:", merged); // [1, 2, 3, 4]

// Arrow Functions - Simplify callbacks for array methods
const squares = numbers.map(num => num * num);
console.log("Arrow function with map:", squares); // [100, 400, 900]

// Destructuring - Unpack array elements
const [first, ...rest] = arr;
console.log("Destructuring:", first, rest); // 'a', ['b', 'c']

// Promises with Arrays - Using Promise.all
Promise.all([Promise.resolve(1), Promise.resolve(2)])
  .then(arr => console.log("Promise.all:", arr)); // [1, 2]

// ---------------------
// 3. Other Array Methods (Pre-ES6, for Context)
// ---------------------

// map() - Transform each element
const doubled = numbers.map(num => num * 2);
console.log("map (ES5):", doubled); // [20, 40, 60]

// filter() - Keep elements passing a test
const evens = numbers.filter(num => num % 2 === 0);
console.log("filter (ES5):", evens); // [10, 20, 30]

// forEach() - Execute function for each element
numbers.forEach(num => console.log("forEach (ES5):", num)); // 10, 20, 30

// reduce() - Reduce to a single value
const sum = numbers.reduce((acc, num) => acc + num, 0);
console.log("reduce (ES5):", sum); // 60

// reduceRight() - Reduce from right to left
const sumRight = numbers.reduceRight((acc, num) => acc + num, 0);
console.log("reduceRight (ES5):", sumRight); // 60

// some() - Check if any element passes test
const hasEven = numbers.some(num => num % 2 === 0);
console.log("some (ES5):", hasEven); // true

// every() - Check if all elements pass test
const allEven = numbers.every(num => num % 2 === 0);
console.log("every (ES5):", allEven); // true

// indexOf() - Find first index of a value
console.log("indexOf (pre-ES6):", numbers.indexOf(20)); // 1

// lastIndexOf() - Find last index of a value
console.log("lastIndexOf (pre-ES6):", [20, 20, 30].lastIndexOf(20)); // 1

// ---------------------
// 4. Other ES6 Features
// ---------------------

// let/const - Block-scoped variables
let x = 1;
const y = 2;
console.log("let/const:", x, y); // 1, 2
// y = 3; // Error: Cannot reassign const

// Template Literals - String interpolation
const name = "Alice";
console.log(`Template Literal: Hello, ${name}!`); // Hello, Alice!

// Default Parameters - Default values for function parameters
function greet(name = "Guest") {
  return `Hello, ${name}!`;
}
console.log("Default Parameters:", greet()); // Hello, Guest!

// Rest Parameters - Gather remaining arguments into an array
function sumAll(...nums) {
  return nums.reduce((acc, num) => acc + num, 0);
}
console.log("Rest Parameters:", sumAll(1, 2, 3)); // 6

// Classes - Syntactic sugar for prototype-based inheritance
class Person {
  constructor(name) {
    this.name = name;
  }
  greet() {
    return `Hello, ${this.name}!`;
  }
}
const bob = new Person("Bob");
console.log("Class:", bob.greet()); // Hello, Bob!

// Modules - import/export (Simulated here; requires module environment)
// Example syntax (uncomment in a module-compatible environment):
// // math.js
// export const add = (a, b) => a + b;
// // main.js
// import { add } from './math.js';
// console.log("Modules:", add(2, 3)); // 5
console.log("Modules: See comments for import/export syntax");

// Promises - Handle asynchronous operations
const promise = new Promise((resolve, reject) => {
  setTimeout(() => resolve("Success!"), 100);
});
promise.then(result => console.log("Promise:", result)); // Success!

// Symbols - Unique identifiers
const sym = Symbol("id");
const obj = { [sym]: 123 };
console.log("Symbol:", obj[sym]); // 123

// Generators - Functions that pause/resume with yield
function* generator() {
  yield 1;
  yield 2;
  return 3;
}
const gen = generator();
console.log("Generator:", gen.next().value); // 1
console.log("Generator:", gen.next().value); // 2
console.log("Generator:", gen.next().value); // 3

// Map - Key-value store with any key type
const map = new Map();
map.set("key", "value");
console.log("Map:", map.get("key")); // value

// Set - Collection of unique values
const set = new Set([1, 2, 2]);
console.log("Set:", [...set]); // [1, 2]

// for...of - Iterate over iterables (arrays, strings, Map, Set)
const iterable = "xyz";
for (let char of iterable) {
  console.log("for...of:", char); // x, y, z
}